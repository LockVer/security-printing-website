import React from 'react';
import { useStaggeredTextReveal } from '../../hooks/animations';

const StaggeredText = ({ text, className, wordDelay = 25, triggerPoint = 0.15 }) => {
  // 按单词分割文本，保留标点符号和空格
  const words = text.match(/\S+\s*/g) || [];

  const { visibleItems, triggerRef } = useStaggeredTextReveal(words.length, wordDelay, triggerPoint);

  return (
    <p ref={triggerRef} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          style={{
            opacity: index < visibleItems ? 1 : 0,
            transform: index < visibleItems ? 'translateY(0)' : 'translateY(4px)',
            display: 'inline-block',
            whiteSpace: 'pre',
            transition: 'opacity 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            willChange: 'opacity, transform'
          }}
        >
          {word}
        </span>
      ))}
    </p>
  );
};

export default StaggeredText;
