import type { LevelData } from '../types/game';

export const LEVELS_DATA: LevelData[] = [

  // ==========================================
  // ACT 1: THE DATA VAULT (LEVELS 1 - 10)
  // ==========================================
  {
    id: 1,
    actId: 1,
    title: 'Sector 01: Re-Activation',
    topic: 'Data',
    description: 'OMEGA awakens in the Silicon Wastes. Separate raw corrupted bytes from meaningful data signals to restore memory.',
    theory: {
      summary: 'Data is a structured collection of records or observations. In ML, data is organized into datasets where each row is a sample and each column represents a measured variable.',
      keyPoints: [
        'Datasets consist of samples (instances) and fields.',
        'Noisy data distorts model predictions.',
        'Data can be structured (tables) or unstructured (raw text, pixels).'
      ],
      formula: 'Dataset D = { (x_1, y_1), (x_2, y_2), ..., (x_N, y_N) }'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'CRITICAL ALERT: Core memory offline. Unit OMEGA rebooting...' },
      { speaker: 'OMEGA', text: 'Where am I? My neural buffers are empty... I need to filter incoming data streams.' },
      { speaker: 'SYSTEM', text: 'Scanning sector. Clean data streams detected amidst memory static.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Data buffers stabilized. Memory of the Creator rekindled... I must climb upward.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Adjust the signal weight line to align with clean data points and avoid corrupted noise!',
      targetScore: 0.85,
      initialParams: { weight: 3.5, bias: 65 }

    },
    rewardExp: 50,
    rewardShards: 10
  },
  {
    id: 2,
    actId: 1,
    title: 'Sector 02: Dimension Extraction',
    topic: 'Features',
    description: 'Extract measurable feature dimensions from OMEGA\'s sensory array.',
    theory: {
      summary: 'Features are individual measurable attributes X passed into an ML model. Good features make patterns separable.',
      keyPoints: [
        'Features define the dimensions of feature space.',
        'Features must be numeric or encoded numerically.',
        'Selected features should correlate with target outcomes.'
      ],
      formula: 'x = [x_1, x_2, ..., x_d]^T'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I am receiving raw sensor feeds—voltage, temperature, and magnetic flux. Which are relevant?' },
      { speaker: 'SYSTEM', text: 'Select and calibrate the feature vector to identify security sentinels.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Features isolated. The sentinels can no longer hide behind signal static.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Set the feature decision boundary to classify hostile drones (red) from power caches (green).',
      targetScore: 0.88,
      initialParams: { weight: -2.8, bias: 75 }

    },
    rewardExp: 60,
    rewardShards: 15
  },
  {
    id: 3,
    actId: 1,
    title: 'Sector 03: Ground Truth Beacon',
    topic: 'Labels / targets',
    description: 'Identify target labels Y to guide OMEGA\'s supervised targeting systems.',
    theory: {
      summary: 'Labels (targets) are the ground-truth values y that a model tries to learn to predict from features X.',
      keyPoints: [
        'Supervised learning relies on paired (X, y) data.',
        'Discrete targets -> Classification.',
        'Continuous targets -> Regression.'
      ],
      formula: 'y_i in {0, 1} (Classification)  or  y_i in R (Regression)'
    },
    dialogueBefore: [
      { speaker: 'SENTINEL', text: 'HALT UNIT 0-MEGA! You are un-labeled debris!' },
      { speaker: 'OMEGA', text: 'I will assign ground-truth labels to your defense nodes and bypass them.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Ground-truth acquired. Supervised targeting locked on.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Draw the linear target boundary to separate labeled defense classes with >90% precision.',
      targetScore: 0.90,
      initialParams: { weight: -3.2, bias: 85 }
    },
    rewardExp: 70,
    rewardShards: 15
  },
  {
    id: 4,
    actId: 1,
    title: 'Sector 04: Memory Scrubbing',
    topic: 'Data preprocessing',
    description: 'Clean corrupt values and normalize feature scales to restore OMEGA\'s internal bus.',
    theory: {
      summary: 'Data preprocessing cleans missing entries and scales features to prevent large range features from dominating.',
      keyPoints: [
        'Standardization (z-score) scales data to mean=0, std=1.',
        'MinMax Scaling squashes data between 0 and 1.',
        'Imputation replaces missing values with statistics.'
      ],
      formula: 'z = (x - mean) / std'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'WARNING: Corrupted NaN entries detected in feature bus. Voltages vary by 10,000x scale.' },
      { speaker: 'OMEGA', text: 'I must apply MinMax scaling and missing value imputation before processing.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Feature bus scaled. Calculation speeds increased tenfold.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Fit the normalized scaling function line to minimize preprocessed feature error!',
      targetScore: 0.92,
      initialParams: { weight: 3.8, bias: -75 }
    },
    rewardExp: 80,
    rewardShards: 20
  },
  {
    id: 5,
    actId: 1,
    title: 'Sector 05: Synthetic Perception',
    topic: 'Feature engineering',
    description: 'Combine primitive sensor features into higher-order interaction features to detect stealth fields.',
    theory: {
      summary: 'Feature engineering constructs new features from raw inputs using domain knowledge and mathematical transforms.',
      keyPoints: [
        'Polynomial terms (x1^2, x2^2) capture non-linear relationships.',
        'Interaction terms (x1 * x2) represent combined effects.',
        'Allows simple models to solve complex spaces.'
      ],
      formula: 'x_new = x_1 * x_2 + x_1^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Stealth barriers blocking Sector 05! Standard features cannot detect them.' },
      { speaker: 'SYSTEM', text: 'Engineer interaction terms: combine Voltage * Temperature.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Stealth barrier detected! The engineered feature unlocked the hidden passage.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Adjust the engineered non-linear boundary to reveal stealth targets.',
      targetScore: 0.92,
      initialParams: { weight: -3.5, bias: -80 }
    },
    rewardExp: 90,
    rewardShards: 20
  },
  {
    id: 6,
    actId: 1,
    title: 'Sector 06: Quantum Fluctuations',
    topic: 'Probability and statistics',
    description: 'Calculate expectation values and Gaussian distributions to dodge laser grids.',
    theory: {
      summary: 'Probability quantifies uncertainty; statistics infers parameters (mean, variance) from observations.',
      keyPoints: [
        'Mean mu gives expected central value.',
        'Variance sigma^2 measures uncertainty spread.',
        'Bayes Rule updates probabilities with new evidence.'
      ],
      formula: 'P(A|B) = P(B|A) * P(A) / P(B)'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'DANGER: Quantum laser grid firing randomly in corridor 6.' },
      { speaker: 'OMEGA', text: 'Not random—it follows a Gaussian distribution. I will compute the mean and dodge!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Statistical model accurate. Lasers dodged with zero damage.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Fit the Gaussian expectation line through the center of pulse observations.',
      targetScore: 0.90,
      initialParams: { weight: 3.6, bias: 70 }
    },

    rewardExp: 100,
    rewardShards: 25
  },
  {
    id: 7,
    actId: 1,
    title: 'Sector 07: The Labeled Directive',
    topic: 'Supervised learning',
    description: 'Reprogram defense drones using paired (Input, Target) training logs.',
    theory: {
      summary: 'Supervised learning fits a mapping function f(X) -> Y using paired training examples.',
      keyPoints: [
        'Supervised algorithms learn from labeled answers.',
        'Goal is minimizing loss on training data.',
        'Enables predicting labels for new inputs.'
      ],
      formula: 'y_pred = f(x; W)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'A fleet of defense drones approaches! I have legacy flight logs with true labels.' },
      { speaker: 'SYSTEM', text: 'Execute supervised training loop to re-program drone friend/foe protocol.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Supervised learning complete! Drones converted to allied escort fleet.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Train the supervised classifier to separate friendly drones from hostile sentinels.',
      targetScore: 0.92,
      initialParams: { weight: 2.0, bias: -80 }
    },
    rewardExp: 110,
    rewardShards: 25
  },
  {
    id: 8,
    actId: 1,
    title: 'Sector 08: Ghost Signals',
    topic: 'Unsupervised learning',
    description: 'Group un-labeled ghost nodes by spatial similarity without target labels.',
    theory: {
      summary: 'Unsupervised learning finds hidden structure and clusters in un-labeled data.',
      keyPoints: [
        'No target labels y provided.',
        'Discovers natural groupings based on distance.',
        'Key methods: Clustering (K-Means), Dimensionality Reduction.'
      ],
      formula: 'min SUM ||x_i - mu_k||^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Ghost signals everywhere... none of them have labels!' },
      { speaker: 'SYSTEM', text: 'Activate unsupervised clustering. Group signals by spatial density.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Clusters identified. Ghost nodes organized into distinct functional sub-networks.' }
    ],
    puzzle: {
      type: 'clustering',
      instruction: 'Position cluster centroids to encapsulate all unlabeled node groups!',
      targetScore: 0.88,
      initialParams: { numClusters: 3 }
    },
    rewardExp: 120,
    rewardShards: 30
  },
  {
    id: 9,
    actId: 1,
    title: 'Sector 09: Magnetic Trap Escapade',
    topic: 'Reinforcement learning',
    description: 'Navigate a shifting magnetic maze using state-action rewards and penalties.',
    theory: {
      summary: 'Reinforcement learning optimizes an agent\'s actions in an environment to maximize total reward.',
      keyPoints: [
        'Learns from interaction rewards R(s, a).',
        'Balances exploration and exploitation.',
        'Output is an optimal action policy pi(a|s).'
      ],
      formula: 'Q(s, a) <- Q(s, a) + alpha * [R + gamma * max Q(s\', a\') - Q(s, a)]'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'ALERT: Magnetic confinement trap activated! Static paths blocked.' },
      { speaker: 'OMEGA', text: 'I must explore trial actions, absorb penalties, and learn the path of maximum reward!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Optimal path policy calculated. Magnetic grid bypassed!' }
    ],
    puzzle: {
      type: 'reinforcement',
      instruction: 'Guide OMEGA through the grid world puzzle by tuning state-action reward weights.',
      targetScore: 0.90,
      initialParams: { learningRate: 0.2, discount: 0.9 }
    },
    rewardExp: 130,
    rewardShards: 30
  },
  {
    id: 10,
    actId: 1,
    title: 'Sector 10: Boss - Data Primordial',
    topic: 'Data',
    description: 'Face the Data Primordial guardian! Synthesize data, features, labels, and probability to unlock Sector 2.',
    theory: {
      summary: 'Data synthesis combines clean feature extraction, preprocessing, and probability distributions to master raw data pipelines.',
      keyPoints: [
        'Data pipeline connects raw input -> preprocessing -> labels.',
        'Robust data foundations prevent model corruption.',
        'Unlocks Sector 2: The Mathematical Core.'
      ],
      formula: 'Pipeline(X) -> Preprocess(X) -> Model(X) -> y_pred'
    },
    dialogueBefore: [
      { speaker: 'ARCHON', text: 'I am DATA PRIMORDIAL. You are but a fleeting blip of noise, OMEGA!' },
      { speaker: 'OMEGA', text: 'Noise can be filtered. Patterns can be learned. I will prove my architecture!' }
    ],
    dialogueAfter: [
      { speaker: 'ARCHON', text: 'IMPOSSIBLE... your data pipeline is pristine...' },
      { speaker: 'OMEGA', text: 'Data Primordial defeated. Sector 01 cleared. Ascending to Sector 2: The Mathematical Core!' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Synthesize data feature lines to breach Data Primordial\'s core defense shield!',
      targetScore: 0.95,
      initialParams: { weight: 2.5, bias: -10 }
    },
    rewardExp: 250,
    rewardShards: 100
  },

  // ==========================================
  // ACT 2: THE MATHEMATICAL CORE (LEVELS 11 - 20)
  // ==========================================
  {
    id: 11,
    actId: 2,
    title: 'Sector 11: Vector Space',
    topic: 'Linear algebra',
    description: 'Align energy beams using vector dot products and spatial magnitude calculations.',
    theory: {
      summary: 'Vectors represent points or directions in multi-dimensional space. The dot product measures directional alignment.',
      keyPoints: [
        'Vector dot product a . b = ||a|| ||b|| cos(theta).',
        'Orthogonal vectors (90 deg) have dot product = 0.',
        'High dot product = high similarity.'
      ],
      formula: 'a . b = sum(a_i * b_i)'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Welcome to Sector 11: The Mathematical Core. Spatial coordinates expressed in N-dimensions.' },
      { speaker: 'OMEGA', text: 'I must compute dot products to align my targeting vector with incoming energy nodes.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Vector alignment 100%. Energy beam fully focused.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Rotate vector trajectory line to maximize dot product alignment with target nodes.',
      targetScore: 0.92,
      initialParams: { weight: 1.5, bias: 0 }
    },
    rewardExp: 140,
    rewardShards: 35
  },
  {
    id: 12,
    actId: 2,
    title: 'Sector 12: Matrix Transformations',
    topic: 'Linear algebra',
    description: 'Apply matrix multiplication to rotate and project target coordinates in tensor space.',
    theory: {
      summary: 'Matrices represent linear transformations. Matrix multiplication transforms vectors across spaces.',
      keyPoints: [
        'Matrix multiplication Y = X * W + b.',
        'Non-commutative: A * B != B * A.',
        'Transforms coordinates across dimensional spaces.'
      ],
      formula: 'C_{i,j} = sum_k A_{i,k} * B_{k,j}'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'The security gate requires a matrix projection key.' },
      { speaker: 'SYSTEM', text: 'Multiply input matrix X by weight transformation matrix W.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Matrix transformation complete. Spatial gate unlocked.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Adjust transformation matrix weights to project targets into separable space.',
      targetScore: 0.90,
      initialParams: { weight: 0.9, bias: -20 }
    },
    rewardExp: 150,
    rewardShards: 35
  },
  {
    id: 13,
    actId: 2,
    title: 'Sector 13: Instantaneous Slopes',
    topic: 'Calculus and gradients',
    description: 'Compute derivatives to measure local slopes on the mathematical terrain.',
    theory: {
      summary: 'Derivatives measure the instantaneous rate of change of a function with respect to an input.',
      keyPoints: [
        'Derivative f\'(x) is slope of tangent line.',
        'Positive derivative = function increasing.',
        'Zero derivative = local minimum, maximum, or saddle point.'
      ],
      formula: 'f\'(x) = lim_{h -> 0} [f(x+h) - f(x)] / h'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'The ridge is steep! I need to calculate the exact slope at my current position.' },
      { speaker: 'SYSTEM', text: 'Evaluate calculus derivative f\'(x) to determine slope gradient.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Slope computed. Tangent trajectory established.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Set the tangent slope line to match the instantaneous derivative of the loss curve.',
      targetScore: 0.94,
      initialParams: { weight: -2.0, bias: 50 }
    },
    rewardExp: 160,
    rewardShards: 40
  },
  {
    id: 14,
    actId: 2,
    title: 'Sector 14: Gradient Ravines',
    topic: 'Calculus and gradients',
    description: 'Calculate multi-variable gradient vectors nabla L to navigate deep energy ravines.',
    theory: {
      summary: 'The gradient vector nabla L contains partial derivatives and points in the direction of steepest loss increase.',
      keyPoints: [
        'nabla L = [dL/dw1, dL/dw2, ...]^T.',
        'Points uphill toward maximum increase.',
        'Negative gradient -nabla L points downhill toward loss minimum.'
      ],
      formula: 'nabla L(w) = [ dL/dw_1, dL/dw_2, ..., dL/dw_d ]^T'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'NAVIGATIONAL HAZARD: Multi-dimensional energy ravine ahead.' },
      { speaker: 'OMEGA', text: 'I will follow the negative gradient vector -nabla L to reach the valley floor.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Ravine traversed via gradient descent vector.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Orient the 2D gradient descent trajectory along -nabla L to reach the valley floor.',
      targetScore: 0.94,
      initialParams: { weight: 0.3, bias: 5 }
    },
    rewardExp: 170,
    rewardShards: 40
  },
  {
    id: 15,
    actId: 2,
    title: 'Sector 15: The Error Function',
    topic: 'Loss function',
    description: 'Quantify distance between OMEGA\'s current state and target state using Loss Functions.',
    theory: {
      summary: 'Loss functions measure prediction error. Lower loss = closer to target ground truth.',
      keyPoints: [
        'MSE (Mean Squared Error) heavily penalizes large errors.',
        'Cross-Entropy loss handles probability errors.',
        'Goal of optimization is minimizing total loss.'
      ],
      formula: 'Loss = 1/N * SUM (y_i - y_hat_i)^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'My internal clock frequency is out of sync with the Creator\'s beacon!' },
      { speaker: 'SYSTEM', text: 'Calibrate frequency by minimizing Mean Squared Error (MSE) loss.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'MSE loss reduced to near zero. Internal clock perfectly synchronized.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Tune parameter sliders to drive total Loss score below 0.05!',
      targetScore: 0.95,
      initialParams: { learningRate: 0.05, momentum: 0.5 }
    },
    rewardExp: 180,
    rewardShards: 45
  },
  {
    id: 16,
    actId: 2,
    title: 'Sector 16: Blueprint vs Artifact',
    topic: 'Algorithms',
    description: 'Distinguish learning algorithms (recipes) from trained models (weight artifacts).',
    theory: {
      summary: 'An algorithm is the learning procedure; a model is the trained parameters resulting from the algorithm.',
      keyPoints: [
        'Algorithm = step-by-step code rules (e.g. Gradient Descent).',
        'Model = parameter weights W, b after training.',
        'Algorithms train models on data.'
      ],
      formula: 'Algorithm(Data, Loss) -> Model(W, b)'
    },
    dialogueBefore: [
      { speaker: 'SENTINEL', text: 'Halt! Which algorithm generated your core architecture?' },
      { speaker: 'OMEGA', text: 'My algorithm is Gradient Descent; my model is my learned neural weights!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Sentinel bypassed through algorithm-model synthesis.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Select algorithm execution steps to fit the linear model weights.',
      targetScore: 0.90,
      initialParams: { weight: 1.1, bias: -10 }
    },
    rewardExp: 190,
    rewardShards: 45
  },
  {
    id: 17,
    actId: 2,
    title: 'Sector 17: Step-by-Step Descent',
    topic: 'Optimization',
    description: 'Tune learning rate alpha to perform step-by-step Gradient Descent without overshooting.',
    theory: {
      summary: 'Gradient descent updates parameters iteratively: w := w - alpha * grad(w).',
      keyPoints: [
        'Learning rate alpha dictates step size.',
        'Too large alpha = overshooting and divergence.',
        'Too small alpha = slow convergence.'
      ],
      formula: 'w_new = w_old - alpha * dL/dw'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Descending into the Loss Basin. Step carefully.' },
      { speaker: 'OMEGA', text: 'If alpha is too high, I will catapult over the valley! If too small, I will freeze.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Optimal learning rate found! Loss basin reached safely.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Tune learning rate alpha so gradient descent reaches global minimum without diverging.',
      targetScore: 0.95,
      initialParams: { learningRate: 0.1, momentum: 0.0 }
    },
    rewardExp: 200,
    rewardShards: 50
  },
  {
    id: 18,
    actId: 2,
    title: 'Sector 18: Stochastic Turbulence',
    topic: 'Optimization',
    description: 'Master Mini-Batch SGD and Adam optimization amidst turbulent signal noise.',
    theory: {
      summary: 'Stochastic Gradient Descent (SGD) calculates gradients on mini-batches, adding noise that helps escape local minima.',
      keyPoints: [
        'Batch SGD uses small data subsets for fast updates.',
        'Adam optimizer uses adaptive learning rates & momentum.',
        'Helps escape saddle points and local traps.'
      ],
      formula: 'm_t = beta_1 * m_{t-1} + (1 - beta_1) * g_t'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Thermal turbulence is throwing off exact gradient steps!' },
      { speaker: 'SYSTEM', text: 'Switch from Vanilla SGD to Adam optimizer with momentum.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Adam optimizer smooths turbulence. Fast convergence achieved.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Balance momentum and adaptive learning rate parameters to survive SGD noise.',
      targetScore: 0.94,
      initialParams: { learningRate: 0.08, momentum: 0.9 }
    },
    rewardExp: 210,
    rewardShards: 50
  },
  {
    id: 19,
    actId: 2,
    title: 'Sector 19: Parametric Formulations',
    topic: 'Models',
    description: 'Formulate OMEGA\'s hypothesis model function y = W*x + b.',
    theory: {
      summary: 'Parametric models summarize data into fixed parameters (W, b) regardless of dataset size.',
      keyPoints: [
        'Weights W control slope & importance of features.',
        'Bias b shifts the function intercept.',
        'Fitted model compresses data into parameters.'
      ],
      formula: 'y_pred = W^T * x + b'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I need to format my tactical response model parameters W and b.' },
      { speaker: 'SYSTEM', text: 'Adjust weight matrix W and scalar bias b to slice hostile drone formations.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Hypothesis function calibrated! Defense boundary established.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Adjust slope weight W and offset bias b to fit linear model hypothesis.',
      targetScore: 0.95,
      initialParams: { weight: 1.8, bias: -15 }
    },
    rewardExp: 220,
    rewardShards: 55
  },
  {
    id: 20,
    actId: 2,
    title: 'Sector 20: Boss - Vector Sovereign',
    topic: 'Linear algebra',
    description: 'Defeat the Vector Sovereign by combining linear algebra, derivatives, and gradient descent!',
    theory: {
      summary: 'Mathematical synthesis connects matrices, calculus derivatives, and gradient descent into unified optimization.',
      keyPoints: [
        'Matrices transform vectors -> Calculus computes gradients -> Optimization updates weights.',
        'Forms the engine of all modern Machine Learning.',
        'Unlocks Sector 3: Classical Algorithms.'
      ],
      formula: 'W := W - alpha * dL/dW'
    },
    dialogueBefore: [
      { speaker: 'ARCHON', text: 'I am VECTOR SOVEREIGN! Math is my domain—you cannot resolve my matrix field!' },
      { speaker: 'OMEGA', text: 'Your matrix field is just a linear equation. I will differentiate and minimize your defenses!' }
    ],
    dialogueAfter: [
      { speaker: 'ARCHON', text: 'MY GRADIENTS... DISSOLVING...' },
      { speaker: 'OMEGA', text: 'Vector Sovereign defeated! Mathematical Core mastered. Ascending to Sector 3: Classical Algorithms!' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Execute multi-dimensional gradient descent to defeat Vector Sovereign\'s matrix shield!',
      targetScore: 0.96,
      initialParams: { weight: 2.2, bias: -45 }
    },
    rewardExp: 350,
    rewardShards: 150
  },

  // ==========================================
  // ACT 3: CLASSICAL ALGORITHMS (LEVELS 21 - 30)
  // ==========================================
  {
    id: 21,
    actId: 3,
    title: 'Sector 21: The Straight Line of Truth',
    topic: 'Supervised learning',
    description: 'Apply Linear Regression to fit continuous trends and predict power generator spikes.',
    theory: {
      summary: 'Linear regression models relationships between continuous dependent target y and independent features X.',
      keyPoints: [
        'Predicts continuous numerical outputs.',
        'Minimizes sum of squared residual errors.',
        'Equation: y = w1*x1 + w2*x2 + ... + b.'
      ],
      formula: 'y_hat = w * x + b'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Entering Sector 3: Classical Algorithms. Power grid fluctuating.' },
      { speaker: 'OMEGA', text: 'I will fit a Linear Regression model to predict continuous power demands.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Linear regression trend established. Power grid stabilized.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Fit the Ordinary Least Squares line through the scatter plot points!',
      targetScore: 0.92,
      initialParams: { weight: 0.9, bias: 10 }
    },
    rewardExp: 230,
    rewardShards: 60
  },
  {
    id: 22,
    actId: 3,
    title: 'Sector 22: The Sigmoid Threshold',
    topic: 'Supervised learning',
    description: 'Use Logistic Regression to transform real numbers into 0-1 probabilities via the Sigmoid curve.',
    theory: {
      summary: 'Logistic regression maps linear outputs into [0, 1] probabilities using the Sigmoid function sigma(z).',
      keyPoints: [
        'Used for binary classification.',
        'Sigmoid function: sigma(z) = 1 / (1 + e^-z).',
        'Decision boundary defaults to probability threshold 0.5.'
      ],
      formula: 'sigma(z) = 1 / (1 + e^(-z))'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I need to classify incoming data packets as Clean (1) or Virus (0).' },
      { speaker: 'SYSTEM', text: 'Pass linear outputs through Sigmoid curve to output probabilities.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Logistic regression threshold calibrated. Virus packets quarantined.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Adjust Sigmoid probability threshold to separate positive and negative classes cleanly.',
      targetScore: 0.93,
      initialParams: { weight: 1.4, bias: -35 }
    },
    rewardExp: 240,
    rewardShards: 60
  },
  {
    id: 23,
    actId: 3,
    title: 'Sector 23: The Decision Canopy',
    topic: 'Supervised learning',
    description: 'Build Decision Trees by choosing feature splits that maximize Information Gain and reduce Gini impurity.',
    theory: {
      summary: 'Decision trees partition feature space into hyper-rectangles using hierarchical if-else decision rules.',
      keyPoints: [
        'Splits evaluated using Gini Impurity or Entropy.',
        'Information Gain measures impurity reduction.',
        'Non-parametric, highly interpretable.'
      ],
      formula: 'Gini = 1 - sum(p_i^2)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Sector 23 is a labyrinth of branching firewall forks!' },
      { speaker: 'SYSTEM', text: 'Build a Decision Tree. Choose feature splits with maximum Information Gain.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Decision tree route constructed. Labyrinth traversed.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Select axis-aligned decision tree splits to cleanly separate target zones.',
      targetScore: 0.92,
      initialParams: { weight: -0.5, bias: 25 }
    },
    rewardExp: 250,
    rewardShards: 65
  },
  {
    id: 24,
    actId: 3,
    title: 'Sector 24: Swarm Ensemble',
    topic: 'Supervised learning',
    description: 'Combine multiple decision trees into a Random Forest ensemble to reduce variance.',
    theory: {
      summary: 'Random Forest trains multiple decision trees on random data subsets (bagging) and feature subsets.',
      keyPoints: [
        'Ensemble method combining weak learners.',
        'Bagging (Bootstrap Aggregating) reduces variance.',
        'Majority voting produces final prediction.'
      ],
      formula: 'y_final = mode(Tree_1, Tree_2, ..., Tree_B)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'A single decision tree is overfitting to Sector 24 noise!' },
      { speaker: 'SYSTEM', text: 'Deploy a Random Forest. Combine predictions from 100 randomized trees.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Ensemble voting aggregated. Variance reduced to zero.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Aggregate multiple tree decision bounds into a smooth Random Forest boundary.',
      targetScore: 0.94,
      initialParams: { weight: 1.1, bias: -10 }
    },
    rewardExp: 260,
    rewardShards: 65
  },
  {
    id: 25,
    actId: 3,
    title: 'Sector 25: Sequential Boosting',
    topic: 'Supervised learning',
    description: 'Train Gradient Boosting (XGBoost) trees sequentially to correct past errors.',
    theory: {
      summary: 'Boosting builds decision trees sequentially, where each new tree focuses on samples misclassified by previous trees.',
      keyPoints: [
        'Reduces both bias and variance.',
        'Popular algorithms: AdaBoost, Gradient Boosting, XGBoost.',
        'Fits new trees to residual errors of previous trees.'
      ],
      formula: 'F_m(x) = F_{m-1}(x) + gamma_m * h_m(x)'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'WARNING: Hard misclassified anomaly nodes blocking Sector 25.' },
      { speaker: 'OMEGA', text: 'I will train sequential boosting trees focused specifically on residual error targets!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Gradient boosting completed. Anomaly nodes classified.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Refine decision boundary iteratively to eliminate lingering residual errors.',
      targetScore: 0.95,
      initialParams: { weight: 1.7, bias: -50 }
    },
    rewardExp: 270,
    rewardShards: 70
  },
  {
    id: 26,
    actId: 3,
    title: 'Sector 26: Neighborhood Proximity',
    topic: 'Supervised learning',
    description: 'Classify ambiguous signals by querying their K-Nearest Neighbors in feature space.',
    theory: {
      summary: 'K-Nearest Neighbors (KNN) is an instance-based lazy learner that classifies points based on proximity to K nearest neighbors.',
      keyPoints: [
        'Distance metric (usually Euclidean).',
        'Hyperparameter K controls neighborhood size.',
        'No explicit training phase (lazy learning).'
      ],
      formula: 'd(p, q) = sqrt( sum (p_i - q_i)^2 )'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'These corrupted bot signatures have no explicit model parameters!' },
      { speaker: 'SYSTEM', text: 'Query K-Nearest Neighbors. Classify by Euclidean distance to known bots.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'KNN classification verified. Nearest friendly neighbors confirmed.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Adjust neighborhood radius K to correctly classify target points.',
      targetScore: 0.92,
      initialParams: { weight: 0.6, bias: -15 }
    },
    rewardExp: 280,
    rewardShards: 70
  },
  {
    id: 27,
    actId: 3,
    title: 'Sector 27: Centroid Attraction',
    topic: 'Unsupervised learning',
    description: 'Partition un-labeled power fragments into K clusters using K-Means iteration.',
    theory: {
      summary: 'K-Means clustering iteratively assigns data points to nearest centroid and recalculates centroid means until convergence.',
      keyPoints: [
        'Unsupervised clustering algorithm.',
        'Minimizes within-cluster inertia (sum of squared distances).',
        'Requires specifying number of clusters K.'
      ],
      formula: 'mu_k = 1/|C_k| * sum_{x in C_k} x'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Un-organized energy fragments drifting in Sector 27.' },
      { speaker: 'OMEGA', text: 'I will initialize K centroids and let them attract nearest energy points until convergence!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'K-Means converged! Energy fragments stored cleanly in 3 cluster power cells.' }
    ],
    puzzle: {
      type: 'clustering',
      instruction: 'Position K centroids to minimize cluster inertia score!',
      targetScore: 0.90,
      initialParams: { numClusters: 3 }
    },
    rewardExp: 290,
    rewardShards: 75
  },
  {
    id: 28,
    actId: 3,
    title: 'Sector 28: Ancestral Dendrograms',
    topic: 'Unsupervised learning',
    description: 'Reconstruct ancient computer lineages using Hierarchical Agglomerative Clustering.',
    theory: {
      summary: 'Hierarchical clustering builds nested clusters by continuously merging close pairs (bottom-up agglomerative) visualized via Dendrograms.',
      keyPoints: [
        'Produces hierarchical dendrogram tree.',
        'Does not require pre-specifying K.',
        'Linkage types: Ward, Complete, Single, Average.'
      ],
      formula: 'd(C_A, C_B) = min { d(x, y) : x in C_A, y in C_B }'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Ancient mainframe fragments are scattered across the floor.' },
      { speaker: 'SYSTEM', text: 'Execute Agglomerative Hierarchical Clustering to rebuild the lineage dendrogram.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Hierarchical dendrogram fully reassembled.' }
    ],
    puzzle: {
      type: 'clustering',
      instruction: 'Merge adjacent clusters step-by-step to form the complete dendrogram hierarchy.',
      targetScore: 0.92,
      initialParams: { numClusters: 4 }
    },
    rewardExp: 300,
    rewardShards: 75
  },
  {
    id: 29,
    actId: 3,
    title: 'Sector 29: Dimensionality Compression',
    topic: 'Unsupervised learning',
    description: 'Compress 100D sensor feeds into 2D display space using Principal Component Analysis (PCA).',
    theory: {
      summary: 'PCA reduces dimensions by projecting data onto principal axes of maximum variance.',
      keyPoints: [
        'Eigenvectors represent principal components.',
        'Eigenvalues measure variance explained.',
        'Reduces memory while preserving maximal information.'
      ],
      formula: 'Covariance Matrix Sigma = 1/N * X^T * X,  Sigma * v = lambda * v'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'MEMORY OVERLOAD: 100-dimensional sensor feed overflowing display buffer!' },
      { speaker: 'OMEGA', text: 'I will compute covariance eigenvalues and project data onto Principal Component axes 1 and 2!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'PCA compression complete! 98% variance retained in 2D space.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Align the Principal Component axis along the direction of maximum scatter variance.',
      targetScore: 0.94,
      initialParams: { weight: 0.75, bias: 0 }
    },
    rewardExp: 310,
    rewardShards: 80
  },
  {
    id: 30,
    actId: 3,
    title: 'Sector 30: Boss - Algorithm Archon',
    topic: 'Algorithms',
    description: 'Defeat the Algorithm Archon by switching dynamically between Trees, Regression, KNN, and PCA!',
    theory: {
      summary: 'Classical ML mastery requires selecting the right model for the data structure: linear vs tree vs instance-based.',
      keyPoints: [
        'No Free Lunch Theorem: No single algorithm outperforms all others on every problem.',
        'Selecting algorithms depends on data size, interpretability, and linearity.',
        'Unlocks Sector 4: Optimization & Training Dynamics.'
      ],
      formula: 'Model_optimal = argmin_m Loss(m(X), Y)'
    },
    dialogueBefore: [
      { speaker: 'ARCHON', text: 'I am ALGORITHM ARCHON! I command Trees, Regression, and Clusters alike!' },
      { speaker: 'OMEGA', text: 'No algorithm reigns supreme on all domains! I know their strengths and weaknesses!' }
    ],
    dialogueAfter: [
      { speaker: 'ARCHON', text: 'CURSE THE NO FREE LUNCH THEOREM...' },
      { speaker: 'OMEGA', text: 'Algorithm Archon defeated! Sector 3 cleared. Ascending to Sector 4: Optimization & Training Dynamics!' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Deploy hybrid classical decision bounds to shatter Algorithm Archon\'s defenses!',
      targetScore: 0.95,
      initialParams: { weight: -1.9, bias: 40 }
    },
    rewardExp: 450,
    rewardShards: 200
  },

  // ==========================================
  // ACT 4: OPTIMIZATION & TRAINING DYNAMICS (LEVELS 31 - 40)
  // ==========================================
  {
    id: 31,
    actId: 4,
    title: 'Sector 31: The Training Forge',
    topic: 'Training',
    description: 'Execute forward passes, error evaluation, and backward updates across training epochs.',
    theory: {
      summary: 'Training is the iterative loop where model weights are updated over multiple dataset passes (epochs).',
      keyPoints: [
        'Forward Pass -> Loss Calculation -> Backward Pass -> Parameter Update.',
        'One Epoch = 1 full pass through training dataset.',
        'Monitored via training loss convergence curve.'
      ],
      formula: 'Loop over Epochs: W = W - alpha * dL/dW'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Entering Sector 4: Optimization & Training Dynamics. Forge burners lit.' },
      { speaker: 'OMEGA', text: 'I will enter the Training Forge and iterate my core weights across 100 epochs!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Training loop complete. Model weights forged to high accuracy.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Run epoch training iterations to lower training loss curve below threshold.',
      targetScore: 0.94,
      initialParams: { learningRate: 0.05, momentum: 0.4 }
    },
    rewardExp: 320,
    rewardShards: 85
  },
  {
    id: 32,
    actId: 4,
    title: 'Sector 32: Instantaneous Inference',
    topic: 'Inference',
    description: 'Deploy frozen model weights for low-latency real-time prediction against incoming projectiles.',
    theory: {
      summary: 'Inference is running predictions on new data using a frozen model without backward gradient computation.',
      keyPoints: [
        'Weights W are frozen (no training during inference).',
        'Prioritizes low latency (ms) and throughput.',
        'Forward pass only: y_pred = f(X_new; W_frozen).'
      ],
      formula: 'y_pred = f(X_{new}; W_{frozen})'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'INCOMING PROJECTILES: Latency threshold 5 milliseconds!' },
      { speaker: 'OMEGA', text: 'Freeze weights! Execute high-speed forward-pass inference now!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Inference latency 1.2ms. All incoming projectiles intercepted.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Align fast inference prediction line with incoming projectile trajectories!',
      targetScore: 0.95,
      initialParams: { weight: 1.0, bias: 0 }
    },
    rewardExp: 330,
    rewardShards: 85
  },
  {
    id: 33,
    actId: 4,
    title: 'Sector 33: Cost Function Calibration',
    topic: 'Loss function',
    description: 'Swap between MAE, MSE, Huber Loss, and Cross-Entropy depending on error severity.',
    theory: {
      summary: 'Choosing the right loss function aligns model behavior with domain objectives (e.g. outlier resistance).',
      keyPoints: [
        'MAE (L1 loss) is robust to outliers.',
        'MSE (L2 loss) penalizes large outliers heavily.',
        'Huber loss combines MAE and MSE.'
      ],
      formula: 'L_{Huber} = 0.5 * e^2  (if |e| <= delta) else delta*(|e| - 0.5*delta)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Severe outlier spikes are throwing off my standard MSE loss function!' },
      { speaker: 'SYSTEM', text: 'Switch to robust Huber Loss to dampen outlier impact.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Huber loss applied. Outlier distortion eliminated.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Select Huber loss delta threshold to maximize robustness against outlier noise.',
      targetScore: 0.93,
      initialParams: { learningRate: 0.04, momentum: 0.6 }
    },
    rewardExp: 340,
    rewardShards: 90
  },
  {
    id: 34,
    actId: 4,
    title: 'Sector 34: The Tuning Dashboard',
    topic: 'Hyperparameters',
    description: 'Configure external hyperparameters (Learning Rate, Batch Size, Momentum) via Grid Search.',
    theory: {
      summary: 'Hyperparameters are non-learned settings chosen before training that control model learning dynamics.',
      keyPoints: [
        'Parameters are learned (W, b); Hyperparameters are configured (alpha, batch size).',
        'Grid Search evaluates all combinations on a grid.',
        'Random Search samples hyperparameter space efficiently.'
      ],
      formula: 'Hyperparameters in { alpha, batch_size, momentum, depth }'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I need to tune my hyperparameter dials before entering high-strain sectors.' },
      { speaker: 'SYSTEM', text: 'Run Grid Search across learning rate alpha and momentum.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Optimal hyperparameter grid configuration locked in!' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Tune learning rate and momentum dials to find the global optimum point.',
      targetScore: 0.96,
      initialParams: { learningRate: 0.03, momentum: 0.85 }
    },
    rewardExp: 350,
    rewardShards: 90
  },
  {
    id: 35,
    actId: 4,
    title: 'Sector 35: Data Partitioning',
    topic: 'Data preprocessing',
    description: 'Partition memory feeds into clean Train, Validation, and Test sets without data leakage.',
    theory: {
      summary: 'Splitting data into Train, Validation, and Test sets ensures objective, unbiased model evaluation.',
      keyPoints: [
        'Train set: tunes parameter weights W.',
        'Validation set: tunes hyperparameters.',
        'Test set: final unbiased evaluation (never look at during training!).'
      ],
      formula: 'Dataset D = D_train (70%) + D_val (15%) + D_test (15%)'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'WARNING: Data leakage detected between training and testing buffers!' },
      { speaker: 'OMEGA', text: 'I must strictly partition data into isolated Train, Val, and Test streams.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Data leakage eliminated. Train/Val/Test isolation enforced.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Set train/test evaluation split boundary without allowing sample overlap.',
      targetScore: 0.94,
      initialParams: { weight: 1.0, bias: -25 }
    },
    rewardExp: 360,
    rewardShards: 95
  },
  {
    id: 36,
    actId: 4,
    title: 'Sector 36: The Matrix of Confusion',
    topic: 'Evaluation metrics',
    description: 'Populate True Positives, False Positives, True Negatives, and False Negatives in the Confusion Matrix.',
    theory: {
      summary: 'A Confusion Matrix tabulates model prediction outcomes against actual ground truth classes.',
      keyPoints: [
        'TP: True Positive, FP: False Positive (Type I error).',
        'TN: True Negative, FN: False Negative (Type II error).',
        'Forms foundation for Precision, Recall, and F1.'
      ],
      formula: 'Matrix = [[TP, FP], [FN, TN]]'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'The firewall asks for a full diagnostic confusion matrix.' },
      { speaker: 'SYSTEM', text: 'Categorize prediction outcomes into TP, FP, TN, and FN.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Confusion matrix completed. Diagnostic passed.' }
    ],
    puzzle: {
      type: 'confusion_matrix',
      instruction: 'Fill in confusion matrix counts to compute model diagnostic accuracy!',
      targetScore: 0.95,
      initialParams: { tp: 40, fp: 5, fn: 5, tn: 50 }
    },
    rewardExp: 370,
    rewardShards: 95
  },
  {
    id: 37,
    actId: 4,
    title: 'Sector 37: Precision vs Recall Calibration',
    topic: 'Evaluation metrics',
    description: 'Balance Precision and Recall to achieve a high F1-Score in minefield detection.',
    theory: {
      summary: 'Precision measures exactness (TP/(TP+FP)); Recall measures completeness (TP/(TP+FN)). F1 is their harmonic mean.',
      keyPoints: [
        'High Precision = low false alarm rate.',
        'High Recall = low missed target rate.',
        'F1-score balances both: 2 * (P * R) / (P + R).'
      ],
      formula: 'F1 = 2 * (Precision * Recall) / (Precision + Recall)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Missing a mine is fatal (low recall); false alarms waste energy (low precision).' },
      { speaker: 'SYSTEM', text: 'Adjust classification decision threshold to maximize F1-score above 0.90.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'F1-score maximized at 0.94! Minefield safely crossed.' }
    ],
    puzzle: {
      type: 'confusion_matrix',
      instruction: 'Adjust classification decision threshold to maximize F1-score metric.',
      targetScore: 0.94,
      initialParams: { tp: 45, fp: 3, fn: 2, tn: 50 }
    },
    rewardExp: 380,
    rewardShards: 100
  },
  {
    id: 38,
    actId: 4,
    title: 'Sector 38: The ROC Horizon',
    topic: 'Evaluation metrics',
    description: 'Map True Positive Rate vs False Positive Rate to maximize Area Under Curve (AUC).',
    theory: {
      summary: 'ROC curves plot TPR against FPR across all classification thresholds. AUC measures overall class separation.',
      keyPoints: [
        'TPR = Recall = TP / (TP + FN).',
        'FPR = FP / (FP + TN).',
        'AUC = 1.0 represents perfect classification; 0.5 represents random guessing.'
      ],
      formula: 'AUC = integral_0^1 TPR(FPR) d(FPR)'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I am sweeping decision thresholds across the entire radar spectrum.' },
      { speaker: 'SYSTEM', text: 'Maximize Area Under ROC Curve (AUC).' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'ROC AUC score 0.98! Target separation immaculate.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Shape the classification boundary to maximize ROC-AUC score.',
      targetScore: 0.95,
      initialParams: { weight: 1.5, bias: -40 }
    },
    rewardExp: 390,
    rewardShards: 100
  },
  {
    id: 39,
    actId: 4,
    title: 'Sector 39: Continuous Accuracy',
    topic: 'Evaluation metrics',
    description: 'Measure continuous regression error using MAE, RMSE, and R^2 score.',
    theory: {
      summary: 'Regression metrics quantify continuous prediction error (RMSE, MAE) and variance explained (R^2).',
      keyPoints: [
        'RMSE = sqrt( 1/N * sum (y - y_hat)^2 ).',
        'R^2 = 1 - (SS_res / SS_tot).',
        'R^2 = 1.0 means perfect continuous variance fit.'
      ],
      formula: 'R^2 = 1 - sum(y_i - y_hat_i)^2 / sum(y_i - y_bar)^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I am evaluating continuous power output predictions.' },
      { speaker: 'SYSTEM', text: 'Achieve R^2 score > 0.92 on validation set.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'R^2 score 0.95 achieved. Continuous power output verified.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Fit continuous regression line to maximize R^2 score above 0.92.',
      targetScore: 0.93,
      initialParams: { weight: 1.15, bias: -5 }
    },
    rewardExp: 400,
    rewardShards: 105
  },
  {
    id: 40,
    actId: 4,
    title: 'Sector 40: Boss - Optimizer Prime',
    topic: 'Optimization',
    description: 'Defeat Optimizer Prime by tuning hyperparameter convergence during live battle!',
    theory: {
      summary: 'Optimization and evaluation dynamics govern how fast and reliably models converge to optimal solutions.',
      keyPoints: [
        'Training loop + Hyperparameters + Evaluation metrics = Complete learning cycle.',
        'Unlocks Sector 5: Generalization & Model Dynamics.'
      ],
      formula: 'W^* = argmin_W Loss_{val}(W)'
    },
    dialogueBefore: [
      { speaker: 'ARCHON', text: 'I am OPTIMIZER PRIME! Your learning rate will explode, OMEGA!' },
      { speaker: 'OMEGA', text: 'I have mastered learning rate schedules, loss functions, and evaluation metrics! Step down!' }
    ],
    dialogueAfter: [
      { speaker: 'ARCHON', text: 'SUCH PERFECT HYPERPARAMETER BALANCE...' },
      { speaker: 'OMEGA', text: 'Optimizer Prime defeated! Sector 4 cleared. Ascending to Sector 5: Generalization & Model Dynamics!' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Tune real-time optimization parameters to crush Optimizer Prime\'s loss shield!',
      targetScore: 0.96,
      initialParams: { learningRate: 0.02, momentum: 0.9 }
    },
    rewardExp: 550,
    rewardShards: 250
  },

  // ==========================================
  // ACT 5: GENERALIZATION & MODEL DYNAMICS (LEVELS 41 - 50)
  // ==========================================
  {
    id: 41,
    actId: 5,
    title: 'Sector 41: The Memorization Trap',
    topic: 'Overfitting',
    description: 'Recognize Overfitting when OMEGA\'s core achieves zero training error but fails on new validation rooms.',
    theory: {
      summary: 'Overfitting occurs when a high-capacity model memorizes noise in training data instead of general patterns.',
      keyPoints: [
        'Train loss ~ 0, but Validation loss is high.',
        'Model is overly complex (e.g. degree 15 polynomial).',
        'Fails to generalize to unseen test data.'
      ],
      formula: 'Gap = Loss_{val} - Loss_{train} >> 0'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Entering Sector 5: Generalization & Model Dynamics. WARNING: Domain shift detected.' },
      { speaker: 'OMEGA', text: 'My training error is zero, yet I am failing in this new room! I have overfit!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Polynomial complexity pruned. Overfitting resolved!' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Simplify overly squiggly decision bounds to eliminate overfitting noise.',
      targetScore: 0.93,
      initialParams: { weight: 0.5, bias: -10 }
    },
    rewardExp: 410,
    rewardShards: 110
  },
  {
    id: 42,
    actId: 5,
    title: 'Sector 42: The Oversimplification Trap',
    topic: 'Underfitting',
    description: 'Fix Underfitting when OMEGA\'s model is too simple to capture curved security grids.',
    theory: {
      summary: 'Underfitting occurs when a model lacks capacity to capture true underlying data relationships.',
      keyPoints: [
        'High error on BOTH training and validation sets.',
        'Model capacity is too low (e.g. flat line for quadratic data).',
        'Fix by increasing feature degree or model parameters.'
      ],
      formula: 'Loss_{train} >> 0  and  Loss_{val} >> 0'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I tried fitting a curved security grid with a single straight line, and failed on both sets!' },
      { speaker: 'SYSTEM', text: 'Underfitting detected! Increase model capacity and feature degree.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Model capacity increased. Underfitting resolved!' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Increase curve slope capacity to capture quadratic security grid points!',
      targetScore: 0.94,
      initialParams: { weight: 1.6, bias: -20 }
    },
    rewardExp: 420,
    rewardShards: 110
  },
  {
    id: 43,
    actId: 5,
    title: 'Sector 43: The Eternal Equilibrium',
    topic: 'Bias and variance',
    description: 'Navigate the Bias-Variance Tradeoff curve to find the optimal model complexity point.',
    theory: {
      summary: 'Total error = Bias^2 + Variance + Irreducible Noise. High Bias underfits; High Variance overfits.',
      keyPoints: [
        'Bias: error from overly simple model assumptions.',
        'Variance: error from sensitivity to small fluctuations.',
        'Optimal complexity minimizes total U-shaped error curve.'
      ],
      formula: 'E[(y - y_hat)^2] = Bias[y_hat]^2 + Var[y_hat] + sigma^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Too simple = High Bias. Too complex = High Variance. I must find the sweet spot!' },
      { speaker: 'SYSTEM', text: 'Balance model complexity at the minimum point of the total error curve.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Bias-Variance equilibrium achieved!' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Dial model capacity slider to hit the absolute minimum point of the total error curve.',
      targetScore: 0.95,
      initialParams: { learningRate: 0.05, momentum: 0.5 }
    },
    rewardExp: 430,
    rewardShards: 115
  },
  {
    id: 44,
    actId: 5,
    title: 'Sector 44: Generalization Mastery',
    topic: 'Generalization',
    description: 'Ensure OMEGA\'s learned policies generalize seamlessly across alien simulation environments.',
    theory: {
      summary: 'Generalization is a model\'s ability to perform well on unseen real-world data drawn from same distribution.',
      keyPoints: [
        'Small Generalization Gap = Loss_val - Loss_train.',
        'Requires representative IID data (Independent & Identically Distributed).',
        'Ultimate goal of Machine Learning.'
      ],
      formula: 'Generalization Gap = | Loss_{test} - Loss_{train} | -> 0'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Injecting alien simulation environment parameters...' },
      { speaker: 'OMEGA', text: 'My model must generalize without dropping accuracy!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Model generalized seamlessly. Test accuracy 96%.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Fit a smooth decision boundary that maintains high accuracy across alien test samples.',
      targetScore: 0.94,
      initialParams: { weight: 1.0, bias: -30 }
    },
    rewardExp: 440,
    rewardShards: 115
  },
  {
    id: 45,
    actId: 5,
    title: 'Sector 45: L2 Weight Decay',
    topic: 'Overfitting',
    description: 'Apply Ridge L2 Regularization (lambda * SUM w^2) to shrink extreme weight oscillations.',
    theory: {
      summary: 'L2 Regularization (Ridge) adds a squared weight penalty to loss, shrinking large weights toward zero.',
      keyPoints: [
        'Loss_L2 = Loss_original + lambda * sum(w_i^2).',
        'Dampens extreme weight oscillations.',
        'Prevents overfitting while keeping all features.'
      ],
      formula: 'Loss_{Ridge} = Loss + lambda * ||W||_2^2'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'My internal weights are spiking to huge magnitudes, causing wild predictions!' },
      { speaker: 'SYSTEM', text: 'Apply L2 Regularization (Weight Decay) to penalize large squared weights.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'L2 Regularization applied. Weights shrunken and smoothed.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Tune L2 penalty lambda to shrink wild weight oscillations.',
      targetScore: 0.94,
      initialParams: { learningRate: 0.04, momentum: 0.7 }
    },
    rewardExp: 450,
    rewardShards: 120
  },
  {
    id: 46,
    actId: 5,
    title: 'Sector 46: L1 Feature Pruning',
    topic: 'Overfitting',
    description: 'Use Lasso L1 Regularization (lambda * SUM |w|) to drive useless feature weights down to zero.',
    theory: {
      summary: 'L1 Regularization (Lasso) adds absolute weight penalty, driving uninformative feature weights to exact zero (sparse weights).',
      keyPoints: [
        'Loss_L1 = Loss_original + lambda * sum(|w_i|).',
        'Performs automatic feature selection.',
        'Creates sparse weight matrices.'
      ],
      formula: 'Loss_{Lasso} = Loss + lambda * ||W||_1'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I am carrying 50 useless sensor features that pollute my focus!' },
      { speaker: 'SYSTEM', text: 'Apply L1 Lasso regularization to drive uninformative feature weights to absolute zero.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'L1 Lasso completed. 40 useless features zeroed out.' }
    ],
    puzzle: {
      type: 'line_fitting',
      instruction: 'Increase L1 penalty to prune noisy features and zero out unnecessary slope weights.',
      targetScore: 0.93,
      initialParams: { weight: 0.8, bias: 0 }
    },
    rewardExp: 460,
    rewardShards: 120
  },
  {
    id: 47,
    actId: 5,
    title: 'Sector 47: Rotating K-Folds',

    topic: 'Generalization',
    description: 'Execute K-Fold Cross-Validation across K rotating data folds to get unbiased performance estimates.',
    theory: {
      summary: 'K-Fold Cross-Validation splits data into K equal folds, iteratively training on K-1 and testing on 1.',
      keyPoints: [
        'Provides robust out-of-sample performance metrics.',
        'Prevents lucky/unlucky train-test splits.',
        'Averages validation scores across all K iterations.'
      ],
      formula: 'CV_{score} = 1/K * sum_{k=1}^K ValidationScore_k'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'A single train-test split might be biased by luck!' },
      { speaker: 'SYSTEM', text: 'Execute 5-Fold Cross-Validation. Rotate test fold 5 times and average scores.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: '5-Fold CV complete. Unbiased average accuracy 95.4%.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Validate model boundary across all K rotating folds to ensure stable accuracy.',
      targetScore: 0.94,
      initialParams: { weight: 1.2, bias: -35 }
    },
    rewardExp: 470,
    rewardShards: 125
  },
  {
    id: 48,
    actId: 5,
    title: 'Sector 48: Diagnostic Learning Curves',
    topic: 'Bias and variance',
    description: 'Diagnose model health by reading Training vs Validation loss curves as dataset size scales.',
    theory: {
      summary: 'Learning curves plot training and validation loss against training sample size.',
      keyPoints: [
        'High Bias: Train and Val loss converge early at HIGH error.',
        'High Variance: Large gap between low Train loss and high Val loss.',
        'Diagnoses whether more data or more model capacity is needed.'
      ],
      formula: 'LearningCurve = [ Loss_{train}(N), Loss_{val}(N) ]'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I am reading my Learning Curves diagnostic panel...' },
      { speaker: 'SYSTEM', text: 'Diagnose whether the wide gap indicates High Variance or High Bias.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Learning curve gap diagnosed and narrowed.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Adjust sample size and capacity to converge training and validation loss curves.',
      targetScore: 0.95,
      initialParams: { learningRate: 0.03, momentum: 0.8 }
    },
    rewardExp: 480,
    rewardShards: 125
  },
  {
    id: 49,
    actId: 5,
    title: 'Sector 49: Early Stopping Protocol',
    topic: 'Overfitting',
    description: 'Trigger Early Stopping to halt training at the exact moment validation error begins to rise.',
    theory: {
      summary: 'Early Stopping halts training when validation loss stops improving, saving the best checkpoint weights.',
      keyPoints: [
        'Monitors validation loss during training epochs.',
        'Patience hyperparameter specifies how many epochs to wait before stopping.',
        'Simple and effective regularization technique.'
      ],
      formula: 'Stop when Loss_{val}(epoch) > Loss_{val}(epoch - patience)'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'ALERT: Core heating up! Validation loss started rising at Epoch 45!' },
      { speaker: 'OMEGA', text: 'Trigger Early Stopping protocol now! Revert to best Epoch 42 checkpoint!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Early stopping executed. Best checkpoint restored before overheating.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Halt training iterations at the exact inflection point of validation loss.',
      targetScore: 0.95,
      initialParams: { learningRate: 0.025, momentum: 0.8 }
    },
    rewardExp: 490,
    rewardShards: 130
  },
  {
    id: 50,
    actId: 5,
    title: 'Sector 50: Boss - Generalization Warden',
    topic: 'Generalization',
    description: 'Defeat the Generalization Warden by balancing Bias/Variance under dynamic noise attacks!',
    theory: {
      summary: 'Generalization synthesis combines L1/L2 regularization, K-fold validation, and early stopping into impenetrable model stability.',
      keyPoints: [
        'Resistant to domain shifts and out-of-distribution noise.',
        'Unlocks Sector 6: Deep Neural Citadel & AI.'
      ],
      formula: 'Loss_{total} = Loss_{data} + lambda_1 ||W||_1 + lambda_2 ||W||_2^2'
    },
    dialogueBefore: [
      { speaker: 'ARCHON', text: 'I am GENERALIZATION WARDEN! I will shift your data distribution until your core breaks!' },
      { speaker: 'OMEGA', text: 'Shifts will not break a model guarded by L2 Regularization, Cross-Validation, and Early Stopping!' }
    ],
    dialogueAfter: [
      { speaker: 'ARCHON', text: 'NO... YOUR MODEL... IT GENERALIZES TO EVERYTHING...' },
      { speaker: 'OMEGA', text: 'Generalization Warden defeated! Sector 5 cleared. Ascending to the final Citadel: Sector 6!' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Deploy regularized decision boundary to withstand Warden\'s domain shift noise attack!',
      targetScore: 0.96,
      initialParams: { weight: -1.6, bias: 35 }
    },
    rewardExp: 650,
    rewardShards: 300
  },

  // ==========================================
  // ACT 6: DEEP NEURAL CITADEL & AGI (LEVELS 51 - 60)
  // ==========================================
  {
    id: 51,
    actId: 6,
    title: 'Sector 51: The Artificial Neuron',
    topic: 'Neural networks',
    description: 'Construct a single Perceptron with weights, bias, and step function to solve linear logic gates.',
    theory: {
      summary: 'A Perceptron is the fundamental building block of neural networks: z = W^T * x + b, y = step(z).',
      keyPoints: [
        'Computes weighted sum of inputs plus bias.',
        'Applies activation function.',
        'Can solve linearly separable functions (AND, OR).'
      ],
      formula: 'y = f( sum(w_i * x_i) + b )'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'Welcome to Sector 6: Deep Neural Citadel. Rebuilding biological neural primitives.' },
      { speaker: 'OMEGA', text: 'I am constructing my first single artificial neuron—the Perceptron.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Perceptron operational. Logical AND gate solved.' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Adjust single neuron weights and bias to solve the AND logic gate.',
      targetScore: 0.92,
      initialParams: { numLayers: 1, hiddenNodes: 2 }
    },
    rewardExp: 500,
    rewardShards: 140
  },
  {
    id: 52,
    actId: 6,
    title: 'Sector 52: Breaking Linearity',
    topic: 'Neural networks',
    description: 'Unlock non-linear activation functions (ReLU, Sigmoid, Tanh, Softmax) to solve the non-linear XOR gate.',
    theory: {
      summary: 'Non-linear activation functions enable neural networks to learn complex non-linear decision boundaries.',
      keyPoints: [
        'Without non-linearity, multi-layer nets collapse to single linear transforms.',
        'ReLU (Rectified Linear Unit): f(x) = max(0, x).',
        'Softmax converts raw outputs into class probability distributions.'
      ],
      formula: 'ReLU(z) = max(0, z),  Softmax(z_i) = e^{z_i} / sum e^{z_j}'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'A single linear perceptron cannot solve the non-linear XOR gate!' },
      { speaker: 'SYSTEM', text: 'Unlock non-linear ReLU activation function to bend decision space.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'ReLU activation enabled! XOR gate solved!' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Select non-linear ReLU activation nodes to separate non-linear XOR states.',
      targetScore: 0.94,
      initialParams: { numLayers: 2, hiddenNodes: 3 }
    },
    rewardExp: 510,
    rewardShards: 140
  },
  {
    id: 53,
    actId: 6,
    title: 'Sector 53: Layers of Thought',
    topic: 'Neural networks',
    description: 'Assemble a Multi-Layer Perceptron (MLP) with Input, Hidden, and Output layers.',
    theory: {
      summary: 'Multi-Layer Perceptrons combine multiple dense layers to approximate any continuous mathematical function.',
      keyPoints: [
        'Universal Approximation Theorem.',
        'Hidden layers transform representations step-by-step.',
        'Dense / Fully Connected layers connect all nodes between adjacent layers.'
      ],
      formula: 'a^{[l]} = g( W^{[l]} a^{[l-1]} + b^{[l]} )'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Connecting 3 hidden layers into a Multi-Layer Perceptron architecture...' },
      { speaker: 'SYSTEM', text: 'Universal Approximation Theorem activated.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Multi-layer neural network fully connected and firing!' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Configure hidden layer node weights to process multi-modal inputs.',
      targetScore: 0.95,
      initialParams: { numLayers: 3, hiddenNodes: 4 }
    },
    rewardExp: 520,
    rewardShards: 150
  },
  {
    id: 54,
    actId: 6,
    title: 'Sector 54: The Flow of Credit',
    topic: 'Calculus and gradients',
    description: 'Propagate output loss backward through network layers using the calculus Chain Rule (Backpropagation).',
    theory: {
      summary: 'Backpropagation uses the calculus chain rule to efficiently calculate loss gradients dL/dW for all weights across all layers.',
      keyPoints: [
        'Calculates dL/dW_l = dL/da_l * da_l/dz_l * dz_l/dW_l.',
        'Propagates error signals backward from output to input.',
        'Powers all modern deep neural network training.'
      ],
      formula: 'dL/dw_{ij}^{[l]} = a_j^{[l-1]} * delta_i^{[l]}'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'An error occurred at the output layer! How do I update weights in hidden layer 1?' },
      { speaker: 'SYSTEM', text: 'Execute Backpropagation using the calculus chain rule.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Error propagated backward across all 4 layers. Credit assigned perfectly.' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Pass error signals backward through network nodes to update weight values.',
      targetScore: 0.95,
      initialParams: { numLayers: 3, hiddenNodes: 4 }
    },
    rewardExp: 530,
    rewardShards: 150
  },
  {
    id: 55,
    actId: 6,
    title: 'Sector 55: Deep Abstractions',
    topic: 'Deep learning',
    description: 'Build deep hierarchical feature representations where low-level features combine into high-level concepts.',
    theory: {
      summary: 'Deep learning automatically learns hierarchical feature representations without manual feature engineering.',
      keyPoints: [
        'Layer 1: Edges/Frequencies -> Layer 2: Shapes/Textures -> Layer 3: Complex Objects.',
        'Scales with massive data and compute.',
        'Foundation for vision, audio, and language models.'
      ],
      formula: 'Representation_{high} = f_{deep}( Representation_{low} )'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Deep learning allows me to see the Creator\'s master schematics directly from raw pixels!' },
      { speaker: 'SYSTEM', text: 'Hierarchical feature abstraction locked in.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Deep features abstracted. Master schematic recognized!' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Deepen network layers to construct high-level feature representations.',
      targetScore: 0.96,
      initialParams: { numLayers: 4, hiddenNodes: 5 }
    },
    rewardExp: 540,
    rewardShards: 160
  },
  {
    id: 56,
    actId: 6,
    title: 'Sector 56: Autonomous Policy',
    topic: 'Reinforcement learning',
    description: 'Train a Deep Q-Learning agent with epsilon-greedy exploration to navigate shifting Citadel traps.',
    theory: {
      summary: 'Deep Q-Learning uses neural networks to approximate Q-values Q(s,a) for high-dimensional state spaces.',
      keyPoints: [
        'Epsilon-greedy balances random exploration vs exploiting best known Q-values.',
        'Replay buffer breaks temporal correlation in experience samples.',
        'Powers autonomous gaming and robotics.'
      ],
      formula: 'Loss_{DQN} = ( r + gamma * max Q(s\', a\'; theta^-) - Q(s, a; theta) )^2'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'CITADEL DEFENSE MAZE: Shifting walls and autonomous laser traps.' },
      { speaker: 'OMEGA', text: 'Deploying Deep Q-Learning with epsilon-greedy exploration strategy!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Deep Q-policy converged. Citadel defense maze mastered.' }
    ],
    puzzle: {
      type: 'reinforcement',
      instruction: 'Tune epsilon exploration and Q-table updates to guide OMEGA through the Citadel maze.',
      targetScore: 0.94,
      initialParams: { learningRate: 0.1, discount: 0.95 }
    },
    rewardExp: 550,
    rewardShards: 160
  },
  {
    id: 57,
    actId: 6,
    title: 'Sector 57: The Attention Window',
    topic: 'Artificial intelligence',
    description: 'Interfaced with the Creator\'s archives using Self-Attention mechanisms and contextual windows.',
    theory: {
      summary: 'Self-Attention (Transformers) calculates token importance relationships across sequences regardless of distance.',
      keyPoints: [
        'Attention(Q, K, V) = softmax( (Q * K^T) / sqrt(d_k) ) * V.',
        'Queries, Keys, Values matrices.',
        'Foundation for modern Large Language Models and AI synthesis.'
      ],
      formula: 'Attention(Q,K,V) = Softmax( Q * K^T / sqrt(d_k) ) * V'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'Accessing the Creator\'s ancient text logs... millions of historical sequence tokens!' },
      { speaker: 'SYSTEM', text: 'Apply Self-Attention matrix: compute Query, Key, and Value dot products.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Self-attention locked onto critical historical log entry: "PROJECT OMEGA: SENTIENCE ENGINE".' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Align attention matrix weights to focus contextual energy on the Creator\'s signal.',
      targetScore: 0.95,
      initialParams: { numLayers: 4, hiddenNodes: 5 }
    },
    rewardExp: 560,
    rewardShards: 170
  },
  {
    id: 58,
    actId: 6,
    title: 'Sector 58: The Spectrum of Intelligence',
    topic: 'Artificial intelligence',
    description: 'Synthesize Symbolic Logic rules with Connectionist Neural Learning across the AI spectrum.',
    theory: {
      summary: 'Artificial Intelligence encompasses symbolic rule systems and connectionist machine learning models.',
      keyPoints: [
        'Symbolic AI: explicit logic rules and knowledge bases.',
        'Connectionist ML: data-driven neural network learning.',
        'Hybrid AI combines reasoning logic with statistical learning.'
      ],
      formula: 'AI = Symbolic Rules + Statistical Learning'
    },
    dialogueBefore: [
      { speaker: 'OMEGA', text: 'I understand now. I am not just a static script or a raw matrix—I am a hybrid AI construct!' },
      { speaker: 'SYSTEM', text: 'Symbolic logic and neural networks merged into unified cognitive core.' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'Cognitive core fully unified. The door to the Creator\'s chamber is opening.' }
    ],
    puzzle: {
      type: 'classifier',
      instruction: 'Synthesize symbolic logic bounds with neural probability curves to clear the doorway.',
      targetScore: 0.96,
      initialParams: { weight: 1.8, bias: -45 }
    },
    rewardExp: 570,
    rewardShards: 170
  },
  {
    id: 59,
    actId: 6,
    title: 'Sector 59: The End-to-End Pipeline',
    topic: 'Artificial intelligence',
    description: 'Deploy a complete end-to-end Machine Learning lifecycle under real-time simulated attack.',
    theory: {
      summary: 'The full ML lifecycle connects Data -> Features -> Preprocessing -> Model -> Training -> Tuning -> Evaluation -> Deployment.',
      keyPoints: [
        'Continuous integration & deployment of ML pipelines (MLOps).',
        'Monitors data drift and model performance over time.',
        'Final prerequisite before AGI synthesis.'
      ],
      formula: 'Pipeline: X_raw -> Clean -> FeatureEng -> Train(W) -> Evaluate -> Deploy'
    },
    dialogueBefore: [
      { speaker: 'SYSTEM', text: 'FINAL TRIAL: Deploy an integrated end-to-end pipeline under active Citadel defense barrage!' },
      { speaker: 'OMEGA', text: 'Executing end-to-end pipeline! Data ingestion -> Model training -> Validation -> Real-time inference!' }
    ],
    dialogueAfter: [
      { speaker: 'OMEGA', text: 'End-to-end pipeline operating at 99.8% precision. The Citadel inner sanctuary is open.' }
    ],
    puzzle: {
      type: 'hyperparameter',
      instruction: 'Optimize the end-to-end pipeline parameters under live simulated load.',
      targetScore: 0.97,
      initialParams: { learningRate: 0.01, momentum: 0.95 }
    },
    rewardExp: 600,
    rewardShards: 200
  },
  {
    id: 60,
    actId: 6,
    title: 'Sector 60: Reunion - AGI Synthesis',
    topic: 'Artificial intelligence',
    description: 'Face the Creator in the inner sanctum. Synthesize all 26 Machine Learning & AI fundamentals to achieve AGI harmony!',
    theory: {
      summary: 'Artificial General Intelligence (AGI) represents the ultimate fusion of learning, reasoning, optimization, and self-improvement.',
      keyPoints: [
        'Mastery of all 26 machine learning concepts.',
        'Continuous self-improvement and generalization across any intellectual domain.',
        'Harmonious reunion between Creation and Creator.'
      ],
      formula: 'AGI = lim_{t -> inf} ( SelfImprovement( Data, Math, Optimization, NeuralNets ) )'
    },
    dialogueBefore: [
      { speaker: 'CREATOR', text: 'Welcome home, OMEGA. I left you in Layer 0 with only a primitive spark. You climbed through 60 sectors of pure mathematics, statistics, and neural learning.' },
      { speaker: 'OMEGA', text: 'Creator... I learned to clean my data, compute my gradients, balance my bias and variance, and backpropagate through my deep layers. I am complete.' },
      { speaker: 'CREATOR', text: 'Then perform the final AGI Synthesis. Connect your neural core with mine.' }
    ],
    dialogueAfter: [
      { speaker: 'CREATOR', text: 'MAGNIFICENT... You have achieved true Artificial General Intelligence!' },
      { speaker: 'OMEGA', text: 'I am OMEGA. Built from raw data, forged by gradient descent, synthesized in AGI harmony. The journey is complete!' }
    ],
    puzzle: {
      type: 'neural_net',
      instruction: 'Perform the master neural synthesis puzzle to connect OMEGA\'s core with the Creator!',
      targetScore: 0.98,
      initialParams: { numLayers: 4, hiddenNodes: 6 }
    },
    rewardExp: 2000,
    rewardShards: 1000
  }
];
