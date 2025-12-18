import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';

const MissionCompleteCard: React.FC = () => {
  const navigate = useNavigate();
  const { gameState } = useGame();

  const handleBack = () => {
    navigate('/');
  };

  // 실제 완료된 별 개수 계산 (MainPage와 동일한 방식)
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
    <div className="complete-card-page">
      <SnowFlakes />
      
      <motion.button
        className="back-button"
        onClick={handleBack}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaArrowLeft />
      </motion.button>

      <motion.div
        className="complete-card"
        initial={{ opacity: 0, scale: 0.8, rotateY: -180 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
      >
        <div className="card-header">
          <motion.div
            className="celebration-icon"
            animate={{
              rotate: [0, 10, -10, 10, -10, 0],
              scale: [1, 1.1, 1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            🎉
          </motion.div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#ffd700' }}>초대장</h2>
          <h1>예수님의 생일파티로 입장하세요</h1>
        </div>

        <div className="card-content">
          <div className="info-item">
            <span className="info-label">📍 장소</span>
            <span className="info-value">예배당</span>
          </div>

          <div className="info-item">
            <span className="info-label">🔑 입장코드</span>
            <span className="info-value code">Merry christmas</span>
          </div>

          <div className="stars-summary">
            <span className="stars-label">획득한 별</span>
            <span className="stars-value">
              ⭐ {completedStars}/{totalStars}
            </span>
          </div>
        </div>

        <motion.div
          className="card-footer"
          animate={{
            boxShadow: [
              '0 0 20px rgba(255, 215, 0, 0.5)',
              '0 0 40px rgba(255, 215, 0, 0.8)',
              '0 0 20px rgba(255, 215, 0, 0.5)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <p>축하합니다! 모든 미션을 완료하고 초대장을 받았습니다.</p>
          <p>입장 시 이 초대장을 보여주세요 :)</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MissionCompleteCard;

