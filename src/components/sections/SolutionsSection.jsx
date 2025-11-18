import React, { useRef, useEffect, useState } from 'react'
import { useBackground } from '../../contexts/BackgroundContext'
import { useTextReveal, useGalleryNavigation } from '../../hooks/animations'
import gsap from 'gsap'
import chevronRightWhite from '../../assets/images/chevron-right-white.svg'
import AnimatedButton from '../common/AnimatedButton'
import solution1 from '../../assets/images/solution-1.png'
import solution2 from '../../assets/images/solution-2.png'
import solution3 from '../../assets/images/solution-3.png'
import solution4 from '../../assets/images/solution-4.png'
import solution5 from '../../assets/images/solution-5.png'

const SolutionsSection = () => {
  const { show3DBackground } = useBackground();
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark';

  const titleRef = useRef();
  const contentRef = useRef();
  const galleryRef = useRef();
  const buttonRef = useRef();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [buttonType, setButtonType] = useState('next');

  const images = [
    { src: solution1, alt: 'Security Product 1' },
    { src: solution2, alt: 'Security Product 2' },
    { src: solution3, alt: 'Security Product 3' },
    { src: solution4, alt: 'Security Product 4' },
    { src: solution5, alt: 'Security Product 5' }
  ];

  const { play, reset } = useTextReveal(titleRef, contentRef, {
    titleDuration: 1,
    contentDuration: 3,
    motionBlur: true,
    blurAmount: 8
  });

  const { slideTo, autoPlay, resetAutoPlay } = useGalleryNavigation(galleryRef, {
    totalImages: images.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval: 5000
  });

  const handleMouseEnter = () => {
    setIsHovering(true);
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'back.out(1.7)'
      });
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0,
        duration: 0.25,
        ease: 'power2.in'
      });
    }
  };

  const handleMouseMove = (e) => {
    if (!galleryRef.current || !buttonRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const isLeftHalf = x < rect.width / 2;
    setButtonType(isLeftHalf ? 'prev' : 'next');

    gsap.to(buttonRef.current, {
      x: x,
      y: y,
      duration: 0.2,
      ease: 'power2.out'
    });
  };

  const handleClick = () => {
    if (buttonType === 'prev') {
      slideTo(currentIndex - 1);
    } else {
      slideTo(currentIndex + 1);
    }
    resetAutoPlay();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reset();
            setTimeout(() => play(), 100);
          }
        });
      },
      { threshold: 0.3 }
    );

    const section = document.querySelector('[data-section="solutions"]');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    autoPlay();
  }, [autoPlay]);

  return (
    <section data-section="solutions" className={`transition-colors duration-800 ${textColor}`}>
      <div className="px-4 sm:px-8 lg:px-18 pt-12 pb-45">
        {/* Content Container */}
        <div className="flex flex-col gap-12">
          {/* Top Section - Title and Solutions Button */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-0">
            <div className="flex flex-col gap-8 lg:gap-9">
              <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal">
                What can we do?
              </h2>

              {/* Solutions Button */}
              <AnimatedButton
                icon={chevronRightWhite}
                textColor="white"
                style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
              >
                Solutions
              </AnimatedButton>
            </div>
          </div>

          {/* Solutions Gallery */}
          <div className="flex flex-col gap-8">
            {/* Images Container - Gallery */}
            <div
              className="relative overflow-hidden cursor-none"
              style={{ height: '476px' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
              onClick={handleClick}
            >
              <div
                ref={galleryRef}
                className="flex gap-7 h-full"
                style={{ willChange: 'transform' }}
              >
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="gallery__item flex-none h-full"
                    style={{
                      width: 'calc((100% - 28px) / 5)',
                      willChange: 'transform'
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>

              {/* Mouse Following Button */}
              <div
                ref={buttonRef}
                className="absolute pointer-events-none flex items-center justify-center w-20 h-20 rounded-full bg-black text-white text-sm font-semibold select-none z-10"
                style={{
                  transform: 'scale(0)',
                  marginLeft: '-40px',
                  marginTop: '-40px',
                  left: 0,
                  top: 0
                }}
              >
                {buttonType === 'prev' ? 'Prev' : 'Next'}
              </div>
            </div>

            {/* Description Section */}
            <div className="flex flex-col gap-5 px-0 lg:px-110 text-center lg:text-left">
              <div className="overflow-hidden">
                <h3
                  ref={titleRef}
                  className="font-helvetica text-xl sm:text-2xl font-normal leading-normal text-white"
                >
                  Security Printing Safeguards National Fiscal Revenue
                </h3>
              </div>
              <div ref={contentRef} className="overflow-hidden">
                <p className="font-helvetica text-xs leading-normal text-white">
                  Leveraging our professional printing technology and anti-counterfeiting processes, we have developed a diversified product portfolio. This includes anti-counterfeit tax stamps, securities, confidential documents, anti-counterfeit ID cards, and instant lottery tickets—all featuring high security attributes and integrating multiple anti-counterfeiting technologies. Through advanced printing techniques and digital quality control, we ensure each printed item delivers both functionality and security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection
