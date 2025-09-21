import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KID_TERMS, SILLY_MISTAKES } from '@/lib/kidFriendlyConstants';
import { useGameState } from '@/hooks/useGameState';
import { DATASETS } from '@/lib/constants';

interface RobotBuilderProps {
  character: any;
  onReadyToPlay: () => void;
}

export const RobotBuilder: React.FC<RobotBuilderProps> = ({ character, onReadyToPlay }) => {
  const { botConfig, setDataset, setModelComplexity, setTemperature, toggleFeature, toggleSafety } = useGameState();
  const [currentStep, setCurrentStep] = useState(1);
  const [showExplanation, setShowExplanation] = useState<string | null>(null);

  // Transform datasets into kid-friendly training photo packs
  const PHOTO_PACKS = {
    balanced: {
      ...DATASETS.balanced,
      kidName: "Perfect Practice Pack",
      emoji: "✨",
      description: "Lots of different examples - perfect for learning!",
      difficulty: "Easy",
      color: "green",
    },
    small_biased: {
      ...DATASETS.small_biased,
      kidName: "Tricky Photo Pack",
      emoji: "😅",
      description: "Only shows a few types - might confuse your robot!",
      difficulty: "Hard",
      color: "orange",
    },
    noisy: {
      ...DATASETS.noisy,
      kidName: "Mixed-Up Photo Pack",
      emoji: "😵",
      description: "Some photos are labeled wrong - challenging!",
      difficulty: "Super Hard",
      color: "red",
    },
    rich: {
      ...DATASETS.rich,
      kidName: "Mega Photo Pack",
      emoji: "🎯",
      description: "TONS of perfect examples - your robot will love these!",
      difficulty: "Expert Mode",
      color: "purple",
    },
  };

  const getBrainPowerDescription = (level: number) => {
    if (level <= 3) return "Simple Brain (like a little kid)";
    if (level <= 6) return "Smart Brain (like you!)";
    if (level <= 8) return "Super Brain (like a teacher!)";
    return "Genius Brain (like Einstein!)";
  };

  const getCreativityDescription = (temp: number) => {
    if (temp <= 0.3) return "Super Careful (never takes risks)";
    if (temp <= 0.7) return "Balanced (sometimes creative)";
    return "Wild & Creative (lots of wild guesses!)";
  };

  const canGoToNextStep = () => {
    switch (currentStep) {
      case 1: return botConfig.dataset !== null;
      case 2: return true;
      case 3: return true;
      case 4: return true;
      default: return true;
    }
  };

  const renderPhotoPackStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          📸
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Pick Training Photos for {character.name}!
        </h2>
        <p className="text-lg text-gray-600">
          These photos will teach your robot friend what things look like!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(PHOTO_PACKS).map(([id, pack]) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setDataset(pack)}
            className={`cursor-pointer rounded-2xl p-6 border-4 transition-all ${
              botConfig.dataset?.id === id
                ? 'border-yellow-400 bg-yellow-50 shadow-xl'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="text-center">
              <div className="text-5xl mb-3">{pack.emoji}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {pack.kidName}
              </h3>
              <p className="text-gray-600 mb-4">{pack.description}</p>
              
              <div className="flex justify-between items-center mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  pack.color === 'green' ? 'bg-green-100 text-green-800' :
                  pack.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                  pack.color === 'red' ? 'bg-red-100 text-red-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {pack.difficulty}
                </span>
                <span className="text-sm text-gray-500">
                  {pack.size} photos
                </span>
              </div>

              {botConfig.dataset?.id === id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-2xl"
                >
                  ✅ Selected!
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderBrainPowerStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          🧠
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          How Smart Should {character.name} Be?
        </h2>
        <p className="text-lg text-gray-600">
          Smarter isn't always better - sometimes simple is best!
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">
            {botConfig.modelComplexity <= 3 ? '🧸' : 
             botConfig.modelComplexity <= 6 ? '🎓' :
             botConfig.modelComplexity <= 8 ? '👨‍🏫' : '🧠'}
          </div>
          <p className="text-xl font-bold text-gray-800">
            {getBrainPowerDescription(botConfig.modelComplexity)}
          </p>
        </div>

        <div className="relative mb-8">
          <input
            type="range"
            min={1}
            max={10}
            value={botConfig.modelComplexity}
            onChange={(e) => setModelComplexity(parseInt(e.target.value))}
            className="w-full h-4 bg-gradient-to-r from-green-300 via-yellow-300 to-red-300 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>🧸 Simple</span>
            <span>🎓 Smart</span>
            <span>🧠 Genius</span>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <strong>💡 Tip:</strong> If you picked the "Tricky Photo Pack", try a simple brain! 
            If you picked the "Mega Photo Pack", you can use a genius brain!
          </p>
        </div>
      </div>
    </div>
  );

  const renderCreativityStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          🎨
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          How Creative Should {character.name} Be?
        </h2>
        <p className="text-lg text-gray-600">
          Creative robots are fun but sometimes make wild guesses!
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-lg">
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">
            {botConfig.temperature <= 0.3 ? '🤖' : 
             botConfig.temperature <= 0.7 ? '🎭' : '🌈'}
          </div>
          <p className="text-xl font-bold text-gray-800">
            {getCreativityDescription(botConfig.temperature)}
          </p>
        </div>

        <div className="relative mb-8">
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={botConfig.temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full h-4 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>🤖 Careful</span>
            <span>🎭 Balanced</span>
            <span>🌈 Wild</span>
          </div>
        </div>

        <div className="bg-yellow-50 rounded-xl p-4">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Watch out:</strong> Too much creativity might make your robot see unicorns instead of cats!
          </p>
        </div>
      </div>
    </div>
  );

  const renderSensesStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          👀
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          What Can {character.name} Notice?
        </h2>
        <p className="text-lg text-gray-600">
          Pick the superpowers you want your robot to have!
        </p>
        <div className="bg-blue-50 rounded-lg p-3 mt-4">
          <p className="text-sm text-blue-800">
            <strong>Selected senses:</strong> {botConfig.selectedFeatures.length} 
            {botConfig.selectedFeatures.length > 0 && (
              <span className="ml-2">
                ({botConfig.selectedFeatures.map(f => f.name || f.id).join(', ')})
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {KID_TERMS.robot_senses.options.map((sense) => {
          const isSelected = botConfig.selectedFeatures.some(f => f.id === sense.id);
          return (
            <motion.div
              key={sense.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleFeature(sense.id)}
              className={`cursor-pointer rounded-2xl p-6 border-4 transition-all ${
                isSelected
                  ? 'border-green-400 bg-green-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-2">{sense.emoji}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  {sense.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {sense.description}
                </p>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-2xl"
                  >
                    ✅ Active!
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="text-4xl">🦉</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Helper Owl Friend</h3>
              <p className="text-gray-600">Double-checks your robot's answers!</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleSafety}
            className={`w-16 h-8 rounded-full transition-all ${
              botConfig.safetyToggle 
                ? 'bg-green-400' 
                : 'bg-gray-300'
            }`}
          >
            <motion.div
              animate={{ x: botConfig.safetyToggle ? 32 : 4 }}
              className="w-6 h-6 bg-white rounded-full shadow-md"
            />
          </motion.button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-300 to-pink-400 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl mb-4"
          >
            {character.emoji}
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Building {character.name}!
          </h1>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`w-4 h-4 rounded-full ${
                  step <= currentStep ? 'bg-yellow-400' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              {currentStep === 1 && renderPhotoPackStep()}
              {currentStep === 2 && renderBrainPowerStep()}
              {currentStep === 3 && renderCreativityStep()}
              {currentStep === 4 && renderSensesStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="bg-white/20 text-white font-bold py-3 px-6 rounded-full disabled:opacity-50"
          >
            ← Back
          </motion.button>

          {currentStep < 4 ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canGoToNextStep()}
              className="bg-green-400 text-white font-bold py-3 px-6 rounded-full disabled:opacity-50"
            >
              Next Step! →
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onReadyToPlay}
              className="bg-yellow-400 text-gray-800 font-bold py-3 px-8 rounded-full text-xl"
            >
              Let's Play! 🚀
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
};
