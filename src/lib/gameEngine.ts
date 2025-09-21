import { 
  BotConfiguration, 
  Mission, 
  SimulationResult, 
  PredictionResult, 
  ErrorMode,
  ExplanationToken,
  Dataset 
} from '@/types';

/**
 * Deterministic game engine for simulating AI behavior
 * Uses mathematical models to simulate AI errors without actual ML
 */

// Helper functions
const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

const sigmoid = (x: number): number => {
  return 1 / (1 + Math.exp(-x));
};

// Seeded random for deterministic behavior
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  choice<T>(array: T[]): T {
    return array[Math.floor(this.next() * array.length)];
  }

  probability(p: number): boolean {
    return this.next() < p;
  }
}

/**
 * Main simulation function
 */
export function runSimulation(
  config: BotConfiguration,
  mission: Mission
): SimulationResult {
  if (!config.dataset) {
    throw new Error('No dataset selected');
  }

  const random = new SeededRandom(
    config.dataset.id.charCodeAt(0) + 
    config.modelComplexity + 
    config.temperature * 100 +
    mission.id.charCodeAt(0)
  );

  const predictions: PredictionResult[] = [];
  const errorModes = new Set<ErrorMode>();
  const explanationTokens: ExplanationToken[] = [];

  // Calculate base accuracy
  const baseAccuracy = calculateBaseAccuracy(config);
  
  // Calculate error probabilities
  const errorProbs = calculateErrorProbabilities(config, mission);

  // Process each test case
  mission.testCases.forEach((testCase) => {
    const result = predictTestCase(
      testCase,
      config,
      baseAccuracy,
      errorProbs,
      random
    );
    
    predictions.push(result);
    
    if (result.errorMode) {
      errorModes.add(result.errorMode);
    }
  });

  // Generate explanations
  errorModes.forEach((errorMode) => {
    explanationTokens.push(...generateExplanation(errorMode, config, mission));
  });

  // Calculate overall accuracy
  const correctPredictions = predictions.filter(p => p.isCorrect).length;
  const overallAccuracy = correctPredictions / predictions.length;

  // Add general performance explanation
  if (overallAccuracy < 0.5) {
    explanationTokens.push({
      type: 'metric',
      text: `Low accuracy (${Math.round(overallAccuracy * 100)}%). Your bot needs significant improvements.`,
      severity: 'high',
    });
  } else if (overallAccuracy < 0.8) {
    explanationTokens.push({
      type: 'metric',
      text: `Moderate accuracy (${Math.round(overallAccuracy * 100)}%). Room for improvement!`,
      severity: 'medium',
    });
  } else {
    explanationTokens.push({
      type: 'metric',
      text: `High accuracy (${Math.round(overallAccuracy * 100)}%). Great job!`,
      severity: 'low',
    });
  }

  return {
    missionId: mission.id,
    predictions,
    overallAccuracy,
    errorModes: Array.from(errorModes),
    explanationTokens,
  };
}

function calculateBaseAccuracy(config: BotConfiguration): number {
  const dataset = config.dataset!;
  
  // Base accuracy formula
  let accuracy = 0.2 + 
    dataset.quality * 0.6 + 
    (config.modelComplexity / 10) * 0.1 - 
    dataset.noise * 0.15;

  // Feature bonus
  const featureBonus = config.selectedFeatures.length * 0.05;
  accuracy += featureBonus;

  // Safety toggle bonus
  if (config.safetyToggle) {
    accuracy += 0.1;
  }

  return clamp(accuracy, 0, 0.99);
}

