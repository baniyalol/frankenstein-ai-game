import { ErrorMode, SimulationResult } from '@/types';
import { ERROR_EXPLANATIONS } from './constants';

export interface ConfusionData {
  labels: string[];
  data: number[][];
}

export interface ExplanationVisual {
  type: 'confusion' | 'bar' | 'line';
  data: any;
  title: string;
}

/**
 * Generate student-friendly explanations for AI errors
 */
export function generateDetailedExplanation(errorMode: ErrorMode): {
  title: string;
  description: string;
  analogy: string;
  fix: string;
} {
  const base = ERROR_EXPLANATIONS[errorMode];
  
  const analogies = {
    bias: 'Like only studying math problems about apples and then thinking all word problems are about apples!',
    hallucination: 'Like making up answers on a test when you\'re not sure - sometimes you get creative but wrong!',
    overfit: 'Like memorizing the exact answers to practice questions but not understanding the concepts.',
    underfit: 'Like trying to solve calculus with only addition - you need more tools!',
    noise: 'Like trying to read a book with coffee stains on every page - hard to see the real words!',
  };

  return {
    title: getErrorTitle(errorMode),
    description: base.detailed,
    analogy: analogies[errorMode],
    fix: base.fix,
  };
}

/**
 * Generate visualization data for confusion matrix
 */
export function generateConfusionMatrix(result: SimulationResult): ConfusionData {
  // Simplified confusion matrix for demonstration
  const labels = ['Cat', 'Dog', 'Bird', 'Fish'];
  const size = labels.length;
  const matrix: number[][] = Array(size).fill(null).map(() => Array(size).fill(0));

  // Populate matrix based on results
  result.predictions.forEach((pred) => {
    // Simulate confusion patterns based on error modes
    if (result.errorModes.includes('bias')) {
      // Bias towards first category
      matrix[0][0] += 0.7;
      matrix[1][0] += 0.2;
      matrix[2][0] += 0.1;
    } else if (result.errorModes.includes('noise')) {
      // Random confusion
      for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
          matrix[i][j] += Math.random() * 0.2;
        }
      }
    } else {
      // Mostly correct with some confusion
      for (let i = 0; i < size; i++) {
        matrix[i][i] += 0.8;
        if (i > 0) matrix[i][i - 1] += 0.1;
        if (i < size - 1) matrix[i][i + 1] += 0.1;
      }
    }
  });

  // Normalize rows to sum to 1
  for (let i = 0; i < size; i++) {
    const rowSum = matrix[i].reduce((a, b) => a + b, 0);
    if (rowSum > 0) {
      for (let j = 0; j < size; j++) {
        matrix[i][j] = matrix[i][j] / rowSum;
      }
    }
  }

  return { labels, data: matrix };
}

/**
 * Generate performance metrics visualization
 */
export function generatePerformanceChart(result: SimulationResult): ExplanationVisual {
  const metrics: Record<string, number> = {
    'Overall Accuracy': result.overallAccuracy * 100,
    'Confidence': result.predictions.reduce((sum, p) => sum + p.confidence, 0) / result.predictions.length * 100,
    'Error Rate': (1 - result.overallAccuracy) * 100,
  };

  const hasErrors = result.errorModes.length > 0;
  if (hasErrors) {
    metrics['Bias Impact'] = result.errorModes.includes('bias') ? 40 : 0;
    metrics['Hallucination Rate'] = result.errorModes.includes('hallucination') ? 30 : 0;
  }

  return {
    type: 'bar',
    title: 'Performance Metrics',
    data: {
      labels: Object.keys(metrics),
      datasets: [{
        label: 'Percentage',
        data: Object.values(metrics),
        backgroundColor: Object.keys(metrics).map(key => 
          key.includes('Error') || key.includes('Bias') || key.includes('Hallucination') 
            ? '#EF4444' 
            : '#10B981'
        ),
      }],
    },
  };
}

/**
 * Get friendly error titles
 */
function getErrorTitle(errorMode: ErrorMode): string {
  const titles = {
    bias: '⚖️ Biased Predictions',
    hallucination: '👻 AI Hallucinations',
    overfit: '📊 Overfitting Problem',
    underfit: '📉 Underfitting Issue',
    noise: '🔊 Noisy Data Impact',
  };
  return titles[errorMode];
}

/**
 * Generate quick fix suggestions
 */
export function generateQuickFixes(result: SimulationResult): Array<{
  id: string;
  label: string;
  description: string;
  action: string;
}> {
  const fixes: Array<{ id: string; label: string; description: string; action: string }> = [];

  if (result.errorModes.includes('bias')) {
    fixes.push({
      id: 'fix-bias',
      label: 'Balance Dataset',
      description: 'Switch to a more balanced dataset',
      action: 'change-dataset:balanced',
    });
  }

  if (result.errorModes.includes('hallucination')) {
    fixes.push({
      id: 'fix-hallucination',
      label: 'Reduce Temperature',
      description: 'Lower randomness to prevent made-up answers',
      action: 'set-temperature:0.3',
    });
  }

  if (result.errorModes.includes('overfit')) {
    fixes.push({
      id: 'fix-overfit',
      label: 'Simplify Model',
      description: 'Reduce model complexity',
      action: 'set-complexity:5',
    });
  }

  if (result.errorModes.includes('underfit')) {
    fixes.push({
      id: 'fix-underfit',
      label: 'Increase Complexity',
      description: 'Make the model more sophisticated',
      action: 'set-complexity:8',
    });
  }

  if (result.errorModes.includes('noise')) {
    fixes.push({
      id: 'fix-noise',
      label: 'Enable Safety',
      description: 'Turn on safety features to filter noise',
      action: 'toggle-safety:true',
    });
  }

  // General improvement suggestions
  if (result.overallAccuracy < 0.7) {
    fixes.push({
      id: 'add-features',
      label: 'Add Features',
      description: 'Enable more features for better understanding',
      action: 'add-all-features',
    });
  }

  return fixes;
}

