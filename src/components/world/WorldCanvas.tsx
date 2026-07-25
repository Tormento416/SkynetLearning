import React, { useState, useEffect, useRef } from 'react';
import type { PlayerState, ActId } from '../../types/game';
import type { Direction, Vector2D, MapObject, PatrolSentinel } from '../../types/world';
import { drawPolyOmega, drawPolySentinel, drawPolyDrone, drawPolyArchon } from '../../graphics/polyCharacters';
import { LEVELS_DATA } from '../../data/levelsData';
import { soundFx } from '../../audio/soundEffects';
import { Key } from 'lucide-react';


interface WorldCanvasProps {
  playerState: PlayerState;
  activeActId: ActId;
  onSelectLevel: (levelId: number) => void;
  onCollectShard: (shards: number) => void;
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  playerState,
  activeActId,
  onSelectLevel,
  onCollectShard
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Player Position & Movement state
  const [playerPos, setPlayerPos] = useState<Vector2D>({ x: 200, y: 300 });
  const [playerDir, setPlayerDir] = useState<Direction>('down');
  const [isMoving, setIsMoving] = useState<boolean>(false);
  const [animFrame, setAnimFrame] = useState<number>(0);

  // Nearby interactable object
  const [nearbyObject, setNearbyObject] = useState<MapObject | null>(null);

  // Map objects for current Act
  const [mapObjects, setMapObjects] = useState<MapObject[]>([]);
  const [sentinels, setSentinels] = useState<PatrolSentinel[]>([]);

  // Generate Map objects for selected Act
  useEffect(() => {
    const actLevels = LEVELS_DATA.filter(l => l.actId === activeActId);
    const objects: MapObject[] = [];

    // Layout 10 level terminals along a winding path
    actLevels.forEach((lvl, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const x = 180 + col * 180;
      const y = 160 + row * 220;

      objects.push({
        id: `terminal_${lvl.id}`,
        type: 'terminal',
        pos: { x, y },
        size: { x: 36, y: 36 },
        levelId: lvl.id,
        label: `Sector ${lvl.id < 10 ? `0${lvl.id}` : lvl.id}`
      });
    });

    // Add 4 Data Caches
    for (let i = 0; i < 4; i++) {
      objects.push({
        id: `cache_${activeActId}_${i}`,
        type: 'cache',
        pos: { x: 120 + i * 220, y: 260 + (i % 2) * 120 },
        size: { x: 24, y: 24 },
        isCollected: false
      });
    }

    setMapObjects(objects);

    // Add Patrolling Sentinels
    setSentinels([
      {
        id: `sentinel_1`,
        pos: { x: 300, y: 200 },
        startPos: { x: 200, y: 200 },
        endPos: { x: 600, y: 200 },
        speed: 1.5,
        direction: 1,
        levelId: actLevels[0]?.id || 1
      },
      {
        id: `sentinel_2`,
        pos: { x: 500, y: 400 },
        startPos: { x: 500, y: 300 },
        endPos: { x: 500, y: 500 },
        speed: 2.0,
        direction: 1,
        levelId: actLevels[5]?.id || 6
      }
    ]);

    setPlayerPos({ x: 120, y: 160 });
  }, [activeActId]);

  // Keyboard Movement Listener
  const keysPressed = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;

