export type ActId = 1 | 2 | 3 | 4 | 5 | 6;

export interface ActInfo {
  id: ActId;
  title: string;
  subtitle: string;
  description: string;
  themeColor: string;
  minLevel: number;
  maxLevel: number;
  guardianName: string;
}

export type PuzzleType = 
  | 'line_fitting'      // Linear regression / gradient descent
  | 'classifier'        // Logistic regression / decision boundary
  | 'clustering'        // K-Means centroids
  | 'neural_net'        // Perceptron / MLP network
  | 'reinforcement'     // Q-learning grid world
  | 'hyperparameter'    // Loss & metric tuning
  | 'data_cleaning'     // Feature scaling / filtering
  | 'confusion_matrix'; // Metric calculation

export interface DialogueLine {
  speaker: 'OMEGA' | 'CREATOR' | 'SYSTEM' | 'SENTINEL' | 'ARCHON';
  text: string;
  portrait?: string;
}

export interface LevelData {
  id: number;
  actId: ActId;
  title: string;
  topic: string;
  description: string;
  theory: {
    summary: string;
    keyPoints: string[];
    formula?: string;
  };
  dialogueBefore: DialogueLine[];
  dialogueAfter: DialogueLine[];
  puzzle: {
    type: PuzzleType;
    instruction: string;
    targetScore: number; // e.g. accuracy > 90%, loss < 0.05
    initialParams?: Record<string, any>;
  };
  rewardExp: number;
  rewardShards: number;
}

export interface PlayerState {
  currentLevel: number;
  completedLevels: number[];
  exp: number;
  level: number;
  shards: number; // Currency for upgrades
  upgrades: {
    tensorCores: number;        // Boosts puzzle accuracy
    gradientSmoothers: number;  // Gives hints & auto-aim
    hyperparameterBoost: number;// Increases score multipliers
    neuralBandwidth: number;    // Unlocks sandbox tools
  };
  soundEnabled: boolean;
}

export interface CodexTopic {
  id: string;
  title: string;
  actId: ActId;
  category: string;
  summary: string;
  explanation: string;
  formulas?: string[];
  keyTakeaways: string[];
}
