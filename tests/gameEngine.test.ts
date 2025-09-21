import { runSimulation, previewRisks } from '@/lib/gameEngine';
import { BotConfiguration, Mission } from '@/types';
import { DATASETS } from '@/lib/constants';

describe('Game Engine', () => {
  const mockMission: Mission = {
    id: 'test-mission',
    name: 'Test Mission',
    type: 'classification',
    difficulty: 'easy',
    description: 'A test mission',
    requiredFeatures: ['color'],
    testCases: [
      {
        id: 'tc1',
        input: { text: 'Test input 1' },
        expectedOutput: 'Output 1',
        alternatives: ['Alt 1', 'Alt 2'],
      },
      {
        id: 'tc2',
        input: { text: 'Test input 2' },
        expectedOutput: 'Output 2',
        alternatives: ['Alt 3', 'Alt 4'],
      },
    ],
  };

  describe('runSimulation', () => {
    it('should run simulation with balanced dataset', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.balanced,
        modelComplexity: 5,
        temperature: 0.5,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const result = runSimulation(config, mockMission);

      expect(result).toBeDefined();
      expect(result.missionId).toBe(mockMission.id);
      expect(result.predictions).toHaveLength(mockMission.testCases.length);
      expect(result.overallAccuracy).toBeGreaterThanOrEqual(0);
      expect(result.overallAccuracy).toBeLessThanOrEqual(1);
    });

    it('should detect bias with biased dataset', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.small_biased,
        modelComplexity: 5,
        temperature: 0.3,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const result = runSimulation(config, mockMission);

      expect(result.errorModes).toContain('bias');
      expect(result.overallAccuracy).toBeLessThan(0.8);
    });

    it('should detect hallucination with high temperature', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.balanced,
        modelComplexity: 5,
        temperature: 0.9,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const result = runSimulation(config, mockMission);

      expect(result.errorModes).toContain('hallucination');
    });

    it('should detect overfitting with small dataset and high complexity', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.small_biased,
        modelComplexity: 9,
        temperature: 0.3,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const result = runSimulation(config, mockMission);

      expect(result.errorModes).toContain('overfit');
    });

    it('should improve accuracy with safety toggle', () => {
      const configWithoutSafety: BotConfiguration = {
        dataset: DATASETS.noisy,
        modelComplexity: 5,
        temperature: 0.5,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const configWithSafety: BotConfiguration = {
        ...configWithoutSafety,
        safetyToggle: true,
      };

      const resultWithoutSafety = runSimulation(configWithoutSafety, mockMission);
      const resultWithSafety = runSimulation(configWithSafety, mockMission);

      expect(resultWithSafety.overallAccuracy).toBeGreaterThanOrEqual(
        resultWithoutSafety.overallAccuracy
      );
    });
  });

  describe('previewRisks', () => {
    it('should warn about bias risk', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.small_biased,
        modelComplexity: 5,
        temperature: 0.5,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const risks = previewRisks(config);

      expect(risks).toContain('⚠️ High bias risk due to unbalanced data');
    });

    it('should warn about hallucination risk', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.balanced,
        modelComplexity: 5,
        temperature: 0.8,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const risks = previewRisks(config);

      expect(risks).toContain('👻 Hallucination likely with high temperature');
    });

    it('should warn about overfitting risk', () => {
      const config: BotConfiguration = {
        dataset: DATASETS.small_biased,
        modelComplexity: 8,
        temperature: 0.5,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const risks = previewRisks(config);

      expect(risks).toContain('📊 Overfitting risk: complex model on small dataset');
    });

    it('should warn about missing dataset', () => {
      const config: BotConfiguration = {
        dataset: null,
        modelComplexity: 5,
        temperature: 0.5,
        selectedFeatures: [],
        safetyToggle: false,
      };

      const risks = previewRisks(config);

      expect(risks).toEqual(['No dataset selected']);
    });
  });
});


