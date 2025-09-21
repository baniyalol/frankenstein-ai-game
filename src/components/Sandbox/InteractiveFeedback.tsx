import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PredictionResult, ErrorMode } from '@/types';
import { BiasVisualization } from './BiasVisualization';

interface InteractiveFeedbackProps {
  prediction: PredictionResult;
  isVisible: boolean;
  dataset?: any;
}

export const InteractiveFeedback: React.FC<InteractiveFeedbackProps> = ({
  prediction,
  isVisible,
  dataset,
}) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);

  useEffect(() => {
    if (isVisible && prediction.isCorrect) {
      // Create confetti for correct answers
      const newConfetti = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 300,
        y: Math.random() * 200,
        color: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][Math.floor(Math.random() * 5)],
      }));
      setConfetti(newConfetti);
      
      // Clear confetti after animation
      setTimeout(() => setConfetti([]), 3000);
    }
  }, [isVisible, prediction.isCorrect]);

  const getErrorMascotMessage = () => {
    switch (prediction.errorMode) {
      case 'hallucination':
        return {
          emoji: '👻',
          message: "Whoops! Your bot is seeing things that aren't there!",
          tip: "This happens when the temperature is too high - like when you're daydreaming!",
        };
      case 'bias':
        return {
          emoji: '⚖️',
          message: "Your bot is being unfair to some groups!",
          tip: "This happens when the training data doesn't include enough diversity.",
        };
      case 'overfit':
        return {
          emoji: '📊',
          message: "Your bot memorized the answers instead of learning!",
          tip: "Like cramming for a test - it knows the examples but can't handle new situations.",
        };
      case 'noise':
        return {
          emoji: '🔊',
          message: "There's too much confusing information in the data!",
          tip: "Imagine trying to learn from a textbook with lots of wrong answers mixed in.",
        };
      case 'underfit':
        return {
          emoji: '📉',
          message: "Your bot is too simple for this task!",
          tip: "It's like trying to solve a puzzle with only half the pieces.",
        };
      default:
        return {
          emoji: '❌',
          message: "Something went wrong!",
          tip: "Don't worry, AI makes mistakes too - that's how we learn!",
        };
    }
  };

  const errorInfo = prediction.errorMode ? getErrorMascotMessage() : null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative"
        >
          {/* Confetti for correct answers */}
          {confetti.length > 0 && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {confetti.map((piece) => (
                <motion.div
                  key={piece.id}
                  initial={{ 
                    x: piece.x, 
                    y: piece.y, 
                    opacity: 1,
                    rotate: 0,
                  }}
                  animate={{ 
                    y: piece.y + 300,
                    opacity: 0,
                    rotate: 360,
                  }}
                  transition={{ 
                    duration: 2,
                    ease: 'easeOut',
                    delay: Math.random() * 0.5,
                  }}
                  className="absolute w-2 h-2 rounded"
                  style={{ backgroundColor: piece.color }}
                />
              ))}
            </div>
          )}

          {/* Main feedback card */}
          <div className={`glass-effect rounded-xl p-6 border-2 ${
            prediction.isCorrect 
              ? 'border-green-300 bg-green-50/50' 
              : 'border-red-300 bg-red-50/50'
          }`}>
            {prediction.isCorrect ? (
              <div className="text-center">
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-2xl font-bold text-green-800 mb-2">
                  Fantastic! Your bot got it right!
                </h3>
                <p className="text-green-700">
                  Great job building an AI that can recognize patterns correctly!
                </p>
              </div>
            ) : (
              <div>
                {errorInfo && (
                  <div className="text-center mb-4">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, -10, 10, 0],
                      }}
                      transition={{ duration: 1, repeat: 1 }}
                      className="text-5xl mb-3"
                    >
                      {errorInfo.emoji}
                    </motion.div>
                    <h3 className="text-xl font-bold text-red-800 mb-2">
                      {errorInfo.message}
                    </h3>
                    
                    <button
                      onClick={() => setShowExplanation(!showExplanation)}
                      className="btn-ghost text-sm"
                    >
                      {showExplanation ? 'Hide' : 'Why did this happen?'} 🤔
                    </button>
                    
                    <AnimatePresence>
                      {showExplanation && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 p-3 bg-blue-50 rounded-lg"
                        >
                          <p className="text-sm text-blue-800">
                            {errorInfo.tip}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            )}

            {/* Interactive learning questions */}
            <div className="mt-4 p-4 bg-white/70 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">
                💡 Think about it:
              </h4>
              {prediction.isCorrect ? (
                <p className="text-sm text-gray-700">
                  What features helped your bot identify this correctly? 
                  The color, shape, or context clues?
                </p>
              ) : (
                <p className="text-sm text-gray-700">
                  What could you change in your bot's settings to improve this prediction?
                  Try adjusting the dataset, complexity, or temperature!
                </p>
              )}
            </div>

            {/* Fun fact section */}
            {prediction.isCorrect && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <p className="text-xs text-yellow-800">
                  <strong>🌟 Fun fact:</strong> Real AI systems get things wrong too! 
                  That's why companies have humans double-check important decisions.
                </p>
              </motion.div>
            )}

            {/* Bias Visualization */}
            {dataset && prediction.errorMode === 'bias' && (
              <BiasVisualization
                dataset={dataset}
                prediction={prediction.prediction}
                isCorrect={prediction.isCorrect}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
