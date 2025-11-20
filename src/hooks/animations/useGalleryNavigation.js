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

  // 计算宽度值
  const getWidths = useCallback(() => {
    if (!galleryRef.current) return { unitWidth: 0, centerWidth: 0, sideWidth: 0, gap: 0 };

    const containerWidth = galleryRef.current.offsetWidth;
    const gap = parseFloat(getComputedStyle(galleryRef.current).gap) || 0;
    const unitWidth = (containerWidth - 4 * gap) / 7;

    return {
      unitWidth,
      centerWidth: unitWidth * 3,
      sideWidth: unitWidth,
      gap,
      itemWidth: unitWidth + gap,
      centerAspectRatio: 5 / 4,  // 中心图片比例
      sideAspectRatio: 2 / 3     // 两侧图片比例
    };
  }, []);

  // 更新所有卡片宽度和比例（无动画）
  const setWidthsInstant = useCallback((visualCenterIndex) => {
    if (!galleryRef.current) return;

    const { centerWidth, sideWidth, centerAspectRatio, sideAspectRatio } = getWidths();
    const items = galleryRef.current.querySelectorAll('.gallery__item');

    items.forEach((item, index) => {
      const isCenter = index === visualCenterIndex;
      const imageContainer = item.querySelector('.gallery__image');

      gsap.set(item, { width: isCenter ? centerWidth : sideWidth });
      if (imageContainer) {
        gsap.set(imageContainer, {
          aspectRatio: isCenter ? centerAspectRatio : sideAspectRatio
        });
      }
    });
  }, [getWidths]);

  // 动画更新宽度
  const animateWidths = useCallback((oldVisualCenter, newVisualCenter, duration = 0.8) => {
    if (!galleryRef.current) return;

    const { centerWidth, sideWidth } = getWidths();
    const items = galleryRef.current.querySelectorAll('.gallery__item');

    items.forEach((item, index) => {
      let targetWidth;

      if (index === newVisualCenter) {
        targetWidth = centerWidth;
      } else if (index === oldVisualCenter) {
        targetWidth = sideWidth;
      } else {
        return; // 其他卡片不需要动画
      }

      gsap.to(item, {
        width: targetWidth,
        duration,
        ease: 'power3.out'
      });
    });
  }, [getWidths]);

  const slideTo = useCallback((targetIndex) => {
    if (isAnimatingRef.current || !galleryRef.current) return;

    isAnimatingRef.current = true;

    const { itemWidth, centerWidth, sideWidth, centerAspectRatio, sideAspectRatio } = getWidths();
    const oldVisualCenter = currentIndexRef.current + 2;
    const newVisualCenter = targetIndex + 2;

    // 立即更新React状态（用于文字显示）
    onSlide(targetIndex);

    // 创建动画timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // 无缝循环：到达边界后瞬间跳转到中间组
        if (realTotal) {
          if (targetIndex < realTotal) {
            // 在第一组，跳到中间组
            const newIndex = targetIndex + realTotal;
            const jumpVisualCenter = newIndex + 2;

            // 瞬间跳转位置和宽度
            gsap.set(galleryRef.current, { x: -newIndex * itemWidth });
            setWidthsInstant(jumpVisualCenter);
            onSlide(newIndex);
            isAnimatingRef.current = false;
          } else if (targetIndex >= realTotal * 2) {
            // 在第三组，跳到中间组
            const newIndex = targetIndex - realTotal;
            const jumpVisualCenter = newIndex + 2;

            // 瞬间跳转位置和宽度
            gsap.set(galleryRef.current, { x: -newIndex * itemWidth });
            setWidthsInstant(jumpVisualCenter);
            onSlide(newIndex);
            isAnimatingRef.current = false;
          } else {
            isAnimatingRef.current = false;
          }
        } else {
          isAnimatingRef.current = false;
        }
      }
    });

    // 滚动动画
    tl.to(galleryRef.current, {
      x: -targetIndex * itemWidth,
      duration: 0.8,
      ease: 'power3.out',
      force3D: true
    }, 0);

    // 获取所有卡片
    const items = galleryRef.current.querySelectorAll('.gallery__item');

    // 旧中心 - 宽度和比例缩小
    if (items[oldVisualCenter]) {
      const oldImageContainer = items[oldVisualCenter].querySelector('.gallery__image');

      tl.to(items[oldVisualCenter], {
        width: sideWidth,
        duration: 0.8,
        ease: 'power3.out'
      }, 0);

      if (oldImageContainer) {
        tl.to(oldImageContainer, {
          aspectRatio: sideAspectRatio,
          duration: 0.8,
          ease: 'power3.out'
        }, 0);
      }
    }

    // 新中心 - 宽度和比例放大
    if (items[newVisualCenter]) {
      const newImageContainer = items[newVisualCenter].querySelector('.gallery__image');

      tl.to(items[newVisualCenter], {
        width: centerWidth,
        duration: 0.8,
        ease: 'power3.out'
      }, 0);

      if (newImageContainer) {
        tl.to(newImageContainer, {
          aspectRatio: centerAspectRatio,
          duration: 0.8,
          ease: 'power3.out'
        }, 0);
      }
    }

  }, [totalImages, realTotal, getWidths, setWidthsInstant, onSlide]);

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

  // 初始化位置和宽度
  useEffect(() => {
    if (galleryRef.current && realTotal) {
      requestAnimationFrame(() => {
        const { itemWidth } = getWidths();
        if (itemWidth > 0) {
          gsap.set(galleryRef.current, { x: -currentIndexRef.current * itemWidth });
          setWidthsInstant(currentIndexRef.current + 2);
        }
      });
    }
  }, [realTotal, getWidths, setWidthsInstant]);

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
