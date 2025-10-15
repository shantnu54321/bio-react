import React, { useState, useRef, useEffect } from 'react';

function ScrollTypewriter({ text, speed = 30 }) {
  const [displayText, setDisplayText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  // Intersection Observer to detect when element is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setIsVisible(true);
          setHasStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [hasStarted]);

  // Typewriter effect
  useEffect(() => {
    if (!isVisible) return;

    let currentIndex = 0;
    
    const timer = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayText(text.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [isVisible, text, speed]);

  return (
    <span 
      ref={ref}
      style={{ 
        borderRight: isVisible && displayText.length < text.length ? '2px solid #00b4d8' : 'none'
      }}
    >
      {displayText}
    </span>
  );
}

export default ScrollTypewriter;