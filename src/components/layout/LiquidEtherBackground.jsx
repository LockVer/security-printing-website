import { useState, useEffect, useRef } from 'react';
import LiquidEther from '../animations/LiquidEther';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidEtherBackground = ({ children }) => {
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

      if (shouldShow !== isBackground3DVisibleRef.current) {
        isBackground3DVisibleRef.current = shouldShow;
        setShow3DBackground(shouldShow);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <BackgroundContext.Provider value={{ show3DBackground }}>
      {show3DBackground && (
        <div className="fixed inset-0 z-0 animate-fadeIn">
          <LiquidEther
            colors={['#000000', '#4c1900', '#d94f00', '#ff8833', '#ffaa66']}
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo={true}
            autoSpeed={0.6}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>
      )}
      {children}
    </BackgroundContext.Provider>
  );
};

export default LiquidEtherBackground;
