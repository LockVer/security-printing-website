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
  const resizeTimeoutRef = useRef(null);
  const isResizingRef = useRef(false);

  // 保持 currentIndexRef 同步
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  // 计算宽度值
  const getWidths = useCallback(() => {
    if (!galleryRef.current) return { unitWidth: 0, centerWidth: 0, sideWidth: 0, gap: 0, itemWidth: 0, centerAspectRatio: 5 / 4, sideAspectRatio: 2 / 3 };

    const containerWidth = galleryRef.current.offsetWidth;

    // 确保容器有有效宽度
    if (!containerWidth || containerWidth <= 0) {
      return { unitWidth: 0, centerWidth: 0, sideWidth: 0, gap: 0, itemWidth: 0, centerAspectRatio: 5 / 4, sideAspectRatio: 2 / 3 };
    }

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

    const { itemWidth, centerWidth, sideWidth, centerAspectRatio, sideAspectRatio } = getWidths();

    // 如果宽度无效，不执行动画
    if (itemWidth <= 0 || centerWidth <= 0) return;

    isAnimatingRef.current = true;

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

  // 处理窗口 resize - 使用节流优化性能
  useEffect(() => {
    let rafId = null;

    const updateLayout = () => {
      if (!galleryRef.current) return;

      const { itemWidth, centerWidth, sideWidth, centerAspectRatio, sideAspectRatio } = getWidths();
      if (itemWidth <= 0) return;

      const visualCenterIndex = currentIndexRef.current + 2;
      const items = galleryRef.current.querySelectorAll('.gallery__item');

      // 平滑过渡到新位置
      gsap.to(galleryRef.current, {
        x: -currentIndexRef.current * itemWidth,
        duration: 0.25,
        ease: 'power2.out',
        overwrite: true,
        force3D: true
      });

      // 平滑过渡所有卡片的宽度和比例
      items.forEach((item, index) => {
        const isCenter = index === visualCenterIndex;
        const imageContainer = item.querySelector('.gallery__image');

        gsap.to(item, {
          width: isCenter ? centerWidth : sideWidth,
          duration: 0.25,
          ease: 'power2.out',
          overwrite: true
        });

        if (imageContainer) {
          gsap.to(imageContainer, {
            aspectRatio: isCenter ? centerAspectRatio : sideAspectRatio,
            duration: 0.25,
            ease: 'power2.out',
            overwrite: true
          });
        }
      });

      isResizingRef.current = false;
    };

    const handleResize = () => {
      // 标记正在 resize
      isResizingRef.current = true;

      // 暂停自动播放，避免冲突
      stopAutoPlay();

      // 取消之前的 RAF
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      // 清除之前的定时器
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }

      // 使用 RAF 确保在下一帧更新
      rafId = requestAnimationFrame(() => {
        updateLayout();

        // resize 结束后的清理和恢复自动播放
        resizeTimeoutRef.current = setTimeout(() => {
          isResizingRef.current = false;
          // 恢复自动播放
          resetAutoPlay();
        }, 200);
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      if (resizeTimeoutRef.current) {
        clearTimeout(resizeTimeoutRef.current);
      }
    };
  }, [getWidths, stopAutoPlay, resetAutoPlay]);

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
