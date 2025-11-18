import React, { useRef, useEffect, useState } from 'react'
import { useBackground } from '../../contexts/BackgroundContext'
import { useTextReveal, useGalleryNavigation } from '../../hooks/animations'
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
  const titleRef = useRef();
  const contentRef = useRef();
  const prevActiveRef = useRef(false);

  const { play, reset } = useTextReveal(titleRef, contentRef, {
    titleDuration: 1,
    contentDuration: 1,
    contentStagger: 0.8,
    motionBlur: true,
    blurAmount: 8
  });

  // 只在 isActive 从 false 变为 true 时才触发动画
  useEffect(() => {
    if (isActive && !prevActiveRef.current) {
      reset();
      setTimeout(() => play(), 100);
    }
    prevActiveRef.current = isActive;
  }, [isActive, play, reset]);

  // 根据\n分割描述文本
  const descriptionLines = description.split('\n').filter(line => line.trim());

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* 图片区域 */}
      <div
        className={`overflow-hidden flex-shrink-0 transition-all duration-[1500ms] ease-out ${
          isCenter
            ? 'aspect-[5/4]' // 中间: 宽5:高4
            : 'aspect-[6/7]'   // 两侧: 宽6:高7 (高度约为中心的2/3)
        }`}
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
          {/* 标题 - 横向滑入 */}
          <div className="overflow-hidden">
            <h3
              ref={titleRef}
              className={`text-lg font-bold ${titleColor}`}
            >
              {title}
            </h3>
          </div>

          {/* 内容 - 逐行贴上 */}
          <div
            ref={contentRef}
            className="flex flex-col gap-1 overflow-hidden"
          >
            {descriptionLines.map((line, index) => (
              <p
                key={index}
                className={`text-xs ${descColor} leading-relaxed`}
              >
                {line}
              </p>
            ))}
          </div>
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

  // 原始画廊数据
  const originalItems = [
    {
      src: solution1,
      title: 'Anti-Counterfeit Tax Stamps',
      description: 'Advanced security printing\nFiscal revenue protection\nMulti-layer anti-counterfeiting'
    },
    {
      src: solution2,
      title: 'Secure Documents',
      description: 'High-security printing\nMicro-text elements\nTamper-evident design'
    },
    {
      src: solution3,
      title: 'Anti-Counterfeit ID Cards',
      description: 'Biometric integration\nAdvanced materials\nUnique identification'
    },
    {
      src: solution4,
      title: 'Securities Printing',
      description: 'Bank-grade security\nIntaglio technology\nComplex patterns'
    },
    {
      src: solution5,
      title: 'Instant Lottery Tickets',
      description: 'Variable data printing\nScratch-off coating\nSecure random numbers'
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
              className="flex gap-4"
              style={{ willChange: 'transform' }}
            >
              {galleryItems.map((item, index) => {
                // 视觉中心：5张可见图中的第3张（索引+2）
                const visualCenterIndex = currentIndex + 2;
                const isCenter = index === visualCenterIndex;

                // 中心图片宽度约为两侧的2.5倍
                // 总宽度 = x + x + 2.5x + x + x = 6.5x
                // gap总和 = 4 * 1rem = 4rem
                const cardWidth = isCenter
                  ? 'calc((100% - 4rem) * 2.5 / 6.5)' // 2.5x
                  : 'calc((100% - 4rem) / 6.5)'; // x

                return (
                  <div
                    key={`gallery-${index}`}
                    className="gallery__item flex-none transition-all duration-[1500ms] ease-out"
                    style={{
                      width: cardWidth,
                      willChange: 'transform, width'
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
