import { create } from 'zustand';
import { 
  GameState, 
  BotConfiguration, 
  Mission, 
  SimulationResult,
  Badge,
  Feature,
  Dataset
} from '@/types';
import { FEATURES, BADGES } from '@/lib/constants';

interface GameStore extends GameState {
  // Actions
  setStage: (stage: GameState['currentStage']) => void;
  updateBotConfig: (config: Partial<BotConfiguration>) => void;
  setDataset: (dataset: Dataset | null) => void;
  setModelComplexity: (complexity: number) => void;
  setTemperature: (temperature: number) => void;
  toggleFeature: (featureId: string) => void;
  toggleSafety: () => void;
  selectMission: (mission: Mission) => void;
  addSimulationResult: (result: SimulationResult) => void;
  addBadge: (badgeId: string) => void;
  updateScore: (points: number) => void;
  resetGame: () => void;
}

const initialBotConfig: BotConfiguration = {
  dataset: null,
  modelComplexity: 5,
  temperature: 0.5,
  selectedFeatures: [],
  safetyToggle: false,
};

const initialState: GameState = {
  currentStage: 'intro',
  botConfig: initialBotConfig,
  selectedMission: null,
  simulationResults: [],
  score: 0,
  badges: [],
};

export const useGameState = create<GameStore>((set) => ({
  ...initialState,

  setStage: (stage) => set({ currentStage: stage }),

  updateBotConfig: (config) =>
    set((state) => ({
      botConfig: { ...state.botConfig, ...config },
    })),

  setDataset: (dataset) =>
    set((state) => ({
      botConfig: { ...state.botConfig, dataset },
    })),

  setModelComplexity: (modelComplexity) =>
    set((state) => ({
      botConfig: { ...state.botConfig, modelComplexity },
    })),

  setTemperature: (temperature) =>
    set((state) => ({
      botConfig: { ...state.botConfig, temperature },
    })),

  toggleFeature: (featureId) =>
    set((state) => {
      const feature = FEATURES.find((f) => f.id === featureId);
      if (!feature) return state;

      const selectedFeatures = state.botConfig.selectedFeatures;
      const isSelected = selectedFeatures.some((f) => f.id === featureId);

      return {
        botConfig: {
          ...state.botConfig,
          selectedFeatures: isSelected
            ? selectedFeatures.filter((f) => f.id !== featureId)
            : [...selectedFeatures, feature as Feature],
        },
      };
    }),

  toggleSafety: () =>
    set((state) => ({
      botConfig: {
        ...state.botConfig,
        safetyToggle: !state.botConfig.safetyToggle,
      },
    })),

  selectMission: (mission) => set({ selectedMission: mission }),

  addSimulationResult: (result) =>
    set((state) => {
      const newResults = [...state.simulationResults, result];
      
      // Check for badges
      const badges = [...state.badges];
      
      // Perfect score badge
      if (result.overallAccuracy === 1 && !badges.some(b => b.id === 'perfect_score')) {
        badges.push({
          ...BADGES.perfect_score,
          earnedAt: new Date(),
        });
      }
      
      // Bias buster badge
      if (state.simulationResults.some(r => r.errorModes.includes('bias')) &&
          !result.errorModes.includes('bias') &&
          !badges.some(b => b.id === 'bias_buster')) {
        badges.push({
          ...BADGES.bias_buster,
          earnedAt: new Date(),
        });
      }
      
      // Hallucination hunter badge
      if (state.simulationResults.some(r => r.errorModes.includes('hallucination')) &&
          !result.errorModes.includes('hallucination') &&
          !badges.some(b => b.id === 'hallucination_hunter')) {
        badges.push({
          ...BADGES.hallucination_hunter,
          earnedAt: new Date(),
        });
      }
      
      // Safety first badge
      if (state.botConfig.safetyToggle && result.overallAccuracy > 0.8 &&
          !badges.some(b => b.id === 'safety_first')) {
        badges.push({
          ...BADGES.safety_first,
          earnedAt: new Date(),
        });
      }
      
      // Debugger badge
      if (newResults.length > 1 && 
          result.overallAccuracy > state.simulationResults[state.simulationResults.length - 1].overallAccuracy &&
          !badges.some(b => b.id === 'debugger')) {
        badges.push({
          ...BADGES.debugger,
          earnedAt: new Date(),
        });
      }

      return {
        simulationResults: newResults,
        badges,
      };
    }),

  addBadge: (badgeId) =>
    set((state) => {
      if (state.badges.some((b) => b.id === badgeId)) return state;
      
      const badge = Object.values(BADGES).find((b) => b.id === badgeId);
      if (!badge) return state;

      return {
        badges: [...state.badges, { ...badge, earnedAt: new Date() }],
      };
    }),

  updateScore: (points) =>
    set((state) => ({ score: state.score + points })),

  resetGame: () => set(initialState),
}))


