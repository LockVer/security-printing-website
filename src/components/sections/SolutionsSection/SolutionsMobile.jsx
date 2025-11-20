import React, { useRef, useEffect, useState } from 'react'
import { useBackground } from '../../../contexts/BackgroundContext'
import { useGalleryNavigation } from '../../../hooks/animations'
import chevronRightWhite from '../../../assets/images/chevron-right-white.svg'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../../common/AnimatedButton'
import solution1 from '../../../assets/images/solution-1.png'
import solution2 from '../../../assets/images/solution-2.png'
import solution3 from '../../../assets/images/solution-3.png'
import solution4 from '../../../assets/images/solution-4.png'
import solution5 from '../../../assets/images/solution-5.png'

/**
 * SolutionsMobile - 移动版解决方案
 * 单张大图 + 固定导航按钮 + 触摸滑动
 */
const SolutionsMobile = () => {
  const { show3DBackground } = useBackground()
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const buttonTextColor = show3DBackground ? 'white' : 'black'
  const buttonIcon = show3DBackground ? chevronRightWhite : chevronRightBlack
  const cardTitleColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const cardDescColor = show3DBackground ? 'text-white/80' : 'text-bg-dark/80'

  const galleryRef = useRef()
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const items = [
    {
      src: solution1,
      title: 'Anti-Counterfeit Tax Stamps',
      description: 'Advanced security printing solutions with multi-layer anti-counterfeiting technologies.'
    },
    {
      src: solution2,
      title: 'Secure Documents',
      description: 'Highest level document security with tamper-evident design and UV reactive inks.'
    },
    {
      src: solution3,
      title: 'Anti-Counterfeit ID Cards',
      description: 'State-of-the-art identification with biometric integration and holographic overlays.'
    },
    {
      src: solution4,
      title: 'Securities Printing',
      description: 'Bank-grade security printing with intaglio technology and color-shifting inks.'
    },
    {
      src: solution5,
      title: 'Instant Lottery Tickets',
      description: 'Innovative lottery solutions with secure random number generation.'
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const { slideTo, autoPlay, resetAutoPlay } = useGalleryNavigation(galleryRef, {
    totalImages: items.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval: 5000
  })

  // 触摸滑动支持
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    const threshold = 50

    if (diff > threshold) {
      // 向左滑动 - 下一张
      const nextIndex = (currentIndex + 1) % items.length
      slideTo(nextIndex)
      resetAutoPlay()
    } else if (diff < -threshold) {
      // 向右滑动 - 上一张
      const prevIndex = (currentIndex - 1 + items.length) % items.length
      slideTo(prevIndex)
      resetAutoPlay()
    }
  }

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + items.length) % items.length
    slideTo(prevIndex)
    resetAutoPlay()
  }

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % items.length
    slideTo(nextIndex)
    resetAutoPlay()
  }

  const handleIndicatorClick = (index) => {
    slideTo(index)
    resetAutoPlay()
  }

  useEffect(() => {
    autoPlay()
  }, [autoPlay])

  const currentItem = items[currentIndex]

  return (
    <section data-section="solutions" className={`transition-colors duration-800 ${textColor}`}>
      {/* Top Section */}
      <div className="px-4 pt-8 pb-6">
        <div className="flex flex-col gap-6">
          <h2 className="font-helvetica text-3xl font-normal leading-normal">
            What can we do?
          </h2>

          <AnimatedButton
            icon={buttonIcon}
            textColor={buttonTextColor}
            style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
          >
            Solutions
          </AnimatedButton>
        </div>
      </div>

      {/* Gallery - 单张显示 */}
      <div className="px-4 pb-12">
        <div
          ref={galleryRef}
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* 当前图片 */}
          <div className="aspect-[4/3] overflow-hidden rounded-lg">
            <img
              src={currentItem.src}
              alt={currentItem.title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          </div>

          {/* 导航按钮 */}
          <div className="absolute top-1/2 left-0 right-0 flex justify-between px-2 -translate-y-1/2 pointer-events-none">
            <button
              onClick={handlePrev}
              className={`pointer-events-auto w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors border ${
                show3DBackground
                  ? 'bg-white/20 hover:bg-white/40 border-white/30 text-white'
                  : 'bg-black/20 hover:bg-black/40 border-black/30 text-black'
              }`}
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={handleNext}
              className={`pointer-events-auto w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors border ${
                show3DBackground
                  ? 'bg-white/20 hover:bg-white/40 border-white/30 text-white'
                  : 'bg-black/20 hover:bg-black/40 border-black/30 text-black'
              }`}
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* 标题和描述 */}
        <div className="mt-4 flex flex-col gap-2">
          <h3 className={`text-lg font-bold ${cardTitleColor}`}>
            {currentItem.title}
          </h3>
          <p className={`text-sm ${cardDescColor} leading-relaxed`}>
            {currentItem.description}
          </p>
        </div>

        {/* 指示器 */}
        <div className="flex justify-center gap-2 mt-6">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => handleIndicatorClick(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? `${show3DBackground ? 'bg-white' : 'bg-black'} w-6`
                  : show3DBackground
                    ? 'bg-white/40 hover:bg-white/60'
                    : 'bg-black/40 hover:bg-black/60'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SolutionsMobile
