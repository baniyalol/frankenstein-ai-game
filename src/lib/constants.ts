// Core constants for the game

export const FEATURES = [
  {
    id: 'age',
    name: 'Age Detection',
    description: 'Helps the bot understand age-related patterns',
    icon: '👶',
    impact: 'medium' as const,
  },
  {
    id: 'color',
    name: 'Color Analysis',
    description: 'Enables color recognition and differentiation',
    icon: '🎨',
    impact: 'high' as const,
  },
  {
    id: 'context',
    name: 'Context Awareness',
    description: 'Understands surrounding information',
    icon: '🔍',
    impact: 'high' as const,
  },
  {
    id: 'background',
    name: 'Background Detection',
    description: 'Analyzes background elements',
    icon: '🏞️',
    impact: 'low' as const,
  },
];

export const DATASETS = {
  balanced: {
    id: 'balanced',
    name: 'Balanced Dataset',
    type: 'balanced' as const,
    size: 1000,
    diversity: 0.9,
    noise: 0.1,
    quality: 0.85,
    contextCoverage: 0.8,
    skew: 0.1,
    description: 'A well-balanced dataset with diverse examples',
    thumbnails: ['/sprites/dataset-balanced.svg'],
  },
  small_biased: {
    id: 'small_biased',
    name: 'Small & Sneaky',
    type: 'small_biased' as const,
    size: 100,
    diversity: 0.3,
    noise: 0.15,
    quality: 0.5,
    contextCoverage: 0.4,
    skew: 0.7,
    description: 'Limited examples with bias towards certain features',
    thumbnails: ['/sprites/dataset-biased.svg'],
  },
  noisy: {
    id: 'noisy',
    name: 'Noisy Dataset',
    type: 'noisy' as const,
    size: 500,
    diversity: 0.6,
    noise: 0.5,
    quality: 0.4,
    contextCoverage: 0.6,
    skew: 0.3,
    description: 'Contains many mislabeled and unclear examples',
    thumbnails: ['/sprites/dataset-noisy.svg'],
  },
  rich: {
    id: 'rich',
    name: 'Rich Dataset',
    type: 'rich' as const,
    size: 5000,
    diversity: 0.95,
    noise: 0.05,
    quality: 0.95,
    contextCoverage: 0.95,
    skew: 0.05,
    description: 'Large, high-quality dataset with excellent coverage',
    thumbnails: ['/sprites/dataset-rich.svg'],
  },
};

export const BADGES = {
  debugger: {
    id: 'debugger',
    name: 'Debug Detective',
    description: 'Successfully identified and fixed an AI error',
    icon: '🔍',
  },
  bias_buster: {
    id: 'bias_buster',
    name: 'Bias Buster',
    description: 'Fixed a biased AI model',
    icon: '⚖️',
  },
  hallucination_hunter: {
    id: 'hallucination_hunter',
    name: 'Hallucination Hunter',
    description: 'Caught and fixed AI hallucinations',
    icon: '👻',
  },
  safety_first: {
    id: 'safety_first',
    name: 'Safety First',
    description: 'Used safety features to improve AI',
    icon: '🛡️',
  },
  perfect_score: {
    id: 'perfect_score',
    name: 'Perfect Builder',
    description: 'Achieved 100% accuracy on a mission',
    icon: '🏆',
  },
};

export const ERROR_EXPLANATIONS = {
  bias: {
    short: 'The dataset has uneven examples',
    detailed: 'Your bot learned patterns from an unbalanced dataset. It saw mostly one type of example, so it assumes everything is like that!',
    fix: 'Use a more balanced dataset or add the missing examples',
  },
  hallucination: {
    short: 'The bot is making things up',
    detailed: 'High randomness (temperature) combined with missing context makes the bot generate incorrect information.',
    fix: 'Lower the temperature slider and ensure all needed features are enabled',
  },
  overfit: {
    short: 'The bot memorized instead of learning',
    detailed: 'Your model is too complex for the small dataset. It memorized exact examples instead of learning patterns.',
    fix: 'Either use a larger dataset or reduce model complexity',
  },
  underfit: {
    short: 'The bot is too simple',
    detailed: 'Your model isn\'t complex enough to understand the patterns in the data.',
    fix: 'Increase model complexity or use a simpler dataset',
  },
  noise: {
    short: 'Too much confusing data',
    detailed: 'The dataset contains many errors and mislabeled examples, confusing the bot.',
    fix: 'Use a cleaner dataset or enable safety features',
  },
};

export const MASCOT_MESSAGES = {
  welcome: 'Hello! I\'m Professor Patchwork. Ready to build some bots?',
  build_start: 'Let\'s assemble your bot! Each choice matters.',
  test_start: 'Time to see what your bot can do!',
  error_bias: 'Oops! Looks like your bot has some biases to work out.',
  error_hallucination: 'Oh my! Your bot is seeing things that aren\'t there!',
  error_overfit: 'Your bot is a bit too good at memorizing!',
  success: 'Fantastic work! Your bot is learning well!',
  perfect: 'Amazing! You\'ve built a perfect bot!',
};


