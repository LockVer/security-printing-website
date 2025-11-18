import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const useTextReveal = (titleRef, contentRef, config = {}) => {
  const timelineRef = useRef();
  
  const defaults = {
    titleDuration: 1,
    titleEase: 'power3.out',
    contentDuration: 1, // 每行动画时长
    contentStagger: 0.8, // 行与行之间的间隔（0.8s让动画有连贯感但不会太快）
    contentEase: 'power2.out',
    motionBlur: true,
    blurAmount: 8,
    overlap: 0.2
  };
  
  const settings = { ...defaults, ...config };
  
  const play = () => {
    if (!titleRef.current || !contentRef.current) return;
    
    const contentLines = contentRef.current.children;
    
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
      {
        x: '-100%',
        filter: settings.motionBlur ? `blur(${settings.blurAmount}px)` : 'none'
      },
      {
        x: 0,
        filter: 'blur(0px)',
        duration: settings.titleDuration,
        ease: settings.titleEase
      }
    );
    
    if (contentLines.length > 0) {
      tl.fromTo(contentLines,
        {
          y: '100%',
          filter: settings.motionBlur ? `blur(${settings.blurAmount}px)` : 'none'
        },
        {
          y: 0,
          filter: 'blur(0px)',
          duration: settings.contentDuration,
          ease: settings.contentEase,
          stagger: settings.contentStagger
        },
        `-=${settings.overlap}`
      );
    }
    
    timelineRef.current = tl;
  };
  
  const reset = () => {
    if (!titleRef.current || !contentRef.current) return;
    
    gsap.set(titleRef.current, { x: '-100%', filter: 'none' });
    gsap.set(contentRef.current.children, { y: '100%', filter: 'none' });
  };
  
  const kill = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  };
  
  useEffect(() => {
    return () => {
      kill();
    };
  }, []);
  
  return {
    play,
    reset,
    kill
  };
};
