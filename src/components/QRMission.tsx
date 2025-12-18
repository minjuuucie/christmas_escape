import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';

const QRMission: React.FC = () => {
  const { roomId, taskId } = useParams<{ roomId: string; taskId: string }>();
  const navigate = useNavigate();
  const { completeMission, gameState } = useGame();
  const [completed, setCompleted] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const hasProcessed = useRef(false);

  useEffect(() => {
    // 이미 처리했으면 다시 실행하지 않음
    if (hasProcessed.current) return;

    if (roomId && taskId) {
      const roomIdNum = parseInt(roomId);
      const taskIdNum = parseInt(taskId);
      
      // 미션이 이미 완료되었는지 확인
      const mission = gameState.missions.find((m) => m.id === roomIdNum);
      if (mission) {
        const task = mission.missions.find((t) => t.id === taskIdNum);
        if (task && !task.completed) {
          // 한 번만 처리하도록 표시
          hasProcessed.current = true;
          // 미션 완료 처리
          completeMission(roomIdNum, taskIdNum);
          setCompleted(true);
          setShowSuccessDialog(true);
        } else if (task && task.completed) {
          // 이미 완료된 경우 바로 리다이렉트
          hasProcessed.current = true;
          navigate(`/mission/${roomId}`);
        }
      }
    }
  }, [roomId, taskId, gameState.missions, completeMission, navigate]);

  const handleSuccessDialogConfirm = () => {
    setShowSuccessDialog(false);
    if (roomId) {
      navigate(`/mission/${roomId}`);
    }
  };

  return (
    <div className="qr-mission-page">
      <SnowFlakes />
      
      <div className="qr-mission-content">
        {completed ? (
          <motion.div
            className="qr-success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="success-icon"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <FaCheckCircle />
            </motion.div>
            <h2>미션 완료!</h2>
            <p>QR 코드 인증이 완료되었습니다.</p>
            <p className="redirect-message">잠시 후 미션 페이지로 이동합니다...</p>
          </motion.div>
        ) : (
          <motion.div
            className="qr-loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="loading-spinner"></div>
            <p>QR 코드를 확인하는 중...</p>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showSuccessDialog && (
          <motion.div
            className="mission-success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessDialog(false)}
          >
            <motion.div
              className="mission-success-dialog"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="success-icon">⭐</div>
              <h3 className="success-title">별 획득 성공!</h3>
              <motion.button
                className="success-confirm-button"
                onClick={handleSuccessDialogConfirm}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                다음 미션하러 가기
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QRMission;

