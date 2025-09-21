import React from 'react';
import { motion } from 'framer-motion';
import { Mission } from '@/types';

interface MissionCardProps {
  mission: Mission;
  isSelected: boolean;
  onSelect: () => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({
  mission,
  isSelected,
  onSelect,
}) => {
  const getDifficultyColor = () => {
    switch (mission.difficulty) {
      case 'easy':
        return 'badge-success';
      case 'medium':
        return 'badge-warning';
      case 'hard':
        return 'badge-error';
      default:
        return 'badge';
    }
  };

  const getTypeIcon = () => {
    switch (mission.type) {
      case 'classification':
        return '🏷️';
      case 'dialog':
        return '💬';
      case 'recommendation':
        return '⭐';
      default:
        return '📋';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`card card-hover ${
        isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelect();
        }
      }}
      aria-label={`Select ${mission.name} mission`}
      aria-pressed={isSelected}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getTypeIcon()}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {mission.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {mission.description}
            </p>
          </div>
        </div>
      </div>

      {/* Mission Details */}
      <div className="space-y-3">
        {/* Type and Difficulty */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Type</span>
          <span className="text-sm font-medium capitalize">
            {mission.type}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Difficulty</span>
          <span className={`badge ${getDifficultyColor()}`}>
            {mission.difficulty}
          </span>
        </div>

        {/* Test Cases */}
        <div className="pt-3 border-t border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Test Cases
            </span>
            <span className="text-sm text-gray-600">
              {mission.testCases.length} scenarios
            </span>
          </div>

          {/* Required Features */}
          {mission.requiredFeatures.length > 0 && (
            <div className="mt-2">
              <p className="text-xs text-gray-600 mb-1">Required features:</p>
              <div className="flex flex-wrap gap-1">
                {mission.requiredFeatures.map((feature) => (
                  <span
                    key={feature}
                    className="badge badge-secondary text-xs"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selection Indicator */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 pt-4 border-t border-gray-200"
        >
          <div className="flex items-center justify-center text-primary">
            <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="font-medium">Ready to Run</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};


