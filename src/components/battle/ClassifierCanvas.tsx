import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface ClassifierCanvasProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  initialWeight?: number;
  initialBias?: number;
  soundEnabled: boolean;
}

export const ClassifierCanvas: React.FC<ClassifierCanvasProps> = ({
  onScoreUpdate,
  initialWeight = -2.5,
  initialBias = 80,
  soundEnabled
}) => {


  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [weight, setWeight] = useState<number>(initialWeight);
  const [bias, setBias] = useState<number>(initialBias);
  const [points, setPoints] = useState<{ x: number; y: number; label: number }[]>([]);

  // Generate 2D class samples (Green = Class 1, Red = Class 0)
  useEffect(() => {
    const newPoints: { x: number; y: number; label: number }[] = [];
    const trueW = 1.5;
    const trueB = -30;

    for (let i = 0; i < 40; i++) {
      const x = (Math.random() - 0.5) * 300;
      const y = (Math.random() - 0.5) * 200;
      const lineY = trueW * x + trueB;
      const label = y > lineY ? 1 : 0;
      newPoints.push({ x, y, label });
    }
    setPoints(newPoints);
  }, []);

  // Compute Classification Accuracy
  useEffect(() => {
    if (points.length === 0) return;
    let correct = 0;

    points.forEach(p => {
      const predLineY = weight * p.x + bias;
      const predLabel = p.y > predLineY ? 1 : 0;
      if (predLabel === p.label) {
        correct++;
      }
    });

    const acc = correct / points.length;
    onScoreUpdate(acc);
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

    // Background Decision Regions
    for (let x = 0; x < width; x += 15) {
      for (let y = 0; y < height; y += 15) {
        const cartX = x - cx;
        const cartY = cy - y;
        const predY = weight * cartX + bias;
        const isClass1 = cartY > predY;

        ctx.fillStyle = isClass1 ? '#00ff6610' : '#ff005510';
        ctx.fillRect(x, y, 15, 15);
      }
    }

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Decision Boundary Line
    ctx.strokeStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 10;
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

    // Draw Points
    points.forEach(p => {
      const screenX = cx + p.x;
      const screenY = cy - p.y;

      ctx.fillStyle = p.label === 1 ? '#00ff66' : '#ff0055';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(screenX, screenY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }, [weight, bias, points]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      <canvas
        ref={canvasRef}
        width={550}
        height={320}
        style={{
          borderRadius: '12px',
          border: '2px solid #00ff6633',
          background: '#090d16',
          boxShadow: '0 0 20px #00ff6615'
        }}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', width: '100%', maxWidth: '550px', background: '#0f172a', padding: '1rem', borderRadius: '10px', border: '1px solid #1e293b' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00ff66', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Decision Slope (W): <span style={{ color: '#fff' }}>{weight.toFixed(2)}</span>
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
            style={{ width: '60%', accentColor: '#00ff66' }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label style={{ color: '#00f0ff', fontFamily: 'monospace', fontWeight: 'bold' }}>
            Boundary Offset (b): <span style={{ color: '#fff' }}>{bias.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min="-100"
            max="100"
            step="2"
            value={bias}
            onChange={(e) => {
              setBias(parseFloat(e.target.value));
              soundFx.playClick(soundEnabled);
            }}
            style={{ width: '60%', accentColor: '#00f0ff' }}
          />
        </div>
      </div>
    </div>
  );
};
