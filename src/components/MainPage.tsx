import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaQuestionCircle } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';
import { SparkleBackground } from './Sparkle';

const MainPage: React.FC = () => {
  const navigate = useNavigate();
  const { gameState, openStartMission, getElapsedTime, formatTime } = useGame();
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (gameState.startTime) {
      const interval = setInterval(() => {
        setCurrentTime(getElapsedTime());
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState.startTime, getElapsedTime]);

  const handleStartMissionClick = () => {
    openStartMission();
    navigate('/mission/start');
  };

  const handleMissionClick = (roomId: number) => {
    navigate(`/mission/${roomId}`);
  };

  const handleInquiryClick = () => {
    // 카카오톡 채널 링크를 여기에 입력하세요
    window.open('https://pf.kakao.com/_your-channel-id', '_blank');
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

  return (
    <div className="main-page">
      <SnowFlakes />
      <SparkleBackground />
      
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
          {gameState.startTime && (
            <div className="timer">
              <span className="timer-label">게임 진행 시간</span>
              <span className="timer-value">{formatTime(currentTime)}</span>
            </div>
          )}

          <div className="stars-count">
            <FaStar className="star-icon" />
            <span>{completedStars}/{totalStars}</span>
          </div>
        </motion.div>

        <motion.div
          className="start-mission-card"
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

      <motion.button
        className="inquiry-button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleInquiryClick}
      >
        <FaQuestionCircle />
        <span>문의하기</span>
      </motion.button>
    </div>
  );
};

export default MainPage;

