import { useState, useEffect } from 'react';

interface KidProgress {
  completedMissions: string[];
  badges: string[];
  bestScores: Record<string, number>;
  favoriteCharacter: string | null;
  totalPlayTime: number;
  mistakesSolved: string[];
}

const STORAGE_KEY = 'robot-friend-academy-progress';

export const useKidProgress = () => {
  const [progress, setProgress] = useState<KidProgress>({
    completedMissions: [],
    badges: [],
    bestScores: {},
    favoriteCharacter: null,
    totalPlayTime: 0,
    mistakesSolved: [],
  });

  // Load progress from localStorage on mount
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(STORAGE_KEY);
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.warn('Could not load progress:', error);
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.warn('Could not save progress:', error);
    }
  }, [progress]);

  const completeMission = (missionId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      completedMissions: Array.from(new Set([...prev.completedMissions, missionId])),
      bestScores: {
        ...prev.bestScores,
        [missionId]: Math.max(prev.bestScores[missionId] || 0, score),
      },
    }));
  };

  const earnBadge = (badgeId: string) => {
    setProgress(prev => ({
      ...prev,
      badges: Array.from(new Set([...prev.badges, badgeId])),
    }));
  };

  const setFavoriteCharacter = (characterId: string) => {
    setProgress(prev => ({
      ...prev,
      favoriteCharacter: characterId,
    }));
  };

  const solveMistake = (mistakeType: string) => {
    setProgress(prev => ({
      ...prev,
      mistakesSolved: Array.from(new Set([...prev.mistakesSolved, mistakeType])),
    }));
  };

  const addPlayTime = (minutes: number) => {
    setProgress(prev => ({
      ...prev,
      totalPlayTime: prev.totalPlayTime + minutes,
    }));
  };

  const resetProgress = () => {
    setProgress({
      completedMissions: [],
      badges: [],
      bestScores: {},
      favoriteCharacter: null,
      totalPlayTime: 0,
      mistakesSolved: [],
    });
  };

  const getUnlockedMissions = () => {
    // Simple progression: need to complete previous missions
    const allMissions = ['cat-classifier', 'emotion-detector', 'school-helper', 'weather-predictor', 'book-recommender'];
    const unlocked = ['cat-classifier']; // First mission always unlocked
    
    if (progress.completedMissions.includes('cat-classifier')) {
      unlocked.push('emotion-detector');
    }
    if (progress.completedMissions.includes('emotion-detector')) {
      unlocked.push('school-helper');
    }
    if (progress.completedMissions.includes('school-helper')) {
      unlocked.push('weather-predictor');
    }
    if (progress.completedMissions.includes('weather-predictor')) {
      unlocked.push('book-recommender');
    }
    
    return unlocked;
  };

  return {
    progress,
    completeMission,
    earnBadge,
    setFavoriteCharacter,
    solveMistake,
    addPlayTime,
    resetProgress,
    getUnlockedMissions,
  };
};
