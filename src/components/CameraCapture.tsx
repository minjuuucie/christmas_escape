import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaCamera, FaTimes, FaCheck } from 'react-icons/fa';
import SnowFlakes from './SnowFlakes';

interface CameraCaptureProps {
  onCapture: (imageData: string) => void;
  onClose: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string>('');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = mediaStream;
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      const errorMessage = err?.message || '알 수 없는 오류';
      if (errorMessage.includes('Permission') || errorMessage.includes('권한')) {
        setError('카메라 권한이 필요합니다. 브라우저 설정에서 카메라 권한을 허용해주세요.');
      } else if (errorMessage.includes('NotFound') || errorMessage.includes('찾을 수 없')) {
        setError('카메라를 찾을 수 없습니다. 카메라가 연결되어 있는지 확인해주세요.');
      } else {
        setError(`카메라 접근 오류: ${errorMessage}`);
      }
      console.error('카메라 접근 오류:', err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
    };
  }, [startCamera, stopCamera]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        stopCamera();
      }
    }
  };

  const retakePhoto = useCallback(() => {
    setCapturedImage(null);
    startCamera();
  }, [startCamera]);

  const confirmPhoto = () => {
    if (capturedImage) {
      onCapture(capturedImage);
      onClose();
    }
  };

  return (
    <div className="camera-capture-page">
      <SnowFlakes />
      <div className="camera-capture-content">
        <motion.button
          className="camera-close-button"
          onClick={onClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaTimes />
        </motion.button>

        {error ? (
          <div className="camera-error">
            <p>{error}</p>
            <button onClick={startCamera} className="retry-button">
              다시 시도
            </button>
          </div>
        ) : capturedImage ? (
          <div className="camera-preview">
            <img src={capturedImage} alt="Captured" />
            <div className="camera-actions">
              <button onClick={retakePhoto} className="camera-action-button retake">
                다시 촬영
              </button>
              <button onClick={confirmPhoto} className="camera-action-button confirm">
                <FaCheck />
                확인
              </button>
            </div>
          </div>
        ) : (
          <div className="camera-view">
            <video ref={videoRef} autoPlay playsInline className="camera-video" />
            <button onClick={capturePhoto} className="camera-capture-button">
              <FaCamera />
            </button>
          </div>
        )}
        <canvas ref={canvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
};

export default CameraCapture;

