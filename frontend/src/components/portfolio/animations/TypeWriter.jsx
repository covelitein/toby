import React, { useState, useEffect, useRef } from "react";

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
  const timeoutRef = useRef(null);
  const indexRef = useRef(0);

  useEffect(() => {
    // Reset on text change
    setDisplayedText("");
    indexRef.current = 0;

    const startTyping = () => {
      if (indexRef.current < text.length) {
        timeoutRef.current = setTimeout(() => {
          indexRef.current += 1;
          setDisplayedText(text.slice(0, indexRef.current));
          startTyping();
        }, speed);
      } else {
        onComplete();
      }
    };

    const delayTimeout = setTimeout(startTyping, delay);

    return () => {
      clearTimeout(delayTimeout);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, speed, delay, onComplete]);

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
