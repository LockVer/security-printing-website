import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import LiquidChrome from '../animations/LiquidChrome';
import { BackgroundContext } from '../../contexts/BackgroundContext';

const LiquidChromeBackground = ({ children }) => {
  const backgroundRef = useRef();
  const [show3DBackground, setShow3DBackground] = useState(true);
  const [shouldRender3D, setShouldRender3D] = useState(true); // 控制是否渲染组件
  const isBackground3DVisibleRef = useRef(true);

  // 淡出3D背景并卸载
  const fadeOut3D = () => {
    if (!isBackground3DVisibleRef.current) return;

    isBackground3DVisibleRef.current = false;
    setShow3DBackground(false);

    if (backgroundRef.current) {
      gsap.to(backgroundRef.current, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          // 淡出完成后卸载组件
          setShouldRender3D(false);
        }
      });
    }
  };

  // 挂载并淡入3D背景
  const fadeIn3D = () => {
    if (isBackground3DVisibleRef.current) return;

    isBackground3DVisibleRef.current = true;
    setShow3DBackground(true);

    // 先挂载组件
    setShouldRender3D(true);

    // 等待DOM更新后执行淡入
    requestAnimationFrame(() => {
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
    });
  };

  useEffect(() => {
    const solutionsSection = document.querySelector('[data-section="solutions"]');
    const contactSection = document.querySelector('[data-section="contact"]');

    if (!solutionsSection) {
      return;
    }

    // Solutions observer: 进入Solutions时隐藏3D，向上离开时显示3D
    const solutionsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const rect = entry.boundingClientRect;
          const viewportHeight = window.innerHeight;

          // 当Solutions顶部进入视口上半部分时，隐藏3D
          if (entry.isIntersecting && rect.top < viewportHeight * 0.5) {
            fadeOut3D();
          }

          // 当Solutions完全在视口下方时（向上滚动离开），显示3D
          if (!entry.isIntersecting && rect.top > viewportHeight * 0.5) {
            fadeIn3D();
          }
        });
      },
      {
        threshold: [0, 0.1, 0.5],
        rootMargin: '0px'
      }
    );

    solutionsObserver.observe(solutionsSection);

    // Contact observer: 进入Contact时显示3D，离开时隐藏3D
    let contactObserver;
    if (contactSection) {
      contactObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            const rect = entry.boundingClientRect;
            const viewportHeight = window.innerHeight;

            // 当Contact顶部进入视口时，显示3D
            if (entry.isIntersecting && rect.top < viewportHeight * 0.8) {
              fadeIn3D();
            }

            // 当Contact完全离开视口（向上滚动）时，隐藏3D
            if (!entry.isIntersecting && rect.top > viewportHeight) {
              fadeOut3D();
            }
          });
        },
        {
          threshold: [0, 0.1, 0.3],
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
      {shouldRender3D && (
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
      )}
      {children}
    </BackgroundContext.Provider>
  );
};

export default LiquidChromeBackground;
