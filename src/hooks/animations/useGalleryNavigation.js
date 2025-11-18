import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

export const useGalleryNavigation = (
  galleryRef,
  {
    totalImages,
    realTotal,
    currentIndex,
    onSlide,
    autoPlayInterval = 5000
  }
) => {
  const autoPlayTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const currentIndexRef = useRef(currentIndex);

  // 保持 currentIndexRef 同步
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  const getItemWidth = useCallback(() => {
    if (!galleryRef.current) return 0;
    const firstItem = galleryRef.current.querySelector('.gallery__item');
    if (!firstItem) return 0;

    const itemWidth = firstItem.offsetWidth;
    const computedStyle = getComputedStyle(galleryRef.current);
    const gap = parseFloat(computedStyle.gap) || 0;
    return itemWidth + gap;
  }, []);

  const slideTo = useCallback((targetIndex) => {
    if (isAnimatingRef.current || !galleryRef.current) return;

    isAnimatingRef.current = true;

    const itemWidth = getItemWidth();
    const items = galleryRef.current.querySelectorAll('.gallery__item');

    // 创建时间线
    const tl = gsap.timeline();

    // 阶段1: 当前可见图片缩小（积压效果）
    tl.to(items, {
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.in',
      stagger: 0.05
    });

    // 阶段2: 画廊滚动
    tl.to(galleryRef.current, {
      x: -targetIndex * itemWidth,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=0.4');

    // 阶段3: 图片恢复原大小
    tl.to(items, {
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.05,
      onComplete: () => {
        // 无缝循环：到达边界后瞬间跳转到中间组
        if (realTotal) {
          // 如果滚动到第一组或第三组，跳转到中间组对应位置
          if (targetIndex < realTotal) {
            // 在第一组，跳到中间组
            requestAnimationFrame(() => {
              gsap.set(galleryRef.current, { x: -(targetIndex + realTotal) * itemWidth });
              isAnimatingRef.current = false;
              onSlide(targetIndex + realTotal);
            });
          } else if (targetIndex >= realTotal * 2) {
            // 在第三组，跳到中间组
            requestAnimationFrame(() => {
              gsap.set(galleryRef.current, { x: -(targetIndex - realTotal) * itemWidth });
              isAnimatingRef.current = false;
              onSlide(targetIndex - realTotal);
            });
          } else {
            // 在中间组，正常更新
            isAnimatingRef.current = false;
            onSlide(targetIndex);
          }
        } else {
          isAnimatingRef.current = false;
          onSlide(targetIndex);
        }
      }
    }, '-=0.6');

  }, [totalImages, realTotal, getItemWidth, onSlide]);

  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }

    autoPlayTimerRef.current = setInterval(() => {
      slideTo(currentIndexRef.current + 1);
    }, autoPlayInterval);
  }, [autoPlayInterval, slideTo]);

  const stopAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
  }, []);

  const autoPlay = useCallback(() => {
    resetAutoPlay();
  }, [resetAutoPlay]);

  // 初始化位置
  useEffect(() => {
    if (galleryRef.current && realTotal) {
      // 延迟执行确保DOM已渲染
      requestAnimationFrame(() => {
        const itemWidth = getItemWidth();
        if (itemWidth > 0) {
          gsap.set(galleryRef.current, { x: -currentIndexRef.current * itemWidth });
        }
      });
    }
  }, [realTotal, getItemWidth]);

  useEffect(() => {
    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, []);

  return {
    slideTo,
    autoPlay,
    resetAutoPlay,
    stopAutoPlay
  };
};
