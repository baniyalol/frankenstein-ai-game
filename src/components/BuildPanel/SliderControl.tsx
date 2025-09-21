import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SliderControlProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  description?: string;
  icon?: string;
  showWarnings?: boolean;
  unit?: string;
}

export const SliderControl: React.FC<SliderControlProps> = ({
  label,
  value,
  min,
  max,
  step = 0.1,
  onChange,
  description,
  icon,
  showWarnings = true,
  unit = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getColorClass = () => {
    const percentage = ((value - min) / (max - min)) * 100;
    if (percentage < 33) return 'bg-success';
    if (percentage < 66) return 'bg-warning';
    return 'bg-error';
  };

  const getWarningMessage = () => {
    const percentage = ((value - min) / (max - min)) * 100;
    if (label.toLowerCase().includes('complexity')) {
      if (percentage > 80) return '⚠️ Very complex - risk of overfitting';
      if (percentage < 20) return '⚠️ Too simple - may underfit';
    }
    if (label.toLowerCase().includes('temperature')) {
      if (percentage > 70) return '👻 High randomness - expect hallucinations';
      if (percentage < 10) return '🤖 Very deterministic - less creative';
    }
    return null;
  };

  const percentage = ((value - min) / (max - min)) * 100;
  const warningMessage = showWarnings ? getWarningMessage() : null;

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {icon && <span className="text-xl">{icon}</span>}
          <label className="font-medium text-gray-900">
            {label}
          </label>
        </div>
        <span className="text-sm font-mono font-medium text-gray-700">
          {value}{unit}
        </span>
      </div>

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-600">{description}</p>
      )}

      {/* Slider Container */}
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Track */}
        <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden">
          {/* Fill */}
          <motion.div
            className={`absolute left-0 top-0 h-full ${getColorClass()} transition-all`}
            style={{ width: `${percentage}%` }}
            initial={false}
            animate={{ width: `${percentage}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />

          {/* Input Range */}
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label={label}
          />

          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 border-gray-300 pointer-events-none"
            style={{ left: `calc(${Math.min(Math.max(percentage, 3), 97)}% - 12px)` }}
            initial={false}
            animate={{ 
              left: `calc(${Math.min(Math.max(percentage, 3), 97)}% - 12px)`,
              scale: isHovered ? 1.2 : 1,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>

        {/* Markers */}
        <div className="flex justify-between mt-1">
          <span className="text-xs text-gray-500">{min}</span>
          <span className="text-xs text-gray-500">{max}</span>
        </div>

        {/* Tooltip */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-10 px-2 py-1 bg-gray-900 text-white text-sm rounded whitespace-nowrap pointer-events-none"
            style={{ 
              left: `calc(${Math.min(Math.max(percentage, 10), 90)}% - 24px)`,
              transform: 'translateX(-50%)'
            }}
          >
            {value}{unit}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900" />
          </motion.div>
        )}
      </div>

      {/* Warning Message */}
      {warningMessage && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="text-sm text-warning bg-warning/10 px-3 py-2 rounded-lg"
        >
          {warningMessage}
        </motion.div>
      )}
    </div>
  );
};

