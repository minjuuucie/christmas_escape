import React from 'react';
import { motion } from 'framer-motion';

interface SparkleProps {
  x: number;
  y: number;
  delay?: number;
}

const Sparkle: React.FC<SparkleProps> = ({ x, y, delay = 0 }) => {
  return (
    <motion.div
      className="sparkle"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
    />
  );
};

export const SparkleBackground: React.FC = () => {
  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  return (
    <div className="sparkle-background">
      {sparkles.map((sparkle) => (
        <Sparkle
          key={sparkle.id}
          x={sparkle.x}
          y={sparkle.y}
          delay={sparkle.delay}
        />
      ))}
    </div>
  );
};

