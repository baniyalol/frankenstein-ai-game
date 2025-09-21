import React from 'react';
import { motion } from 'framer-motion';
import { DatasetCard } from './DatasetCard';
import { SliderControl } from './SliderControl';
import { FeatureToggle } from './FeatureToggle';
import { useGameState } from '@/hooks/useGameState';
import { DATASETS, FEATURES } from '@/lib/constants';
import { previewRisks } from '@/lib/gameEngine';

export const BuildPanel: React.FC = () => {
  const {
    botConfig,
    setModelComplexity,
    setTemperature,
    toggleSafety,
    setStage,
  } = useGameState();

  const risks = previewRisks(botConfig);
  const canProceed = botConfig.dataset !== null;

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
            Build Your Bot 🔧
          </h2>
          <p className="text-lg text-gray-600">
            Choose your components wisely - each decision shapes how your AI behaves!
          </p>
        </div>

        {/* Build Steps */}
        <div className="space-y-8">
          {/* Step 1: Dataset Selection */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full mr-3">
                1
              </span>
              Choose Your Dataset
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.values(DATASETS).map((dataset) => (
                <DatasetCard key={dataset.id} dataset={dataset} />
              ))}
            </div>
          </section>

          {/* Step 2: Model Complexity */}
          <section className="glass-effect rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full mr-3">
                2
              </span>
              Set Model Complexity
            </h3>
            <SliderControl
              label="Model Complexity"
              value={botConfig.modelComplexity}
              min={1}
              max={10}
              step={1}
              onChange={setModelComplexity}
              description="Higher complexity can learn more patterns but may overfit on small datasets"
              icon="🧠"
            />
          </section>

          {/* Step 3: Temperature */}
          <section className="glass-effect rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full mr-3">
                3
              </span>
              Adjust Randomness (Temperature)
            </h3>
            <SliderControl
              label="Temperature"
              value={botConfig.temperature}
              min={0}
              max={1}
              step={0.1}
              onChange={setTemperature}
              description="Controls how random or creative the bot's responses are"
              icon="🌡️"
            />
          </section>

          {/* Step 4: Features */}
          <section>
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full mr-3">
                4
              </span>
              Select Features
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {FEATURES.map((feature) => (
                <FeatureToggle key={feature.id} feature={feature} />
              ))}
            </div>
          </section>

          {/* Step 5: Safety Toggle */}
          <section className="glass-effect rounded-xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="flex items-center justify-center w-8 h-8 bg-primary text-white rounded-full mr-3">
                5
              </span>
              Safety Features (Optional)
            </h3>
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                  <h4 className="font-medium text-gray-900 flex items-center">
                    🛡️ Human Review Mode
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Simulates having humans check your AI's work - like having a teacher review before publishing!
                  </p>
                </div>
                <button
                  onClick={toggleSafety}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    botConfig.safetyToggle ? 'bg-primary' : 'bg-gray-300'
                  }`}
                  aria-pressed={botConfig.safetyToggle}
                  aria-label="Toggle safety features"
                >
                  <motion.span
                    className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg"
                    animate={{ x: botConfig.safetyToggle ? 26 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
              
              {/* Explanation of what it does */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="text-sm font-medium text-gray-800 mb-2">What does this do?</h5>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>• <strong>Catches errors:</strong> Finds some mistakes before they reach users</li>
                  <li>• <strong>Reduces bias:</strong> Helps spot unfair predictions</li>
                  <li>• <strong>Improves accuracy:</strong> Adds a "second opinion" to uncertain predictions</li>
                  <li>• <strong>Real-world AI:</strong> Shows why companies use human oversight</li>
                </ul>
                <p className="text-xs text-primary mt-2 font-medium">
                  💡 In real AI systems, humans often review AI decisions for important tasks like medical diagnosis or loan approval!
                </p>
              </div>
            </div>
          </section>

          {/* Risk Preview */}
          {risks.length > 0 && (
            <motion.section
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="glass-effect rounded-xl p-6 border-2 border-warning/30"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <span className="text-2xl mr-2">⚠️</span>
                Predicted Risks
              </h3>
              <ul className="space-y-2">
                {risks.map((risk, index) => (
                  <li key={index} className="text-sm text-gray-700">
                    {risk}
                  </li>
                ))}
              </ul>
            </motion.section>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-8">
            <button
              onClick={() => setStage('intro')}
              className="btn-ghost"
            >
              ← Back to Intro
            </button>
            <button
              onClick={() => setStage('test')}
              disabled={!canProceed}
              className="btn-primary"
            >
              Test Your Bot →
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