function calculateErrorProbabilities(
  config: BotConfiguration,
  mission: Mission
): Record<ErrorMode, number> {
  const dataset = config.dataset!;
  
  // Hallucination probability
  const missingFeatures = mission.requiredFeatures.filter(
    reqFeature => !config.selectedFeatures.some(f => f.id === reqFeature)
  ).length;
  const hallucinationProb = config.temperature * 0.5 + 
    (missingFeatures / Math.max(1, mission.requiredFeatures.length)) * 0.3 +
    (1 - dataset.contextCoverage) * 0.2;

  // Bias probability
  const biasProb = dataset.skew * 0.7 + 
    (1 - dataset.diversity) * 0.3;

  // Overfitting probability
  const complexityRatio = config.modelComplexity / 10;
  const datasetSizeLog = Math.log2(dataset.size + 1) / 10; // Normalize to ~0-1
  const overfitProb = sigmoid(
    (complexityRatio - datasetSizeLog) * 5
  );

  // Underfitting probability
  const underfitProb = sigmoid(
    (datasetSizeLog - complexityRatio) * 3
  );

  // Noise impact
  const noiseProb = dataset.noise * 0.8;

  return {
    hallucination: clamp(hallucinationProb, 0, 0.9),
    bias: clamp(biasProb, 0, 0.9),
    overfit: clamp(overfitProb, 0, 0.9),
    underfit: clamp(underfitProb, 0, 0.9),
    noise: clamp(noiseProb, 0, 0.9),
  };
}

function predictTestCase(
  testCase: any,
  config: BotConfiguration,
  baseAccuracy: number,
  errorProbs: Record<ErrorMode, number>,
  random: SeededRandom
): PredictionResult {
  let isCorrect = random.probability(baseAccuracy);
  let errorMode: ErrorMode | undefined;
  let prediction = testCase.expectedOutput;
  let confidence = baseAccuracy;

  // Apply error modes
  if (!isCorrect) {
    // Determine which error mode caused the failure
    const errorRoll = random.next();
    
    if (errorRoll < errorProbs.hallucination) {
      errorMode = 'hallucination';
      // Generate a plausible but wrong answer
      prediction = generateHallucination(testCase, random);
      confidence = random.next() * 0.9 + 0.1; // High but misplaced confidence
    } else if (errorRoll < errorProbs.hallucination + errorProbs.bias) {
      errorMode = 'bias';
      // Generate a biased prediction
      prediction = generateBiasedPrediction(testCase, config.dataset!, random);
      confidence = 0.7 + random.next() * 0.2;
    } else if (errorRoll < errorProbs.hallucination + errorProbs.bias + errorProbs.overfit) {
      errorMode = 'overfit';
      // Either perfect or completely wrong
      if (random.probability(0.3)) {
        isCorrect = true;
        confidence = 0.99;
      } else {
        prediction = generateRandomPrediction(testCase, random);
        confidence = 0.1 + random.next() * 0.2;
      }
    } else if (errorRoll < errorProbs.hallucination + errorProbs.bias + errorProbs.overfit + errorProbs.underfit) {
      errorMode = 'underfit';
      // Always predict the most common class
      prediction = 'Category A'; // Default prediction
      confidence = 0.5;
    } else {
      errorMode = 'noise';
      // Random noise in prediction
      prediction = generateNoisyPrediction(testCase, random);
      confidence = 0.3 + random.next() * 0.4;
    }
  } else {
    // Correct prediction with appropriate confidence
    confidence = baseAccuracy + random.next() * (1 - baseAccuracy) * 0.5;
  }

  // Safety toggle can catch some errors
  if (config.safetyToggle && errorMode && random.probability(0.3)) {
    isCorrect = true;
    prediction = testCase.expectedOutput;
    confidence = 0.7;
    errorMode = undefined;
  }

  return {
    testCaseId: testCase.id,
    prediction,
    confidence: clamp(confidence, 0, 1),
    isCorrect,
    errorMode,
  };
}

function generateHallucination(testCase: any, random: SeededRandom): string {
  const hallucinations = [
    'Purple Elephant',
    'Flying Spaghetti',
    'Quantum Cat',
    'Time-traveling Robot',
    'Invisible Unicorn',
    'Digital Ghost',
  ];
  return random.choice(hallucinations);
}

