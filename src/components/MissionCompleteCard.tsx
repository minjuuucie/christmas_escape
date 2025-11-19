import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCopy } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';

const MissionCompleteCard: React.FC = () => {
  const navigate = useNavigate();
  const { gameState, getElapsedTime, formatTime } = useGame();

  const handleBack = () => {
    navigate('/');
  };

  const handleCopyCode = () => {
    const code = '123456'; // 실제로는 동적으로 생성된 코드
    navigator.clipboard.writeText(code);
    alert('입장코드가 복사되었습니다!');
  };

  const totalTime = gameState.endTime && gameState.startTime
    ? formatTime(getElapsedTime())
    : '00:00:00';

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
          <h1>예수님의 생일파티로 입장하세요</h1>
        </div>

        <div className="card-content">
          <div className="info-item">
            <span className="info-label">📍 장소</span>
            <span className="info-value">예배당</span>
          </div>

          <div className="info-item">
            <span className="info-label">🔑 입장코드</span>
            <div className="code-container">
              <span className="info-value code">123456</span>
              <button className="copy-button" onClick={handleCopyCode}>
                <FaCopy />
              </button>
            </div>
          </div>

          <div className="info-item">
            <span className="info-label">⏱️ 소요시간</span>
            <span className="info-value">{totalTime}</span>
          </div>

          <div className="stars-summary">
            <span className="stars-label">획득한 별</span>
            <span className="stars-value">
              ⭐ {gameState.stars}/{gameState.missions.reduce((total, m) => total + m.missions.length, 0) + 1}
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
          <p>축하합니다! 모든 미션을 완료하셨습니다!</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MissionCompleteCard;

