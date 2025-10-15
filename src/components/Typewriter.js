import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

function Typewriter({ text, speed = 50, onComplete }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (!isComplete) {
      setIsComplete(true);
      if (onComplete) onComplete();
    }
  }, [currentIndex, text, speed, isComplete, onComplete]);

  // Reset when text changes
  useEffect(() => {
    setDisplayText('');
    setCurrentIndex(0);
    setIsComplete(false);
  }, [text]);

  return (
    <motion.span
      ref={elementRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="typewriter-paragraph"
      style={{ 
        borderRight: isComplete ? 'none' : '2px solid #00b4d8',
        whiteSpace: 'normal',
        display: 'block'
      }}
    >
      {displayText}
    </motion.span>
  );
}

export default Typewriter;