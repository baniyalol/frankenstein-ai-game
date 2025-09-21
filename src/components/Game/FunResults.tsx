import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SILLY_MISTAKES, REWARDS_SYSTEM } from '@/lib/kidFriendlyConstants';

interface FunResultsProps {
  character: any;
  results: any;
  onTryAgain: () => void;
  onNextChallenge: () => void;
}

export const FunResults: React.FC<FunResultsProps> = ({
  character,
  results,
  onTryAgain,
  onNextChallenge,
}) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentExplanation, setCurrentExplanation] = useState(0);

  const accuracy = Math.round(results.overallAccuracy * 100);
  const isGoodScore = accuracy >= 80;
  const isPerfectScore = accuracy === 100;

  useEffect(() => {
    if (isGoodScore) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [isGoodScore]);

  const getCharacterReaction = () => {
    if (isPerfectScore) {
      return {
        emotion: "🤩",
        message: character.celebrateGood || "WOW! Perfect score! You're the best teacher ever!",
        animation: { rotate: [0, 360], scale: [1, 1.3, 1] },
      };
    } else if (isGoodScore) {
      return {
        emotion: "😊",
        message: "Great job! I'm learning so much from you!",
        animation: { y: [0, -20, 0], rotate: [0, 10, -10, 0] },
      };
    } else {
      return {
        emotion: "🤔",
        message: character.celebrateBad || "Hmm, I made some mistakes! Can you help me learn better?",
        animation: { x: [0, -10, 10, 0] },
      };
    }
  };

  const getScoreColor = () => {
    if (isPerfectScore) return "from-yellow-400 to-orange-400";
    if (isGoodScore) return "from-green-400 to-blue-400";
    return "from-blue-400 to-purple-400";
  };

  const getScoreMessage = () => {
    if (isPerfectScore) return "🏆 PERFECT! 🏆";
    if (accuracy >= 90) return "🌟 AMAZING! 🌟";
    if (accuracy >= 80) return "😊 GREAT JOB! 😊";
    if (accuracy >= 60) return "👍 GOOD TRY! 👍";
    if (accuracy >= 40) return "🤔 KEEP TRYING! 🤔";
    return "💪 LEARNING TIME! 💪";
  };

  const getMistakeExplanations = () => {
    return results.errorModes.map((errorMode: string) => {
      const mistake = SILLY_MISTAKES[errorMode as keyof typeof SILLY_MISTAKES];
      if (!mistake) return null;
      
      return {
        ...mistake,
        errorMode,
      };
    }).filter(Boolean);
  };

  const reaction = getCharacterReaction();
  const mistakes = getMistakeExplanations();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 p-4 relative overflow-hidden">
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: Math.random() * window.innerWidth, 
                y: -20,
                rotate: 0,
                opacity: 1,
              }}
              animate={{ 
                y: window.innerHeight + 100,
                rotate: 360,
                opacity: 0,
              }}
              transition={{ 
                duration: 3,
                delay: Math.random() * 0.5,
                ease: "easeOut",
              }}
              className="absolute w-4 h-4 rounded"
              style={{ 
                backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'][i % 5] 
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Main Results */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          {/* Character Reaction */}
          <motion.div
            animate={reaction.animation}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-8xl mb-4"
          >
            {character.emoji}{reaction.emotion}
          </motion.div>

          {/* Score Display */}
          <div className={`bg-gradient-to-r ${getScoreColor()} rounded-3xl p-8 shadow-2xl mb-6`}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="text-6xl font-bold text-white mb-2"
            >
              {accuracy}%
            </motion.div>
            <div className="text-2xl text-white font-bold">
              {getScoreMessage()}
            </div>
          </div>

          {/* Character Message */}
          <div className="bg-white rounded-2xl p-6 shadow-xl max-w-2xl mx-auto relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rotate-45"></div>
            <p className="text-xl text-gray-800 font-medium">
              "{reaction.message}"
            </p>
          </div>
        </motion.div>

        {/* Mistake Explanations (if any) */}
        {mistakes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-6">
              🤔 What Went Wrong?
            </h2>
            
            <div className="space-y-4">
              {mistakes.map((mistake: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.2 }}
                  className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-lg"
                >
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{mistake.emoji}</div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {mistake.title}
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-sm font-medium text-blue-800 mb-1">What happened:</p>
                      <p className="text-blue-700">{mistake.kidExplanation}</p>
                    </div>
                    
                    <div className="bg-yellow-50 rounded-xl p-4">
                      <p className="text-sm font-medium text-yellow-800 mb-1">Think of it like:</p>
                      <p className="text-yellow-700">{mistake.analogy}</p>
                    </div>
                    
                    <div className="bg-green-50 rounded-xl p-4">
                      <p className="text-sm font-medium text-green-800 mb-1">How to fix it:</p>
                      <p className="text-green-700">{mistake.fix}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onTryAgain}
            className="bg-blue-500 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg"
          >
            🔄 Try Again with Different Settings!
          </motion.button>
          
          {isGoodScore && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onNextChallenge}
              className="bg-green-500 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg"
            >
              🚀 Next Challenge!
            </motion.button>
          )}
        </motion.div>

        {/* Encouraging Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-8"
        >
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">
              {isGoodScore ? "🎉 You're an awesome AI trainer!" : "💪 Keep learning!"}
            </h3>
            <p className="text-white/90">
              {isGoodScore 
                ? "You taught your robot friend really well! Ready for the next challenge?"
                : "Every mistake teaches us something new! Try changing your robot's settings and see what happens!"
              }
            </p>
          </div>
        </motion.div>

        {/* Random Fun Fact */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center mt-6"
        >
          <div className="bg-purple-500/20 backdrop-blur-md rounded-2xl p-4 max-w-lg mx-auto">
            <p className="text-sm text-white/90">
              <strong>🤖 Fun Fact:</strong> Real AI robots learn from millions of examples, 
              but they still make silly mistakes just like this!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
