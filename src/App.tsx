import React, { useState, useEffect } from 'react';
import type { PlayerState, ActId } from './types/game';
import { LEVELS_DATA } from './data/levelsData';
import { Header } from './components/Header';
import { LevelSelector } from './components/LevelSelector';
import { BattleEngine } from './components/battle/BattleEngine';
import { WorldCanvas } from './components/world/WorldCanvas';
import { LandingPage } from './components/LandingPage';
import { DialogueModal } from './components/DialogueModal';
import { CodexModal } from './components/CodexModal';
import { SandboxModal } from './components/SandboxModal';
import { CharacterSheet } from './components/CharacterSheet';
import { saveProgressToSupabase, type UserSession } from './services/supabase';


const INITIAL_PLAYER_STATE: PlayerState = {
  currentLevel: 1,
  completedLevels: [],
  exp: 0,
  level: 1,
  shards: 50,
  upgrades: {
    tensorCores: 0,
    gradientSmoothers: 0,
    hyperparameterBoost: 0,
    neuralBandwidth: 0
  },
  soundEnabled: true
};

export const App: React.FC = () => {
  // Load initial state from localStorage if available
  const [playerState, setPlayerState] = useState<PlayerState>(() => {
    const saved = localStorage.getItem('SYNAPSE_128BIT_SAVE');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse save state', e);
      }
    }
    return INITIAL_PLAYER_STATE;
  });

  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [viewMode, setViewMode] = useState<'landing' | 'world' | 'map' | 'battle'>('landing');
  const [activeActId, setActiveActId] = useState<ActId>(1);
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [showDialogueBefore, setShowDialogueBefore] = useState<boolean>(false);
  const [showDialogueAfter, setShowDialogueAfter] = useState<boolean>(false);


  // Modals state
  const [showCodex, setShowCodex] = useState<boolean>(false);
  const [codexInitialTopic, setCodexInitialTopic] = useState<string | undefined>(undefined);
  const [showSandbox, setShowSandbox] = useState<boolean>(false);
  const [showUpgrades, setShowUpgrades] = useState<boolean>(false);

  // Auto-save player state on change & sync to Supabase if logged in
  useEffect(() => {
    localStorage.setItem('SYNAPSE_128BIT_SAVE', JSON.stringify(playerState));
    if (userSession) {
      saveProgressToSupabase({
        ...userSession,
        playerState
      });
    }
  }, [playerState, userSession]);

  const handleStartGame = (session: UserSession | null, state: PlayerState) => {
    setUserSession(session);
    setPlayerState(state);
    setViewMode('world');
  };

  const handleSignOut = () => {
    setUserSession(null);
    setViewMode('landing');
  };


  const activeLevelData = LEVELS_DATA.find(l => l.id === selectedLevelId) || LEVELS_DATA[0];

  // Select level to play
  const handleSelectLevel = (levelId: number) => {
    setSelectedLevelId(levelId);
    const targetLvl = LEVELS_DATA.find(l => l.id === levelId);
    if (targetLvl) {
      setActiveActId(targetLvl.actId);
      if (targetLvl.dialogueBefore && targetLvl.dialogueBefore.length > 0) {
        setShowDialogueBefore(true);
      } else {
        setViewMode('battle');
      }
    }
  };


  // Complete level handler
  const handleLevelComplete = (levelId: number, rewardExp: number, rewardShards: number) => {
    setPlayerState(prev => {
      const isAlreadyCompleted = prev.completedLevels.includes(levelId);
      const newCompleted = isAlreadyCompleted ? prev.completedLevels : [...prev.completedLevels, levelId];
      const nextUnlockedLvl = Math.max(prev.currentLevel, levelId + 1);

      // Boost calculation from upgrades
      const shardMultiplier = 1 + prev.upgrades.hyperparameterBoost * 0.15;
      const gainedShards = isAlreadyCompleted ? 5 : Math.round(rewardShards * shardMultiplier);
      const gainedExp = isAlreadyCompleted ? 10 : rewardExp;

      const totalExp = prev.exp + gainedExp;
      const calculatedLevel = Math.floor(totalExp / 150) + 1;

      return {
        ...prev,
        completedLevels: newCompleted,
        currentLevel: Math.min(60, nextUnlockedLvl),
        exp: totalExp,
        level: calculatedLevel,
        shards: prev.shards + gainedShards
      };
    });

    if (activeLevelData.dialogueAfter && activeLevelData.dialogueAfter.length > 0) {
      setShowDialogueAfter(true);
    }
  };

  // Proceed to next level
  const handleNextLevel = () => {
    if (selectedLevelId < 60) {
      handleSelectLevel(selectedLevelId + 1);
    } else {
      setViewMode('map');
    }
  };

  // Upgrades purchase
  const handleUpgrade = (key: keyof PlayerState['upgrades'], cost: number) => {
    setPlayerState(prev => ({
      ...prev,
      shards: prev.shards - cost,
      upgrades: {
        ...prev.upgrades,
        [key]: prev.upgrades[key] + 1
      }
    }));
  };

  // Reset campaign
  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all 128-Bit campaign progress?')) {
      localStorage.removeItem('SYNAPSE_128BIT_SAVE');
      setPlayerState(INITIAL_PLAYER_STATE);
      setViewMode('map');
      setSelectedLevelId(1);
    }
  };

  const handleCollectShard = (amount: number) => {
    setPlayerState(prev => ({
      ...prev,
      shards: prev.shards + amount
    }));
  };

  const handleOpenCodexTopic = (topicId?: string) => {
    setCodexInitialTopic(topicId);
    setShowCodex(true);
  };

  if (viewMode === 'landing') {
    return (
      <LandingPage
        initialState={playerState}
        onStartGame={handleStartGame}
        soundEnabled={playerState.soundEnabled}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-dark)' }}>
      {/* Header Bar */}
      <Header
        playerState={playerState}
        userSession={userSession}
        onToggleSound={() => setPlayerState(prev => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
        onOpenCodex={() => handleOpenCodexTopic()}
        onOpenSandbox={() => setShowSandbox(true)}
        onOpenUpgrades={() => setShowUpgrades(true)}
        onOpenWorld={() => setViewMode('world')}
        onOpenMap={() => setViewMode('map')}
        onSignOut={handleSignOut}
        onResetProgress={handleResetProgress}
      />

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '2rem 1.5rem', display: 'flex', justifyContent: 'center' }}>
        {viewMode === 'world' ? (
          <WorldCanvas
            playerState={playerState}
            activeActId={activeActId}
            onSelectLevel={handleSelectLevel}
            onCollectShard={handleCollectShard}
          />
        ) : viewMode === 'map' ? (
          <LevelSelector
            playerState={playerState}
            onSelectLevel={handleSelectLevel}
          />
        ) : (
          <BattleEngine
            level={activeLevelData}
            playerState={playerState}
            onLevelComplete={handleLevelComplete}
            onNextLevel={handleNextLevel}
            onOpenCodex={handleOpenCodexTopic}
          />
        )}
      </main>



      {/* Narrative Dialogues */}
      {showDialogueBefore && (
        <DialogueModal
          dialogue={activeLevelData.dialogueBefore}
          soundEnabled={playerState.soundEnabled}
          onComplete={() => {
            setShowDialogueBefore(false);
            setViewMode('battle');
          }}
        />
      )}

      {showDialogueAfter && (
        <DialogueModal
          dialogue={activeLevelData.dialogueAfter}
          soundEnabled={playerState.soundEnabled}
          onComplete={() => {
            setShowDialogueAfter(false);
          }}
        />
      )}

      {/* Modals */}
      {showCodex && (
        <CodexModal
          initialTopicId={codexInitialTopic}
          soundEnabled={playerState.soundEnabled}
          onClose={() => setShowCodex(false)}
        />
      )}

      {showSandbox && (
        <SandboxModal
          soundEnabled={playerState.soundEnabled}
          onClose={() => setShowSandbox(false)}
        />
      )}

      {showUpgrades && (
        <CharacterSheet
          playerState={playerState}
          onUpgrade={handleUpgrade}
          onClose={() => setShowUpgrades(false)}
        />
      )}
    </div>
  );
};

export default App;

