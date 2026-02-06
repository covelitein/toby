import React, { useState, useEffect, useRef, useCallback } from "react";

const TypeWriter = ({ 
  text, 
  speed = 50, 
  delay = 0, 
  className = "",
  cursor = true,
  onComplete = () => {} 
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const animationRef = useRef(null);
  const completedRef = useRef(false);

  const animate = useCallback(() => {
    let currentIndex = 0;
    completedRef.current = false;

    const type = () => {
      if (currentIndex <= text.length && !completedRef.current) {
        setDisplayedText(text.substring(0, currentIndex));
        currentIndex++;
        
        if (currentIndex <= text.length) {
          animationRef.current = setTimeout(type, speed);
        } else {
          completedRef.current = true;
          onComplete();
        }
      }
    };

    // Start typing after delay
    animationRef.current = setTimeout(type, delay);
  }, [text, speed, delay, onComplete]);

  useEffect(() => {
    if (!hasStarted) {
      setHasStarted(true);
      animate();
    }

    return () => {
      if (animationRef.current) {
        clearTimeout(animationRef.current);
      }
    };
  }, [animate, hasStarted]);

  // Blinking cursor
  useEffect(() => {
    if (!cursor) return;
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, [cursor]);

  return (
    <span className={className}>
      {displayedText}
      {cursor && (
        <span
          className={`inline-block w-[2px] h-[1em] ml-1 bg-red-500 align-middle transition-opacity duration-100 ${
            showCursor ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </span>
  );
};

export default TypeWriter;
