import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROBOT_FRIENDS } from '@/lib/kidFriendlyConstants';

interface CharacterSelectProps {
  onSelectCharacter: (character: any) => void;
}

// Character-specific traits based on their personalities
const getCharacterTraits = (characterId: string) => {
  const traits = {
    sparkles: [
      { emoji: '🧠', text: 'Super Smart' },
      { emoji: '💡', text: 'Great Ideas' },
    ],
    buddy: [
      { emoji: '🤝', text: 'Team Player' },
      { emoji: '📚', text: 'Loves Learning' },
    ],
    zoomie: [
      { emoji: '⚡', text: 'Lightning Fast' },
      { emoji: '🎯', text: 'High Energy' },
    ],
  };
  
  return traits[characterId as keyof typeof traits] || [];
};

export const CharacterSelect: React.FC<CharacterSelectProps> = ({ onSelectCharacter }) => {
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(false);

  const handleCharacterClick = (characterId: string) => {
    setSelectedCharacter(characterId);
    setShowIntro(true);
  };

  const handleStartGame = () => {
    if (selectedCharacter) {
      onSelectCharacter(ROBOT_FRIENDS[selectedCharacter as keyof typeof ROBOT_FRIENDS]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl font-bold text-white mb-4">
            🤖 Robot Friend Academy 🤖
          </h1>
          <p className="text-2xl text-white/90">
            Choose your robot friend to start learning!
          </p>
        </motion.div>

        {!showIntro ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(ROBOT_FRIENDS).map(([id, character], index) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCharacterClick(id)}
                className="cursor-pointer"
              >
                <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-transparent hover:border-yellow-400 transition-all">
                  <div className="text-center">
                    {/* Character Avatar */}
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                      className="text-8xl mb-4"
                    >
                      {character.emoji}
                    </motion.div>
                    
                    {/* Character Name */}
                    <h2 className="text-3xl font-bold text-gray-800 mb-3">
                      {character.name}
                    </h2>
                    
                    {/* Character Personality */}
                    <p className="text-lg text-gray-600 mb-6">
                      {character.personality}
                    </p>
                    
                    {/* Character-Specific Traits */}
                    <div className="space-y-2">
                      {getCharacterTraits(id).map((trait, traitIndex) => (
                        <div key={traitIndex} className="flex items-center justify-center space-x-2">
                          <span className="text-2xl">{trait.emoji}</span>
                          <span className="text-sm text-gray-600">{trait.text}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Select Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="mt-6 bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg"
                    >
                      Pick Me! 🎯
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-2xl mx-auto">
                {selectedCharacter && (
                  <>
                    <motion.div
                      animate={{ 
                        y: [0, -20, 0, -10, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-9xl mb-6"
                    >
                      {ROBOT_FRIENDS[selectedCharacter as keyof typeof ROBOT_FRIENDS].emoji}
                    </motion.div>
                    
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">
                      {ROBOT_FRIENDS[selectedCharacter as keyof typeof ROBOT_FRIENDS].name}
                    </h2>
                    
                    <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                      <p className="text-xl text-gray-700 italic">
                        "{ROBOT_FRIENDS[selectedCharacter as keyof typeof ROBOT_FRIENDS].greeting}"
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <div className="bg-green-50 rounded-xl p-4">
                        <span className="text-2xl">🎯</span>
                        <p className="text-sm font-medium text-green-800">Mission: Learn Together!</p>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4">
                        <span className="text-2xl">🏆</span>
                        <p className="text-sm font-medium text-purple-800">Goal: Have Fun Learning!</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4 justify-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowIntro(false)}
                        className="bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-full"
                      >
                        ← Pick Different Friend
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleStartGame}
                        className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg"
                      >
                        Let's Start Playing! 🚀
                      </motion.button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
