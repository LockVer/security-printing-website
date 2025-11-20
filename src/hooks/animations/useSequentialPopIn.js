import { useState, useEffect, useRef } from 'react';

/**
 * Hook for sequential pop-in animation triggered by scroll position
 * @param {number} itemCount - Number of items to animate
 * @param {number} delay - Delay between each item animation (ms)
 * @param {number} triggerPoint - Percentage from top (0-1) when to trigger, e.g., 0.35 for 35%
 * @returns {object} - { visibleItems: array, triggerRef: ref }
 */
export const useSequentialPopIn = (itemCount, delay = 200, triggerPoint = 0.35) => {
  const [visibleItems, setVisibleItems] = useState(new Array(itemCount).fill(false));
  const triggerRef = useRef(null);
  const timeoutsRef = useRef([]);
  const lastScrollY = useRef(0);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!triggerRef.current) return;

      const currentScrollY = window.scrollY;
      const scrollDirection = currentScrollY > lastScrollY.current ? 'down' : 'up';
      lastScrollY.current = currentScrollY;

      const rect = triggerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // 计算元素距离顶部的距离
      const distanceFromTop = rect.top;
      const triggerPosition = viewportHeight * triggerPoint;

      // 当元素在视口内触发区域
      const isInTriggerZone = distanceFromTop <= triggerPosition && rect.bottom >= 0;

      if (isInTriggerZone && !hasTriggeredRef.current) {
        hasTriggeredRef.current = true;

        // 清理之前的定时器
        timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
        timeoutsRef.current = [];

        if (scrollDirection === 'up') {
          // 向上滚动：直接显示所有圈
          setVisibleItems(new Array(itemCount).fill(true));
        } else {
          // 向下滚动：依次弹出
          setVisibleItems(new Array(itemCount).fill(false));

          for (let i = 0; i < itemCount; i++) {
            const timeout = setTimeout(() => {
              setVisibleItems(prev => {
                const newItems = [...prev];
                newItems[i] = true;
                return newItems;
              });
            }, i * delay);

            timeoutsRef.current.push(timeout);
          }
        }
      }

      // 只有当整个 section 完全离开视口，并且下一个 section 完全占满屏幕时才隐藏圆球
      // 向下滚动：section 底部离开顶部后，再多滚动一个视口高度
      // 向上滚动：section 顶部离开底部后，再多滚动一个视口高度
      const hasCompletelyLeftViewport = rect.bottom < -viewportHeight || rect.top > viewportHeight * 2;

      if (hasCompletelyLeftViewport && hasTriggeredRef.current) {
        // 整个 section 已完全离开视口：重置状态，隐藏所有圈
        hasTriggeredRef.current = false;
        setVisibleItems(new Array(itemCount).fill(false));

        // 清理定时器
        timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
        timeoutsRef.current = [];
      }
    };

    window.addEventListener('scroll', handleScroll);

    // 立即执行一次检查（页面可能已经滚动到位置）
    setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      // 清理所有定时器
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    };
  }, [itemCount, delay, triggerPoint]);

  return { visibleItems, triggerRef };
};
