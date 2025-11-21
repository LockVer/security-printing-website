import { useState, useEffect, useRef } from 'react';
import LiquidEther from '../animations/LiquidEther';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidEtherBackground = ({ children }) => {
  const [show3DBackground, setShow3DBackground] = useState(true);
  const [shouldMount, setShouldMount] = useState(true);
  const isBackground3DVisibleRef = useRef(true);
  const shouldMountRef = useRef(true);
  const unmountTimerRef = useRef(null);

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

        if (shouldShow) {
          // 淡入：先挂载，然后显示
          if (unmountTimerRef.current) {
            clearTimeout(unmountTimerRef.current);
            unmountTimerRef.current = null;
          }

          if (!shouldMountRef.current) {
            shouldMountRef.current = true;
            setShouldMount(true);
            // 等待挂载完成后再淡入
            setTimeout(() => {
              setShow3DBackground(true);
            }, 50);
          } else {
            setShow3DBackground(true);
          }
        } else {
          // 淡出：先隐藏，800ms后卸载
          setShow3DBackground(false);

          if (unmountTimerRef.current) {
            clearTimeout(unmountTimerRef.current);
          }

          unmountTimerRef.current = setTimeout(() => {
            shouldMountRef.current = false;
            setShouldMount(false);
            unmountTimerRef.current = null;
          }, 800); // 与淡出动画时长一致
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (unmountTimerRef.current) {
        clearTimeout(unmountTimerRef.current);
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <BackgroundContext.Provider value={{ show3DBackground }}>
      {shouldMount && (
        <div
          className="fixed inset-0 z-0 transition-opacity duration-800 ease-in-out"
          style={{ opacity: show3DBackground ? 1 : 0 }}
        >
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
