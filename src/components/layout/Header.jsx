import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useSlideIn } from '../../hooks/animations';
import NavItem from './NavItem';

const Header = () => {
  const headerRef = useRef();
  const [isDarkBackground, setIsDarkBackground] = React.useState(true);
  
  useSlideIn(headerRef, {
    direction: 'top',
    distance: '100%',
    duration: 0.6,
    delay: 1,
    ease: 'power3.out',
    opacity: true
  });

  useEffect(() => {
    const checkBackground = () => {
      if (!headerRef.current) return;
      
      const headerRect = headerRef.current.getBoundingClientRect();
      const centerY = headerRect.bottom + 10;
      
      let element = document.elementFromPoint(window.innerWidth / 2, centerY);
      
      if (!element) {
        setIsDarkBackground(true);
        return;
      }
      
      let maxDepth = 15;
      let depth = 0;
      
      while (element && depth < maxDepth) {
        if (element === headerRef.current) {
          element = element.nextElementSibling || element.parentElement;
          depth++;
          continue;
        }
        
        const styles = window.getComputedStyle(element);
        const bgColor = styles.backgroundColor;
        const bgImage = styles.backgroundImage;
        
        if ((bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') || 
            (bgImage && bgImage !== 'none')) {
          
          if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
            const rgb = bgColor.match(/\d+/g);
            
            if (rgb && rgb.length >= 3) {
              const r = parseInt(rgb[0]);
              const g = parseInt(rgb[1]);
              const b = parseInt(rgb[2]);
              const brightness = (r * 299 + g * 587 + b * 114) / 1000;
              
              console.log('Background detected:', { element: element.className, bgColor, brightness, isDark: brightness < 128 });
              setIsDarkBackground(brightness < 128);
              return;
            }
          }
          
          if (bgImage && bgImage !== 'none') {
            console.log('Background image detected, assuming dark');
            setIsDarkBackground(true);
            return;
          }
        }
        
        element = element.parentElement;
        depth++;
      }
      
      setIsDarkBackground(true);
    };
    
    checkBackground();
    
    let ticking = false;
    const scrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          checkBackground();
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', scrollHandler, { passive: true });
    
    const footer = document.querySelector('footer');
    if (!footer || !headerRef.current) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            gsap.to(headerRef.current, {
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out'
            });
          } else {
            gsap.to(headerRef.current, {
              opacity: 1,
              duration: 0.5,
              ease: 'power2.out'
            });
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px'
      }
    );
    
    observer.observe(footer);
    
    return () => {
      window.removeEventListener('scroll', scrollHandler);
      observer.disconnect();
    };
  }, []);
  
  const navItems = [
    { label: 'Top', href: '#'},
    { label: 'Solutions', href: '#' },
    { label: 'News', href: '#' },
    { label: 'Products', href: '#' },
    { label: 'Tech & Design +', href: '#' },
    { label: 'Business', href: '#' },
    { label: 'Contact', href: '#', active: true }
  ];
  
  return (
    <header
      ref={headerRef}
      className="w-full fixed top-0 left-0 z-50"
      style={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between px-10 py-9">
        {/* Logo */}
        <div className={`font-helvetica font-bold text-xl transition-colors duration-300 ${isDarkBackground ? 'text-white' : 'text-black'}`}>
          logo
        </div>
        
        {/* Navigation */}
        <nav
          className={`rounded px-6 py-6 flex items-center gap-8 h-[70px] backdrop-blur-xl transition-colors duration-300 ${
            isDarkBackground ? 'bg-black/40' : 'bg-white/40'
          }`}
        >
          {navItems.map((item, index) => (
            <NavItem key={index} href={item.href} isActive={item.active} isDark={isDarkBackground}>
              {item.label}
            </NavItem>
          ))}
          
          {/* Language Switch */}
          <div className="flex items-center gap-2">
            <span className={`font-helvetica text-base transition-colors duration-300 ${isDarkBackground ? 'text-white' : 'text-black'}`}>(</span>
            <div className="flex items-center gap-2">
              <span className={`font-helvetica text-base transition-colors duration-300 ${isDarkBackground ? 'text-white' : 'text-black'}`}>CN</span>
              <div className={`w-px h-4 transform rotate-90 transition-colors duration-300 ${isDarkBackground ? 'bg-white' : 'bg-black'}`}></div>
              <span className={`font-helvetica text-base transition-colors duration-300 ${isDarkBackground ? 'text-white border-white' : 'text-black border-black'} border-b`}>EN</span>
            </div>
            <span className={`font-helvetica text-base transition-colors duration-300 ${isDarkBackground ? 'text-white' : 'text-black'}`}>)</span>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;