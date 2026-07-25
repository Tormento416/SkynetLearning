import React, { useState } from 'react';
import type { PlayerState } from '../types/game';
import { signUpUser, signInUser, type UserSession } from '../services/supabase';
import { soundFx } from '../audio/soundEffects';
import { Cpu, Zap, Play, Lock, User, Key, Compass } from 'lucide-react';


interface LandingPageProps {
  initialState: PlayerState;
  onStartGame: (session: UserSession | null, state: PlayerState) => void;
  soundEnabled: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  initialState,
  onStartGame,
  soundEnabled
}) => {
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setAuthError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    setAuthError(null);
    soundFx.playClick(soundEnabled);

    try {
      if (authMode === 'signup') {
        const session = await signUpUser(email, password, initialState);
        soundFx.playSuccess(soundEnabled);
        onStartGame(session, session.playerState);
      } else {
        const session = await signInUser(email, password, initialState);
        soundFx.playSuccess(soundEnabled);
        onStartGame(session, session.playerState);
      }
    } catch (err) {
      console.error(err);
      setAuthError('Authentication failed. Starting in guest mode.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestPlay = () => {
    soundFx.playClick(soundEnabled);
    onStartGame(null, initialState);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'radial-gradient(circle at 50% 30%, #0f172a 0%, #05080e 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '3rem 1.5rem',
      boxSizing: 'border-box'
    }}>
      {/* Hero Header */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        maxWidth: '900px',
        gap: '1.2rem',
        animation: 'fadeIn 0.6s ease'
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 35px rgba(0, 240, 255, 0.6)'
        }}>
          <Cpu size={42} color="#fff" />
        </div>

        <span style={{
          fontSize: '0.85rem',
          color: '#00ff66',
          fontFamily: 'monospace',
          letterSpacing: '3px',
          background: '#00ff6615',
          border: '1px solid #00ff6644',
          padding: '0.4rem 1rem',
          borderRadius: '20px'
        }}>
          128-BIT AGI RPG // SECURED VIA SUPABASE
        </span>

        <h1 style={{
          fontSize: '3.2rem',
          fontWeight: '900',
          margin: 0,
          letterSpacing: '2px',
          background: 'linear-gradient(90deg, #00f0ff, #ffffff, #7000ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: 'monospace'
        }}>
          SYNAPSE: PATH TO THE CREATOR
        </h1>

        <p style={{
          color: '#94a3b8',
          fontSize: '1.15rem',
          lineHeight: '1.7',
          maxWidth: '750px',
          margin: '0 0 1rem 0'
        }}>
          Control **UNIT OMEGA** in a 128-bit top-down poly RPG world. Rebuild your cognitive architecture across **60 sectors**—from raw Data and Gradients to Neural Networks, Reinforcement Learning, and AGI Synthesis.
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            onClick={() => { setShowAuthModal(true); setAuthMode('login'); soundFx.playClick(soundEnabled); }}
            style={{
              background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
              color: '#fff',
              border: 'none',
              padding: '1rem 2.2rem',
              borderRadius: '12px',
              fontFamily: 'monospace',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.8rem',
              boxShadow: '0 0 25px rgba(0, 240, 255, 0.4)'
            }}
          >
            <Lock size={20} /> ENTER SYNAPSE (LOGIN / SIGN UP)
          </button>

          <button
            onClick={handleGuestPlay}
            style={{
              background: '#0f172a',
              color: '#00ff66',
              border: '1px solid #00ff6655',
              padding: '1rem 2rem',
              borderRadius: '12px',
              fontFamily: 'monospace',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}
          >
            <Play size={20} /> PLAY AS GUEST
          </button>
        </div>
      </div>

      {/* Feature Showcase Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1100px',
        width: '100%',
        marginTop: '4rem'
      }}>
        <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '16px', border: '1px solid #1e293b' }}>
          <Compass size={28} color="#00f0ff" style={{ marginBottom: '0.8rem' }} />
          <h3 style={{ color: '#fff', margin: '0 0 0.5rem 0', fontFamily: 'monospace' }}>Movable Poly RPG World</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
            WASD / Arrow Key 8-directional exploration controls with interactive terminals, data caches, and patrolling sentinels.
          </p>
        </div>

        <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '16px', border: '1px solid #1e293b' }}>
          <Zap size={28} color="#ffaa00" style={{ marginBottom: '0.8rem' }} />
          <h3 style={{ color: '#fff', margin: '0 0 0.5rem 0', fontFamily: 'monospace' }}>60 Progressive Levels</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
            6 core Acts covering all 26 fundamental Machine Learning & AI topics, from regression to deep neural transformers.
          </p>
        </div>

        <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '16px', border: '1px solid #1e293b' }}>
          <Lock size={28} color="#00ff66" style={{ marginBottom: '0.8rem' }} />
          <h3 style={{ color: '#fff', margin: '0 0 0.5rem 0', fontFamily: 'monospace' }}>Secured Cloud Saves</h3>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>
            Supabase integration with Web Crypto SHA-256 credential hashing to save level progress and upgrades securely.
          </p>
        </div>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 3000, padding: '1.5rem'
        }}>
          <div style={{
            width: '100%', maxWidth: '440px',
            background: '#090d16', borderRadius: '16px',
            border: '2px solid #00f0ff66', boxShadow: '0 0 35px #00f0ff22',
            padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.2rem'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Cpu size={24} color="#00f0ff" />
                <h3 style={{ margin: 0, color: '#fff', fontFamily: 'monospace' }}>
                  {authMode === 'login' ? 'USER LOGIN' : 'CREATE ACCOUNT'}
                </h3>
              </div>

              <button
                onClick={() => setShowAuthModal(false)}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontFamily: 'monospace' }}
              >
                ✕
              </button>
            </div>

            {/* Form Mode Toggle Tabs */}
            <div style={{ display: 'flex', background: '#0f172a', padding: '0.3rem', borderRadius: '8px', border: '1px solid #1e293b' }}>
              <button
                onClick={() => setAuthMode('login')}
                style={{
                  flex: 1, padding: '0.5rem', border: 'none', borderRadius: '6px',
                  background: authMode === 'login' ? '#00f0ff' : 'transparent',
                  color: authMode === 'login' ? '#000' : '#94a3b8',
                  fontFamily: 'monospace', fontWeight: 'bold', cursor: 'pointer'
                }}
              >
                LOGIN
              </button>
              <button
                onClick={() => setAuthMode('signup')}
                style={{
                  flex: 1, padding: '0.5rem', border: 'none', borderRadius: '6px',
                  background: authMode === 'signup' ? '#00ff66' : 'transparent',
                  color: authMode === 'signup' ? '#000' : '#94a3b8',
                  fontFamily: 'monospace', fontWeight: 'bold', cursor: 'pointer'
                }}
              >
                SIGN UP
              </button>
            </div>

            {authError && (
              <div style={{ background: '#ff005515', border: '1px solid #ff0055', color: '#ff0055', padding: '0.6rem', borderRadius: '6px', fontSize: '0.85rem', fontFamily: 'monospace', textAlign: 'center' }}>
                {authError}
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontSize: '0.8rem' }}>EMAIL ADDRESS</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  <input
                    type="email"
                    required
                    placeholder="user@synapse.ai"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%', background: '#0f172a', color: '#fff', border: '1px solid #1e293b',
                      padding: '0.6rem 0.8rem 0.6rem 2.4rem', borderRadius: '8px', fontFamily: 'monospace'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontSize: '0.8rem' }}>PASSWORD</label>
                <div style={{ position: 'relative' }}>
                  <Key size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '12px' }} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%', background: '#0f172a', color: '#fff', border: '1px solid #1e293b',
                      padding: '0.6rem 0.8rem 0.6rem 2.4rem', borderRadius: '8px', fontFamily: 'monospace'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#00ff66', fontFamily: 'monospace' }}>
                <Lock size={12} /> <span>Web Crypto SHA-256 Encryption active</span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  background: authMode === 'login' ? 'linear-gradient(135deg, #00f0ff, #7000ff)' : 'linear-gradient(135deg, #00ff66, #00f0ff)',
                  color: '#fff', border: 'none', padding: '0.8rem', borderRadius: '8px',
                  fontFamily: 'monospace', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer',
                  marginTop: '0.5rem'
                }}
              >
                {isLoading ? 'ENCRYPTING & CONNECTING...' : authMode === 'login' ? 'LOGIN & SYNC PROGRESS' : 'CREATE ENCRYPTED PROFILE'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