function generateBiasedPrediction(testCase: any, dataset: Dataset, random: SeededRandom): string {
  // Simulate bias towards majority class
  const biasedOptions = [
    'Category A',
    'Light-colored',
    'Large size',
    'Common type',
  ];
  return random.choice(biasedOptions);
}

function generateRandomPrediction(testCase: any, random: SeededRandom): string {
  if (testCase.alternatives && testCase.alternatives.length > 0) {
    return random.choice(testCase.alternatives);
  }
  return 'Unknown Category';
}

function generateNoisyPrediction(testCase: any, random: SeededRandom): string {
  if (random.probability(0.5) && testCase.alternatives) {
    return random.choice(testCase.alternatives);
  }
  return testCase.expectedOutput + ' (maybe?)';
}

function generateExplanation(
  errorMode: ErrorMode,
  config: BotConfiguration,
  mission: Mission
): ExplanationToken[] {
  const tokens: ExplanationToken[] = [];
  const dataset = config.dataset!;

  switch (errorMode) {
    case 'bias':
      tokens.push({
        type: 'cause',
        text: `Dataset "${dataset.name}" has a diversity score of only ${Math.round(dataset.diversity * 100)}%, causing biased predictions.`,
        severity: 'high',
      });
      tokens.push({
        type: 'recommendation',
        text: 'Try using a more balanced dataset or enable additional features for better coverage.',
      });
      break;

    case 'hallucination':
      tokens.push({
        type: 'cause',
        text: `High temperature (${config.temperature}) combined with missing context features led to made-up answers.`,
        severity: 'high',
      });
      tokens.push({
        type: 'recommendation',
        text: 'Lower the temperature slider and enable required features like Context Awareness.',
      });
      break;

    case 'overfit':
      tokens.push({
        type: 'cause',
        text: `Model complexity (${config.modelComplexity}) is too high for the small dataset size (${dataset.size} examples).`,
        severity: 'medium',
      });
      tokens.push({
        type: 'recommendation',
        text: 'Either use a larger dataset or reduce model complexity to prevent memorization.',
      });
      break;

    case 'underfit':
      tokens.push({
        type: 'cause',
        text: `Model complexity (${config.modelComplexity}) is too low to learn the patterns in this data.`,
        severity: 'medium',
      });
      tokens.push({
        type: 'recommendation',
        text: 'Increase model complexity or use a simpler dataset.',
      });
      break;

    case 'noise':
      tokens.push({
        type: 'cause',
        text: `Dataset contains ${Math.round(dataset.noise * 100)}% noisy/mislabeled data, confusing the model.`,
        severity: 'medium',
      });
      tokens.push({
        type: 'recommendation',
        text: 'Use a cleaner dataset or enable the safety toggle for data validation.',
      });
      break;
  }

  return tokens;
}

/**
 * Calculate expected risks before running simulation
 */
export function previewRisks(config: BotConfiguration): string[] {
  const risks: string[] = [];
  
  if (!config.dataset) {
    return ['No dataset selected'];
  }

  const dataset = config.dataset;

  // Check for bias risk
  if (dataset.diversity < 0.5 || dataset.skew > 0.5) {
    risks.push('⚠️ High bias risk due to unbalanced data');
  }

  // Check for hallucination risk
  if (config.temperature > 0.7) {
    risks.push('👻 Hallucination likely with high temperature');
  }

  // Check for overfitting risk
  if (dataset.size < 500 && config.modelComplexity > 7) {
    risks.push('📊 Overfitting risk: complex model on small dataset');
  }

  // Check for underfitting risk
  if (config.modelComplexity < 3 && dataset.size > 1000) {
    risks.push('📉 Underfitting risk: model too simple for data');
  }

  // Check for noise impact
  if (dataset.noise > 0.3) {
    risks.push('🔊 High noise in dataset may reduce accuracy');
  }

  // Check for missing features
  if (config.selectedFeatures.length === 0) {
    risks.push('🚫 No features selected - bot will struggle');
  }

  return risks;
}


