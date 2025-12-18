import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState } from '../types';
import { missionsData } from '../data';

interface GameContextType {
  gameState: GameState;
  startTimer: () => void;
  completeMission: (roomId: number, missionId: number) => void;
  completeSubMission: (roomId: number, missionId: number, subMissionId: number) => void;
  openStartMission: () => void;
  setTeamName: (name: string) => void;
  setTeamImage: (image: string | null) => void;
  getElapsedTime: () => number;
  formatTime: (seconds: number) => string;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('gameState');
    if (saved) {
      const parsed = JSON.parse(saved);
      // missionsData의 구조를 우선시하여 미션 데이터 업데이트
      // 완료 상태는 localStorage에서 유지
      const updatedMissions = missionsData.map(newMission => {
        const savedMission = parsed.missions?.find((m: any) => m.id === newMission.id);
        if (savedMission) {
          // 새로운 미션 구조로 업데이트하되, 완료 상태는 유지
          return {
            ...newMission,
            missions: newMission.missions.map(newTask => {
              const savedTask = savedMission.missions?.find((t: any) => t.id === newTask.id);
              if (savedTask) {
                // 서브미션이 있는 경우
                if (newTask.subMissions && savedTask.subMissions) {
                  return {
                    ...newTask,
                    completed: savedTask.completed,
                    subMissions: newTask.subMissions.map(newSub => {
                      const savedSub = savedTask.subMissions.find((s: any) => s.id === newSub.id);
                      return savedSub ? { ...newSub, completed: savedSub.completed } : newSub;
                    }),
                  };
                }
                return { ...newTask, completed: savedTask.completed };
              }
              return newTask;
            }),
          };
        }
        return newMission;
      });
      
      return {
        ...parsed,
        missions: updatedMissions,
      };
    }
    return {
      startTime: null,
      endTime: null,
      stars: 0,
      missions: missionsData,
      startMissionOpened: false,
      startMissionCompleted: false,
      allMissionsCompleted: false,
      teamName: '',
      teamImage: null,
    };
  });

  useEffect(() => {
    localStorage.setItem('gameState', JSON.stringify(gameState));
    
    // 모든 미션 완료 체크
    const allCompleted = gameState.missions.every(mission =>
      mission.missions.every(task => task.completed)
    );
    
    if (allCompleted && !gameState.allMissionsCompleted && gameState.startTime) {
      setGameState(prev => ({
        ...prev,
        allMissionsCompleted: true,
        endTime: Date.now(),
      }));
    }
  }, [gameState]);

  const startTimer = () => {
    if (!gameState.startTime) {
      setGameState(prev => ({
        ...prev,
        startTime: Date.now(),
      }));
    }
  };

  const openStartMission = () => {
    setGameState(prev => ({
      ...prev,
      startMissionOpened: true,
    }));
    startTimer();
  };

  const completeMission = (roomId: number, missionId: number) => {
    setGameState(prev => {
      // 시작 미션(id: 0) 완료 처리
      if (roomId === 0) {
        const newStars = prev.stars + 1;
        return {
          ...prev,
          startMissionCompleted: true,
          stars: newStars,
        };
      }

      const updatedMissions = prev.missions.map(mission => {
        if (mission.id === roomId) {
          const updatedTasks = mission.missions.map(task => {
            if (task.id === missionId) {
              return { ...task, completed: true };
            }
            return task;
          });
          return { ...mission, missions: updatedTasks };
        }
        return mission;
      });

      const newStars = updatedMissions.reduce((total, mission) => {
        return total + mission.missions.filter(task => task.completed).length;
      }, 0) + (prev.startMissionCompleted ? 1 : 0);

      return {
        ...prev,
        missions: updatedMissions,
        stars: newStars,
      };
    });
  };

  const completeSubMission = (roomId: number, missionId: number, subMissionId: number) => {
    setGameState(prev => {
      const updatedMissions = prev.missions.map(mission => {
        if (mission.id === roomId) {
          const updatedTasks = mission.missions.map(task => {
            if (task.id === missionId && task.subMissions) {
              const updatedSubMissions = task.subMissions.map(subMission => {
                if (subMission.id === subMissionId) {
                  return { ...subMission, completed: true };
                }
                return subMission;
              });
              
              // 모든 서브미션이 완료되었는지 확인
              const allSubMissionsCompleted = updatedSubMissions.every(sub => sub.completed);
              
              return {
                ...task,
                subMissions: updatedSubMissions,
                completed: allSubMissionsCompleted,
              };
            }
            return task;
          });
          return { ...mission, missions: updatedTasks };
        }
        return mission;
      });

      const newStars = updatedMissions.reduce((total, mission) => {
        return total + mission.missions.filter(task => task.completed).length;
      }, 0) + (prev.startMissionCompleted ? 1 : 0);

      return {
        ...prev,
        missions: updatedMissions,
        stars: newStars,
      };
    });
  };

  const setTeamName = (name: string) => {
    setGameState(prev => ({ ...prev, teamName: name }));
  };

  const setTeamImage = (image: string | null) => {
    setGameState(prev => ({ ...prev, teamImage: image }));
  };

  const getElapsedTime = (): number => {
    if (!gameState.startTime) return 0;
    const end = gameState.endTime || Date.now();
    return Math.floor((end - gameState.startTime) / 1000);
  };

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetGame = () => {
    const resetState: GameState = {
      startTime: null,
      endTime: null,
      stars: 0,
      missions: missionsData,
      startMissionOpened: false,
      startMissionCompleted: false,
      allMissionsCompleted: false,
      teamName: '',
      teamImage: null,
    };
    setGameState(resetState);
    localStorage.setItem('gameState', JSON.stringify(resetState));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        startTimer,
        completeMission,
        completeSubMission,
        openStartMission,
        setTeamName,
        setTeamImage,
        getElapsedTime,
        formatTime,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

