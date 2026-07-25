import React from 'react';
import type { PlayerState } from '../types/game';
import { soundFx } from '../audio/soundEffects';
import { Cpu, X } from 'lucide-react';


interface CharacterSheetProps {
  playerState: PlayerState;
  onUpgrade: (upgradeKey: keyof PlayerState['upgrades'], cost: number) => void;
  onClose: () => void;
}

export const CharacterSheet: React.FC<CharacterSheetProps> = ({
  playerState,
  onUpgrade,
  onClose
}) => {
  const getUpgradeCost = (currentLevel: number) => (currentLevel + 1) * 25;

  const handleBuy = (key: keyof PlayerState['upgrades']) => {
    const cost = getUpgradeCost(playerState.upgrades[key]);
    if (playerState.shards >= cost) {
      soundFx.playSuccess(playerState.soundEnabled);
      onUpgrade(key, cost);
    } else {
      soundFx.playLaser(playerState.soundEnabled);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '2rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '800px',
        background: '#090d16',
        borderRadius: '16px',
        border: '2px solid #ffaa0066',
        boxShadow: '0 0 30px #ffaa0022',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <Cpu size={32} color="#ffaa00" />
            <div>
              <h2 style={{ margin: 0, color: '#fff', fontSize: '1.5rem' }}>128-BIT OMEGA UPGRADE LAB</h2>
              <span style={{ fontSize: '0.75rem', color: '#ffaa00', fontFamily: 'monospace' }}>
                AVAILABLE SHARDS: {playerState.shards} ⚡
              </span>
            </div>
          </div>

          <button
            onClick={() => { onClose(); soundFx.playClick(playerState.soundEnabled); }}
            style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Upgrades List */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
          {/* Tensor Cores */}
          <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 0.4rem 0', color: '#00f0ff', fontFamily: 'monospace' }}>
                128-BIT TENSOR CORES (LVL {playerState.upgrades.tensorCores})
              </h4>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem' }}>
                Adds +3.0% permanent accuracy boost to all optimization puzzles!
              </p>
            </div>
            <button
              onClick={() => handleBuy('tensorCores')}
              style={{
                marginTop: '1rem',
                background: playerState.shards >= getUpgradeCost(playerState.upgrades.tensorCores) ? 'linear-gradient(135deg, #00f0ff, #7000ff)' : '#1e293b',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                cursor: playerState.shards >= getUpgradeCost(playerState.upgrades.tensorCores) ? 'pointer' : 'not-allowed'
              }}
            >
              Upgrade: {getUpgradeCost(playerState.upgrades.tensorCores)} Shards
            </button>
          </div>

          {/* Gradient Smoothers */}
          <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 0.4rem 0', color: '#00ff66', fontFamily: 'monospace' }}>
                GRADIENT SMOOTHERS (LVL {playerState.upgrades.gradientSmoothers})
              </h4>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem' }}>
                Smooths gradient step noise and provides target parameter hints.
              </p>
            </div>
            <button
              onClick={() => handleBuy('gradientSmoothers')}
              style={{
                marginTop: '1rem',
                background: playerState.shards >= getUpgradeCost(playerState.upgrades.gradientSmoothers) ? 'linear-gradient(135deg, #00ff66, #00f0ff)' : '#1e293b',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                cursor: playerState.shards >= getUpgradeCost(playerState.upgrades.gradientSmoothers) ? 'pointer' : 'not-allowed'
              }}
            >
              Upgrade: {getUpgradeCost(playerState.upgrades.gradientSmoothers)} Shards
            </button>
          </div>

          {/* Hyperparameter Boost */}
          <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 0.4rem 0', color: '#ffaa00', fontFamily: 'monospace' }}>
                HYPERPARAMETER BOOST (LVL {playerState.upgrades.hyperparameterBoost})
              </h4>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem' }}>
                Increases XP & Shard reward earnings by +15% per sector cleared!
              </p>
            </div>
            <button
              onClick={() => handleBuy('hyperparameterBoost')}
              style={{
                marginTop: '1rem',
                background: playerState.shards >= getUpgradeCost(playerState.upgrades.hyperparameterBoost) ? 'linear-gradient(135deg, #ffaa00, #ff0055)' : '#1e293b',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                cursor: playerState.shards >= getUpgradeCost(playerState.upgrades.hyperparameterBoost) ? 'pointer' : 'not-allowed'
              }}
            >
              Upgrade: {getUpgradeCost(playerState.upgrades.hyperparameterBoost)} Shards
            </button>
          </div>

          {/* Neural Bandwidth */}
          <div style={{ background: '#0f172a', padding: '1.2rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h4 style={{ margin: '0 0 0.4rem 0', color: '#7000ff', fontFamily: 'monospace' }}>
                NEURAL BANDWIDTH (LVL {playerState.upgrades.neuralBandwidth})
              </h4>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.85rem' }}>
                Unlocks advanced 128-bit ML sandbox visualizers and fast iteration speed.
              </p>
            </div>
            <button
              onClick={() => handleBuy('neuralBandwidth')}
              style={{
                marginTop: '1rem',
                background: playerState.shards >= getUpgradeCost(playerState.upgrades.neuralBandwidth) ? 'linear-gradient(135deg, #7000ff, #00f0ff)' : '#1e293b',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                cursor: playerState.shards >= getUpgradeCost(playerState.upgrades.neuralBandwidth) ? 'pointer' : 'not-allowed'
              }}
            >
              Upgrade: {getUpgradeCost(playerState.upgrades.neuralBandwidth)} Shards
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
