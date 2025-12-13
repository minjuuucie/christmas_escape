import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import './CardBoard.css';

interface CardBoardProps {
  onClose: () => void;
  onAnswerSubmit: (isCorrect: boolean, isLastGift: boolean) => void;
  correctAnswer: number;
  giftName: string;
  isLastGift: boolean;
}

const CardBoard: React.FC<CardBoardProps> = ({ 
  onClose, 
  onAnswerSubmit, 
  correctAnswer,
  giftName,
  isLastGift 
}) => {
  const [selectedNumber, setSelectedNumber] = useState<number | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockTimeLeft, setBlockTimeLeft] = useState(60);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showBlockDialog, setShowBlockDialog] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isBlocked) {
      interval = setInterval(() => {
        setBlockTimeLeft((prev) => {
          if (prev <= 1) {
            setIsBlocked(false);
            setShowBlockDialog(false);
            setWrongAttempts(0);
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isBlocked]);

  const handleNumberClick = (num: number) => {
    if (isBlocked) return;
    setSelectedNumber(num);
  };

  const handleSubmit = () => {
    if (isBlocked || selectedNumber === null) return;

    if (selectedNumber === correctAnswer) {
      setShowSuccessDialog(true);
    } else {
      const newWrongAttempts = wrongAttempts + 1;
      setWrongAttempts(newWrongAttempts);
      
      if (newWrongAttempts >= 3) {
        setIsBlocked(true);
        setShowBlockDialog(true);
        setBlockTimeLeft(60);
      } else {
        alert('틀렸습니다. 다시 시도해주세요.');
        setSelectedNumber(null);
      }
    }
  };

  const handleSuccessConfirm = () => {
    setShowSuccessDialog(false);
    onAnswerSubmit(true, isLastGift);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <div className="card-board-overlay">
        <motion.div
          className="card-board-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <button className="card-board-close" onClick={onClose}>
            <FaTimes />
          </button>
          
          <h2 className="card-board-title">{giftName}</h2>
          
          <div className="card-board-grid">
            {Array.from({ length: 72 }, (_, i) => i + 1).map((num) => (
              <motion.button
                key={num}
                className={`card-board-cell ${selectedNumber === num ? 'selected' : ''} ${isBlocked ? 'disabled' : ''}`}
                onClick={() => handleNumberClick(num)}
                whileHover={!isBlocked ? { scale: 1.1 } : {}}
                whileTap={!isBlocked ? { scale: 0.9 } : {}}
                disabled={isBlocked}
              >
                {num}
              </motion.button>
            ))}
          </div>

          <div className="card-board-answer-section">
            <div className="selected-number-display">
              {selectedNumber ? `선택한 번호: ${selectedNumber}` : '카드를 선택하세요'}
            </div>
            <button
              onClick={handleSubmit}
              className="card-board-submit-button"
              disabled={selectedNumber === null || isBlocked}
            >
              제출
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showSuccessDialog && (
          <motion.div
            className="card-board-success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessDialog(false)}
          >
            <motion.div
              className="card-board-success-dialog"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="success-icon">⭐</div>
              <h3 className="success-title">정답입니다!</h3>
              {isLastGift ? (
                <>
                  <p className="success-message">별 획득 성공!</p>
                  <motion.button
                    className="success-confirm-button"
                    onClick={handleSuccessConfirm}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    다음 미션하러 가기
                  </motion.button>
                </>
              ) : (
                <motion.button
                  className="success-confirm-button"
                  onClick={handleSuccessConfirm}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  다음 예물 맞추러 가기
                </motion.button>
              )}
            </motion.div>
          </motion.div>
        )}

        {showBlockDialog && (
          <motion.div
            className="card-board-block-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="card-board-block-dialog"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h3 className="block-title">1분 후 다시 시도하세요</h3>
              <p className="block-timer">{formatTime(blockTimeLeft)}</p>
              <p className="block-message">3번 이상 틀렸습니다. 잠시 후 다시 시도해주세요.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CardBoard;
