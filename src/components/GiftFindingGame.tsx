import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import SnowFlakes from './SnowFlakes';

interface Gift {
  id: number;
  type: 'gold' | 'frankincense' | 'myrrh' | 'wrong';
  isCorrect: boolean;
}

const GiftFindingGame: React.FC = () => {
  const { roomId, taskId, subTaskId, giftType } = useParams<{ 
    roomId: string; 
    taskId: string; 
    subTaskId?: string;
    giftType?: string;
  }>();
  const navigate = useNavigate();
  const { completeMission, completeSubMission } = useGame();
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [targetGift, setTargetGift] = useState<'gold' | 'frankincense' | 'myrrh'>('gold');
  const [gameComplete, setGameComplete] = useState(false);

  const ROWS = 5;
  const COLS = 8;
  const TOTAL_CELLS = ROWS * COLS;

  useEffect(() => {
    if (giftType) {
      const giftTypeValue = giftType as 'gold' | 'frankincense' | 'myrrh';
      if (['gold', 'frankincense', 'myrrh'].includes(giftTypeValue)) {
        setTargetGift(giftTypeValue);
      }
    }
  }, [giftType]);

  useEffect(() => {
    initializeGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetGift]);

  const initializeGame = () => {
    const allGifts: Gift[] = [];
    
    // 정답 아이콘 1개 추가
    allGifts.push({
      id: 0,
      type: targetGift,
      isCorrect: true,
    });

    // 오답 아이콘들 추가 (나머지 39개)
    const wrongTypes: Array<'gold' | 'frankincense' | 'myrrh'> = ['gold', 'frankincense', 'myrrh'].filter(
      type => type !== targetGift
    ) as Array<'gold' | 'frankincense' | 'myrrh'>;
    
    for (let i = 1; i < TOTAL_CELLS; i++) {
      // 오답 타입을 랜덤하게 선택
      const wrongType = wrongTypes[Math.floor(Math.random() * wrongTypes.length)];
      allGifts.push({
        id: i,
        type: wrongType,
        isCorrect: false,
      });
    }

    // 셔플하여 랜덤 배치
    const shuffled = allGifts.sort(() => Math.random() - 0.5);
    setGifts(shuffled);
  };

  const handleCellClick = (index: number) => {
    const gift = gifts[index];
    
    // 이미 게임이 완료된 경우 무시
    if (gameComplete) {
      return;
    }

    // 정답 아이콘을 클릭한 경우
    if (gift.isCorrect) {
      setGameComplete(true);
      setTimeout(() => {
        const roomIdNum = parseInt(roomId || '0');
        const taskIdNum = parseInt(taskId || '0');
        const subTaskIdNum = subTaskId ? parseInt(subTaskId) : undefined;
        
        // 서브미션이 있는 경우 서브미션 완료 처리
        if (subTaskIdNum) {
          completeSubMission(roomIdNum, taskIdNum, subTaskIdNum);
        } else {
          completeMission(roomIdNum, taskIdNum);
        }
        navigate(`/mission/${roomId}`);
      }, 2000);
    }
    // 오답 아이콘을 클릭한 경우 - 아무 동작 없음 (또는 피드백 표시 가능)
  };

  const getGiftName = (type: string) => {
    switch (type) {
      case 'gold':
        return '황금';
      case 'frankincense':
        return '유향';
      case 'myrrh':
        return '몰약';
      default:
        return '';
    }
  };

  const getGiftEmoji = (type: string) => {
    switch (type) {
      case 'gold':
        return '🥇';
      case 'frankincense':
        return '💨';
      case 'myrrh':
        return '💧';
      default:
        return '';
    }
  };

  return (
    <div className="gift-game-page">
      <SnowFlakes />
      
      <motion.button
        className="back-button"
        onClick={() => navigate(`/mission/${roomId}`)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaArrowLeft />
      </motion.button>

      <div className="game-content">
        <motion.div
          className="game-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2>진짜 예물 찾기</h2>
          <div className="target-gift">
            <span>찾아야 할 예물: </span>
            <span className="target-name">
              {getGiftEmoji(targetGift)} {getGiftName(targetGift)}
            </span>
          </div>
          <div className="progress-info">
            <span>
              정답 아이콘을 찾아주세요: {getGiftEmoji(targetGift)} {getGiftName(targetGift)}
            </span>
          </div>
        </motion.div>

        <div className="game-grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
          {gifts.map((gift, index) => (
            <motion.div
              key={index}
              className={`game-cell ${gift.isCorrect ? 'correct' : 'wrong'} ${gameComplete && gift.isCorrect ? 'found' : ''}`}
              onClick={() => handleCellClick(index)}
              whileHover={{ scale: gameComplete ? 1 : 1.1 }}
              whileTap={{ scale: gameComplete ? 1 : 0.9 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.01 }}
            >
              <motion.div
                className="gift-icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {getGiftEmoji(gift.type)}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {gameComplete && (
            <motion.div
              className="game-complete"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
            >
              <FaCheckCircle />
              <h3>정답을 찾았습니다!</h3>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GiftFindingGame;

