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

    // 计算一个"单位"的滚动距离（非中心图片宽度 + gap）
    const containerWidth = galleryRef.current.offsetWidth;
    const gap = parseFloat(getComputedStyle(galleryRef.current).gap) || 0;

    // 总宽度 = x + x + 3x + x + x = 7x (其中x为非中心图片宽度)
    // 可用宽度 = containerWidth - 4*gap
    // 7x = containerWidth - 4*gap
    // x = (containerWidth - 4*gap) / 7
    const unitWidth = (containerWidth - 4 * gap) / 7;

    // 每次滚动一个单位（非中心图片宽度 + gap）
    return unitWidth + gap;
  }, []);

  const slideTo = useCallback((targetIndex) => {
    if (isAnimatingRef.current || !galleryRef.current) return;

    isAnimatingRef.current = true;

    const itemWidth = getItemWidth();

    // 提前更新索引，让图片比例开始变化（CSS transition会处理）
    onSlide(targetIndex);

    // 创建滚动动画（不再有缩小放大效果）
    // 优化：缩短时长到0.8s，添加GPU加速
    gsap.to(galleryRef.current, {
      x: -targetIndex * itemWidth,
      duration: 0.8,
      ease: 'power3.out',
      force3D: true,
      onComplete: () => {
        // 无缝循环：到达边界后瞬间跳转到中间组
        if (realTotal) {
          // 如果滚动到第一组或第三组，跳转到中间组对应位置
          if (targetIndex < realTotal) {
            // 在第一组，跳到中间组
            requestAnimationFrame(() => {
              gsap.set(galleryRef.current, { x: -(targetIndex + realTotal) * itemWidth });
              onSlide(targetIndex + realTotal);
              isAnimatingRef.current = false;
            });
          } else if (targetIndex >= realTotal * 2) {
            // 在第三组，跳到中间组
            requestAnimationFrame(() => {
              gsap.set(galleryRef.current, { x: -(targetIndex - realTotal) * itemWidth });
              onSlide(targetIndex - realTotal);
              isAnimatingRef.current = false;
            });
          } else {
            // 在中间组，正常结束
            isAnimatingRef.current = false;
          }
        } else {
          isAnimatingRef.current = false;
        }
      }
    });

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
