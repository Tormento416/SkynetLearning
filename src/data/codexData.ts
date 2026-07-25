import type { CodexTopic } from '../types/game';

export const CODEX_DATA: CodexTopic[] = [
  {
    id: 'data',
    title: 'Data (Raw Signals & Datasets)',
    actId: 1,
    category: 'Foundations',
    summary: 'The lifeblood of Machine Learning: structured or unstructured representations of observations from the real world.',
    explanation: 'Data consists of collection of records (samples/instances). In tabular data, rows represent individual samples (e.g. patients, sensor readings) and columns represent attributes. Data can be quantitative (numerical) or qualitative (categorical). Clean, high-quality data is required because machine learning models strictly follow the Garbage In, Garbage Out principle.',
    keyTakeaways: [
      'Data is structured (tables, CSVs) or unstructured (images, audio, text).',
      'A dataset $D = \\{(x_1, y_1), (x_2, y_2), \\dots, (x_N, y_N)\\}$ contains $N$ samples.',
      'Data quality determines model ceiling performance.'
    ]
  },
  {
    id: 'features',
    title: 'Features (Input Variables)',
    actId: 1,
    category: 'Foundations',
    summary: 'Individual measurable properties or characteristics of a phenomenon being observed, denoted as $X$.',
    explanation: 'Features are the numeric or categorical inputs passed to a model to make predictions. In a 2D feature vector $x = [x_1, x_2]^T$, $x_1$ could be memory usage and $x_2$ core temperature. Designing informative features allows models to easily find decision boundaries.',
    formulas: ['$x = [x_1, x_2, \\dots, x_d]^T \\in \\mathbb{R}^d$'],
    keyTakeaways: [
      'Features represent dimensions in high-dimensional feature space.',
      'Numerical features can be continuous or discrete.',
      'Categorical features must be encoded numerically.'
    ]
  },
  {
    id: 'labels',
    title: 'Labels & Targets (Ground Truth)',
    actId: 1,
    category: 'Foundations',
    summary: 'The true output value or target variable $y$ that a supervised model attempts to predict.',
    explanation: 'In supervised learning, every input feature vector $x_i$ is paired with a target ground-truth label $y_i$. If $y$ is a discrete category (e.g. "Virus" vs "Clean"), it is a Classification problem. If $y$ is a continuous real number (e.g. "Temperature = 87.4°C"), it is a Regression problem.',
    formulas: ['$y \\in \\{0, 1\\} \\quad \\text{(Binary Classification)}$', '$y \\in \\mathbb{R} \\quad \\text{(Regression)}$'],
    keyTakeaways: [
      'Labels provide the supervision signal during model training.',
      'Continuous targets = Regression.',
      'Categorical targets = Classification.'
    ]
  },
  {
    id: 'preprocessing',
    title: 'Data Preprocessing',
    actId: 1,
    category: 'Foundations',
    summary: 'The systematic cleaning, imputing, and scaling of raw data before passing it into ML algorithms.',
    explanation: 'Raw data is often noisy, incomplete, or measured on vastly different scales (e.g. Age 0-100 vs Income 0-1,000,000). Preprocessing includes handling missing values (imputation), scaling numerical features so one feature doesn\'t dominate gradient updates (MinMax Scaling, Standard Scaling z-score), and encoding categories.',
    formulas: [
      '$x_{\\text{scaled}} = \\frac{x - \\text{min}}{\\text{max} - \\text{min}} \\quad \\text{(MinMax)}$',
      '$z = \\frac{x - \\mu}{\\sigma} \\quad \\text{(Standardization)}$'
    ],
    keyTakeaways: [
      'Features on different scales distort distance metrics (KNN, K-Means) and slow down Gradient Descent.',
      'Standardization transforms data to mean=0 and variance=1.',
      'Imputation replaces missing values with mean/median or predicted values.'
    ]
  },
  {
    id: 'feature_engineering',
    title: 'Feature Engineering',
    actId: 1,
    category: 'Foundations',
    summary: 'The creative process of transforming raw data into new, more informative features using domain knowledge.',
    explanation: 'Feature engineering involves combining existing features (ratios, products), extracting polynomial terms ($x^2, x_1 x_2$), or transforming distributions (log transforms). Good feature engineering can enable a simple linear model to solve complex non-linear problems.',
    formulas: ['$x_{\\text{new}} = x_1 \\cdot x_2$, $x_{\\text{poly}} = x_1^2$'],
    keyTakeaways: [
      'Interaction terms allow models to capture non-linear synergies between variables.',
      'One-Hot Encoding converts $K$ categorical states into $K$ binary indicator columns.',
      'Domain expertise drives effective feature selection and creation.'
    ]
  },
  {
    id: 'probability_stats',
    title: 'Probability and Statistics',
    actId: 1,
    category: 'Mathematics',
    summary: 'The mathematical framework for quantifying randomness, modeling noise, and inferring parameters from data.',
    explanation: 'Probability provides tools to handle uncertainty in real-world systems. Key statistical tools include expected values (mean $\\mu$), spread (variance $\\sigma^2$), Gaussian normal distributions $\\mathcal{N}(\\mu, \\sigma^2)$, and Bayes Theorem for updating belief based on new evidence.',
    formulas: [
      '$P(A|B) = \\frac{P(B|A) P(A)}{P(B)} \\quad \\text{(Bayes Theorem)}$',
      '$\\mu = \\frac{1}{N} \\sum x_i, \\quad \\sigma^2 = \\frac{1}{N} \\sum (x_i - \\mu)^2$'
    ],
    keyTakeaways: [
      'Mean represents central tendency; Variance measures dispersion.',
      'Bayes theorem underpins Naive Bayes classifiers and Bayesian machine learning.',
      'Normal distribution describes many natural phenomena.'
    ]
  },
  {
    id: 'supervised_learning',
    title: 'Supervised Learning',
    actId: 1,
    category: 'Paradigm',
    summary: 'Learning a mapping function $f: X \\to Y$ from labeled input-output training pairs.',
    explanation: 'The machine is provided both features $X$ and true targets $Y$. The goal of the algorithm is to discover a hypothesis function $\\hat{y} = f(X; w)$ that accurately predicts targets for new, unseen inputs.',
    formulas: ['$\\hat{y} = f(x; w)$'],
    keyTakeaways: [
      'Requires labeled data.',
      'Includes Regression (predicting numbers) and Classification (predicting classes).',
      'Evaluated by comparing predicted $\\hat{y}$ against ground truth $y$.'
    ]
  },
  {
    id: 'unsupervised_learning',
    title: 'Unsupervised Learning',
    actId: 1,
    category: 'Paradigm',
    summary: 'Discovering latent patterns, groupings, or structures in unlabeled data $X$ without target labels $Y$.',
    explanation: 'Without teacher supervision or ground truth labels, unsupervised models analyze data geometry, probability distributions, or spatial distances to uncover intrinsic structures (e.g. clustering user segments, reducing dimensions with PCA).',
    keyTakeaways: [
      'No labeled targets required.',
      'Main tasks: Clustering (K-Means, DBSCAN), Dimensionality Reduction (PCA), Anomaly Detection.',
      'Uncovers hidden data distributions.'
    ]
  },
  {
    id: 'reinforcement_learning',
    title: 'Reinforcement Learning',
    actId: 1,
    category: 'Paradigm',
    summary: 'Learning optimal sequences of actions through trial-and-error interactions with an environment to maximize cumulative reward.',
    explanation: 'An agent observes state $s_t$, chooses action $a_t$, receives reward $r_{t+1}$, and transitions to new state $s_{t+1}$. Through algorithms like Q-Learning or Policy Gradients, the agent learns a policy $\\pi(a|s)$ that maximizes total discounted long-term rewards.',
    formulas: ['$Q(s, a) \\leftarrow Q(s, a) + \\alpha \\left[ r + \\gamma \\max_{a\'} Q(s\', a\') - Q(s, a) \\right]$'],
    keyTakeaways: [
      'Driven by rewards and penalties rather than static labels.',
      'Balances Exploration (trying unknown actions) vs Exploitation (using known good actions).',
      'Used in robotics, game AI, and autonomous navigation.'
    ]
  },
  {
    id: 'linear_algebra',
    title: 'Linear Algebra',
    actId: 2,
    category: 'Mathematics',
    summary: 'The study of vectors, vector spaces, and matrix linear transformations underpinning tensor computations.',
    explanation: 'ML processes datasets as multi-dimensional tensors. Matrix multiplication $Y = XW + b$ performs simultaneous linear combinations across thousands of features and samples in parallel.',
    formulas: [
      '$a \\cdot b = \\sum_{i=1}^d a_i b_i = \\|a\\| \\|b\\| \\cos(\\theta)$',
      '$A \\cdot B = C \\quad \\text{where } c_{ij} = \\sum_k a_{ik} b_{kj}$'
    ],
    keyTakeaways: [
      'Vectors store feature states; Matrices store datasets and layer weights.',
      'Dot products compute directional alignment and geometric similarity.',
      'GPU hardware accelerates parallel matrix multiplications.'
    ]
  },
  {
    id: 'calculus_gradients',
    title: 'Calculus and Gradients',
    actId: 2,
    category: 'Mathematics',
    summary: 'The mathematical study of continuous change and vector derivatives that direct model optimization.',
    explanation: 'Calculus provides derivatives $\\frac{df}{dx}$ measuring instantaneous rate of change. For multi-variable loss functions $L(w_1, w_2, \\dots, w_n)$, the Gradient vector $\\nabla L$ points in the direction of steepest loss increase. Moving opposite the gradient ($-\\nabla L$) decreases error.',
    formulas: ['$\\nabla L(w) = \\left[ \\frac{\\partial L}{\\partial w_1}, \\frac{\\partial L}{\\partial w_2}, \\dots, \\frac{\\partial L}{\\partial w_d} \\right]^T$'],
    keyTakeaways: [
      'Derivative = instantaneous slope of a function.',
      'Gradient vector $\\nabla L$ points uphill toward maximum loss.',
      'Gradient Descent moves opposite the gradient ($-\\nabla L$) to minimize error.'
    ]
  },
  {
    id: 'loss_function',
    title: 'Loss Functions (Cost / Objective)',
    actId: 2,
    category: 'Core Concepts',
    summary: 'A mathematical function $L(\\hat{y}, y)$ that quantifies how wrong a model\'s predictions are compared to truth.',
    explanation: 'The loss function maps model errors into a single scalar penalty score. Lower loss indicates better model fit. Popular loss functions include Mean Squared Error (MSE) for regression and Cross-Entropy Loss for classification.',
    formulas: [
      '$MSE = \\frac{1}{N} \\sum_{i=1}^N (y_i - \\hat{y}_i)^2$',
      '$BCE = -\\frac{1}{N} \\sum_{i=1}^N \\left[ y_i \\log(\\hat{y}_i) + (1-y_i) \\log(1-\\hat{y}_i) \\right]$'
    ],
    keyTakeaways: [
      'Regression losses: MSE, MAE, Huber Loss.',
      'Classification losses: Binary Cross-Entropy, Categorical Cross-Entropy.',
      'Optimization algorithms work strictly to minimize loss.'
    ]
  },
  {
    id: 'algorithms',
    title: 'Algorithms vs Models',
    actId: 2,
    category: 'Core Concepts',
    summary: 'An Algorithm is the step-by-step procedure used to learn parameters; a Model is the resulting learned artifact.',
    explanation: 'For example, Gradient Descent is an optimization Algorithm. When run on linear hypothesis equations with a training dataset, it outputs a trained Linear Regression Model containing fixed weights $W$ and bias $b$.',
    keyTakeaways: [
      'Algorithm = Procedure / Recipe (e.g. Gradient Descent, K-Means algorithm).',
      'Model = Trained output containing learned parameters $W, b$.',
      'Code executes the algorithm to generate the model.'
    ]
  },
  {
    id: 'models',
    title: 'Models (Learned Hypothesis Functions)',
    actId: 2,
    category: 'Core Concepts',
    summary: 'A mathematical structure $f(x; W)$ parameterized by weights $W$ that transforms inputs into predicted outputs.',
    explanation: 'Models range from simple parametric equations ($y = wx + b$) to deep neural networks containing billions of tunable weights. During training, model weights are adjusted until loss reaches a minimum.',
    keyTakeaways: [
      'Parameters ($W, b$) are internal variables learned from data.',
      'Hyperparameters are external settings chosen before training starts.',
      'A model generalizes past patterns to predict new scenarios.'
    ]
  },
  {
    id: 'optimization',
    title: 'Optimization (Gradient Descent & Adam)',
    actId: 2,
    category: 'Core Concepts',
    summary: 'The iterative algorithmic search process used to find parameter weights $W$ that minimize the loss function.',
    explanation: 'Gradient Descent updates weights step-by-step in the direction of steepest descent: $w^{(t+1)} = w^{(t)} - \\alpha \\nabla L(w^{(t)})$, where $\\alpha$ is the learning rate hyperparameter. Advanced optimizers like Adam use momentum and adaptive per-parameter learning rates.',
    formulas: ['$w := w - \\alpha \\frac{\\partial L}{\\partial w}$'],
    keyTakeaways: [
      'Learning Rate $\\alpha$ controls step size.',
      'Too large $\\alpha$ = overshooting and divergence.',
      'Too small $\\alpha$ = extremely slow training or getting stuck in local minima.'
    ]
  },
  {
    id: 'training',
    title: 'Training Process',
    actId: 4,
    category: 'Dynamics',
    summary: 'The iterative execution loop where data is fed through a model, loss is computed, and weights are optimized.',
    explanation: 'Training consists of multiple Epochs (complete passes over the dataset). In each epoch, data is passed in Mini-Batches to perform: (1) Forward Pass $\\hat{y} = f(x)$, (2) Loss computation $L(y, \\hat{y})$, (3) Backward Pass (Gradients), (4) Weight update.',
    keyTakeaways: [
      'Epoch = 1 complete pass over entire training set.',
      'Batch size = number of samples processed per weight update.',
      'Training loop runs until loss converges or early stopping is triggered.'
    ]
  },
  {
    id: 'inference',
    title: 'Inference (Deployment & Prediction)',
    actId: 4,
    category: 'Dynamics',
    summary: 'Using a fully trained, frozen model to execute rapid predictions on brand-new, unseen input data in production.',
    explanation: 'During inference, weight updates are disabled (no backpropagation). The model simply runs the fast forward-pass calculation $\\hat{y} = f(X_{new}; W_{frozen})$. Key operational metrics for inference are Latency (ms per request) and Throughput.',
    keyTakeaways: [
      'No gradients or weight updates during inference.',
      'Focuses on speed, low latency, and memory efficiency.',
      'Evaluates model real-world utility.'
    ]
  },
  {
    id: 'hyperparameters',
    title: 'Hyperparameters',
    actId: 4,
    category: 'Dynamics',
    summary: 'External configuration settings specified before training that control model architecture and learning speed.',
    explanation: 'Unlike model weights $W$ which are learned automatically from data, hyperparameters are set by the engineer or tuned via search algorithms (Grid Search, Random Search, Bayesian Optimization). Examples: Learning rate $\\alpha$, Batch size, Tree depth, Regularization strength $\\lambda$.',
    keyTakeaways: [
      'Set manually or found via automated hyperparameter tuning.',
      'Drastically affects training speed, model stability, and final performance.',
      'Examples: learning rate, number of layers, $K$ in KNN.'
    ]
  },
  {
    id: 'evaluation_metrics',
    title: 'Evaluation Metrics',
    actId: 4,
    category: 'Dynamics',
    summary: 'Quantitative measurements used to assess model quality and real-world performance.',
    explanation: 'Accuracy alone is misleading on imbalanced datasets. Classification relies on Precision (quality of positive calls), Recall (quantity of positive targets captured), F1-Score (harmonic mean), and ROC-AUC. Regression relies on MAE, RMSE, and $R^2$ score.',
    formulas: [
      '$\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}$',
      '$\\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}$',
      '$F1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$'
    ],
    keyTakeaways: [
      'Accuracy = overall percentage correct.',
      'Precision = when predicting positive, how often is it right?',
      'Recall = what fraction of true positives were captured?'
    ]
  },
  {
    id: 'overfitting',
    title: 'Overfitting (High Variance)',
    actId: 5,
    category: 'Model Dynamics',
    summary: 'When a model learns noisy details and random fluctuations in training data so closely that it fails to generalize.',
    explanation: 'Overfitting occurs when model capacity is too high relative to dataset size. The model achieves near-zero training error but performs poorly on validation/testing data.',
    keyTakeaways: [
      'Sign: Training error is very low, but Validation/Test error is high.',
      'Remedies: Add regularization (L1/L2), get more data, reduce model complexity, apply dropout or early stopping.'
    ]
  },
  {
    id: 'underfitting',
    title: 'Underfitting (High Bias)',
    actId: 5,
    category: 'Model Dynamics',
    summary: 'When a model is too simple to capture the underlying structure or pattern of the data.',
    explanation: 'An underfitting model cannot learn the training data well, producing high error on both training and validation sets (e.g. attempting to fit a parabola with a single flat line).',
    keyTakeaways: [
      'Sign: High error on both training and validation sets.',
      'Remedies: Increase model complexity (higher degree polynomials, deeper neural networks), engineer better features.'
    ]
  },
  {
    id: 'bias_variance',
    title: 'Bias and Variance Tradeoff',
    actId: 5,
    category: 'Model Dynamics',
    summary: 'The fundamental trade-off between systematic model error (Bias) and sensitivity to dataset variations (Variance).',
    explanation: 'Total expected test error decomposes into: Total Error = $\\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Error}$. High Bias models underfit; High Variance models overfit. The goal is finding the optimal balance point minimizing total error.',
    formulas: ['$\\text{Expected Error} = \\text{Bias}^2 + \\text{Variance} + \\sigma_{\\text{noise}}^2$'],
    keyTakeaways: [
      'Bias = error from overly simplistic assumptions.',
      'Variance = error from extreme sensitivity to small fluctuations in training data.',
      'Optimal model capacity balances both at minimum total error.'
    ]
  },
  {
    id: 'generalization',
    title: 'Generalization',
    actId: 5,
    category: 'Model Dynamics',
    summary: 'A model\'s ability to perform accurately on previously unseen data drawn from the same underlying distribution.',
    explanation: 'The ultimate objective of machine learning is not to memorize the training set, but to generalize well to real-world deployment data. Regularization, cross-validation, and train/test splits are built specifically to foster generalization.',
    keyTakeaways: [
      'Generalization Gap = Validation Error - Training Error.',
      'Small generalization gap indicates robust real-world reliability.',
      'Cross-validation gives reliable estimates of generalization performance.'
    ]
  },
  {
    id: 'neural_networks',
    title: 'Neural Networks (Artificial Neural Nets)',
    actId: 6,
    category: 'Deep Learning',
    summary: 'Computational models inspired by biological neural brains, composed of interconnected layers of artificial neurons.',
    explanation: 'A Multi-Layer Perceptron (MLP) passes inputs through multiple hidden layers of linear combinations ($z = Wx+b$) and non-linear activations ($a = \\sigma(z)$). According to the Universal Approximation Theorem, neural networks can approximate any continuous function given sufficient hidden units.',
    formulas: [
      '$z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$',
      '$a^{[l]} = g(z^{[l]}) \\quad \\text{where } g \\text{ is non-linear activation}$'
    ],
    keyTakeaways: [
      'Composed of Input Layer, Hidden Layer(s), and Output Layer.',
      'Non-linear activation functions (ReLU, Sigmoid) enable networks to learn complex non-linear shapes.',
      'Backpropagation updates weights across all layers using the calculus chain rule.'
    ]
  },
  {
    id: 'deep_learning',
    title: 'Deep Learning',
    actId: 6,
    category: 'Deep Learning',
    summary: 'A subset of ML using neural networks with multiple hidden layers to automatically learn hierarchical feature representations.',
    explanation: 'Traditional ML relies on manual feature engineering. Deep learning automatically learns hierarchical feature representations directly from raw data—lower layers detect simple edges/frequencies, middle layers detect shapes/textures, and upper layers recognize complex semantic concepts.',
    keyTakeaways: [
      'Eliminates need for manual feature extraction.',
      'Scales performance dramatically with massive datasets and GPU compute.',
      'Powers computer vision, speech recognition, LLMs, and robotics.'
    ]
  },
  {
    id: 'artificial_intelligence',
    title: 'Artificial Intelligence (AI & AGI)',
    actId: 6,
    category: 'Synthesis',
    summary: 'The broader field of computer science dedicated to creating systems capable of performing tasks requiring human-like intelligence.',
    explanation: 'AI encompasses symbolic logic, rule systems, and machine learning. Machine Learning is a subset of AI where systems learn from data rather than hardcoded rules. Deep Learning is a specialized subfield of ML using multi-layer neural networks. Artificial General Intelligence (AGI) represents systems capable of autonomous reasoning, learning, and generalizing across any intellectual task.',
    keyTakeaways: [
      'AI > Machine Learning > Deep Learning.',
      'Narrow AI excels at specific tasks (e.g. chess, image tagging).',
      'AGI represents versatile, autonomous general intelligence.'
    ]
  }
];
