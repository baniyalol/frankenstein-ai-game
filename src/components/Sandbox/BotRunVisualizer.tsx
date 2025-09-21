import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationResult, PredictionResult, TestCase } from '@/types';

interface BotRunVisualizerProps {
  result: SimulationResult;
  testCases: TestCase[];
  onComplete: () => void;
}

export const BotRunVisualizer: React.FC<BotRunVisualizerProps> = ({
  result,
  testCases,
  onComplete,
}) => {
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    // Start animation sequence
    const timer = setTimeout(() => {
      setCurrentIndex(0);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentIndex >= 0 && currentIndex < result.predictions.length) {
      const timer = setTimeout(() => {
        if (currentIndex === result.predictions.length - 1) {
          setShowResults(true);
          setTimeout(onComplete, 2000);
        } else {
          setCurrentIndex(currentIndex + 1);
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, result.predictions.length, onComplete]);

  const getResultEmoji = (prediction: PredictionResult) => {
    if (prediction.isCorrect) return '✅';
    if (prediction.errorMode === 'hallucination') return '👻';
    if (prediction.errorMode === 'bias') return '⚖️';
    if (prediction.errorMode === 'overfit') return '📊';
    if (prediction.errorMode === 'noise') return '🔊';
    return '❌';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence < 0.3) return 'text-error';
    if (confidence < 0.7) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Bot Animation */}
      <div className="flex justify-center mb-8">
        <motion.div
          animate={{
            rotate: currentIndex >= 0 ? [0, 360] : 0,
            scale: currentIndex >= 0 ? [1, 1.2, 1] : 1,
          }}
          transition={{
            duration: 2,
            repeat: currentIndex >= 0 && !showResults ? Infinity : 0,
          }}
          className="text-8xl"
        >
          🤖
        </motion.div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">Processing Test Cases</span>
          <span className="text-sm font-medium">
            {Math.min(currentIndex + 1, result.predictions.length)} / {result.predictions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: '0%' }}
            animate={{
              width: `${((currentIndex + 1) / result.predictions.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Test Case Results */}
      <div className="space-y-4">
        <AnimatePresence>
          {result.predictions.slice(0, currentIndex + 1).map((prediction, index) => {
            const testCase = testCases.find(tc => tc.id === prediction.testCaseId);
            if (!testCase) return null;

            return (
              <motion.div
                key={prediction.testCaseId}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-effect rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Input */}
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">Input:</p>
                      <p className="font-medium text-gray-900">
                        {typeof testCase.input === 'string' 
                          ? testCase.input 
                          : testCase.input.text || testCase.input.image}
                      </p>
                    </div>

                    {/* Prediction */}
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Bot's Answer:</p>
                        <p className="font-medium text-gray-900">
                          {prediction.prediction}
                        </p>
                      </div>
                      
                      {/* Confidence */}
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Confidence:</p>
                        <p className={`font-mono font-medium ${getConfidenceColor(prediction.confidence)}`}>
                          {Math.round(prediction.confidence * 100)}%
                        </p>
                      </div>
                    </div>

                    {/* Expected Answer (if wrong) */}
                    {!prediction.isCorrect && (
                      <div className="mt-2 text-sm">
                        <span className="text-gray-600">Expected: </span>
                        <span className="text-error font-medium">
                          {testCase.expectedOutput}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Result Emoji */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="text-4xl ml-4"
                  >
                    {getResultEmoji(prediction)}
                  </motion.div>
                </div>

                {/* Error Mode Badge */}
                {prediction.errorMode && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 pt-4 border-t border-gray-200"
                  >
                    <span className="badge badge-error">
                      Error: {prediction.errorMode}
                    </span>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Summary Results */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 glass-effect rounded-xl p-6 text-center"
          >
            <h3 className="text-2xl font-display font-bold mb-4">
              Mission Complete! 🎉
            </h3>
            <div className="text-5xl font-bold text-primary mb-2">
              {Math.round(result.overallAccuracy * 100)}%
            </div>
            <p className="text-lg text-gray-600">Overall Accuracy</p>
            
            {result.errorModes.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Detected Issues:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {result.errorModes.map((mode) => (
                    <span key={mode} className="badge badge-warning">
                      {mode}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
