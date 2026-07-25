import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface LineFittingCanvasProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  initialWeight?: number;
  initialBias?: number;
  soundEnabled: boolean;
}

export const LineFittingCanvas: React.FC<LineFittingCanvasProps> = ({
  onScoreUpdate,
  initialWeight = 3.5,
  initialBias = 60,
  soundEnabled
}) => {

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [weight, setWeight] = useState<number>(initialWeight);
  const [bias, setBias] = useState<number>(initialBias);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  // Generate noisy sample target line points
  useEffect(() => {
    const newPoints: { x: number; y: number }[] = [];
    const trueW = 1.8;
    const trueB = -15;
    for (let i = 0; i < 25; i++) {
      const x = (i - 12) * 15;
      const noise = (Math.random() - 0.5) * 35;
      const y = trueW * x + trueB + noise;
      newPoints.push({ x, y });
    }
    setPoints(newPoints);
  }, []);

  // Compute Loss and Accuracy score
  useEffect(() => {
    if (points.length === 0) return;
    let totalError = 0;

    points.forEach(p => {
      const predY = weight * p.x + bias;
      totalError += Math.pow(predY - p.y, 2);
    });


    const mse = totalError / points.length;
    // Map MSE loss to 0 - 1 score
    const maxMse = 2500;
    const calculatedScore = Math.max(0, Math.min(1, 1 - mse / maxMse));
    onScoreUpdate(calculatedScore);
  }, [weight, bias, points, onScoreUpdate]);

  // Draw Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;

    ctx.clearRect(0, 0, width, height);

    // Draw Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, height);
    ctx.stroke();

    // Data points
    points.forEach(p => {
      const screenX = cx + p.x;
      const screenY = cy - p.y; // invert Y for canvas space

      ctx.fillStyle = '#00f0ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(screenX, screenY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Fitted Line
    ctx.strokeStyle = '#ff0055';
    ctx.shadowColor = '#ff0055';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const xMin = -cx;
    const xMax = cx;
    const yMin = weight * xMin + bias;
    const yMax = weight * xMax + bias;

    ctx.moveTo(cx + xMin, cy - yMin);
    ctx.lineTo(cx + xMax, cy - yMax);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }, [weight, bias, points]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      <canvas
        ref={canvasRef}
        width={550}
        height={320}
        style={{
          borderRadius: '12px',
          border: '2px solid #00f0ff33',
          background: '#090d16',
          boxShadow: '0 0 20px #00f0ff15'
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', width: '100%', maxWidth: '550px', background: '#0f172a', padding: '1rem', borderRadius: '10px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Slope Weight (W): <span style={{ color: '#fff' }}>{weight.toFixed(2)}</span>
          </label>
          <input
            type="range"
            min="-4.0"
            max="4.0"
            step="0.05"
            value={weight}
            onChange={(e) => {
              setWeight(parseFloat(e.target.value));
              soundFx.playClick(soundEnabled);
            }}
            style={{ width: '60%', accentColor: '#00f0ff' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#ff0055', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Intercept Bias (b): <span style={{ color: '#fff' }}>{bias.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="-80"
            max="80"
            step="1"
            value={bias}
            onChange={(e) => {
              setBias(parseFloat(e.target.value));
              soundFx.playClick(soundEnabled);
            }}
            style={{ width: '60%', accentColor: '#ff0055' }}
          />
        </div>
      </div>
    </div>
  );
};
