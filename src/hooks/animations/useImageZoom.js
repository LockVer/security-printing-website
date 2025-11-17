import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export const useImageZoom = (imageRef, config = 'default') => {
  const tweensRef = useRef([]);
  
  const PRESETS = {
    default: {
      scale: 1.2,
      duration: 0.4,
      ease: 'power2.out'
    },
    subtle: {
      scale: 1.1,
      duration: 0.3,
      ease: 'power2.out'
    },
    strong: {
      scale: 1.3,
      duration: 0.5,
      ease: 'power3.out'
    }
  };
  
  const settings = typeof config === 'string'
    ? PRESETS[config]
    : { ...PRESETS.default, ...config };
  
  useEffect(() => {
    return () => {
      tweensRef.current.forEach(tween => tween.kill());
      tweensRef.current = [];
    };
  }, []);
  
  const play = () => {
    if (!imageRef.current) return;
    
    tweensRef.current.forEach(tween => tween.kill());
    tweensRef.current = [];
    
    const tween = gsap.to(imageRef.current, {
      scale: settings.scale,
      duration: settings.duration,
      ease: settings.ease,
      overwrite: 'auto'
    });
    
    tweensRef.current.push(tween);
  };
  
  const reverse = () => {
    if (!imageRef.current) return;
    
    tweensRef.current.forEach(tween => tween.kill());
    tweensRef.current = [];
    
    const tween = gsap.to(imageRef.current, {
      scale: 1,
      duration: settings.duration,
      ease: settings.ease,
      overwrite: 'auto'
    });
    
    tweensRef.current.push(tween);
  };
  
  const reset = () => {
    if (!imageRef.current) return;
    tweensRef.current.forEach(tween => tween.kill());
    tweensRef.current = [];
    gsap.set(imageRef.current, { scale: 1 });
  };
  
  return {
    play,
    reverse,
    reset
  };
};
