import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../audio/soundEffects';

interface ClusteringCanvasProps {
  onScoreUpdate: (score: number) => void;
  targetScore: number;
  numClusters?: number;
  soundEnabled: boolean;
}

export const ClusteringCanvas: React.FC<ClusteringCanvasProps> = ({
  onScoreUpdate,
  soundEnabled
}) => {

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [points, setPoints] = useState<{ x: number; y: number; cluster: number }[]>([]);
  const [centroids, setCentroids] = useState<{ x: number; y: number }[]>([]);

  // Generate 3 natural clusters of points
  useEffect(() => {
    const newPoints: { x: number; y: number; cluster: number }[] = [];
    const trueCenters = [
      { x: -100, y: 60 },
      { x: 110, y: -50 },
      { x: -20, y: -70 }
    ];

    trueCenters.forEach((center, clusterIdx) => {
      for (let i = 0; i < 15; i++) {
        const x = center.x + (Math.random() - 0.5) * 60;
        const y = center.y + (Math.random() - 0.5) * 60;
        newPoints.push({ x, y, cluster: clusterIdx });
      }
    });

    setPoints(newPoints);

    // Initial uncalibrated positions for user centroids (far corners)
    setCentroids([
      { x: 200, y: 140 },
      { x: -180, y: -140 },
      { x: 180, y: -140 }
    ]);
  }, []);


  // Compute Inertia and score
  useEffect(() => {
    if (points.length === 0 || centroids.length === 0) return;

    let totalDistance = 0;
    points.forEach(p => {
      let minDistance = Infinity;
      centroids.forEach(c => {
        const dist = Math.sqrt(Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2));
        if (dist < minDistance) {
          minDistance = dist;
        }
      });
      totalDistance += minDistance;
    });

    const avgDist = totalDistance / points.length;
    // Map average distance to 0 - 1 score
    const maxAvgDist = 120;
    const score = Math.max(0, Math.min(1, 1 - avgDist / maxAvgDist));
    onScoreUpdate(score);
  }, [points, centroids, onScoreUpdate]);

  // Handle canvas click to move nearest centroid
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left - canvas.width / 2;
    const clickY = canvas.height / 2 - (e.clientY - rect.top);

    // Find nearest centroid to click
    let nearestIdx = 0;
    let minDist = Infinity;
    centroids.forEach((c, idx) => {
      const dist = Math.sqrt(Math.pow(c.x - clickX, 2) + Math.pow(c.y - clickY, 2));
      if (dist < minDist) {
        minDist = dist;
        nearestIdx = idx;
      }
    });

    const updatedCentroids = [...centroids];
    updatedCentroids[nearestIdx] = { x: clickX, y: clickY };
    setCentroids(updatedCentroids);
    soundFx.playClick(soundEnabled);
  };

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

    // Grid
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

    const clusterColors = ['#00f0ff', '#ff0055', '#00ff66', '#ffaa00'];

    // Draw Voronoi / Centroid Regions & lines to nearest centroid
    points.forEach(p => {
      let nearestIdx = 0;
      let minDist = Infinity;
      centroids.forEach((c, idx) => {
        const dist = Math.sqrt(Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2));
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });

      const pScreenX = cx + p.x;
      const pScreenY = cy - p.y;
      const cScreenX = cx + centroids[nearestIdx]?.x || cx;
      const cScreenY = cy - (centroids[nearestIdx]?.y || 0);

      // Line to centroid
      ctx.strokeStyle = `${clusterColors[nearestIdx % clusterColors.length]}44`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pScreenX, pScreenY);
      ctx.lineTo(cScreenX, cScreenY);
      ctx.stroke();

      // Point
      ctx.fillStyle = clusterColors[nearestIdx % clusterColors.length];
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(pScreenX, pScreenY, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Draw Centroids
    centroids.forEach((c, idx) => {
      const screenX = cx + c.x;
      const screenY = cy - c.y;

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = clusterColors[idx % clusterColors.length];
      ctx.lineWidth = 3;
      ctx.shadowColor = ctx.strokeStyle;
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.arc(screenX, screenY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#000000';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`K${idx + 1}`, screenX, screenY);
    });
  }, [points, centroids]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      <p style={{ color: '#00f0ff', fontSize: '0.9rem', margin: 0, fontFamily: 'monospace' }}>
        👉 Click anywhere on the canvas to move the nearest Centroid marker!
      </p>
      <canvas
        ref={canvasRef}
        width={550}
        height={320}
        onClick={handleCanvasClick}
        style={{
          borderRadius: '12px',
          border: '2px solid #7000ff33',
          background: '#090d16',
          cursor: 'crosshair',
          boxShadow: '0 0 20px #7000ff15'
        }}
      />
    </div>
  );
};
