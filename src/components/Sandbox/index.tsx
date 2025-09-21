import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MissionCard } from './MissionCard';
import { BotRunVisualizer } from './BotRunVisualizer';
import { useGameState } from '@/hooks/useGameState';
import { runSimulation } from '@/lib/gameEngine';
import { Mission } from '@/types';
import missionsData from '@/data/missions.json';

export const Sandbox: React.FC = () => {
  const {
    botConfig,
    selectedMission,
    selectMission,
    addSimulationResult,
    setStage,
    updateScore,
  } = useGameState();

  const [isRunning, setIsRunning] = useState(false);
  const [currentResult, setCurrentResult] = useState<any>(null);
  const missions = missionsData.missions as Mission[];

  const handleRunMission = () => {
    if (!selectedMission || !botConfig.dataset) return;

    setIsRunning(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const result = runSimulation(botConfig, selectedMission);
      setCurrentResult(result);
      addSimulationResult(result);
      
      // Calculate score
      const scoreGain = Math.round(result.overallAccuracy * 100);
      updateScore(scoreGain);
    }, 1000);
  };

  const handleSimulationComplete = () => {
    setStage('explain');
  };

  if (isRunning && currentResult && selectedMission) {
    return (
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-display font-bold text-center mb-8">
            Running Mission: {selectedMission.name} 🚀
          </h2>
          
          <BotRunVisualizer
            result={currentResult}
            testCases={selectedMission.testCases}
            onComplete={handleSimulationComplete}
            dataset={botConfig.dataset}
          />
        </motion.div>
      </div>
    );
  }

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
            Test Your Bot 🧪
          </h2>
          <p className="text-lg text-gray-600">
            Choose a mission to see how your AI performs in real scenarios!
          </p>
        </div>

        {/* Bot Configuration Summary */}
        <div className="glass-effect rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Your Bot Configuration
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Dataset</p>
              <p className="font-medium">{botConfig.dataset?.name || 'None'}</p>
            </div>
            <div>
              <p className="text-gray-600">Complexity</p>
              <p className="font-medium">{botConfig.modelComplexity}/10</p>
            </div>
            <div>
              <p className="text-gray-600">Temperature</p>
              <p className="font-medium">{botConfig.temperature}</p>
            </div>
            <div>
              <p className="text-gray-600">Features</p>
              <p className="font-medium">{botConfig.selectedFeatures.length} active</p>
            </div>
          </div>
        </div>

        {/* Mission Selection */}
        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Select a Mission
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {missions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                isSelected={selectedMission?.id === mission.id}
                onSelect={() => selectMission(mission)}
              />
            ))}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={() => setStage('build')}
            className="btn-ghost"
          >
            ← Modify Bot
          </button>
          <button
            onClick={handleRunMission}
            disabled={!selectedMission}
            className="btn-primary"
          >
            Run Mission →
          </button>
        </div>

        {/* Selected Mission Preview */}
        <AnimatePresence>
          {selectedMission && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 glass-effect rounded-xl p-6 border-2 border-primary/30"
            >
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Ready to Test: {selectedMission.name}
              </h4>
              <p className="text-gray-600 mb-4">
                This mission will test your bot with {selectedMission.testCases.length} different scenarios.
              </p>
              
              {/* Feature Requirements Warning */}
              {selectedMission.requiredFeatures.length > 0 && (
                <div className="bg-warning/10 border border-warning/30 rounded-lg p-4">
                  <p className="text-sm font-medium text-warning mb-2">
                    ⚠️ This mission works best with these features:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedMission.requiredFeatures.map((feature) => {
                      const isEnabled = botConfig.selectedFeatures.some(
                        (f) => f.id === feature
                      );
                      return (
                        <span
                          key={feature}
                          className={`badge ${
                            isEnabled ? 'badge-success' : 'badge-error'
                          }`}
                        >
                          {feature} {isEnabled ? '✓' : '✗'}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

