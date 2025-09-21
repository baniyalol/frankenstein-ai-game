import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationResult, PredictionResult, TestCase } from '@/types';
import { InteractiveFeedback } from './InteractiveFeedback';

interface BotRunVisualizerProps {
  result: SimulationResult;
  testCases: TestCase[];
  onComplete: () => void;
  dataset?: any;
}

export const BotRunVisualizer: React.FC<BotRunVisualizerProps> = ({
  result,
  testCases,
  onComplete,
  dataset,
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
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Image Section */}
                  {typeof testCase.input === 'object' && testCase.input.image && (
                    <div className="flex flex-col items-center">
                      <p className="text-sm text-gray-600 mb-2">What the bot sees:</p>
                      <div className="relative">
                        <img 
                          src={testCase.input.image} 
                          alt={testCase.input.text || 'Input image'}
                          className="w-48 h-48 rounded-lg border-2 border-gray-200 object-contain bg-white"
                        />
                        {!prediction.isCorrect && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 bg-red-500/20 rounded-lg flex items-center justify-center"
                          >
                            <span className="text-4xl">❌</span>
                          </motion.div>
                        )}
                      </div>
                      {typeof testCase.input === 'object' && testCase.input.description && (
                        <p className="text-xs text-gray-500 mt-2 text-center italic">
                          {testCase.input.description}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Analysis Section */}
                  <div className="flex flex-col justify-center">
                    <div className="text-center mb-4">
                      <p className="text-sm text-gray-600 mb-1">Bot's Answer:</p>
                      <div className={`text-lg font-bold px-4 py-2 rounded-lg ${
                        prediction.isCorrect 
                          ? 'bg-green-100 text-green-800 border-2 border-green-300' 
                          : 'bg-red-100 text-red-800 border-2 border-red-300'
                      }`}>
                        {prediction.prediction}
                      </div>
                    </div>

                    {/* Confidence Meter */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-600">Confidence:</span>
                        <span className={`text-sm font-bold ${getConfidenceColor(prediction.confidence)}`}>
                          {Math.round(prediction.confidence * 100)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          className={`h-3 rounded-full ${
                            prediction.confidence < 0.3 ? 'bg-red-500' :
                            prediction.confidence < 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          initial={{ width: '0%' }}
                          animate={{ width: `${prediction.confidence * 100}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>

                    {/* Why it's wrong */}
                    {!prediction.isCorrect && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-sm font-medium text-red-800 mb-1">Why it's wrong:</p>
                        <p className="text-sm text-red-700">Expected: <strong>{testCase.expectedOutput}</strong></p>
                        {prediction.errorMode && (
                          <p className="text-xs text-red-600 mt-1">
                            Error type: {prediction.errorMode}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Fun fact for correct answers */}
                    {prediction.isCorrect && typeof testCase.input === 'object' && (testCase as any).explanation && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="text-sm font-medium text-green-800 mb-1">✅ Correct!</p>
                        <p className="text-xs text-green-700">{(testCase as any).explanation}</p>
                      </div>
                    )}
                  </div>

                  {/* Result Animation */}
                  <div className="flex flex-col items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
                      className="text-6xl mb-2"
                    >
                      {getResultEmoji(prediction)}
                    </motion.div>
                    <p className="text-lg font-bold text-center">
                      {prediction.isCorrect ? 'Correct!' : 'Oops!'}
                    </p>
                    {prediction.errorMode && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-2 text-center"
                      >
                        <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                          {prediction.errorMode === 'hallucination' && '👻 Hallucination'}
                          {prediction.errorMode === 'bias' && '⚖️ Bias'}
                          {prediction.errorMode === 'overfit' && '📊 Overfitting'}
                          {prediction.errorMode === 'noise' && '🔊 Noise'}
                          {prediction.errorMode === 'underfit' && '📉 Underfitting'}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Interactive Feedback */}
                <div className="mt-6">
                  <InteractiveFeedback 
                    prediction={prediction}
                    isVisible={true}
                    dataset={dataset}
                  />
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

