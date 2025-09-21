import React from 'react';
import { motion } from 'framer-motion';
import { ErrorMode } from '@/types';
import { generateDetailedExplanation } from '@/lib/explainers';

interface WhyFailCardProps {
  errorMode: ErrorMode;
  onQuickFix: (action: string) => void;
}

export const WhyFailCard: React.FC<WhyFailCardProps> = ({
  errorMode,
  onQuickFix,
}) => {
  const explanation = generateDetailedExplanation(errorMode);

  const getQuickFixAction = () => {
    switch (errorMode) {
      case 'bias':
        return 'change-dataset:balanced';
      case 'hallucination':
        return 'set-temperature:0.3';
      case 'overfit':
        return 'set-complexity:5';
      case 'underfit':
        return 'set-complexity:8';
      case 'noise':
        return 'toggle-safety:true';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-effect rounded-xl p-6"
    >
      {/* Title */}
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        {explanation.title}
      </h3>

      {/* Description */}
      <p className="text-gray-700 mb-4">{explanation.description}</p>

      {/* Analogy */}
      <div className="bg-primary/10 rounded-lg p-4 mb-4">
        <p className="text-sm text-gray-700">
          <span className="font-medium">Think of it like this:</span>{' '}
          {explanation.analogy}
        </p>
      </div>

      {/* Recommended Fix */}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-sm font-medium text-gray-700 mb-3">
          💡 How to fix it:
        </p>
        <p className="text-sm text-gray-600 mb-4">{explanation.fix}</p>
        
        <button
          onClick={() => onQuickFix(getQuickFixAction())}
          className="btn-primary w-full"
        >
          Apply Quick Fix →
        </button>
      </div>
    </motion.div>
  );
};


