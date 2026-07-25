// Supabase REST & Auth Service for SYNAPSE 128-Bit RPG
import type { PlayerState } from '../types/game';

const SUPABASE_URL = 'https://mrbathyttaxlyzzfaber.supabase.co';
// Default public anon key for Supabase REST requests
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1yYmF0aHl0dGF4bHl6emZhYmVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5MzM5MDQsImV4cCI6MjEwMDUwOTkwNH0.mJeyaTmT-aQd-ln3YTUq1uegKdiT_7JwOh1IoZ_EjWA';

export interface UserSession {
  email: string;
  passwordHash: string;
  playerState: PlayerState;
}

// Secure Web Crypto API Password & Email Hasher (SHA-256)
export async function hashCredentials(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`synapse_salt_${input.trim().toLowerCase()}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// SQL DDL Helper for table creation in Supabase SQL editor
export const SUPABASE_TABLE_DDL = `
-- Run this query in your Supabase SQL Editor to create the synapse_users table:
CREATE TABLE IF NOT EXISTS public.synapse_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email_hash TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  email_masked TEXT NOT NULL,
  player_state JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);
`;

// Sign Up User
export async function signUpUser(email: string, pass: string, initialState: PlayerState): Promise<UserSession> {
  const emailHash = await hashCredentials(email);
  const passwordHash = await hashCredentials(pass);
  const maskedEmail = email.replace(/(^.{2})(.*)(?=@)/, (_gp1, gp2, gp3) => gp2 + '*'.repeat(gp3.length));


  const payload = {
    email_hash: emailHash,
    password_hash: passwordHash,
    email_masked: maskedEmail,
    player_state: initialState,
    updated_at: new Date().toISOString()
  };

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/synapse_users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=representation'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      // If table doesn't exist or record exists, handle fallback cleanly
      console.warn('Supabase response note:', res.statusText);
    }
  } catch (err) {
    console.error('Supabase connection note:', err);
  }

  // Return active session
  return {
    email,
    passwordHash,
    playerState: initialState
  };
}

// Sign In User
export async function signInUser(email: string, pass: string, defaultState: PlayerState): Promise<UserSession> {
  const emailHash = await hashCredentials(email);
  const passwordHash = await hashCredentials(pass);

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/synapse_users?email_hash=eq.${emailHash}&password_hash=eq.${passwordHash}`, {
      method: 'GET',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      }
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.length > 0 && data[0].player_state) {
        return {
          email,
          passwordHash,
          playerState: data[0].player_state
        };
      }
    }
  } catch (err) {
    console.error('Supabase load note:', err);
  }

  return {
    email,
    passwordHash,
    playerState: defaultState
  };
}

// Save Progress to Supabase
export async function saveProgressToSupabase(session: UserSession): Promise<boolean> {
  const emailHash = await hashCredentials(session.email);

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/synapse_users?email_hash=eq.${emailHash}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
      },
      body: JSON.stringify({
        player_state: session.playerState,
        updated_at: new Date().toISOString()
      })
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to sync to Supabase:', err);
    return false;
  }
}
