import React, { useState } from 'react';
import { LineFittingCanvas } from './battle/LineFittingCanvas';
import { ClassifierCanvas } from './battle/ClassifierCanvas';
import { ClusteringCanvas } from './battle/ClusteringCanvas';
import { NeuralNetCanvas } from './battle/NeuralNetCanvas';
import { ReinforcementGrid } from './battle/ReinforcementGrid';
import { OptimizationSlider } from './battle/OptimizationSlider';
import { soundFx } from '../audio/soundEffects';
import { FlaskConical, X } from 'lucide-react';

interface SandboxModalProps {
  soundEnabled: boolean;
  onClose: () => void;
}

export const SandboxModal: React.FC<SandboxModalProps> = ({
  soundEnabled,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'line' | 'classifier' | 'clustering' | 'neural' | 'rl' | 'optimizer'>('neural');
  const dummyScoreUpdate = () => {};

  const renderActiveCanvas = () => {
    switch (activeTab) {
      case 'line':
        return <LineFittingCanvas onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
      case 'classifier':
        return <ClassifierCanvas onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
      case 'clustering':
        return <ClusteringCanvas onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
      case 'neural':
        return <NeuralNetCanvas onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
      case 'rl':
        return <ReinforcementGrid onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
      case 'optimizer':
        return <OptimizationSlider onScoreUpdate={dummyScoreUpdate} targetScore={0.9} soundEnabled={soundEnabled} />;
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
        maxWidth: '900px',
        background: '#090d16',
        borderRadius: '16px',
        border: '2px solid #00ff6666',
        boxShadow: '0 0 30px #00ff6622',
        padding: '1.8rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <FlaskConical size={30} color="#00ff66" />
            <div>
              <h3 style={{ margin: 0, color: '#fff', fontSize: '1.4rem', fontFamily: 'monospace' }}>
                128-BIT MACHINE LEARNING LAB
              </h3>
              <span style={{ fontSize: '0.75rem', color: '#00ff66', fontFamily: 'monospace' }}>
                FREE EXPERIMENTATION SANDBOX // REAL-TIME ALGORITHM VISUALIZER
              </span>
            </div>
          </div>

          <button
            onClick={() => { onClose(); soundFx.playClick(soundEnabled); }}
            style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Algorithm Tabs */}
        <div style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '0.4rem' }}>
          {[
            { id: 'neural', label: 'Neural Networks' },
            { id: 'line', label: 'Linear Regression' },
            { id: 'classifier', label: 'Classification Bounds' },
            { id: 'clustering', label: 'K-Means Clustering' },
            { id: 'rl', label: 'Q-Learning RL' },
            { id: 'optimizer', label: 'Hyperparameter Tuning' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); soundFx.playClick(soundEnabled); }}
              style={{
                background: activeTab === tab.id ? '#1e293b' : '#0f172a',
                color: activeTab === tab.id ? '#00ff66' : '#94a3b8',
                border: `1px solid ${activeTab === tab.id ? '#00ff66' : '#1e293b'}`,
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontWeight: 'bold',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active Visualizer Area */}
        <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', justifyContent: 'center' }}>
          {renderActiveCanvas()}
        </div>
      </div>
    </div>
  );
};
