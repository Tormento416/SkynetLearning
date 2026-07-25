import React, { useState, useEffect } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface OptimizationSliderProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  isConfusionMatrix?: boolean;
  soundEnabled: boolean;
}

export const OptimizationSlider: React.FC<OptimizationSliderProps> = ({
  onScoreUpdate,
  isConfusionMatrix = false,
  soundEnabled
}) => {
  const [learningRate, setLearningRate] = useState<number>(0.18);
  const [momentum, setMomentum] = useState<number>(0.10);

  // Confusion matrix state (starts low F1 score ~25%)
  const [tp, setTp] = useState<number>(10);
  const [fp, setFp] = useState<number>(35);
  const [fn, setFn] = useState<number>(40);
  const [tn, setTn] = useState<number>(15);


  // Compute hyperparameter or confusion matrix score
  useEffect(() => {
    if (isConfusionMatrix) {
      const precision = tp / (tp + fp || 1);
      const recall = tp / (tp + fn || 1);
      const f1 = 2 * (precision * recall) / (precision + recall || 1);
      onScoreUpdate(f1);
    } else {

      const lrDiff = Math.abs(learningRate - 0.03);
      const momDiff = Math.abs(momentum - 0.85);
      const score = Math.max(0, Math.min(1, 1 - (lrDiff * 5 + momDiff * 1.2)));
      onScoreUpdate(score);
    }
  }, [learningRate, momentum, tp, fp, fn, tn, isConfusionMatrix, onScoreUpdate]);

  if (isConfusionMatrix) {
    const precision = (tp / (tp + fp || 1)).toFixed(2);

    const recall = (tp / (tp + fn || 1)).toFixed(2);
    const f1 = (2 * (tp / (tp + fp || 1) * tp / (tp + fn || 1)) / (tp / (tp + fp || 1) + tp / (tp + fn || 1) || 1)).toFixed(2);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '100%', maxWidth: '500px', background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b' }}>
        <h4 style={{ color: '#00f0ff', margin: 0, fontFamily: 'monospace', textAlign: 'center' }}>
          CONFUSION MATRIX DIAGNOSTIC
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ background: '#00ff6615', padding: '1rem', borderRadius: '8px', border: '1px solid #00ff6644', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#00ff66', fontFamily: 'monospace' }}>TRUE POSITIVE (TP)</span>
            <input
              type="number"
              value={tp}
              onChange={(e) => { setTp(parseInt(e.target.value) || 0); soundFx.playClick(soundEnabled); }}
              style={{ width: '100%', background: '#1e293b', color: '#fff', border: 'none', padding: '0.4rem', marginTop: '0.4rem', borderRadius: '4px', textAlign: 'center', fontSize: '1.2rem', fontFamily: 'monospace' }}
            />
          </div>

          <div style={{ background: '#ff005515', padding: '1rem', borderRadius: '8px', border: '1px solid #ff005544', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#ff0055', fontFamily: 'monospace' }}>FALSE POSITIVE (FP)</span>
            <input
              type="number"
              value={fp}
              onChange={(e) => { setFp(parseInt(e.target.value) || 0); soundFx.playClick(soundEnabled); }}
              style={{ width: '100%', background: '#1e293b', color: '#fff', border: 'none', padding: '0.4rem', marginTop: '0.4rem', borderRadius: '4px', textAlign: 'center', fontSize: '1.2rem', fontFamily: 'monospace' }}
            />
          </div>

          <div style={{ background: '#ffaa0015', padding: '1rem', borderRadius: '8px', border: '1px solid #ffaa0044', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#ffaa00', fontFamily: 'monospace' }}>FALSE NEGATIVE (FN)</span>
            <input
              type="number"
              value={fn}
              onChange={(e) => { setFn(parseInt(e.target.value) || 0); soundFx.playClick(soundEnabled); }}
              style={{ width: '100%', background: '#1e293b', color: '#fff', border: 'none', padding: '0.4rem', marginTop: '0.4rem', borderRadius: '4px', textAlign: 'center', fontSize: '1.2rem', fontFamily: 'monospace' }}
            />
          </div>

          <div style={{ background: '#00f0ff15', padding: '1rem', borderRadius: '8px', border: '1px solid #00f0ff44', textAlign: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#00f0ff', fontFamily: 'monospace' }}>TRUE NEGATIVE (TN)</span>
            <input
              type="number"
              value={tn}
              onChange={(e) => { setTn(parseInt(e.target.value) || 0); soundFx.playClick(soundEnabled); }}
              style={{ width: '100%', background: '#1e293b', color: '#fff', border: 'none', padding: '0.4rem', marginTop: '0.4rem', borderRadius: '4px', textAlign: 'center', fontSize: '1.2rem', fontFamily: 'monospace' }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around', background: '#090d16', padding: '0.8rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.9rem' }}>
          <div>Precision: <strong style={{ color: '#00ff66' }}>{precision}</strong></div>
          <div>Recall: <strong style={{ color: '#00f0ff' }}>{recall}</strong></div>
          <div>F1-Score: <strong style={{ color: '#ffaa00' }}>{f1}</strong></div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '100%', maxWidth: '500px', background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b' }}>
      <h4 style={{ color: '#ffaa00', margin: 0, fontFamily: 'monospace', textAlign: 'center' }}>
        OPTIMIZATION HYPERPARAMETER DASHBOARD
      </h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', color: '#00f0ff' }}>
          <span>Learning Rate (alpha):</span>
          <strong style={{ color: '#fff' }}>{learningRate.toFixed(3)}</strong>
        </div>
        <input
          type="range"
          min="0.001"
          max="0.2"
          step="0.005"
          value={learningRate}
          onChange={(e) => { setLearningRate(parseFloat(e.target.value)); soundFx.playClick(soundEnabled); }}
          style={{ accentColor: '#00f0ff' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', color: '#ffaa00' }}>
          <span>Momentum (beta):</span>
          <strong style={{ color: '#fff' }}>{momentum.toFixed(2)}</strong>
        </div>
        <input
          type="range"
          min="0.0"
          max="0.99"
          step="0.05"
          value={momentum}
          onChange={(e) => { setMomentum(parseFloat(e.target.value)); soundFx.playClick(soundEnabled); }}
          style={{ accentColor: '#ffaa00' }}
        />
      </div>
    </div>
  );
};
