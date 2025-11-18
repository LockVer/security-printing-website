import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiquidChrome from '../animations/LiquidChrome';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidChromeBackground = ({ children }) => {
  const backgroundRef = useRef();
  const [show3DBackground, setShow3DBackground] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  useEffect(() => {
    console.log('[LiquidChrome] Component mounted, show3DBackground:', show3DBackground);
  }, []);
  
  useEffect(() => {
    console.log('[LiquidChrome] State changed - show3DBackground:', show3DBackground, 'isTransitioning:', isTransitioning);
  }, [show3DBackground, isTransitioning]);
  
  useEffect(() => {
    const solutionsSection = document.querySelector('[data-section="solutions"]');
    const contactSection = document.querySelector('[data-section="contact"]');
    
    if (!solutionsSection) {
      console.log('[LiquidChrome] Solutions section not found');
      return;
    }
    
    console.log('[LiquidChrome] Setting up observers');
    
    let hasTriggeredFadeOut = false;
    let hasTriggeredFadeIn = false;
    
    const solutionsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const rect = entry.boundingClientRect;
          const viewportHeight = window.innerHeight;
          const sectionMiddle = rect.top + rect.height / 2;
          const isMiddleInViewport = sectionMiddle < viewportHeight && sectionMiddle > 0;
          const isScrollingDown = rect.top < viewportHeight / 2;
          
          console.log('[LiquidChrome] Solutions intersection:', {
            isIntersecting: entry.isIntersecting,
            intersectionRatio: entry.intersectionRatio.toFixed(2),
            sectionMiddle: sectionMiddle.toFixed(0),
            viewportHeight,
            isMiddleInViewport,
            isScrollingDown,
            hasTriggeredFadeOut,
            hasTriggeredFadeIn
          });
          
          if (isMiddleInViewport && !hasTriggeredFadeOut && isScrollingDown) {
            console.log('[LiquidChrome] Section middle in viewport (scrolling down), triggering fade out');
            hasTriggeredFadeOut = true;
            hasTriggeredFadeIn = false;
            
            if (backgroundRef.current) {
              gsap.to(backgroundRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                  console.log('[LiquidChrome] Fade out complete');
                  setShow3DBackground(false);
                }
              });
            }
          }
          
          if (!isMiddleInViewport && hasTriggeredFadeOut && !hasTriggeredFadeIn && rect.top > 0) {
            console.log('[LiquidChrome] Section middle left viewport (scrolling up), triggering fade in');
            hasTriggeredFadeIn = true;
            hasTriggeredFadeOut = false;
            setShow3DBackground(true);
            
            setTimeout(() => {
              if (backgroundRef.current) {
                gsap.fromTo(backgroundRef.current,
                  { opacity: 0 },
                  {
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power2.inOut'
                  }
                );
              }
            }, 50);
          }
        });
      },
      {
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        rootMargin: '0px'
      }
    );
    
    solutionsObserver.observe(solutionsSection);
    
    let contactObserver;
    if (contactSection) {
      contactObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            console.log('[LiquidChrome] Contact intersection:', {
              isIntersecting: entry.isIntersecting,
              intersectionRatio: entry.intersectionRatio.toFixed(2)
            });
            
            if (entry.isIntersecting && entry.intersectionRatio > 0) {
              console.log('[LiquidChrome] Contact in view, showing background');
              setShow3DBackground(true);
              if (backgroundRef.current) {
                gsap.set(backgroundRef.current, { opacity: 1 });
              }
            }
          });
        },
        {
          threshold: [0, 0.1],
          rootMargin: '0px'
        }
      );
      
      contactObserver.observe(contactSection);
    }
    
    return () => {
      solutionsObserver.disconnect();
      if (contactObserver) {
        contactObserver.disconnect();
      }
    };
  }, []);
  
  return (
    <BackgroundContext.Provider value={{ show3DBackground }}>
      {show3DBackground && (
        <div
          ref={backgroundRef}
          className="fixed inset-0 z-0"
          style={{ opacity: 1 }}
        >
          <LiquidChrome
            baseColor={[0.3, 0.1, 0]}
            speed={0.3}
            amplitude={0.3}
            frequencyX={2.2}
            frequencyY={1.6}
            interactive={true}
            style={{ pointerEvents: 'auto' }}
          />
        </div>
      )}
      {children}
    </BackgroundContext.Provider>
  );
};

export default LiquidChromeBackground;
