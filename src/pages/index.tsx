import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Head from 'next/head';
import { GameController } from '@/components/Game/GameController';
import { Header } from '@/components/Common/Header';
import { Footer } from '@/components/Common/Footer';
import { BuildPanel } from '@/components/BuildPanel';
import { Sandbox } from '@/components/Sandbox';
import { ExplainPanel } from '@/components/ExplainPanel';
import { useGameState } from '@/hooks/useGameState';
import { MASCOT_MESSAGES } from '@/lib/constants';

const IntroScreen: React.FC = () => {
  const { setStage } = useGameState();
  const [showTutorial, setShowTutorial] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center px-4"
    >
      {/* Mascot */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="mb-8"
      >
        <div className="relative">
          <div className="text-9xl animate-float">🤖</div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-4 -right-4 bg-white rounded-full p-2 shadow-lg"
          >
            <span className="text-2xl">⚡</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl font-display font-bold text-gray-900 mb-4">
          Frankenstein AI
        </h1>
        <p className="text-xl text-gray-600 mb-2">Build-A-Bot Workshop</p>
        <p className="text-lg text-gray-500">Learn AI by building (and breaking) it!</p>
      </motion.div>

      {/* Mascot Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="glass-effect rounded-2xl p-6 mb-8 max-w-md relative"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-white/70 rotate-45" />
        <p className="text-lg text-gray-700 relative z-10">
          {MASCOT_MESSAGES.welcome}
        </p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <button
          onClick={() => setStage('build')}
          className="btn-primary text-lg px-8 py-4"
        >
          Start Building! 🚀
        </button>
        <button
          onClick={() => setShowTutorial(true)}
          className="btn-ghost text-lg px-8 py-4"
        >
          Quick Tutorial 📖
        </button>
      </motion.div>

      {/* Tutorial Modal */}
      <AnimatePresence>
        {showTutorial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowTutorial(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-effect rounded-2xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-display font-bold mb-4">
                How to Play 🎮
              </h2>
              
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">1️⃣</span>
                  <div>
                    <h3 className="font-semibold">Build Your Bot</h3>
                    <p>Choose a dataset, adjust model settings, and select features.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">2️⃣</span>
                  <div>
                    <h3 className="font-semibold">Test in Missions</h3>
                    <p>Run your bot through challenges to see how it performs.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">3️⃣</span>
                  <div>
                    <h3 className="font-semibold">Learn from Failures</h3>
                    <p>See why your bot made mistakes and how to fix them.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <span className="text-2xl">4️⃣</span>
                  <div>
                    <h3 className="font-semibold">Iterate & Improve</h3>
                    <p>Adjust your bot and try again to earn badges!</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Pro tip:</strong> Watch out for bias, hallucinations, and overfitting. 
                  Each dataset and setting combination creates different AI behaviors!
                </p>
              </div>

              <button
                onClick={() => setShowTutorial(false)}
                className="btn-primary mt-6 w-full"
              >
                Got it! Let's Build 🔨
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Home() {
  const [useKidMode, setUseKidMode] = useState(true);
  const { currentStage } = useGameState();

  return (
    <>
      <Head>
        <title>Robot Friend Academy - AI Learning Game for Kids</title>
        <meta name="description" content="A fun game where kids learn about AI by building robot friends!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {useKidMode ? (
        <GameController />
      ) : (
        <div className="min-h-screen bg-background flex flex-col">
          <Header />
          
          <main className="flex-1 pt-20">
            <AnimatePresence mode="wait">
              {currentStage === 'intro' && <IntroScreen key="intro" />}
              {currentStage === 'build' && <BuildPanel key="build" />}
              {currentStage === 'test' && <Sandbox key="test" />}
              {currentStage === 'explain' && <ExplainPanel key="explain" />}
            </AnimatePresence>
          </main>

          <Footer />
        </div>
      )}

      {/* Mode Toggle - hidden for now, teachers can access advanced mode */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setUseKidMode(!useKidMode)}
          className="bg-gray-800 text-white px-3 py-2 rounded-lg text-xs opacity-20 hover:opacity-100 transition-opacity"
          title="Switch between kid-friendly and advanced mode"
        >
          {useKidMode ? 'Advanced' : 'Kid Mode'}
        </button>
      </div>
    </>
  );
}
