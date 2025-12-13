import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaStar, FaCheckCircle, FaCamera, FaImage } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import { MissionTask, SubMission } from '../types';
import SnowFlakes from './SnowFlakes';
import CameraCapture from './CameraCapture';
import QRScanner from './QRScanner';
import CardBoard from './CardBoard';
import KeypadInput from './KeypadInput';

const MissionDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { gameState, completeMission, completeSubMission, setTeamName: setTeamNameContext, setTeamImage: setTeamImageContext } = useGame();
  const [teamName, setTeamName] = useState(gameState.teamName);
  const [teamImage, setTeamImage] = useState<string | null>(gameState.teamImage);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [uploadFileName, setUploadFileName] = useState<string>('');
  const [showCamera, setShowCamera] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState<number | null>(null);
  const [showCardBoard, setShowCardBoard] = useState(false);
  const [cardBoardTaskId, setCardBoardTaskId] = useState<number | null>(null);
  const [cardBoardSubMissionId, setCardBoardSubMissionId] = useState<number | null>(null);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [successDialogTaskId, setSuccessDialogTaskId] = useState<number | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const missionId = id === 'start' ? 0 : parseInt(id || '0');
  const mission = id === 'start' 
    ? {
        id: 0,
        roomName: '시작',
        location: '남선교회',
        verse: '우리가 동방에서 그의 별을 보고 그에게 경배하러 왔노라',
        verseReference: '마태복음 2:2',
        missions: [
          {
            id: 1,
            description: '팀명을 정하여 입력해주세요!',
            type: 'input' as const,
            completed: gameState.startMissionCompleted || false,
            subMissions: undefined,
          },
        ] as MissionTask[],
      }
    : gameState.missions.find((m) => m.id === missionId);

  if (!mission) {
    return <div>미션을 찾을 수 없습니다.</div>;
  }

  const handleBack = () => {
    navigate('/');
  };

  const handleTeamNameSubmit = () => {
    if (teamName.trim()) {
      setTeamNameContext(teamName);
      // 시작 미션 완료 처리 - 별 하나 획득
      if (id === 'start') {
        completeMission(0, 1);
      } else if (mission.id === 1) {
        completeSubMission(mission.id, 1, 1);
      } else {
        completeMission(mission.id, 1);
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setTeamImage(imageData);
        setTeamImageContext(imageData);
        // 탄생의 방(roomId === 1)의 미션1 서브미션2 완료
        if (mission.id === 1) {
          completeSubMission(mission.id, 1, 2);
        } else {
          if (teamName.trim()) {
            setTeamNameContext(teamName);
            completeMission(mission.id, 1);
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = (imageData: string) => {
    if (currentTaskId !== null) {
      setUploadFileName('촬영된 이미지');
      // 이미지 인식 로직 (실제 구현 필요)
      setSuccessDialogTaskId(currentTaskId);
      setShowSuccessDialog(true);
      setShowCamera(false);
      setCurrentTaskId(null);
    }
  };

  const handleSuccessDialogConfirm = () => {
    if (successDialogTaskId !== null) {
      handleMissionComplete(successDialogTaskId);
      setShowSuccessDialog(false);
      setSuccessDialogTaskId(null);
    }
  };

  const handleQRScan = (url: string) => {
    if (currentTaskId !== null) {
      // QR 코드 스캔 완료 - URL로 이동은 QRScanner에서 처리
      // 미션 완료 처리는 QR 코드의 URL(/qr/:roomId/:taskId)에서 처리됨
      setShowQRScanner(false);
      setCurrentTaskId(null);
    }
  };

  const handleCameraButtonClick = (taskId: number) => {
    setCurrentTaskId(taskId);
    setShowCamera(true);
  };

  const handleQRButtonClick = (taskId: number) => {
    setCurrentTaskId(taskId);
    setShowQRScanner(true);
  };

  const handleMissionComplete = (missionTaskId: number) => {
    completeMission(mission.id, missionTaskId);
  };


  const completedCount = mission.missions.filter((task) => task.completed).length;
  const totalCount = mission.missions.length;
  // 시작 미션의 경우 startMissionCompleted 상태로 확인
  const allMissionsCompleted = id === 'start' 
    ? gameState.startMissionCompleted 
    : completedCount === totalCount && totalCount > 0;

  return (
    <div className="mission-detail-page">
      <SnowFlakes />
      
      <motion.button
        className="back-button"
        onClick={handleBack}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaArrowLeft />
      </motion.button>

      <div className="mission-detail-content">
        <motion.div
          className="mission-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="mission-room-name">{mission.roomName}</h1>
          <p className="mission-location">📍 {mission.location}</p>
        </motion.div>

        <motion.div
          className="mission-verse"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="verse-text">"{mission.verse}"</p>
          <p className="verse-reference">{mission.verseReference}</p>
        </motion.div>

        {id === 'start' && (
          <motion.div
            className="mission-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="description-title">예수님 생일파티 가는 길! 미션 시작!</h2>
            <p className="description-text">
              여러분들은 예수님 생일파티에 초대받은 순례단입니다.<br />
              각 방에서 미션을 클리어하고 별을 모아 생일파티에 도착하세요.<br />
              등록과 예물 제출을 마쳤다면 아래 버튼을 누르고 여행을 시작하세요.
            </p>
          </motion.div>
        )}

        <motion.div
          className="mission-progress-bar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="progress-info">
            <FaStar className="star-icon" />
            <span>{completedCount}/{totalCount}</span>
          </div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / totalCount) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        <div className="missions-list">
          {mission.missions.map((task, index) => (
            <motion.div
              key={task.id}
              className={`mission-task ${task.completed ? 'completed' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="task-header">
                <h3>미션 {task.id}</h3>
                {task.completed && <FaCheckCircle className="check-icon" />}
              </div>
              <p className="task-description">{task.description}</p>
              
              {/* 서브미션이 있는 경우 */}
              {task.subMissions && task.subMissions.length > 0 && (
                <div className="sub-missions">
                  {task.subMissions.map((subMission: SubMission, subIndex: number) => {
                    const isLastGift = subIndex === task.subMissions!.length - 1;
                    return (
                      <div
                        key={subMission.id}
                        className={`sub-mission ${subMission.completed ? 'completed' : ''}`}
                      >
                        <div className="sub-mission-header">
                          <span className="sub-mission-label">{subMission.description}</span>
                          {subMission.completed && <FaCheckCircle className="check-icon" />}
                        </div>
                        {!subMission.completed && (
                          <div className="sub-mission-actions">
                            {subMission.type === 'input' && (
                              <div className="input-task">
                                <input
                                  type="text"
                                  placeholder="팀명을 입력하세요"
                                  value={teamName}
                                  onChange={(e) => setTeamName(e.target.value)}
                                  className="team-name-input"
                                />
                                <button
                                  onClick={handleTeamNameSubmit}
                                  className="submit-button"
                                  disabled={!teamName.trim()}
                                >
                                  완료
                                </button>
                              </div>
                            )}
                            {subMission.type === 'upload' && (
                              <div className="upload-task">
                                <input
                                  ref={imageInputRef}
                                  type="file"
                                  accept="image/*"
                                  onChange={handleImageUpload}
                                  className="file-input-hidden"
                                  id={`submission-image-${subMission.id}`}
                                />
                                <label htmlFor={`submission-image-${subMission.id}`} className="file-upload-button">
                                  <FaImage />
                                  <span>{selectedFileName || '팀 그림 선택하기'}</span>
                                </label>
                                {selectedFileName && (
                                  <motion.div
                                    className="file-name-display"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                  >
                                    ✓ {selectedFileName}
                                  </motion.div>
                                )}
                                <p className="upload-hint">팀 그림을 업로드하세요</p>
                              </div>
                            )}
                            {subMission.type === 'game' && (
                              <div className="game-task">
                                <button
                                  onClick={() => {
                                    setCardBoardTaskId(task.id);
                                    setCardBoardSubMissionId(subMission.id);
                                    setShowCardBoard(true);
                                  }}
                                  className="game-button"
                                >
                                  정답 입력
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              
              {!task.completed && !task.subMissions && (
                <div className="task-actions">
                  {task.type === 'input' && id === 'start' && (
                    <div className="input-task">
                      <input
                        type="text"
                        placeholder="팀명을 입력하세요"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="team-name-input"
                      />
                      <button
                        onClick={handleTeamNameSubmit}
                        className="submit-button"
                        disabled={!teamName.trim()}
                      >
                        완료
                      </button>
                    </div>
                  )}
                  
                  {task.type === 'input' && id !== 'start' && (
                    <div className="input-task">
                      <input
                        type="text"
                        placeholder="팀명을 입력하세요"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="team-name-input"
                      />
                      <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="file-input-hidden"
                        id="team-image-upload"
                      />
                      <label htmlFor="team-image-upload" className="file-upload-button">
                        <FaImage />
                        <span>{selectedFileName || '팀 그림 선택하기'}</span>
                      </label>
                      {selectedFileName && (
                        <motion.div
                          className="file-name-display"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          ✓ {selectedFileName}
                        </motion.div>
                      )}
                      <button
                        onClick={handleTeamNameSubmit}
                        className="submit-button"
                        disabled={!teamName.trim() || !teamImage}
                      >
                        완료
                      </button>
                    </div>
                  )}
                  
                  {task.type === 'upload' && (
                    <div className="upload-task">
                      <button
                        onClick={() => handleCameraButtonClick(task.id)}
                        className="file-upload-button camera-button"
                      >
                        <FaCamera />
                        <span>카메라로 촬영하기</span>
                      </button>
                      {uploadFileName && (
                        <motion.div
                          className="file-name-display"
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          ✓ {uploadFileName}
                        </motion.div>
                      )}
                      <p className="upload-hint">카메라로 촬영하여 업로드하세요</p>
                    </div>
                  )}
                  
                  {task.type === 'qr' && (
                    <div className="qr-task">
                      <button
                        onClick={() => handleQRButtonClick(task.id)}
                        className="file-upload-button camera-button"
                      >
                        <FaCamera />
                        <span>QR 코드 촬영</span>
                      </button>
                      <p className="qr-hint">QR 코드를 촬영하세요</p>
                    </div>
                  )}
                  
                  {task.type === 'password' && (
                    <div className="password-task">
                      <KeypadInput
                        maxLength={task.data?.answer?.length || 4}
                        correctAnswer={task.data?.answer}
                        onSubmit={(value) => {
                          handleMissionComplete(task.id);
                        }}
                      />
                    </div>
                  )}
                  
                  {task.type === 'puzzle' && (
                    <div className="puzzle-task">
                      <input
                        type="text"
                        placeholder="6자리 숫자를 입력하세요"
                        maxLength={6}
                        className="puzzle-input"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            const value = (e.target as HTMLInputElement).value;
                            // 실제로는 정답 확인 로직 필요
                            if (value.length === 6) {
                              handleMissionComplete(task.id);
                            }
                          }
                        }}
                      />
                    </div>
                  )}
                  
                  {task.type === 'game' && (
                    <div className="game-task">
                      <button
                        onClick={() => navigate(`/game/${mission.id}/${task.id}`)}
                        className="game-button"
                      >
                        게임 시작
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* 모든 미션 완료 시 클리어 버튼 표시 */}
        {allMissionsCompleted && (
          <motion.div
            className="room-clear-button-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.button
              onClick={handleBack}
              className={`room-clear-button ${allMissionsCompleted ? 'active' : ''}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {id === 'start' ? '여행 준비 완료! 출발~' : `${mission.roomName} 클리어! 다음 방으로 이동하기`}
            </motion.button>
          </motion.div>
        )}
      </div>

      {showCamera && (
        <CameraCapture
          onCapture={handleCameraCapture}
          onClose={() => {
            setShowCamera(false);
            setCurrentTaskId(null);
          }}
        />
      )}

      {showQRScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => {
            setShowQRScanner(false);
            setCurrentTaskId(null);
          }}
          expectedUrl={`/qr/${mission.id}/${currentTaskId}`}
        />
      )}

      {showCardBoard && cardBoardTaskId !== null && cardBoardSubMissionId !== null && mission && (() => {
        const task = mission.missions.find(t => t.id === cardBoardTaskId);
        const subMission = task?.subMissions?.find(s => s.id === cardBoardSubMissionId);
        const allSubMissions = task?.subMissions || [];
        const isLastGift = subMission?.id === allSubMissions[allSubMissions.length - 1]?.id;
        
        return (
          <CardBoard
            onClose={() => {
              setShowCardBoard(false);
              setCardBoardTaskId(null);
              setCardBoardSubMissionId(null);
            }}
            onAnswerSubmit={(isCorrect: boolean, isLast: boolean) => {
              if (isCorrect && cardBoardTaskId !== null && cardBoardSubMissionId !== null) {
                completeSubMission(mission.id, cardBoardTaskId, cardBoardSubMissionId);
                setShowCardBoard(false);
                setCardBoardTaskId(null);
                setCardBoardSubMissionId(null);
              }
            }}
            correctAnswer={subMission?.data?.answer || 0}
            giftName={subMission?.description || ''}
            isLastGift={isLastGift || false}
          />
        );
      })()}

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
              <h3 className="success-title">정답입니다!</h3>
              <p className="success-message">별 획득 성공!</p>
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

export default MissionDetail;

