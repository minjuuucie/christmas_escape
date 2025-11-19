import React from 'react';
import { motion } from 'framer-motion';

const SnowFlakes: React.FC = () => {
  const snowflakes = Array.from({ length: 30 }, (_, i) => {
    const startX = Math.random() * 100;
    const startY = -10;
    return {
      id: i,
      startX,
      startY,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.5 + 0.5,
    };
  });

  return (
    <div className="snowflakes-container">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="snowflake"
          initial={{
            x: 0,
            y: flake.startY,
            opacity: flake.opacity,
          }}
          animate={{
            y: typeof window !== 'undefined' ? window.innerHeight + 10 : 1000,
            x: 0,
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: flake.delay,
          }}
          style={{
            left: `${flake.startX}%`,
          }}
        />
      ))}
    </div>
  );
};

export default SnowFlakes;

