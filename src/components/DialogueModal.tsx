import React, { useState } from 'react';
import type { DialogueLine } from '../types/game';
import { soundFx } from '../audio/soundEffects';
import { ChevronRight, Cpu, User, Terminal, Skull } from 'lucide-react';

interface DialogueModalProps {
  dialogue: DialogueLine[];
  onComplete: () => void;
  soundEnabled: boolean;
}

export const DialogueModal: React.FC<DialogueModalProps> = ({
  dialogue,
  onComplete,
  soundEnabled
}) => {
  const [index, setIndex] = useState<number>(0);

  if (dialogue.length === 0) {
    onComplete();
    return null;
  }

  const current = dialogue[index];

  const handleNext = () => {
    soundFx.playClick(soundEnabled);
    if (index < dialogue.length - 1) {
      setIndex(index + 1);
    } else {
      onComplete();
    }
  };

  const getSpeakerColor = (speaker: string) => {
    switch (speaker) {
      case 'OMEGA': return '#00f0ff';
      case 'CREATOR': return '#ffaa00';
      case 'SYSTEM': return '#00ff66';
      case 'SENTINEL':
      case 'ARCHON': return '#ff0055';
      default: return '#7000ff';
    }
  };

  const getSpeakerIcon = (speaker: string) => {
    switch (speaker) {
      case 'OMEGA': return <Cpu size={28} color="#00f0ff" />;
      case 'CREATOR': return <User size={28} color="#ffaa00" />;
      case 'SYSTEM': return <Terminal size={28} color="#00ff66" />;
      case 'SENTINEL':
      case 'ARCHON': return <Skull size={28} color="#ff0055" />;
      default: return <Cpu size={28} color="#7000ff" />;
    }
  };

  const speakerColor = getSpeakerColor(current.speaker);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '2rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '750px',
        background: '#090d16',
        borderRadius: '16px',
        border: `2px solid ${speakerColor}66`,
        boxShadow: `0 0 30px ${speakerColor}33`,
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        animation: 'fadeIn 0.3s ease'
      }}>
        {/* Speaker Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '12px',
            background: '#0f172a',
            border: `2px solid ${speakerColor}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 15px ${speakerColor}44`
          }}>
            {getSpeakerIcon(current.speaker)}
          </div>

          <div>
            <h3 style={{ margin: 0, color: speakerColor, fontFamily: 'monospace', fontSize: '1.4rem', letterSpacing: '1px' }}>
              {current.speaker}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>
              128-BIT TRANSMISSION PROTOCOL
            </span>
          </div>
        </div>

        {/* Text Area */}
        <div style={{
          background: '#0f172a',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '1px solid #1e293b',
          minHeight: '120px',
          color: '#f8fafc',
          fontSize: '1.15rem',
          lineHeight: '1.7',
          fontFamily: 'sans-serif'
        }}>
          "{current.text}"
        </div>

        {/* Action Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: 'monospace' }}>
            STEP {index + 1} OF {dialogue.length}
          </span>

          <button
            onClick={handleNext}
            style={{
              background: `linear-gradient(135deg, ${speakerColor}, #7000ff)`,
              color: '#fff',
              border: 'none',
              padding: '0.8rem 1.8rem',
              borderRadius: '10px',
              fontFamily: 'monospace',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: `0 0 15px ${speakerColor}44`
            }}
          >
            {index < dialogue.length - 1 ? 'NEXT' : 'COMMENCE SECTOR'} <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
