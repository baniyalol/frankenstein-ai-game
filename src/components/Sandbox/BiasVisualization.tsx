import React from 'react';
import { motion } from 'framer-motion';
import { Dataset } from '@/types';

interface BiasVisualizationProps {
  dataset: Dataset;
  prediction: string;
  isCorrect: boolean;
}

export const BiasVisualization: React.FC<BiasVisualizationProps> = ({
  dataset,
  prediction,
  isCorrect,
}) => {
  const getBiasExplanation = () => {
    if (dataset.type === 'small_biased') {
      return {
        title: '⚖️ Bias Alert!',
        explanation: `Your bot mostly saw examples of one type, so it thinks everything is "${prediction}"!`,
        visual: (
          <div className="flex items-center space-x-2">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-2xl">🐱</span>
              </div>
              <p className="text-xs">Training Data</p>
              <p className="text-xs text-orange-600">90% Persian cats</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-200 rounded-lg flex items-center justify-center mb-2">
                <span className="text-2xl">🤖</span>
              </div>
              <p className="text-xs">Bot thinks</p>
              <p className="text-xs text-red-600">Everything = Persian!</p>
            </div>
          </div>
        ),
        fix: 'Try using a more balanced dataset!',
      };
    }
    return null;
  };

  const biasInfo = getBiasExplanation();

  if (!biasInfo || isCorrect) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg"
    >
      <h4 className="text-sm font-bold text-orange-800 mb-2">
        {biasInfo.title}
      </h4>
      <p className="text-sm text-orange-700 mb-3">
        {biasInfo.explanation}
      </p>
      
      <div className="flex justify-center mb-3">
        {biasInfo.visual}
      </div>
      
      <div className="bg-orange-100 rounded-lg p-3">
        <p className="text-xs font-medium text-orange-800">
          💡 {biasInfo.fix}
        </p>
      </div>
    </motion.div>
  );
};

