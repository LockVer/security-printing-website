import React, { useRef, useEffect, useState } from 'react'
import { useBackground } from '../../contexts/BackgroundContext'
import { useGalleryNavigation } from '../../hooks/animations'
import gsap from 'gsap'
import chevronRightWhite from '../../assets/images/chevron-right-white.svg'
import chevronRightBlack from '../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../common/AnimatedButton'
import solution1 from '../../assets/images/solution-1.png'
import solution2 from '../../assets/images/solution-2.png'
import solution3 from '../../assets/images/solution-3.png'
import solution4 from '../../assets/images/solution-4.png'
import solution5 from '../../assets/images/solution-5.png'

// 单个画廊卡片组件
const GalleryCard = ({ image, title, description, isCenter, isActive, titleColor, descColor }) => {
  const titleCharsRef = useRef([]);
  const descriptionCharsRef = useRef([]);
  const prevActiveRef = useRef(false);

  // 根据\n分割描述文本
  const descriptionLines = description.split('\n').filter(line => line.trim());

  // 将文本拆分成字符数组（包含空格）
  const titleChars = title.split('');
  const descriptionText = descriptionLines.join(' ');
  const descriptionChars = descriptionText.split('');

  useEffect(() => {
    // 只在 isActive 从 false 变为 true 时才触发动画
    if (isActive && !prevActiveRef.current) {
      const tl = gsap.timeline();

      // 标题动画：逐字符淡入 + 轻微上移
      titleCharsRef.current.forEach((char, index) => {
        if (char) {
          gsap.set(char, {
            opacity: 0,
            y: 10
          });

          tl.to(char, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          }, index * 0.03); // 每个字符间隔30ms
        }
      });

      // 描述动画：逐字符淡入 + 轻微上移
      descriptionCharsRef.current.forEach((char, index) => {
        if (char) {
          gsap.set(char, {
            opacity: 0,
            y: 10
          });

          tl.to(char, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          }, 0.3 + index * 0.02); // 标题后300ms开始，每个字符间隔20ms
        }
      });
    }

    // 当离开中心时，重置状态
    if (!isActive && prevActiveRef.current) {
      [...titleCharsRef.current, ...descriptionCharsRef.current].forEach((char) => {
        if (char) {
          gsap.set(char, { opacity: 0, y: 0 });
        }
      });
    }

    prevActiveRef.current = isActive;
  }, [isActive, title, descriptionText]);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* 图片区域 */}
      <div
        className={`overflow-hidden flex-shrink-0 ease-out ${
          isCenter
            ? 'aspect-[5/4]' // 中间: 宽5:高4
            : 'aspect-[2/3]'   // 两侧: 宽2:高3 (高度约为中心的3/4)
        }`}
        style={{
          transition: 'aspect-ratio 800ms ease-out'
        }}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 文字描述区域 - 只在中心位置显示 */}
      {isCenter && (
        <div className="flex flex-col gap-2">
          {/* 标题 - 逐字符显示 */}
          <h3
            className={`text-lg font-bold ${titleColor}`}
            aria-label={title}
          >
            {titleChars.map((char, index) => (
              <span
                key={index}
                ref={(el) => (titleCharsRef.current[index] = el)}
                aria-hidden="true"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  opacity: 0
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h3>

          {/* 内容 - 逐字符显示 */}
          <p
            className={`text-xs ${descColor} leading-relaxed`}
            aria-label={descriptionText}
          >
            {descriptionChars.map((char, index) => (
              <span
                key={index}
                ref={(el) => (descriptionCharsRef.current[index] = el)}
                aria-hidden="true"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  opacity: 0
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
};

const SolutionsSection = () => {
  const { show3DBackground } = useBackground();
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark';
  const buttonTextColor = show3DBackground ? 'white' : 'black';
  const buttonIcon = show3DBackground ? chevronRightWhite : chevronRightBlack;
  const cardTitleColor = show3DBackground ? 'text-white' : 'text-bg-dark';
  const cardDescColor = show3DBackground ? 'text-white/80' : 'text-bg-dark/80';

  const galleryRef = useRef();
  const buttonRef = useRef();
  const rafIdRef = useRef(null); // 用于节流鼠标移动事件

  // 原始画廊数据
  const originalItems = [
    {
      src: solution1,
      title: 'Anti-Counterfeit Tax Stamps',
      description: 'Our advanced security printing solutions provide comprehensive fiscal revenue protection through innovative multi-layer anti-counterfeiting technologies. We employ cutting-edge holographic features, microtext integration, and serialized tracking systems to ensure maximum authenticity verification and prevent fraudulent reproduction.'
    },
    {
      src: solution2,
      title: 'Secure Documents',
      description: 'Experience the highest level of document security with our sophisticated printing solutions. Our tamper-evident design incorporates ultraviolet reactive inks, embedded security threads, and precision micro-text elements that are virtually impossible to replicate, ensuring your sensitive documents remain protected against forgery and unauthorized duplication.'
    },
    {
      src: solution3,
      title: 'Anti-Counterfeit ID Cards',
      description: 'State-of-the-art identification solutions featuring seamless biometric integration and advanced material technologies. Our unique identification systems combine laser engraving, holographic overlays, and smart chip embedding to create ID cards with unparalleled security features and long-lasting durability for government and corporate applications.'
    },
    {
      src: solution4,
      title: 'Securities Printing',
      description: 'Bank-grade security printing utilizing traditional intaglio technology enhanced with modern security features. Our complex pattern designs incorporate intricate guilloche work, color-shifting inks, and tactile elements that meet the stringent requirements of financial institutions worldwide, ensuring the integrity of certificates, bonds, and negotiable instruments.'
    },
    {
      src: solution5,
      title: 'Instant Lottery Tickets',
      description: 'Innovative lottery ticket solutions featuring advanced variable data printing capabilities and secure random number generation algorithms. Our proprietary scratch-off coating technology ensures fair play while maintaining ticket aesthetics, with robust security measures to prevent tampering and guarantee the integrity of gaming operations.'
    }
  ];

  // 克隆多张实现无缝循环（克隆整个原始数组以填充可见区域）
  // 结构：[...原始数据, ...原始数据, ...原始数据]
  const galleryItems = [...originalItems, ...originalItems, ...originalItems];

  // 初始索引为中间组的第一张（5）
  const [currentIndex, setCurrentIndex] = useState(originalItems.length);
  const [isHovering, setIsHovering] = useState(false);
  const [buttonType, setButtonType] = useState('next');

  const { slideTo, autoPlay, stopAutoPlay, resetAutoPlay } = useGalleryNavigation(galleryRef, {
    totalImages: galleryItems.length,
    realTotal: originalItems.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval: 5000
  });

  const handleMouseEnter = () => {
    setIsHovering(true);
    stopAutoPlay(); // 鼠标进入时暂停自动播放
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
    resetAutoPlay(); // 鼠标离开时恢复自动播放
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0,
        duration: 0.25,
        ease: 'power2.in'
      });
    }
  };

  const handleMouseMove = (e) => {
    // 优化：使用 requestAnimationFrame 节流，限制到60fps
    if (rafIdRef.current !== null) return;

    // 立即捕获事件数据，避免在异步回调中访问事件对象
    const currentTarget = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    rafIdRef.current = requestAnimationFrame(() => {
      if (!galleryRef.current || !buttonRef.current) {
        rafIdRef.current = null;
        return;
      }

      const rect = currentTarget.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const isLeftHalf = x < rect.width / 2;
      setButtonType(isLeftHalf ? 'prev' : 'next');

      gsap.to(buttonRef.current, {
        x: x,
        y: y,
        duration: 0.2,
        ease: 'power2.out'
      });

      rafIdRef.current = null;
    });
  };

  const handleClick = () => {
    if (buttonType === 'prev') {
      slideTo(currentIndex - 1);
    } else {
      slideTo(currentIndex + 1);
    }
    // 自动播放已在 mouseEnter 时停止，mouseLeave 时恢复
  };

  useEffect(() => {
    autoPlay();
  }, [autoPlay]);

  return (
    <section data-section="solutions" className={`transition-colors duration-800 ${textColor}`}>
      {/* Top Section - Title and Solutions Button */}
      <div className="px-4 sm:px-8 lg:px-18 pt-12 pb-12">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-0">
          <div className="flex flex-col gap-8 lg:gap-9">
            <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal">
              What can we do?
            </h2>

            {/* Solutions Button */}
            <AnimatedButton
              icon={buttonIcon}
              textColor={buttonTextColor}
              style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
            >
              Solutions
            </AnimatedButton>
          </div>
        </div>
      </div>

      {/* Solutions Gallery - Full Width */}
      <div className="pb-45">
        <div
          className="relative overflow-hidden cursor-none"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          onClick={handleClick}
        >
            <div
              ref={galleryRef}
              className="flex gap-6"
              style={{ willChange: 'transform' }}
            >
              {galleryItems.map((item, index) => {
                // 视觉中心：5张可见图中的第3张（索引+2）
                const visualCenterIndex = currentIndex + 2;
                const isCenter = index === visualCenterIndex;

                // 中心图片宽度约为两侧的3倍
                // 总宽度 = x + x + 3x + x + x = 7x
                // gap总和 = 4 * 1.5rem = 6rem
                const cardWidth = isCenter
                  ? 'calc((100% - 6rem) * 3 / 7)' // 3x
                  : 'calc((100% - 6rem) / 7)'; // x

                return (
                  <div
                    key={`gallery-${index}`}
                    className="gallery__item flex-none ease-out"
                    style={{
                      width: cardWidth,
                      transition: 'width 800ms ease-out',
                      willChange: 'width'
                    }}
                  >
                    <GalleryCard
                      image={item.src}
                      title={item.title}
                      description={item.description}
                      isCenter={isCenter}
                      isActive={isCenter}
                      titleColor={cardTitleColor}
                      descColor={cardDescColor}
                    />
                  </div>
                );
              })}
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
        </div>
    </section>
  )
}

export default SolutionsSection
