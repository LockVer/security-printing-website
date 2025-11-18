import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

export const useGalleryNavigation = (
  galleryRef, 
  { 
    totalImages, 
    currentIndex, 
    onSlide, 
    autoPlayInterval = 5000 
  }
) => {
  const autoPlayTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  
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
    
    let newIndex = targetIndex;
    if (targetIndex < 0) {
      newIndex = totalImages - 1;
    } else if (targetIndex >= totalImages) {
      newIndex = 0;
    }
    
    isAnimatingRef.current = true;
    
    const itemWidth = getItemWidth();
    const items = galleryRef.current.querySelectorAll('.gallery__item');
    
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        onSlide(newIndex);
      }
    });
    
    tl.to(items, {
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.in',
      stagger: 0.05
    });
    
    tl.to(galleryRef.current, {
      x: -newIndex * itemWidth,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=0.4');
    
    tl.to(items, {
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.05
    }, '-=0.6');
    
  }, [totalImages, getItemWidth, onSlide]);
  
  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
    
    autoPlayTimerRef.current = setInterval(() => {
      slideTo(currentIndex + 1);
    }, autoPlayInterval);
  }, [currentIndex, autoPlayInterval, slideTo]);
  
  const autoPlay = useCallback(() => {
    resetAutoPlay();
  }, [resetAutoPlay]);
  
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
    resetAutoPlay
  };
};
