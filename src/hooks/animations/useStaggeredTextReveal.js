import { useState, useEffect, useRef } from 'react';

/**
 * Hook for staggered text reveal animation (word by word or phrase by phrase)
 * @param {number} itemCount - Number of items to reveal
 * @param {number} delay - Delay between each item (ms)
 * @param {number} triggerPoint - Percentage from top (0-1) when to trigger (only for scroll mode)
 * @param {boolean} manualTrigger - When true, animation is triggered by external prop instead of scroll
 * @returns {object} - { visibleItems: number, triggerRef: ref, reset: function }
 */
export const useStaggeredTextReveal = (itemCount, delay = 50, triggerPoint = 0.15, manualTrigger = null) => {
  const [visibleItems, setVisibleItems] = useState(0);
  const triggerRef = useRef(null);
  const hasTriggeredRef = useRef(false);
  const timeoutsRef = useRef([]);

  // Reset function to clear animation state
  const reset = () => {
    timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    timeoutsRef.current = [];
    setVisibleItems(0);
    hasTriggeredRef.current = false;
  };

  // Function to start the animation
  const startAnimation = () => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    // 清理之前的定时器
    timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    timeoutsRef.current = [];

    // 依次显示每个元素
    for (let i = 0; i <= itemCount; i++) {
      const timeout = setTimeout(() => {
        setVisibleItems(i);
      }, i * delay);

      timeoutsRef.current.push(timeout);
    }
  };

  // Manual trigger mode - watch for external trigger prop
  useEffect(() => {
    if (manualTrigger !== null) {
      if (manualTrigger) {
        reset();
        setTimeout(() => startAnimation(), 100);
      }
    }
  }, [manualTrigger]);

  // Scroll trigger mode
  useEffect(() => {
    if (manualTrigger !== null) return; // Skip scroll mode if manual trigger is used

    const handleScroll = () => {
      if (!triggerRef.current || hasTriggeredRef.current) return;

      const rect = triggerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const distanceFromTop = rect.top;
      const triggerPosition = viewportHeight * triggerPoint;

      if (distanceFromTop <= triggerPosition && rect.bottom >= 0) {
        startAnimation();
      }
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    };
  }, [itemCount, delay, triggerPoint, manualTrigger]);

  return { visibleItems, triggerRef, reset };
};
