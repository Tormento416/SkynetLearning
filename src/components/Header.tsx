import React from 'react';
import type { PlayerState } from '../types/game';
import type { UserSession } from '../services/supabase';
import { soundFx } from '../audio/soundEffects';
import { Cpu, Zap, Volume2, VolumeX, BookOpen, FlaskConical, Shield, Award, Map, RefreshCw, Compass, Lock, LogOut } from 'lucide-react';

interface HeaderProps {
  playerState: PlayerState;
  userSession: UserSession | null;
  onToggleSound: () => void;
  onOpenCodex: () => void;
  onOpenSandbox: () => void;
  onOpenUpgrades: () => void;
  onOpenWorld: () => void;
  onOpenMap: () => void;
  onSignOut: () => void;
  onResetProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  playerState,
  userSession,
  onToggleSound,
  onOpenCodex,
  onOpenSandbox,
  onOpenUpgrades,
  onOpenWorld,
  onOpenMap,
  onSignOut,
  onResetProgress
}) => {

  return (
    <header style={{
      width: '100%',
      background: 'rgba(9, 13, 22, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
      padding: '0.8rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
    }}>

      {/* Brand & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer' }} onClick={onOpenWorld}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '8px',
          background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.5)'
        }}>
          <Cpu size={22} color="#fff" />
        </div>
        <div>
          <h1 style={{
            margin: 0,
            fontSize: '1.2rem',
            fontWeight: 'bold',
            letterSpacing: '1.5px',
            background: 'linear-gradient(90deg, #00f0ff, #ffffff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: 'monospace'
          }}>
            SYNAPSE // 128-BIT AGI
          </h1>
          <span style={{ fontSize: '0.65rem', color: '#00ff66', fontFamily: 'monospace', letterSpacing: '1px' }}>
            128-BIT POLY RPG ENGINE
          </span>
        </div>
      </div>

      {/* Player Stats HUD */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontFamily: 'monospace' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #1e293b' }}>
          <Shield size={16} color="#00f0ff" />
          <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>LVL</span>
          <strong style={{ color: '#00f0ff' }}>{playerState.level}</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #1e293b' }}>
          <Zap size={16} color="#ffaa00" />
          <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>SHARDS</span>
          <strong style={{ color: '#ffaa00' }}>{playerState.shards}</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#0f172a', padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #1e293b' }}>
          <Award size={16} color="#00ff66" />
          <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>SECTOR</span>
          <strong style={{ color: '#00ff66' }}>{playerState.currentLevel} / 60</strong>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <button
          onClick={() => { onOpenWorld(); soundFx.playClick(playerState.soundEnabled); }}
          title="World Exploration"
          style={{
            background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
            color: '#fff',
            border: 'none',
            padding: '0.5rem 0.8rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 0 10px rgba(0, 240, 255, 0.4)'
          }}
        >
          <Compass size={16} /> World
        </button>

        <button
          onClick={() => { onOpenMap(); soundFx.playClick(playerState.soundEnabled); }}
          title="Sector Grid Map"
          style={{
            background: '#0f172a',
            color: '#00f0ff',
            border: '1px solid #00f0ff55',
            padding: '0.5rem 0.8rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          <Map size={16} /> Sector Grid
        </button>


        <button
          onClick={() => { onOpenUpgrades(); soundFx.playClick(playerState.soundEnabled); }}
          title="128-Bit Upgrades"
          style={{
            background: '#0f172a',
            color: '#ffaa00',
            border: '1px solid #ffaa0055',
            padding: '0.5rem 0.8rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          <Zap size={16} /> Upgrades
        </button>

        <button
          onClick={() => { onOpenCodex(); soundFx.playClick(playerState.soundEnabled); }}
          title="ML Codex"
          style={{
            background: '#0f172a',
            color: '#7000ff',
            border: '1px solid #7000ff55',
            padding: '0.5rem 0.8rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          <BookOpen size={16} /> Codex
        </button>

        <button
          onClick={() => { onOpenSandbox(); soundFx.playClick(playerState.soundEnabled); }}
          title="128-Bit ML Sandbox"
          style={{
            background: '#0f172a',
            color: '#00ff66',
            border: '1px solid #00ff6655',
            padding: '0.5rem 0.8rem',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'monospace',
            fontSize: '0.8rem',
            cursor: 'pointer'
          }}
        >
          <FlaskConical size={16} /> Sandbox
        </button>

        <button
          onClick={() => { onToggleSound(); soundFx.playClick(!playerState.soundEnabled); }}
          title="Toggle Sound"
          style={{
            background: '#0f172a',
            color: playerState.soundEnabled ? '#00f0ff' : '#64748b',
            border: '1px solid #1e293b',
            padding: '0.5rem',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          {playerState.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        {userSession ? (
          <button
            onClick={onSignOut}
            title={`Logged in as ${userSession.email}. Click to Sign Out.`}
            style={{
              background: '#00ff6615',
              color: '#00ff66',
              border: '1px solid #00ff6655',
              padding: '0.5rem 0.8rem',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            <Lock size={14} /> Cloud Sync <LogOut size={14} />
          </button>
        ) : (
          <button
            onClick={onSignOut}
            title="Guest Mode active. Click to Login."
            style={{
              background: '#0f172a',
              color: '#94a3b8',
              border: '1px solid #1e293b',
              padding: '0.5rem 0.8rem',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            Guest <LogOut size={14} />
          </button>
        )}

        <button
          onClick={onResetProgress}
          title="Reset Campaign"
          style={{
            background: '#0f172a',
            color: '#ff0055',
            border: '1px solid #ff005533',
            padding: '0.5rem',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          <RefreshCw size={16} />
        </button>

      </div>
    </header>
  );
};
