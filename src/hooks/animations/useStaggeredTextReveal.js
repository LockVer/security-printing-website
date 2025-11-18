import { useState, useEffect, useRef } from 'react';

/**
 * Hook for staggered text reveal animation (word by word or phrase by phrase)
 * @param {number} itemCount - Number of items to reveal
 * @param {number} delay - Delay between each item (ms)
 * @param {number} triggerPoint - Percentage from top (0-1) when to trigger
 * @returns {object} - { visibleItems: number, triggerRef: ref }
 */
export const useStaggeredTextReveal = (itemCount, delay = 50, triggerPoint = 0.15) => {
  const [visibleItems, setVisibleItems] = useState(0);
  const triggerRef = useRef(null);
  const hasTriggeredRef = useRef(false);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!triggerRef.current || hasTriggeredRef.current) return;

      const rect = triggerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const distanceFromTop = rect.top;
      const triggerPosition = viewportHeight * triggerPoint;

      if (distanceFromTop <= triggerPosition && rect.bottom >= 0) {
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
      }
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    };
  }, [itemCount, delay, triggerPoint]);

  return { visibleItems, triggerRef };
};
