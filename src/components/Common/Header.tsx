import React from 'react';
import { useGameState } from '@/hooks/useGameState';

export const Header: React.FC = () => {
  const { score, badges, currentStage } = useGameState();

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
            {['intro', 'build', 'test', 'explain'].map((stage, index) => (
              <React.Fragment key={stage}>
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all ${
                    currentStage === stage
                      ? 'bg-primary text-white scale-110'
                      : index < ['intro', 'build', 'test', 'explain'].indexOf(currentStage)
                      ? 'bg-success text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index + 1}
                </div>
                {index < 3 && (
                  <div
                    className={`w-12 h-1 rounded-full transition-all ${
                      index < ['intro', 'build', 'test', 'explain'].indexOf(currentStage)
                        ? 'bg-success'
                        : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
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