      // Interaction key (E or Space)
      if ((e.key.toLowerCase() === 'e' || e.key === ' ') && nearbyObject) {
        if (nearbyObject.type === 'terminal' && nearbyObject.levelId) {
          if (nearbyObject.levelId <= playerState.currentLevel) {
            onSelectLevel(nearbyObject.levelId);
          }
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [nearbyObject, playerState.currentLevel, onSelectLevel]);

  // Game Loop: Update player position & sentinels
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimFrame(prev => prev + 1);

      // Handle Player Movement
      let dx = 0;
      let dy = 0;
      const speed = 4.5;

      if (keysPressed.current['w'] || keysPressed.current['arrowup']) { dy -= speed; setPlayerDir('up'); }
      if (keysPressed.current['s'] || keysPressed.current['arrowdown']) { dy += speed; setPlayerDir('down'); }
      if (keysPressed.current['a'] || keysPressed.current['arrowleft']) { dx -= speed; setPlayerDir('left'); }
      if (keysPressed.current['d'] || keysPressed.current['arrowright']) { dx += speed; setPlayerDir('right'); }

      const moving = dx !== 0 || dy !== 0;
      setIsMoving(moving);

      if (moving) {
        setPlayerPos(prev => {
          const nx = Math.max(40, Math.min(1050, prev.x + dx));
          const ny = Math.max(40, Math.min(600, prev.y + dy));
          return { x: nx, y: ny };
        });
      }

      // Update Sentinels position
      setSentinels(prev => prev.map(s => {
        let newX = s.pos.x + s.speed * s.direction;
        let newDir = s.direction;

        if (newX >= s.endPos.x) {
          newX = s.endPos.x;
          newDir = -1;
        } else if (newX <= s.startPos.x) {
          newX = s.startPos.x;
          newDir = 1;
        }

        return { ...s, pos: { ...s.pos, x: newX }, direction: newDir };
      }));

    }, 1000 / 60);

    return () => clearInterval(interval);
  }, []);

  // Check Proximity to Map Objects & Sentinels
  useEffect(() => {
    let closest: MapObject | null = null;
    let minDistance = 50; // Interaction threshold

    mapObjects.forEach(obj => {
      if (obj.isCollected) return;
      const dist = Math.sqrt(Math.pow(playerPos.x - obj.pos.x, 2) + Math.pow(playerPos.y - obj.pos.y, 2));
      if (dist < minDistance) {
        minDistance = dist;
        closest = obj;
      }
    });

    setNearbyObject(closest);

    // Auto-collect Data Caches
    if (closest && (closest as MapObject).type === 'cache' && !(closest as MapObject).isCollected) {
      (closest as MapObject).isCollected = true;
      soundFx.playSuccess(playerState.soundEnabled);
      onCollectShard(25);
    }
  }, [playerPos, mapObjects, playerState.soundEnabled, onCollectShard]);

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // 128-Bit Grid Floor Pattern
    const actColors = ['#00f0ff', '#7000ff', '#00ff66', '#ffaa00', '#ff0055', '#ffffff'];
    const actColor = actColors[(activeActId - 1) % actColors.length];

    ctx.strokeStyle = `${actColor}15`;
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

    // Draw Connecting Data Circuits between Terminals
    const actLevels = LEVELS_DATA.filter(l => l.actId === activeActId);
    for (let i = 0; i < actLevels.length - 1; i++) {
      const obj1 = mapObjects.find(o => o.levelId === actLevels[i].id);
      const obj2 = mapObjects.find(o => o.levelId === actLevels[i + 1].id);
      if (obj1 && obj2) {
        ctx.strokeStyle = actLevels[i].id < playerState.currentLevel ? '#00ff6666' : '#1e293b';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(obj1.pos.x, obj1.pos.y);
        ctx.lineTo(obj2.pos.x, obj2.pos.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Draw Map Objects
    mapObjects.forEach(obj => {
      if (obj.isCollected) return;

      if (obj.type === 'terminal') {
        const isUnlocked = obj.levelId! <= playerState.currentLevel;
        const isCompleted = playerState.completedLevels.includes(obj.levelId!);

        // Poly Terminal Structure
        ctx.fillStyle = isCompleted ? '#090d16' : isUnlocked ? '#0f172a' : '#05080e';
        ctx.strokeStyle = isCompleted ? '#00ff66' : isUnlocked ? '#00f0ff' : '#334155';
        ctx.lineWidth = 2;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = isUnlocked ? 10 : 0;

        ctx.beginPath();
        ctx.moveTo(obj.pos.x, obj.pos.y - 18);
        ctx.lineTo(obj.pos.x + 18, obj.pos.y);
        ctx.lineTo(obj.pos.x, obj.pos.y + 18);
        ctx.lineTo(obj.pos.x - 18, obj.pos.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Label
        ctx.fillStyle = isUnlocked ? '#fff' : '#64748b';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(obj.label || '', obj.pos.x, obj.pos.y + 30);
      } else if (obj.type === 'cache') {
        // Floating Shard Cache
        drawPolyDrone(ctx, obj.pos.x, obj.pos.y, animFrame, 0.8);
      }
    });

    // Draw Patrolling Sentinels
    sentinels.forEach(s => {
      drawPolySentinel(ctx, s.pos.x, s.pos.y, animFrame, 1.0);
    });

    // Draw Act Boss Archon at the end of sector map
    const lastLvlObj = mapObjects[mapObjects.length - 1];
    if (lastLvlObj) {
      drawPolyArchon(ctx, lastLvlObj.pos.x + 100, lastLvlObj.pos.y, activeActId, animFrame, 1.2);
    }

    // Draw Player OMEGA
    drawPolyOmega(ctx, playerPos.x, playerPos.y, playerDir, isMoving ? animFrame : 0, 1.1);

  }, [playerPos, playerDir, isMoving, animFrame, mapObjects, sentinels, activeActId, playerState]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
      {/* Interaction Tooltip Prompt */}
      <div style={{
        minHeight: '36px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        background: nearbyObject ? '#00f0ff22' : '#0f172a',
        border: `1px solid ${nearbyObject ? '#00f0ff' : '#1e293b'}`,
        padding: '0.4rem 1.2rem',
        borderRadius: '20px',
        color: nearbyObject ? '#00f0ff' : '#64748b',
        fontFamily: 'monospace',
        fontSize: '0.85rem',
        boxShadow: nearbyObject ? '0 0 15px #00f0ff33' : 'none'
      }}>
        {nearbyObject ? (
          <>
            <Key size={16} /> <strong>[PRESS E / SPACE]</strong> to initiate {nearbyObject.label || 'Node'}
          </>
        ) : (
          'Use WASD or Arrow Keys to move OMEGA across Sector 0' + activeActId
        )}
      </div>

      {/* Top-Down Exploration Canvas */}
      <canvas
        ref={canvasRef}
        width={1100}
        height={620}
        style={{
          borderRadius: '16px',
          border: '2px solid rgba(0, 240, 255, 0.3)',
          background: '#090d16',
          boxShadow: '0 0 30px rgba(0, 240, 255, 0.15)'
        }}
      />
    </div>
  );
};
