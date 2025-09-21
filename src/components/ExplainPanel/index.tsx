import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WhyFailCard } from './WhyFailCard';
import { ConfusionMiniChart } from './ConfusionMiniChart';
import { useGameState } from '@/hooks/useGameState';
import { 
  generateConfusionMatrix, 
  generatePerformanceChart,
  generateQuickFixes 
} from '@/lib/explainers';
import { DATASETS } from '@/lib/constants';

export const ExplainPanel: React.FC = () => {
  const {
    simulationResults,
    selectedMission,
    botConfig,
    setStage,
    setDataset,
    setModelComplexity,
    setTemperature,
    toggleSafety,
  } = useGameState();

  const [showAllErrors, setShowAllErrors] = useState(false);
  
  // Get the latest simulation result
  const latestResult = simulationResults[simulationResults.length - 1];
  if (!latestResult) {
    return null;
  }

  const confusionData = generateConfusionMatrix(latestResult);
  const quickFixes = generateQuickFixes(latestResult);

  const handleQuickFix = (action: string) => {
    const [type, value] = action.split(':');
    
    switch (type) {
      case 'change-dataset':
        const dataset = Object.values(DATASETS).find(d => d.type === value);
        if (dataset) setDataset(dataset);
        break;
      case 'set-temperature':
        setTemperature(parseFloat(value));
        break;
      case 'set-complexity':
        setModelComplexity(parseInt(value));
        break;
      case 'toggle-safety':
        if (value === 'true' && !botConfig.safetyToggle) {
          toggleSafety();
        }
        break;
      case 'add-all-features':
        // This would require adding all features - implement if needed
        break;
    }
    
    // Go back to build stage after applying fix
    setStage('build');
  };

  const errorModesToShow = showAllErrors 
    ? latestResult.errorModes 
    : latestResult.errorModes.slice(0, 1);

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
            Understanding Your Bot 🔍
          </h2>
          <p className="text-lg text-gray-600">
            Let's see why your bot made mistakes and how to improve it!
          </p>
        </div>

        {/* Performance Summary */}
        <div className="glass-effect rounded-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Overall Accuracy</p>
              <div className="text-4xl font-bold text-primary">
                {Math.round(latestResult.overallAccuracy * 100)}%
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Mission</p>
              <div className="text-lg font-medium text-gray-900">
                {selectedMission?.name || 'Unknown'}
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Error Types</p>
              <div className="text-2xl font-bold text-error">
                {latestResult.errorModes.length}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Confusion Matrix */}
          <div>
            <ConfusionMiniChart data={confusionData} />
          </div>

          {/* Right Column - Error Explanations */}
          <div className="space-y-6">
            {errorModesToShow.length > 0 ? (
              <>
                {errorModesToShow.map((errorMode) => (
                  <WhyFailCard
                    key={errorMode}
                    errorMode={errorMode}
                    onQuickFix={handleQuickFix}
                  />
                ))}
                
                {latestResult.errorModes.length > 1 && !showAllErrors && (
                  <button
                    onClick={() => setShowAllErrors(true)}
                    className="btn-ghost w-full"
                  >
                    Show {latestResult.errorModes.length - 1} more error{latestResult.errorModes.length > 2 ? 's' : ''} →
                  </button>
                )}
              </>
            ) : (
              <div className="glass-effect rounded-xl p-6 text-center">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Great job! No major errors detected.
                </h3>
                <p className="text-gray-600">
                  Your bot performed well on this mission. Try a harder mission or 
                  adjust settings to explore different AI behaviors!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Explanation Tokens */}
        {latestResult.explanationTokens.length > 0 && (
          <div className="mt-8 glass-effect rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Performance Insights
            </h3>
            <div className="space-y-3">
              {latestResult.explanationTokens.map((token, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg ${
                    token.severity === 'high' 
                      ? 'bg-error/10 border border-error/30'
                      : token.severity === 'medium'
                      ? 'bg-warning/10 border border-warning/30'
                      : 'bg-success/10 border border-success/30'
                  }`}
                >
                  <p className="text-sm text-gray-700">
                    {token.type === 'cause' && '🔍 '}
                    {token.type === 'recommendation' && '💡 '}
                    {token.type === 'metric' && '📊 '}
                    {token.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        {quickFixes.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickFixes.map((fix) => (
                <motion.button
                  key={fix.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleQuickFix(fix.action)}
                  className="glass-effect rounded-lg p-4 text-left hover:border-primary/30 transition-all"
                >
                  <h4 className="font-medium text-gray-900 mb-1">
                    {fix.label}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {fix.description}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-8">
          <button
            onClick={() => setStage('test')}
            className="btn-ghost"
          >
            ← Try Another Mission
          </button>
          <button
            onClick={() => setStage('build')}
            className="btn-primary"
          >
            Improve Your Bot →
          </button>
        </div>
      </motion.div>
    </div>
  );
};


