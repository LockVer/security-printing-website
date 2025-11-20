import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiquidChrome from '../animations/LiquidChrome';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidChromeBackground = ({ children }) => {
  const backgroundRef = useRef();
  const [show3DBackground, setShow3DBackground] = useState(true);
  const isBackground3DVisibleRef = useRef(true);

  useEffect(() => {
    const solutionsSection = document.querySelector('[data-section="solutions"]');
    const contactSection = document.querySelector('[data-section="contact"]');

    if (!solutionsSection || !contactSection) {
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const solutionsTop = solutionsSection.offsetTop;
      const contactTop = contactSection.offsetTop;
      const offset = window.innerHeight * 0.3;

      const inHeroNews = scrollY < solutionsTop - offset;
      const inContact = scrollY >= contactTop - offset;
      const shouldShow = inHeroNews || inContact;

      // 只在状态真正改变时才更新
      if (shouldShow !== isBackground3DVisibleRef.current) {
        isBackground3DVisibleRef.current = shouldShow;
        setShow3DBackground(shouldShow);

        if (backgroundRef.current) {
          // 立即杀死任何正在进行的动画，直接设置目标值
          gsap.killTweensOf(backgroundRef.current);
          gsap.to(backgroundRef.current, {
            opacity: shouldShow ? 1 : 0,
            duration: 0.6,
            ease: 'power2.out'
          });
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (backgroundRef.current) {
        gsap.killTweensOf(backgroundRef.current);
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
