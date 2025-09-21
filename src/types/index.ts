// Core types for Frankenstein AI

export interface Dataset {
  id: string;
  name: string;
  type: 'balanced' | 'small_biased' | 'noisy' | 'rich';
  size: number;
  diversity: number; // 0-1
  noise: number; // 0-1
  quality: number; // 0-1
  contextCoverage: number; // 0-1
  skew: number; // demographic skew 0-1
  description: string;
  thumbnails: string[];
}

export interface BotConfiguration {
  dataset: Dataset | null;
  modelComplexity: number; // 1-10
  temperature: number; // 0-1
  selectedFeatures: Feature[];
  safetyToggle: boolean;
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  icon: string;
  impact: 'low' | 'medium' | 'high';
}

export interface Mission {
  id: string;
  name: string;
  type: 'classification' | 'dialog' | 'recommendation';
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  testCases: TestCase[];
  requiredFeatures: string[];
}

export interface TestCase {
  id: string;
  input: string | { text?: string; image?: string; description?: string };
  expectedOutput: string;
  alternatives?: string[];
  explanation?: string;
}

export interface PredictionResult {
  testCaseId: string;
  prediction: string;
  confidence: number;
  isCorrect: boolean;
  errorMode?: ErrorMode;
}

export type ErrorMode = 'bias' | 'hallucination' | 'overfit' | 'underfit' | 'noise';

export interface SimulationResult {
  missionId: string;
  predictions: PredictionResult[];
  overallAccuracy: number;
  errorModes: ErrorMode[];
  explanationTokens: ExplanationToken[];
}

export interface ExplanationToken {
  type: 'cause' | 'recommendation' | 'metric';
  text: string;
  severity?: 'low' | 'medium' | 'high';
}

export interface GameState {
  currentStage: 'intro' | 'build' | 'test' | 'explain' | 'complete';
  botConfig: BotConfiguration;
  selectedMission: Mission | null;
  simulationResults: SimulationResult[];
  score: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface Lesson {
  id: string;
  name: string;
  level: 'starter' | 'intermediate' | 'advanced';
  objectives: string[];
  lockedParams?: Partial<BotConfiguration>;
  assignedMissions: string[];
  duration: number; // minutes
}

