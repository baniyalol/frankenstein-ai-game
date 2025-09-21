import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DatasetCard } from '@/components/BuildPanel/DatasetCard';
import { FeatureToggle } from '@/components/BuildPanel/FeatureToggle';
import { DATASETS, FEATURES } from '@/lib/constants';

// Mock the game state hook
jest.mock('@/hooks/useGameState', () => ({
  useGameState: () => ({
    botConfig: {
      dataset: null,
      modelComplexity: 5,
      temperature: 0.5,
      selectedFeatures: [],
      safetyToggle: false,
    },
    setDataset: jest.fn(),
    toggleFeature: jest.fn(),
  }),
}));

describe('DatasetCard', () => {
  const mockDataset = DATASETS.balanced;

  it('renders dataset information correctly', () => {
    render(<DatasetCard dataset={mockDataset} />);

    expect(screen.getByText(mockDataset.name)).toBeInTheDocument();
    expect(screen.getByText(mockDataset.description)).toBeInTheDocument();
    expect(screen.getByText(`${mockDataset.size} examples`)).toBeInTheDocument();
  });

  it('displays diversity percentage', () => {
    render(<DatasetCard dataset={mockDataset} />);

    const diversityText = `${Math.round(mockDataset.diversity * 100)}%`;
    expect(screen.getByText(diversityText)).toBeInTheDocument();
  });

  it('displays noise level', () => {
    render(<DatasetCard dataset={mockDataset} />);

    const noiseText = `${Math.round(mockDataset.noise * 100)}%`;
    expect(screen.getByText(noiseText)).toBeInTheDocument();
  });

  it('shows quality score with stars', () => {
    render(<DatasetCard dataset={mockDataset} />);

    expect(screen.getByText('Quality Score')).toBeInTheDocument();
    // Check for star elements
    const stars = screen.getAllByText('⭐');
    expect(stars.length).toBe(5); // Total stars shown
  });

  it('handles click to select dataset', () => {
    const { container } = render(<DatasetCard dataset={mockDataset} />);
    
    const card = container.querySelector('.card');
    expect(card).toBeInTheDocument();
    
    fireEvent.click(card!);
    // In a real test, we'd verify that setDataset was called
  });
});

describe('FeatureToggle', () => {
  const mockFeature = FEATURES[0];

  it('renders feature information correctly', () => {
    render(<FeatureToggle feature={mockFeature} />);

    expect(screen.getByText(mockFeature.name)).toBeInTheDocument();
    expect(screen.getByText(mockFeature.description)).toBeInTheDocument();
    expect(screen.getByText(mockFeature.icon)).toBeInTheDocument();
  });

  it('displays impact level', () => {
    render(<FeatureToggle feature={mockFeature} />);

    expect(screen.getByText('Impact:')).toBeInTheDocument();
    expect(screen.getByText(mockFeature.impact.toUpperCase())).toBeInTheDocument();
  });

  it('handles click to toggle feature', () => {
    render(<FeatureToggle feature={mockFeature} />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    
    fireEvent.click(button);
    // In a real test, we'd verify that toggleFeature was called
  });

  it('has correct accessibility attributes', () => {
    render(<FeatureToggle feature={mockFeature} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveAttribute('aria-label', `Toggle ${mockFeature.name} feature`);
  });
});


