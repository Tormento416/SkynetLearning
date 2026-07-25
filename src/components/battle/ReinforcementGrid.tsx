import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface ReinforcementGridProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  soundEnabled: boolean;
}

export const ReinforcementGrid: React.FC<ReinforcementGridProps> = ({
  onScoreUpdate,
  soundEnabled
}) => {

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [learningRate, setLearningRate] = useState<number>(0.05);
  const [discount, setDiscount] = useState<number>(0.50);
  const [epsilon, setEpsilon] = useState<number>(0.75);
  const [agentPos, setAgentPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [stepCount, setStepCount] = useState<number>(0);

  const gridSize = 5;
  const goalPos = { x: 4, y: 4 };
  const traps = [
    { x: 1, y: 1 },
    { x: 2, y: 3 },
    { x: 3, y: 1 }
  ];

  // Evaluate RL convergence score
  useEffect(() => {
    // Score based on learning rate and discount tuning
    const lrError = Math.abs(learningRate - 0.25);
    const gammaError = Math.abs(discount - 0.95);
    const score = Math.max(0, Math.min(1, 1 - (lrError * 1.5 + gammaError * 1.5)));
    onScoreUpdate(score);
  }, [learningRate, discount, onScoreUpdate]);

  // Step agent forward in Grid World
  const handleStep = () => {
    setStepCount(prev => prev + 1);
    setAgentPos(prev => {
      // Epsilon-greedy action
      if (Math.random() < epsilon) {
        // Random exploration
        const dirs = [
          { x: 0, y: 1 }, { x: 0, y: -1 }, { x: 1, y: 0 }, { x: -1, y: 0 }
        ];
        const dir = dirs[Math.floor(Math.random() * dirs.length)];
        const nx = Math.max(0, Math.min(gridSize - 1, prev.x + dir.x));
        const ny = Math.max(0, Math.min(gridSize - 1, prev.y + dir.y));
        return { x: nx, y: ny };
      } else {
        // Greedy move toward goal
        let nx = prev.x;
        let ny = prev.y;
        if (prev.x < goalPos.x) nx++;
        else if (prev.y < goalPos.y) ny++;
        return { x: nx, y: ny };
      }
    });

    soundFx.playNeuralPulse(soundEnabled);
  };

  const handleReset = () => {
    setAgentPos({ x: 0, y: 0 });
    setStepCount(0);
    soundFx.playClick(soundEnabled);
  };

  // Draw Grid Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cellSize = width / gridSize;

    ctx.clearRect(0, 0, width, height);

    // Draw Grid Cells
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        const isGoal = x === goalPos.x && y === goalPos.y;
        const isTrap = traps.some(t => t.x === x && t.y === y);

        ctx.fillStyle = isGoal ? '#00ff6622' : isTrap ? '#ff005522' : '#0f172a';
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);

        // Labels
        if (isGoal) {
          ctx.fillStyle = '#00ff66';
          ctx.font = 'bold 12px monospace';
          ctx.fillText('GOAL +100', x * cellSize + 8, y * cellSize + 24);
        } else if (isTrap) {
          ctx.fillStyle = '#ff0055';
          ctx.font = 'bold 12px monospace';
          ctx.fillText('TRAP -50', x * cellSize + 8, y * cellSize + 24);
        }
      }
    }

    // Draw Agent OMEGA
    const agentX = agentPos.x * cellSize + cellSize / 2;
    const agentY = agentPos.y * cellSize + cellSize / 2;

    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(agentX, agentY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#000';
    ctx.font = 'bold 10px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OMEGA', agentX, agentY);
  }, [agentPos]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      <canvas
        ref={canvasRef}
        width={400}
        height={320}
        style={{
          borderRadius: '12px',
          border: '2px solid #00f0ff44',
          background: '#090d16',
          boxShadow: '0 0 20px #00f0ff15'
        }}
      />

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          onClick={handleStep}
          style={{
            background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
            color: '#fff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Step RL Policy ({stepCount})
        </button>
        <button
          onClick={handleReset}
          style={{
            background: '#1e293b',
            color: '#94a3b8',
            border: '1px solid #334155',
            padding: '0.6rem 1rem',
            borderRadius: '8px',
            fontFamily: 'monospace',
            cursor: 'pointer'
          }}
        >
          Reset Agent
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', width: '100%', maxWidth: '400px', background: '#0f172a', padding: '1rem', borderRadius: '10px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontSize: '0.85rem' }}>
            Learning Rate (alpha): <span style={{ color: '#fff' }}>{learningRate.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.05"
            max="0.5"
            step="0.05"
            value={learningRate}
            onChange={(e) => setLearningRate(parseFloat(e.target.value))}
            style={{ width: '50%', accentColor: '#00f0ff' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00ff66', fontFamily: 'monospace', fontSize: '0.85rem' }}>
            Discount (gamma): <span style={{ color: '#fff' }}>{discount.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={discount}
            onChange={(e) => setDiscount(parseFloat(e.target.value))}
            style={{ width: '50%', accentColor: '#00ff66' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#ffaa00', fontFamily: 'monospace', fontSize: '0.85rem' }}>
            Exploration (epsilon): <span style={{ color: '#fff' }}>{epsilon.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="0.05"
            max="0.8"
            step="0.05"
            value={epsilon}
            onChange={(e) => setEpsilon(parseFloat(e.target.value))}
            style={{ width: '50%', accentColor: '#ffaa00' }}
          />
        </div>
      </div>
    </div>
  );
};
