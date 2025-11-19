import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode } from 'html5-qrcode';
import { motion } from 'framer-motion';
import { FaTimes, FaCheckCircle } from 'react-icons/fa';
import SnowFlakes from './SnowFlakes';

interface QRScannerProps {
  onScan: (url: string) => void;
  onClose: () => void;
  expectedUrl?: string;
}

const QRScanner: React.FC<QRScannerProps> = ({ onScan, onClose, expectedUrl }) => {
  const navigate = useNavigate();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [error, setError] = useState<string>('');
  const [scanned, setScanned] = useState(false);

  const handleQRCode = useCallback((url: string) => {
    if (scanned) return;

    setScanned(true);
    if (scannerRef.current) {
      scannerRef.current.stop().catch(() => {});
    }

    // QR 코드 인식 완료 알림 (스캐너 닫기)
    onScan(url);

    // QR 코드의 URL로 이동 (약간의 지연 후)
    setTimeout(() => {
      try {
        if (url.startsWith('http://') || url.startsWith('https://')) {
          // 외부 URL인 경우 전체 페이지 리로드
          window.location.href = url;
        } else if (url.startsWith('/')) {
          // 상대 경로인 경우 React Router 사용 (SPA 네비게이션)
          navigate(url);
        } else {
          // 상대 경로가 아닌 경우도 React Router 사용
          navigate(`/${url}`);
        }
      } catch (err) {
        console.error('URL 이동 오류:', err);
        // 오류 발생 시 스캐너 닫기
        onClose();
      }
    }, 1500);
  }, [scanned, onScan, navigate, onClose]);

  useEffect(() => {
    let isMounted = true;
    
    const startScanning = async () => {
      // DOM 요소가 준비될 때까지 대기
      await new Promise((resolve) => setTimeout(resolve, 100));
      
      const qrReaderElement = document.getElementById('qr-reader');
      if (!qrReaderElement) {
        if (isMounted) {
          setError('QR 스캐너를 초기화할 수 없습니다.');
        }
        return;
      }

      try {
        const html5QrCode = new Html5Qrcode('qr-reader');
        scannerRef.current = html5QrCode;

        await html5QrCode.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            if (isMounted) {
              handleQRCode(decodedText);
            }
          },
          (errorMessage) => {
            // 에러는 무시 (스캔 중이므로)
          }
        );
      } catch (err: any) {
        if (isMounted) {
          const errorMessage = err?.message || '알 수 없는 오류';
          if (errorMessage.includes('Permission') || errorMessage.includes('권한')) {
            setError('카메라 권한이 필요합니다. 브라우저 설정에서 카메라 권한을 허용해주세요.');
          } else if (errorMessage.includes('NotFound') || errorMessage.includes('찾을 수 없')) {
            setError('카메라를 찾을 수 없습니다. 카메라가 연결되어 있는지 확인해주세요.');
          } else {
            setError(`QR 스캐너 오류: ${errorMessage}`);
          }
          console.error('QR 스캐너 오류:', err);
        }
      }
    };

    startScanning();

    return () => {
      isMounted = false;
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, [handleQRCode]);

  return (
    <div className="qr-scanner-page">
      <SnowFlakes />
      <div className="qr-scanner-content">
        <motion.button
          className="qr-scanner-close-button"
          onClick={onClose}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaTimes />
        </motion.button>

        {error ? (
          <div className="qr-scanner-error">
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="retry-button">
              다시 시도
            </button>
          </div>
        ) : scanned ? (
          <div className="qr-scanner-success">
            <FaCheckCircle />
            <h3>QR 코드를 인식했습니다!</h3>
            <p>링크로 이동 중...</p>
          </div>
        ) : (
          <div className="qr-scanner-view">
            <h3>QR 코드를 스캔하세요</h3>
            <div id="qr-reader" className="qr-reader"></div>
            <p className="qr-scanner-hint">QR 코드를 카메라에 맞춰주세요</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QRScanner;
