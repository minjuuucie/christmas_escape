import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaStar, FaCheckCircle, FaCamera, FaImage } from 'react-icons/fa';
import { useGame } from '../context/GameContext';
import { MissionTask, SubMission } from '../types';
import SnowFlakes from './SnowFlakes';
import CameraCapture from './CameraCapture';
import QRScanner from './QRScanner';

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
  const imageInputRef = useRef<HTMLInputElement>(null);

  const missionId = id === 'start' ? 0 : parseInt(id || '0');
  const mission = id === 'start' 
    ? {
        id: 0,
        roomName: '시작',
        location: '남선교회',
        verse: '집에 들어가 아기와 그의 어머니 마리아가 함께 있는 것을 보고 엎드려 아기께 경배하고, 보배합을 열어 황금과 유향과 몰약을 예물로 드리니라',
        verseReference: '마태복음 2:11',
        missions: [
          {
            id: 1,
            description: '팀명 입력받기, 팀 그림 업로드 받기',
            type: 'input' as const,
            completed: gameState.teamName !== '' && gameState.teamImage !== null,
            subMissions: undefined,
          } as MissionTask,
        ],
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
      // 탄생의 방(roomId === 1)의 미션1 서브미션1 완료
      if (mission.id === 1) {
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
      handleMissionComplete(currentTaskId);
      setShowCamera(false);
      setCurrentTaskId(null);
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
                  {task.subMissions.map((subMission: SubMission) => (
                    <div
                      key={subMission.id}
                      className={`sub-mission ${subMission.completed ? 'completed' : ''}`}
                    >
                      <div className="sub-mission-header">
                        <span className="sub-mission-label">서브미션 {subMission.id}</span>
                        {subMission.completed && <FaCheckCircle className="check-icon" />}
                      </div>
                      <p className="sub-mission-description">{subMission.description}</p>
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
                                  const giftType = subMission.data?.giftType || 'gold';
                                  navigate(`/game/${mission.id}/${task.id}/${subMission.id}/${giftType}`);
                                }}
                                className="game-button"
                              >
                                게임 시작
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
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
                      <p className="qr-hint">스태프가 제공한 QR 코드를 촬영하세요</p>
                    </div>
                  )}
                  
                  {task.type === 'password' && (
                    <div className="password-task">
                      <input
                        type="text"
                        placeholder="4자리 암호를 입력하세요"
                        maxLength={4}
                        className="password-input"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            const value = (e.target as HTMLInputElement).value;
                            // 실제로는 정답 확인 로직 필요
                            if (value.length === 4) {
                              handleMissionComplete(task.id);
                            }
                          }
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
    </div>
  );
};

export default MissionDetail;

