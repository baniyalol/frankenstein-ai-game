import React from 'react';
import { useGameState } from '@/hooks/useGameState';

export const Header: React.FC = () => {
  const { score, badges, currentStage, setStage, botConfig } = useGameState();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <div className="text-3xl animate-float">🤖</div>
            <div>
              <h1 className="text-xl font-display font-bold text-gray-900">
                Frankenstein AI
              </h1>
              <p className="text-sm text-gray-600">Build-A-Bot Workshop</p>
            </div>
          </div>

          {/* Stage Indicator */}
          <div className="hidden md:flex items-center space-x-2">
            {['intro', 'build', 'test', 'explain'].map((stage, index) => {
              const stages = ['intro', 'build', 'test', 'explain'];
              const currentIndex = stages.indexOf(currentStage);
              const isClickable = index <= currentIndex || (index === 1 && currentIndex >= 0); // Can always go to build from anywhere
              const canNavigateToTest = index === 2 && botConfig.dataset !== null; // Need dataset for test
              const canNavigateToExplain = index === 3 && currentIndex >= 2; // Need to have tested first
              
              const isAccessible = index === 0 || // intro always accessible
                                 index === 1 || // build always accessible after intro
                                 (index === 2 && canNavigateToTest) || // test if has dataset
                                 (index === 3 && canNavigateToExplain); // explain if has tested
              
              return (
                <React.Fragment key={stage}>
                  <button
                    onClick={() => isAccessible && setStage(stage as any)}
                    disabled={!isAccessible}
                    className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all cursor-pointer hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                      currentStage === stage
                        ? 'bg-primary text-white scale-110'
                        : index < currentIndex
                        ? 'bg-success text-white hover:bg-success/80'
                        : isAccessible
                        ? 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                    title={`${index + 1}. ${stage.charAt(0).toUpperCase() + stage.slice(1)}${!isAccessible ? ' (Not yet available)' : ''}`}
                    aria-label={`Go to ${stage} stage`}
                  >
                    {index + 1}
                  </button>
                  {index < 3 && (
                    <div
                      className={`w-12 h-1 rounded-full transition-all ${
                        index < currentIndex
                          ? 'bg-success'
                          : 'bg-gray-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Score and Badges */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Score</p>
              <p className="text-lg font-bold text-primary">{score}</p>
            </div>
            <div className="flex items-center space-x-1">
              {badges.slice(0, 3).map((badge) => (
                <div
                  key={badge.id}
                  className="text-2xl"
                  title={badge.name}
                >
                  {badge.icon}
                </div>
              ))}
              {badges.length > 3 && (
                <div className="text-sm text-gray-600 font-medium">
                  +{badges.length - 3}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

