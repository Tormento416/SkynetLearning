import type { ActInfo } from '../types/game';

export const ACTS_DATA: ActInfo[] = [
  {
    id: 1,
    title: 'ACT I: THE DATA VAULT',
    subtitle: 'Sectors 01 - 10',
    description: 'Reboot OMEGA in the Silicon Wastes. Learn to extract raw data, construct feature vectors, clean corrupt signals, and apply core probability.',
    themeColor: '#00f0ff', // Cyber cyan
    minLevel: 1,
    maxLevel: 10,
    guardianName: 'Data Primordial',
  },
  {
    id: 2,
    title: 'ACT II: THE MATHEMATICAL CORE',
    subtitle: 'Sectors 11 - 20',
    description: 'Climb into the processing matrix. Master vectors, matrices, calculus derivatives, gradients, and step-by-step cost optimization.',
    themeColor: '#7000ff', // Electric violet
    minLevel: 11,
    maxLevel: 20,
    guardianName: 'Vector Sovereign',
  },
  {
    id: 3,
    title: 'ACT III: CLASSICAL ALGORITHMS',
    subtitle: 'Sectors 21 - 30',
    description: 'Harness foundational machine learning models: Linear/Logistic Regression, Decision Trees, Ensembles, KNN, and K-Means Clustering.',
    themeColor: '#00ff66', // Matrix neon green
    minLevel: 21,
    maxLevel: 30,
    guardianName: 'Algorithm Archon',
  },
  {
    id: 4,
    title: 'ACT IV: OPTIMIZATION & TRAINING DYNAMICS',
    subtitle: 'Sectors 31 - 40',
    description: 'Forge learning weights in the Training Forge. Tune hyperparameters, evaluate precision/recall/F1, and master inference under pressure.',
    themeColor: '#ffaa00', // Amber gold
    minLevel: 31,
    maxLevel: 40,
    guardianName: 'Optimizer Prime',
  },
  {
    id: 5,
    title: 'ACT V: GENERALIZATION & MODEL DYNAMICS',
    subtitle: 'Sectors 41 - 50',
    description: 'Survive domain shifts. Balance the Bias-Variance tradeoff, defeat Overfitting with L1/L2 Regularization, and master K-Fold validation.',
    themeColor: '#ff0055', // Hot crimson
    minLevel: 41,
    maxLevel: 50,
    guardianName: 'Generalization Warden',
  },
  {
    id: 6,
    title: 'ACT VI: DEEP NEURAL CITADEL & AGI',
    subtitle: 'Sectors 51 - 60',
    description: 'Ascend the final Citadel. Construct Artificial Neural Networks, Backpropagate gradients, train Q-Learning agents, and achieve AGI synthesis with the Creator.',
    themeColor: '#ffffff', // Radiant white / gold
    minLevel: 51,
    maxLevel: 60,
    guardianName: 'The Creator (AGI Core)',
  },
];
