import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FUN_CHALLENGES } from '@/lib/kidFriendlyConstants';

interface MissionSelectProps {
  character: any;
  onSelectMission: (mission: any) => void;
}

export const MissionSelect: React.FC<MissionSelectProps> = ({ character, onSelectMission }) => {
  const [selectedMission, setSelectedMission] = useState<string | null>(null);

  const GAME_MISSIONS = [
    {
      id: 'cat-classifier',
      ...FUN_CHALLENGES.pet_detective,
      difficulty: '⭐',
      description: 'Help your robot friend learn to tell different cats apart!',
      preview: '🐱 → 🤖 → "Persian Cat!"',
      unlocked: true,
    },
    {
      id: 'emotion-detector', 
      ...FUN_CHALLENGES.emoji_expert,
      difficulty: '⭐⭐',
      description: 'Teach your robot to understand how people feel from emojis!',
      preview: '😊 → 🤖 → "Happy!"',
      unlocked: true,
    },
    {
      id: 'school-helper',
      ...FUN_CHALLENGES.homework_helper,
      difficulty: '⭐⭐',
      description: 'Build a robot that helps students with their homework!',
      preview: '📚 → 🤖 → "The answer is..."',
      unlocked: false,
    },
    {
      id: 'weather-predictor',
      ...FUN_CHALLENGES.weather_wizard,
      difficulty: '⭐⭐⭐',
      description: 'Train your robot to predict the weather like magic!',
      preview: '☁️ → 🤖 → "Going to rain!"',
      unlocked: false, // Unlock after completing first mission
    },
    {
      id: 'book-recommender',
      ...FUN_CHALLENGES.book_buddy,
      difficulty: '⭐⭐⭐⭐',
      description: 'Help your robot become the best book recommender ever!',
      preview: '📚 → 🤖 → "You\'ll love this book!"',
      unlocked: false,
    },
  ];

  const handleMissionClick = (mission: any) => {
    if (!mission.unlocked) return;
    setSelectedMission(mission.id);
  };

  const handleStartMission = () => {
    const mission = GAME_MISSIONS.find(m => m.id === selectedMission);
    if (mission) {
      onSelectMission(mission);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-300 to-purple-400 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            {character.emoji}
          </motion.div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Mission Control! 🚀
          </h1>
          <p className="text-xl text-white/90">
            Choose a fun challenge for {character.name}!
          </p>
        </div>

        {/* Character Speech Bubble */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-xl max-w-2xl mx-auto relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rotate-45"></div>
            <p className="text-xl text-gray-800 font-medium">
              "I'm ready for any challenge! Which one should we try first?"
            </p>
          </div>
        </motion.div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {GAME_MISSIONS.map((mission, index) => (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={mission.unlocked ? { scale: 1.03, y: -5 } : {}}
              whileTap={mission.unlocked ? { scale: 0.97 } : {}}
              onClick={() => handleMissionClick(mission)}
              className={`cursor-pointer rounded-3xl p-8 border-4 transition-all relative overflow-hidden ${
                !mission.unlocked
                  ? 'border-gray-300 bg-gray-100 opacity-60'
                  : selectedMission === mission.id
                  ? 'border-yellow-400 bg-yellow-50 shadow-2xl'
                  : 'border-white bg-white/90 hover:border-yellow-300 shadow-xl'
              }`}
            >
              {/* Lock overlay for locked missions */}
              {!mission.unlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-3xl">
                  <div className="text-center">
                    <div className="text-6xl mb-2">🔒</div>
                    <p className="text-white font-bold">Complete previous missions to unlock!</p>
                  </div>
                </div>
              )}

              <div className="text-center">
                {/* Mission Icon */}
                <motion.div
                  animate={mission.unlocked ? { 
                    y: [0, -10, 0],
                    rotate: [0, 5, -5, 0]
                  } : {}}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                  className="text-7xl mb-4"
                >
                  {mission.emoji}
                </motion.div>

                {/* Mission Name */}
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {mission.name}
                </h2>

                {/* Difficulty */}
                <div className="mb-3">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                    {mission.difficulty} Difficulty
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4 text-lg">
                  {mission.description}
                </p>

                {/* Preview */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-gray-500 mb-1">How it works:</p>
                  <p className="font-mono text-lg text-gray-800">
                    {mission.preview}
                  </p>
                </div>

                {/* Reward */}
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <span className="text-2xl">🏆</span>
                  <span className="text-sm font-medium text-gray-600">
                    {mission.reward}
                  </span>
                </div>

                {/* Selection indicator */}
                {selectedMission === mission.id && mission.unlocked && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="text-3xl"
                  >
                    ✅ Let's do this one!
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Start Button */}
        {selectedMission && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartMission}
              className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-2xl"
            >
              Start Mission! 🚀
            </motion.button>
          </motion.div>
        )}

        {/* Fun facts */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8"
        >
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">🌟 Pro Tip!</h3>
            <p className="text-white/90">
              Each mission teaches your robot something different. Start with the Pet Detective 
              to learn the basics, then try harder challenges!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
