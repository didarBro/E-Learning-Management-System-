'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SplitTextProps {
  children: string;
  splitBy?: 'words' | 'chars';
  className?: string;
  delay?: number;
  stagger?: number;
  animation?: 'fadeInUp' | 'fadeIn' | 'slideUp';
}

const SplitText: React.FC<SplitTextProps> = ({
  children,
  splitBy = 'words',
  className = '',
  delay = 0,
  stagger = 0.05,
  animation = 'fadeInUp',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const splitText = () => {
    if (splitBy === 'words') {
      return children.split(' ').map((word, index) => ({
        text: word,
        key: index,
        isSpace: false,
      }));
    } else {
      return children.split('').map((char, index) => ({
        text: char,
        key: index,
        isSpace: char === ' ',
      }));
    }
  };

  const parts = splitText();

  const getAnimationClass = () => {
    switch (animation) {
      case 'fadeIn':
        return 'split-fade-in';
      case 'slideUp':
        return 'split-slide-up';
      default:
        return 'split-fade-in-up';
    }
  };

  return (
    <div ref={containerRef} className={`split-text-container ${className}`}>
      {parts.map((part, index) => (
        <span
          key={part.key}
          className={`split-text-part ${isVisible ? getAnimationClass() : 'split-text-hidden'}`}
          style={{
            animationDelay: `${delay + index * stagger}s`,
            display: splitBy === 'words' ? 'inline-block' : 'inline',
            marginRight: splitBy === 'words' && index < parts.length - 1 ? '0.25em' : '0',
          }}
        >
          {part.text}
          {splitBy === 'words' && index < parts.length - 1 && '\u00A0'}
        </span>
      ))}
    </div>
  );
};

export default SplitText;


