import React, { useState } from 'react';
import { CharacterSelect } from './CharacterSelect';
import { RobotBuilder } from './RobotBuilder';
import { MissionSelect } from './MissionSelect';
import { FunResults } from './FunResults';
import { BotRunVisualizer } from '../Sandbox/BotRunVisualizer';
import { useGameState } from '@/hooks/useGameState';
import { runSimulation } from '@/lib/gameEngine';
import missionsData from '@/data/missions.json';

type GameStage = 'character' | 'build' | 'mission' | 'play' | 'results';

export const GameController: React.FC = () => {
  const [gameStage, setGameStage] = useState<GameStage>('character');
  const [selectedCharacter, setSelectedCharacter] = useState<any>(null);
  const [selectedMission, setSelectedMission] = useState<any>(null);
  const [gameResults, setGameResults] = useState<any>(null);
  const { botConfig, addSimulationResult } = useGameState();

  const handleCharacterSelect = (character: any) => {
    setSelectedCharacter(character);
    setGameStage('build');
  };

  const handleBuildComplete = () => {
    setGameStage('mission');
  };

  const handleMissionSelect = (mission: any) => {
    setSelectedMission(mission);
    setGameStage('play');
    
    // Find the actual mission data
    const missionData = missionsData.missions.find((m: any) => m.id === mission.id);
    if (missionData && botConfig.dataset) {
      // Run simulation after a short delay for effect
      setTimeout(() => {
        const result = runSimulation(botConfig, missionData as any);
        setGameResults(result);
        addSimulationResult(result);
        setGameStage('results');
      }, 3000);
    }
  };

  const handleTryAgain = () => {
    setGameStage('build');
    setGameResults(null);
  };

  const handleNextChallenge = () => {
    setGameStage('mission');
    setGameResults(null);
  };

  const handlePlayAgain = () => {
    if (selectedMission && botConfig.dataset) {
      setGameStage('play');
      const missionData = missionsData.missions.find((m: any) => m.id === selectedMission.id);
      if (missionData) {
        setTimeout(() => {
          const result = runSimulation(botConfig, missionData as any);
          setGameResults(result);
          addSimulationResult(result);
          setGameStage('results');
        }, 3000);
      }
    }
  };

  return (
    <div className="min-h-screen">
      {gameStage === 'character' && (
        <CharacterSelect onSelectCharacter={handleCharacterSelect} />
      )}
      
      {gameStage === 'build' && selectedCharacter && (
        <RobotBuilder 
          character={selectedCharacter}
          onReadyToPlay={handleBuildComplete}
        />
      )}
      
      {gameStage === 'mission' && selectedCharacter && (
        <MissionSelect 
          character={selectedCharacter}
          onSelectMission={handleMissionSelect}
        />
      )}
      
      {gameStage === 'play' && selectedCharacter && selectedMission && (
        <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-300 to-purple-400 flex items-center justify-center">
          <div className="text-center">
            <div className="text-8xl mb-8 animate-bounce">
              {selectedCharacter.emoji}
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              {selectedCharacter.name} is working hard!
            </h1>
            <div className="flex justify-center space-x-2 mb-8">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-4 h-4 bg-white rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              ))}
            </div>
            <p className="text-xl text-white/90">
              Looking at the {selectedMission.name.toLowerCase()}...
            </p>
          </div>
        </div>
      )}
      
      {gameStage === 'results' && selectedCharacter && gameResults && (
        <FunResults
          character={selectedCharacter}
          results={gameResults}
          onTryAgain={handleTryAgain}
          onNextChallenge={handleNextChallenge}
        />
      )}
    </div>
  );
};
