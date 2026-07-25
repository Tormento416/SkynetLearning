import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface NeuralNetCanvasProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  numLayers?: number;
  hiddenNodes?: number;
  soundEnabled: boolean;
}

export const NeuralNetCanvas: React.FC<NeuralNetCanvasProps> = ({
  onScoreUpdate,
  soundEnabled
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [weights, setWeights] = useState<number[]>([-1.8, 1.8, -1.9, -1.4, 1.9, -1.8]);
  const [activation, setActivation] = useState<'relu' | 'sigmoid' | 'softmax'>('softmax');

  // Compute Network Activation Score
  useEffect(() => {
    // Target optimal weights for XOR / Neural puzzle
    const targetWeights = [1.2, -0.8, 1.5, 0.9, -1.2, 1.4];
    let totalError = 0;

    weights.forEach((w, idx) => {
      totalError += Math.abs(w - (targetWeights[idx] || 1.0));
    });

    const avgError = totalError / weights.length;
    const activationBonus = activation === 'relu' ? 0.1 : 0.0;
    const score = Math.max(0, Math.min(1, 1 - avgError / 3.0 + activationBonus));
    onScoreUpdate(score);
  }, [weights, activation, onScoreUpdate]);

  // Handle Weight adjustment
  const handleWeightChange = (index: number, val: number) => {
    const updated = [...weights];
    updated[index] = val;
    setWeights(updated);
    soundFx.playNeuralPulse(soundEnabled);
  };

  // Draw Neural Architecture Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Layer X positions
    const layerXs = [80, 240, 400, 480];
    const layerNodes = [
      [100, 220],                  // Input layer (2 nodes)
      [70, 150, 230, 290],         // Hidden Layer 1 (4 nodes)
      [100, 180, 260],            // Hidden Layer 2 (3 nodes)
      [180]                        // Output Layer (1 node)
    ];

    // Draw Synaptic Connections (Links)
    let weightIdx = 0;
    for (let l = 0; l < layerNodes.length - 1; l++) {
      const currentXs = layerXs[l];
      const nextXs = layerXs[l + 1];

      layerNodes[l].forEach(y1 => {
        layerNodes[l + 1].forEach(y2 => {
          const w = weights[weightIdx % weights.length];
          const isPositive = w >= 0;

          ctx.strokeStyle = isPositive ? '#00f0ff' : '#ff0055';
          ctx.lineWidth = Math.min(6, Math.max(1, Math.abs(w) * 3));
          ctx.shadowColor = ctx.strokeStyle;
          ctx.shadowBlur = Math.abs(w) * 4;

          ctx.beginPath();
          ctx.moveTo(currentXs, y1);
          ctx.lineTo(nextXs, y2);
          ctx.stroke();
          ctx.shadowBlur = 0;

          weightIdx++;
        });
      });
    }

    // Draw Neural Nodes
    layerNodes.forEach((nodes, lIdx) => {
      const x = layerXs[lIdx];
      nodes.forEach((y, nIdx) => {
        ctx.fillStyle = lIdx === 0 ? '#7000ff' : lIdx === layerNodes.length - 1 ? '#00ff66' : '#00f0ff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 10;

        ctx.beginPath();
        ctx.arc(x, y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#000';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lIdx === 0 ? `X${nIdx + 1}` : lIdx === layerNodes.length - 1 ? 'Y' : `H${nIdx + 1}`, x, y);
      });
    });
  }, [weights, activation]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      <canvas
        ref={canvasRef}
        width={550}
        height={320}
        style={{
          borderRadius: '12px',
          border: '2px solid #7000ff44',
          background: '#090d16',
          boxShadow: '0 0 20px #7000ff15'
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', width: '100%', maxWidth: '550px', background: '#0f172a', padding: '1rem', borderRadius: '10px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Activation Function:
          </label>
          <select
            value={activation}
            onChange={(e) => {
              setActivation(e.target.value as any);
              soundFx.playClick(soundEnabled);
            }}
            style={{
              background: '#1e293b',
              color: '#00f0ff',
              border: '1px solid #00f0ff',
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              fontFamily: 'monospace',
              fontWeight: 'bold'
            }}
          >
            <option value="relu">ReLU max(0, z)</option>
            <option value="sigmoid">Sigmoid 1/(1+e^-z)</option>
            <option value="softmax">Softmax e^z/sum(e^z)</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
          {weights.map((w, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'monospace' }}>
                Synapse W{idx + 1}: <strong style={{ color: w >= 0 ? '#00f0ff' : '#ff0055' }}>{w.toFixed(2)}</strong>
              </span>
              <input
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={w}
                onChange={(e) => handleWeightChange(idx, parseFloat(e.target.value))}
                style={{ accentColor: w >= 0 ? '#00f0ff' : '#ff0055' }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
