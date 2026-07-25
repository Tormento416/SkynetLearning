import React, { useState } from 'react';
import { ACTS_DATA } from '../data/actsData';
import { LEVELS_DATA } from '../data/levelsData';
import type { PlayerState, ActId } from '../types/game';
import { soundFx } from '../audio/soundEffects';
import { Lock, CheckCircle2, Play } from 'lucide-react';


interface LevelSelectorProps {
  playerState: PlayerState;
  onSelectLevel: (levelId: number) => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  playerState,
  onSelectLevel
}) => {
  const [activeAct, setActiveAct] = useState<ActId>(1);

  const currentActData = ACTS_DATA.find(a => a.id === activeAct) || ACTS_DATA[0];
  const actLevels = LEVELS_DATA.filter(l => l.actId === activeAct);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Act Tabs Header */}
      <div style={{ display: 'flex', gap: '0.8rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
        {ACTS_DATA.map(act => {
          const isActive = act.id === activeAct;
          const isActUnlocked = playerState.currentLevel >= act.minLevel;

          return (
            <button
              key={act.id}
              onClick={() => {
                if (isActUnlocked) {
                  setActiveAct(act.id);
                  soundFx.playClick(playerState.soundEnabled);
                }
              }}
              style={{
                flex: 1,
                minWidth: '160px',
                padding: '1rem',
                borderRadius: '12px',
                background: isActive ? '#0f172a' : '#090d16',
                border: `2px solid ${isActive ? act.themeColor : isActUnlocked ? '#1e293b' : '#0f172a'}`,
                color: isActUnlocked ? (isActive ? '#fff' : '#94a3b8') : '#475569',
                cursor: isActUnlocked ? 'pointer' : 'not-allowed',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.4rem',
                boxShadow: isActive ? `0 0 20px ${act.themeColor}33` : 'none',
                opacity: isActUnlocked ? 1 : 0.6
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: act.themeColor, fontWeight: 'bold' }}>
                  ACT 0{act.id}
                </span>
                {!isActUnlocked && <Lock size={14} color="#475569" />}
              </div>
              <strong style={{ fontSize: '0.9rem' }}>{act.title.replace(/ACT [I|V|X]+: /, '')}</strong>
              <span style={{ fontSize: '0.7rem', color: '#64748b' }}>{act.subtitle}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Act Information Box */}
      <div style={{
        background: '#0f172a',
        padding: '1.5rem',
        borderRadius: '16px',
        border: `1px solid ${currentActData.themeColor}44`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',

        gap: '1.5rem'
      }}>
        <div>
          <span style={{ color: currentActData.themeColor, fontFamily: 'monospace', fontSize: '0.85rem', fontWeight: 'bold' }}>
            CURRENT CAMPAIGN SECTOR // ACT 0{currentActData.id}
          </span>
          <h2 style={{ margin: '0.2rem 0 0.5rem 0', color: '#fff', fontSize: '1.6rem' }}>{currentActData.title}</h2>
          <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.95rem', maxWidth: '700px' }}>
            {currentActData.description}
          </p>
        </div>

        <div style={{ background: '#090d16', padding: '1rem', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center', minWidth: '180px' }}>
          <span style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>SECTOR GUARDIAN</span>
          <h4 style={{ margin: '0.2rem 0 0 0', color: currentActData.themeColor, fontFamily: 'monospace' }}>
            {currentActData.guardianName}
          </h4>
        </div>
      </div>

      {/* 10 Level Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.2rem' }}>
        {actLevels.map(lvl => {
          const isCompleted = playerState.completedLevels.includes(lvl.id);
          const isUnlocked = lvl.id <= playerState.currentLevel;

          return (
            <div
              key={lvl.id}
              onClick={() => {
                if (isUnlocked) {
                  onSelectLevel(lvl.id);
                  soundFx.playClick(playerState.soundEnabled);
                }
              }}
              style={{
                background: isCompleted ? '#090d16' : isUnlocked ? '#0f172a' : '#05080e',
                borderRadius: '12px',
                border: `2px solid ${isCompleted ? '#00ff6644' : isUnlocked ? '#00f0ff44' : '#1e293b'}`,
                padding: '1.2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '170px',

                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                boxShadow: isUnlocked ? '0 4px 15px rgba(0, 0, 0, 0.4)' : 'none',
                opacity: isUnlocked ? 1 : 0.5,
                transition: 'all 0.2s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#00f0ff', fontWeight: 'bold' }}>
                    SECTOR {lvl.id < 10 ? `0${lvl.id}` : lvl.id}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 size={18} color="#00ff66" />
                  ) : !isUnlocked ? (
                    <Lock size={16} color="#475569" />
                  ) : (
                    <Play size={16} color="#00f0ff" />
                  )}
                </div>

                <h4 style={{ margin: '0 0 0.4rem 0', color: isUnlocked ? '#fff' : '#64748b', fontSize: '0.95rem' }}>
                  {lvl.title.replace(/Sector \d+: /, '')}
                </h4>

                <span style={{ background: '#1e293b', color: '#00ff66', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontFamily: 'monospace', display: 'inline-block' }}>
                  {lvl.topic}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.6rem', borderTop: '1px solid #1e293b', fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>
                <span>+{lvl.rewardExp} EXP</span>
                <span>+{lvl.rewardShards} ⚡</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
