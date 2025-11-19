import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiquidChrome from '../animations/LiquidChrome';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidChromeBackground = ({ children }) => {
  const backgroundRef = useRef();
  const [show3DBackground, setShow3DBackground] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const solutionsSection = document.querySelector('[data-section="solutions"]');
    const contactSection = document.querySelector('[data-section="contact"]');

    if (!solutionsSection) {
      return;
    }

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

          if (isMiddleInViewport && !hasTriggeredFadeOut && isScrollingDown) {
            hasTriggeredFadeOut = true;
            hasTriggeredFadeIn = false;

            setShow3DBackground(false);

            if (backgroundRef.current) {
              gsap.to(backgroundRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut'
              });
            }
          }

          if (!isMiddleInViewport && hasTriggeredFadeOut && !hasTriggeredFadeIn && rect.top > 0) {
            hasTriggeredFadeIn = true;
            hasTriggeredFadeOut = false;

            setShow3DBackground(true);

            if (backgroundRef.current) {
              gsap.to(backgroundRef.current, {
                opacity: 1,
                duration: 0.8,
                ease: 'power2.inOut'
              });
            }
          }
        });
      },
      {
        // 优化：减少阈值数量，从11个到3个，提升性能
        threshold: [0, 0.5, 1],
        rootMargin: '0px'
      }
    );
    
    solutionsObserver.observe(solutionsSection);
    
    let contactObserver;
    if (contactSection) {
      contactObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0) {
              setShow3DBackground(true);
              if (backgroundRef.current) {
                gsap.to(backgroundRef.current, {
                  opacity: 1,
                  duration: 0.8,
                  ease: 'power2.inOut'
                });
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
          interactive={false}
        />
      </div>
      {children}
    </BackgroundContext.Provider>
  );
};

export default LiquidChromeBackground;
