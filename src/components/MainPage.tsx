import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';
import { SparkleBackground } from './Sparkle';

const MainPage: React.FC = () => {
  const navigate = useNavigate();
  const { gameState, openStartMission, resetGame } = useGame();

  const handleStartMissionClick = () => {
    openStartMission();
    navigate('/mission/start');
  };

  const handleMissionClick = (roomId: number) => {
    navigate(`/mission/${roomId}`);
  };


  const completedStars = gameState.missions.reduce(
    (total, mission) =>
      total + mission.missions.filter((task) => task.completed).length,
    0
  ) + (gameState.startMissionCompleted ? 1 : 0);

  const totalStars = gameState.missions.reduce(
    (total, mission) => total + mission.missions.length,
    0
  ) + 1; // 시작 미션 별 1개 포함

  const handleReset = () => {
    if (window.confirm('모든 미션과 별을 초기화하시겠습니까?')) {
      resetGame();
    }
  };

  return (
    <div className="main-page">
      <SnowFlakes />
      <SparkleBackground />
      
      <button 
        className="reset-button"
        onClick={handleReset}
        title="모든 미션 초기화"
      >
        초기화
      </button>
      
      <div className="main-content">
        <motion.div
          className="title-section"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="main-title">성탄 전야제 방탈출</h1>
          <h2 className="sub-title">예수님 생일파티 가는 길</h2>
        </motion.div>

        <motion.div
          className="info-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="stars-count">
            <FaStar className="star-icon" />
            <span>{completedStars}/{totalStars}</span>
          </div>
        </motion.div>

        <motion.div
          className={`start-mission-card ${gameState.startMissionCompleted ? 'active' : ''}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStartMissionClick}
        >
          <div className="card-content">
            <h3>시작</h3>
            <p>예수님 생일파티 예물 드리기</p>
          </div>
        </motion.div>

        <div className="missions-grid">
          {gameState.missions.map((mission, index) => {
            const roomCompleted = mission.missions.every((task) => task.completed);
            const completedCount = mission.missions.filter((task) => task.completed).length;

            return (
              <motion.div
                key={mission.id}
                className={`mission-item ${roomCompleted ? 'completed' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleMissionClick(mission.id)}
              >
                <div className="mission-sign">{mission.roomName}</div>
                <div className="mission-door">
                  <div className={`door ${roomCompleted ? 'open' : 'closed'}`}>
                    {roomCompleted && <span className="check-mark">✓</span>}
                  </div>
                </div>
                <div className="mission-location">{mission.location}</div>
                <div className="mission-progress">
                  {completedCount}/{mission.missions.length}
                </div>
              </motion.div>
            );
          })}
          {/* 트리와 선물 일러스트 */}
          <motion.div
            className="christmas-illustration"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <motion.div
              className="christmas-tree"
              animate={{
                rotate: [0, 2, -2, 2, -2, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              🎄
            </motion.div>
            <div className="gifts-container">
              <motion.div
                className="gift gift-1"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0,
                }}
              >
                🎁
              </motion.div>
              <motion.div
                className="gift gift-2"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5,
                }}
              >
                🎁
              </motion.div>
              <motion.div
                className="gift gift-3"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1,
                }}
              >
                🎁
              </motion.div>
            </div>
            <motion.div
              className="star-decoration"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              ⭐
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className={`complete-card-trigger ${gameState.allMissionsCompleted ? 'active' : 'inactive'}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          onClick={() => gameState.allMissionsCompleted && navigate('/complete')}
        >
          <div className="complete-card-content">
            {gameState.allMissionsCompleted ? (
              <>
                <h3>🎉 모든 미션 완료! 🎉</h3>
                <p>미션 클리어 카드 확인하기</p>
              </>
            ) : (
              <>
                <h3>예수님의 생일파티</h3>
                <p>모든 미션을 클리어하세요</p>
              </>
            )}
          </div>
        </motion.div>
      </div>

    </div>
  );
};

export default MainPage;

