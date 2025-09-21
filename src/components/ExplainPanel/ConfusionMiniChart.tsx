import React from 'react';
import { motion } from 'framer-motion';
import { ConfusionData } from '@/lib/explainers';

interface ConfusionMiniChartProps {
  data: ConfusionData;
}

export const ConfusionMiniChart: React.FC<ConfusionMiniChartProps> = ({ data }) => {
  const { labels, data: matrix } = data;

  const getColorIntensity = (value: number) => {
    if (value === 0) return 'bg-gray-100';
    if (value < 0.2) return 'bg-red-100';
    if (value < 0.4) return 'bg-red-200';
    if (value < 0.6) return 'bg-red-300';
    if (value < 0.8) return 'bg-red-400';
    return 'bg-red-500';
  };

  const getDiagonalColor = (value: number) => {
    if (value === 0) return 'bg-gray-100';
    if (value < 0.2) return 'bg-green-100';
    if (value < 0.4) return 'bg-green-200';
    if (value < 0.6) return 'bg-green-300';
    if (value < 0.8) return 'bg-green-400';
    return 'bg-green-500';
  };

  return (
    <div className="glass-effect rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Confusion Matrix
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Shows what your bot predicted (columns) vs. actual answers (rows)
      </p>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Header Row */}
          <div className="flex">
            <div className="w-20 h-20" /> {/* Empty corner cell */}
            {labels.map((label, index) => (
              <motion.div
                key={`header-${index}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="w-20 h-20 flex items-end justify-center pb-2"
              >
                <span className="text-xs font-medium text-gray-700 -rotate-45 origin-bottom">
                  {label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Matrix Rows */}
          {matrix.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="flex">
              {/* Row Label */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: rowIndex * 0.1 }}
                className="w-20 h-20 flex items-center justify-end pr-2"
              >
                <span className="text-xs font-medium text-gray-700">
                  {labels[rowIndex]}
                </span>
              </motion.div>

              {/* Cells */}
              {row.map((value, colIndex) => (
                <motion.div
                  key={`cell-${rowIndex}-${colIndex}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (rowIndex + colIndex) * 0.05 }}
                  className="w-20 h-20 p-1"
                >
                  <div
                    className={`w-full h-full rounded-lg flex items-center justify-center text-xs font-medium ${
                      rowIndex === colIndex
                        ? getDiagonalColor(value)
                        : getColorIntensity(value)
                    } ${
                      rowIndex === colIndex ? 'text-green-900' : 'text-red-900'
                    }`}
                  >
                    {Math.round(value * 100)}%
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-400 rounded" />
          <span className="text-gray-600">Correct predictions (diagonal)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-red-400 rounded" />
          <span className="text-gray-600">Confusion/errors</span>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-4 p-3 bg-gray-100 rounded-lg">
        <p className="text-xs text-gray-600">
          <strong>How to read:</strong> Find where actual and predicted meet. 
          Green diagonal = correct. Red = confusion between categories.
        </p>
      </div>
    </div>
  );
};


