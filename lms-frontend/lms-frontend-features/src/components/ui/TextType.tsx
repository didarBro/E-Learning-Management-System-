'use client';

import React, { useState, useEffect } from 'react';

interface TextTypeProps {
  text: string | string[];
  speed?: number;
  deleteSpeed?: number;
  delay?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  cursorChar?: string;
}

const TextType: React.FC<TextTypeProps> = ({
  text,
  speed = 100,
  deleteSpeed = 50,
  delay = 1000,
  loop = false,
  className = '',
  showCursor = true,
  cursorChar = '|',
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const texts = Array.isArray(text) ? text : [text];
  const currentText = texts[currentIndex];

  useEffect(() => {
    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, delay);
      return () => clearTimeout(pauseTimer);
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (displayedText.length < currentText.length) {
          setDisplayedText(currentText.substring(0, displayedText.length + 1));
        } else {
          // Finished typing current text
          if (currentIndex < texts.length - 1 || loop) {
            setIsPaused(true);
          }
        }
      } else {
        // Deleting
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.substring(0, displayedText.length - 1));
        } else {
          // Finished deleting, move to next text
          setIsDeleting(false);
          if (loop) {
            setCurrentIndex((prev) => (prev + 1) % texts.length);
          } else if (currentIndex < texts.length - 1) {
            setCurrentIndex((prev) => prev + 1);
          }
        }
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, isPaused, currentText, currentIndex, texts, speed, deleteSpeed, delay, loop]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (
        <span className="text-type-cursor text-inherit">{cursorChar}</span>
      )}
    </span>
  );
};

export default TextType;

