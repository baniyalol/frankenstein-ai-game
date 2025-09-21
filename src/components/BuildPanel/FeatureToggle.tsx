import React from 'react';
import { motion } from 'framer-motion';
import { Feature } from '@/types';
import { useGameState } from '@/hooks/useGameState';

interface FeatureToggleProps {
  feature: Feature;
}

export const FeatureToggle: React.FC<FeatureToggleProps> = ({ feature }) => {
  const { botConfig, toggleFeature } = useGameState();
  const isSelected = botConfig.selectedFeatures.some((f) => f.id === feature.id);

  const getImpactColor = () => {
    switch (feature.impact) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => toggleFeature(feature.id)}
      className={`relative p-4 rounded-xl border-2 transition-all ${
        isSelected
          ? 'bg-primary/10 border-primary shadow-lg'
          : 'bg-white border-gray-200 hover:border-gray-300'
      }`}
      aria-pressed={isSelected}
      aria-label={`Toggle ${feature.name} feature`}
    >
      {/* Icon */}
      <div className="text-3xl mb-2">{feature.icon}</div>

      {/* Name */}
      <h4 className="font-medium text-gray-900 mb-1">{feature.name}</h4>

      {/* Description */}
      <p className="text-xs text-gray-600 mb-2">{feature.description}</p>

      {/* Impact Indicator */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">Impact:</span>
        <span className={`text-xs font-medium ${getImpactColor()}`}>
          {feature.impact.toUpperCase()}
        </span>
      </div>

      {/* Selection Indicator */}
      <motion.div
        initial={false}
        animate={{
          scale: isSelected ? 1 : 0,
          opacity: isSelected ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center"
      >
        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </motion.div>

      {/* Hover Effect */}
      {!isSelected && (
        <motion.div
          className="absolute inset-0 bg-primary/5 rounded-xl pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
      )}
    </motion.button>
  );
};


