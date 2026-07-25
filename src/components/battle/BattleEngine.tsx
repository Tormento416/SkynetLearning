import React, { useState, useEffect, useRef } from 'react';
import type { LevelData, PlayerState } from '../../types/game';
import { LineFittingCanvas } from './LineFittingCanvas';
import { ClassifierCanvas } from './ClassifierCanvas';
import { ClusteringCanvas } from './ClusteringCanvas';
import { NeuralNetCanvas } from './NeuralNetCanvas';
import { ReinforcementGrid } from './ReinforcementGrid';
import { OptimizationSlider } from './OptimizationSlider';
import { soundFx } from '../../audio/soundEffects';
import { drawPolyOmega, drawPolyArchon, drawPolySentinel } from '../../graphics/polyCharacters';
import { Zap, CheckCircle2, ChevronRight, BookOpen } from 'lucide-react';


interface BattleEngineProps {
  level: LevelData;
  playerState: PlayerState;
  onLevelComplete: (levelId: number, exp: number, shards: number) => void;
  onNextLevel: () => void;
  onOpenCodex: (topicId: string) => void;
}

export const BattleEngine: React.FC<BattleEngineProps> = ({
  level,
  playerState,
  onLevelComplete,
  onNextLevel,
  onOpenCodex
}) => {
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [showTheory, setShowTheory] = useState<boolean>(false);

  // Combat animation canvas ref
  const combatCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [animFrame, setAnimFrame] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => setAnimFrame(p => p + 1), 50);
    return () => clearInterval(interval);
  }, []);

  // Draw 128-Bit Poly Character Combat Arena
  useEffect(() => {
    const canvas = combatCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Draw Left: OMEGA
    drawPolyOmega(ctx, 120, 75, 'right', animFrame, 1.2);

    // Draw Right: Enemy Boss / Sentinel
    if (level.id % 10 === 0) {
      drawPolyArchon(ctx, width - 120, 75, level.actId, animFrame, 1.3);
    } else {
      drawPolySentinel(ctx, width - 120, 75, animFrame, 1.2);
    }

    // Energy Laser Beam when tuning parameters
    ctx.strokeStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 15;
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(150, 75);
    ctx.lineTo(width - 150, 75);
    ctx.stroke();
    ctx.shadowBlur = 0;

  }, [animFrame, level]);


  // Apply player upgrades bonus to score
  const tensorBonus = playerState.upgrades.tensorCores * 0.03;
  const effectiveScore = Math.min(1.0, currentScore + tensorBonus);
  const targetRequired = level.puzzle.targetScore;
  const isVictory = effectiveScore >= targetRequired;

  const handleExecuteOptimization = () => {
    if (isVictory) {
      soundFx.playSuccess(playerState.soundEnabled);
      setIsCompleted(true);
      onLevelComplete(level.id, level.rewardExp, level.rewardShards);
    } else {
      soundFx.playLaser(playerState.soundEnabled);
    }
  };

  const renderPuzzleCanvas = () => {
    switch (level.puzzle.type) {
      case 'line_fitting':
      case 'data_cleaning':
        return (
          <LineFittingCanvas
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            initialWeight={level.puzzle.initialParams?.weight}
            initialBias={level.puzzle.initialParams?.bias}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'classifier':
        return (
          <ClassifierCanvas
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            initialWeight={level.puzzle.initialParams?.weight}
            initialBias={level.puzzle.initialParams?.bias}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'clustering':
        return (
          <ClusteringCanvas
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            numClusters={level.puzzle.initialParams?.numClusters}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'neural_net':
        return (
          <NeuralNetCanvas
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            numLayers={level.puzzle.initialParams?.numLayers}
            hiddenNodes={level.puzzle.initialParams?.hiddenNodes}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'reinforcement':
        return (
          <ReinforcementGrid
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'hyperparameter':
        return (
          <OptimizationSlider
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            soundEnabled={playerState.soundEnabled}
          />
        );

      case 'confusion_matrix':
        return (
          <OptimizationSlider
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            isConfusionMatrix={true}
            soundEnabled={playerState.soundEnabled}
          />
        );

      default:
        return (
          <LineFittingCanvas
            onScoreUpdate={setCurrentScore}
            targetScore={level.puzzle.targetScore}
            soundEnabled={playerState.soundEnabled}
          />
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid #1e293b' }}>
        <div>
          <span style={{ color: '#00f0ff', fontFamily: 'monospace', fontSize: '0.85rem', fontWeight: 'bold' }}>
            SECTOR {level.id < 10 ? `0${level.id}` : level.id} // TOPIC: {level.topic.toUpperCase()}
          </span>
          <h2 style={{ margin: '0.2rem 0 0 0', color: '#fff', fontSize: '1.5rem' }}>{level.title}</h2>
        </div>

        <button
          onClick={() => { setShowTheory(!showTheory); soundFx.playClick(playerState.soundEnabled); }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#1e293b',
            color: '#00f0ff',
            border: '1px solid #00f0ff',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          <BookOpen size={18} />
          {showTheory ? 'Hide Theory' : 'View Theory & Formulas'}
        </button>
      </div>

      {/* Theory modal dropdown */}
      {showTheory && (
        <div style={{ background: '#090d16', padding: '1.5rem', borderRadius: '12px', border: '1px solid #00f0ff44', boxShadow: '0 0 20px #00f0ff15' }}>
          <h3 style={{ color: '#00f0ff', marginTop: 0, fontFamily: 'monospace' }}>Theory: {level.topic}</h3>
          <p style={{ color: '#cbd5e1', lineHeight: '1.6' }}>{level.theory.summary}</p>

          <h4 style={{ color: '#00ff66', fontFamily: 'monospace' }}>Key Learning Points:</h4>
          <ul style={{ color: '#94a3b8', paddingLeft: '1.2rem', lineHeight: '1.5' }}>
            {level.theory.keyPoints.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          {level.theory.formula && (
            <div style={{ background: '#1e293b', padding: '0.8rem 1rem', borderRadius: '8px', borderLeft: '4px solid #7000ff', color: '#fff', fontFamily: 'monospace', margin: '1rem 0' }}>
              Formula: {level.theory.formula}
            </div>
          )}
        </div>
      )}

      {/* Main Puzzle & Canvas Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
        {/* Left: Puzzle View */}
        <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          {/* 128-Bit Poly Character Combat Arena */}
          <canvas
            ref={combatCanvasRef}
            width={550}
            height={130}
            style={{
              borderRadius: '10px',
              border: '1px solid #00f0ff33',
              background: '#090d16',
              boxShadow: '0 0 15px #00f0ff15'
            }}
          />

          <div style={{ background: '#1e293b', padding: '0.8rem 1.2rem', borderRadius: '8px', color: '#cbd5e1', fontSize: '0.95rem', width: '100%', textAlign: 'center', borderLeft: '4px solid #00f0ff' }}>

            ⚡ <strong>Directive:</strong> {level.puzzle.instruction}
          </div>

          {renderPuzzleCanvas()}
        </div>

        {/* Right: Accuracy Meter & Optimization Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {/* Score Card */}
          <div style={{ background: '#0f172a', padding: '1.5rem', borderRadius: '12px', border: '1px solid #1e293b', textAlign: 'center' }}>
            <span style={{ color: '#94a3b8', fontFamily: 'monospace', fontSize: '0.85rem' }}>MODEL CONVERGENCE SCORE</span>

            <div style={{ margin: '1rem 0' }}>
              <div style={{ fontSize: '2.8rem', fontWeight: 'bold', color: isVictory ? '#00ff66' : '#ff0055', fontFamily: 'monospace' }}>
                {(effectiveScore * 100).toFixed(1)}%
              </div>
              <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Target Required: {(targetRequired * 100).toFixed(0)}%</span>
            </div>

            {/* Progress Bar */}
            <div style={{ width: '100%', height: '10px', background: '#1e293b', borderRadius: '5px', overflow: 'hidden', margin: '0.5rem 0 1rem 0' }}>
              <div
                style={{
                  width: `${effectiveScore * 100}%`,
                  height: '100%',
                  background: isVictory ? 'linear-gradient(90deg, #00ff66, #00f0ff)' : 'linear-gradient(90deg, #ff0055, #ffaa00)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>

            {tensorBonus > 0 && (
              <span style={{ color: '#00f0ff', fontSize: '0.75rem', fontFamily: 'monospace' }}>
                +{(tensorBonus * 100).toFixed(1)}% Tensor Cores Boost Active
              </span>
            )}
          </div>

          {/* Action Button */}
          {!isCompleted ? (
            <button
              onClick={handleExecuteOptimization}
              style={{
                width: '100%',
                padding: '1.2rem',
                background: isVictory ? 'linear-gradient(135deg, #00ff66, #00f0ff)' : 'linear-gradient(135deg, #ff0055, #7000ff)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontFamily: 'monospace',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: isVictory ? '0 0 25px #00ff6644' : '0 0 15px #ff005522',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem'
              }}
            >
              {isVictory ? <CheckCircle2 size={22} /> : <Zap size={22} />}
              {isVictory ? 'COMPILE & CONVERGE' : 'OPTIMIZE PARAMS'}
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ background: '#00ff6615', border: '1px solid #00ff66', padding: '1rem', borderRadius: '12px', color: '#00ff66', textAlign: 'center', fontFamily: 'monospace', fontWeight: 'bold' }}>
                🎉 SECTOR CONVERGED! +{level.rewardExp} EXP | +{level.rewardShards} SHARDS
              </div>

              <button
                onClick={onNextLevel}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #00f0ff, #7000ff)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontFamily: 'monospace',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                PROCEED TO NEXT SECTOR <ChevronRight size={20} />
              </button>
            </div>
          )}

          {/* Quick Codex reference */}
          <button
            onClick={() => onOpenCodex(level.topic.toLowerCase().replace(/[^a-z0-9]/g, '_'))}
            style={{
              background: '#090d16',
              color: '#94a3b8',
              border: '1px solid #1e293b',
              padding: '0.8rem',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              cursor: 'pointer'
            }}
          >
            📖 Search Codex for "{level.topic}"
          </button>
        </div>
      </div>
    </div>
  );
};
