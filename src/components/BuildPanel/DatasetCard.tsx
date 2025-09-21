import React from 'react';
import { motion } from 'framer-motion';
import { Dataset } from '@/types';
import { useGameState } from '@/hooks/useGameState';

interface DatasetCardProps {
  dataset: Dataset;
}

export const DatasetCard: React.FC<DatasetCardProps> = ({ dataset }) => {
  const { botConfig, setDataset } = useGameState();
  const isSelected = botConfig.dataset?.id === dataset.id;

  const getQualityColor = (value: number) => {
    if (value < 0.3) return 'bg-error';
    if (value < 0.7) return 'bg-warning';
    return 'bg-success';
  };

  const getBadgeStyle = () => {
    switch (dataset.type) {
      case 'balanced':
        return 'badge-success';
      case 'small_biased':
        return 'badge-warning';
      case 'noisy':
        return 'badge-error';
      case 'rich':
        return 'badge-primary';
      default:
        return 'badge';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`card card-hover ${
        isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
      onClick={() => setDataset(dataset)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          setDataset(dataset);
        }
      }}
      aria-label={`Select ${dataset.name} dataset`}
      aria-pressed={isSelected}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {dataset.name}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {dataset.description}
          </p>
        </div>
        <span className={`badge ${getBadgeStyle()}`}>
          {dataset.type.replace('_', ' ')}
        </span>
      </div>

      {/* Stats */}
      <div className="space-y-3">
        {/* Size */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">Size</span>
            <span className="text-sm font-medium">{dataset.size} examples</span>
          </div>
        </div>

        {/* Diversity */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">Diversity</span>
            <span className="text-sm font-medium">
              {Math.round(dataset.diversity * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${getQualityColor(
                dataset.diversity
              )}`}
              style={{ width: `${dataset.diversity * 100}%` }}
            />
          </div>
        </div>

        {/* Noise Level */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">Noise Level</span>
            <span className="text-sm font-medium">
              {Math.round(dataset.noise * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${getQualityColor(
                1 - dataset.noise
              )}`}
              style={{ width: `${dataset.noise * 100}%` }}
            />
          </div>
        </div>

        {/* Quality Score */}
        <div className="pt-2 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              Quality Score
            </span>
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${
                      i < Math.round(dataset.quality * 5)
                        ? 'text-warning'
                        : 'text-gray-300'
                    }`}
                  >
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          </div>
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
            <span className="font-medium">Selected</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};


