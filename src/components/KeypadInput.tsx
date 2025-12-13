import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBackspace } from 'react-icons/fa';
import './KeypadInput.css';

interface KeypadInputProps {
  maxLength: number;
  onSubmit: (value: string) => void;
  correctAnswer?: string;
}

const KeypadInput: React.FC<KeypadInputProps> = ({ maxLength, onSubmit, correctAnswer }) => {
  const [value, setValue] = useState<string>('');
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const handleNumberClick = (num: number) => {
    if (value.length < maxLength) {
      setValue(value + num.toString());
    }
  };

  const handleDelete = () => {
    setValue(value.slice(0, -1));
  };

  const handleSubmit = () => {
    if (value.length === maxLength) {
      const answer = correctAnswer || '';
      if (value === answer) {
        setShowSuccessDialog(true);
      } else {
        alert('암호가 올바르지 않습니다.');
      }
    }
  };

  const handleSuccessConfirm = () => {
    setShowSuccessDialog(false);
    onSubmit(value);
  };

  const handleClear = () => {
    setValue('');
  };

  return (
    <div className="keypad-input-container">
      <div className="keypad-display">
        <div className="keypad-display-value">
          {value.split('').map((digit, index) => (
            <span key={index} className="keypad-digit">
              {digit}
            </span>
          ))}
          {Array.from({ length: maxLength - value.length }).map((_, index) => (
            <span key={index} className="keypad-digit empty">_</span>
          ))}
        </div>
      </div>

      <div className="keypad-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <motion.button
            key={num}
            className="keypad-button"
            onClick={() => handleNumberClick(num)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {num}
          </motion.button>
        ))}
        
        <motion.button
          className="keypad-button clear-button"
          onClick={handleClear}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          C
        </motion.button>
        
        <motion.button
          className="keypad-button"
          onClick={() => handleNumberClick(0)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          0
        </motion.button>
        
        <motion.button
          className="keypad-button delete-button"
          onClick={handleDelete}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaBackspace />
        </motion.button>
      </div>

      <motion.button
        className="keypad-submit-button"
        onClick={handleSubmit}
        disabled={value.length !== maxLength}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        제출
      </motion.button>

      <AnimatePresence>
        {showSuccessDialog && (
          <motion.div
            className="keypad-success-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessDialog(false)}
          >
            <motion.div
              className="keypad-success-dialog"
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
                onClick={handleSuccessConfirm}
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

export default KeypadInput;

