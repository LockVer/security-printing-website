import React, { useRef, useEffect, useState } from 'react'
import { useBackground } from '../../../contexts/BackgroundContext'
import { useGalleryNavigation } from '../../../hooks/animations'
import gsap from 'gsap'
import chevronRightWhite from '../../../assets/images/chevron-right-white.svg'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../../common/AnimatedButton'
import solution1 from '../../../assets/images/solution-1.png'
import solution2 from '../../../assets/images/solution-2.png'
import solution3 from '../../../assets/images/solution-3.png'
import solution4 from '../../../assets/images/solution-4.png'
import solution5 from '../../../assets/images/solution-5.png'
import GalleryCard from './GalleryCard'

/**
 * SolutionsDesktop - 桌面版解决方案
 * 5张图并排 + 鼠标跟随按钮
 */
const SolutionsDesktop = () => {
  const { show3DBackground } = useBackground()
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const buttonTextColor = show3DBackground ? 'white' : 'black'
  const buttonIcon = show3DBackground ? chevronRightWhite : chevronRightBlack
  const cardTitleColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const cardDescColor = show3DBackground ? 'text-white/80' : 'text-bg-dark/80'

  const galleryRef = useRef()
  const buttonRef = useRef()
  const rafIdRef = useRef(null)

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
  ]

  // 克隆多张实现无缝循环
  const galleryItems = [...originalItems, ...originalItems, ...originalItems]

  // 初始索引为中间组的第一张
  const [currentIndex, setCurrentIndex] = useState(originalItems.length)
  const [isHovering, setIsHovering] = useState(false)
  const [buttonType, setButtonType] = useState('next')

  const { slideTo, autoPlay, stopAutoPlay, resetAutoPlay } = useGalleryNavigation(galleryRef, {
    totalImages: galleryItems.length,
    realTotal: originalItems.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval: 5000
  })

  const handleMouseEnter = () => {
    setIsHovering(true)
    stopAutoPlay()
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 1,
        duration: 0.3,
        ease: 'back.out(1.7)'
      })
    }
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    resetAutoPlay()
    if (buttonRef.current) {
      gsap.to(buttonRef.current, {
        scale: 0,
        duration: 0.25,
        ease: 'power2.in'
      })
    }
  }

  const handleMouseMove = (e) => {
    if (rafIdRef.current !== null) return

    const currentTarget = e.currentTarget
    const clientX = e.clientX
    const clientY = e.clientY

    rafIdRef.current = requestAnimationFrame(() => {
      if (!galleryRef.current || !buttonRef.current) {
        rafIdRef.current = null
        return
      }

      const rect = currentTarget.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top

      const isLeftHalf = x < rect.width / 2
      setButtonType(isLeftHalf ? 'prev' : 'next')

      gsap.to(buttonRef.current, {
        x: x,
        y: y,
        duration: 0.2,
        ease: 'power2.out'
      })

      rafIdRef.current = null
    })
  }

  const handleClick = () => {
    if (buttonType === 'prev') {
      slideTo(currentIndex - 1)
    } else {
      slideTo(currentIndex + 1)
    }
  }

  useEffect(() => {
    autoPlay()
  }, [autoPlay])

  return (
    <section data-section="solutions" className={`transition-colors duration-800 ${textColor}`}>
      {/* Top Section */}
      <div className="px-4 sm:px-8 lg:px-18 pt-12 pb-12">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-0">
          <div className="flex flex-col gap-8 lg:gap-9">
            <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal">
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
      </div>

      {/* Solutions Gallery */}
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
              const visualCenterIndex = currentIndex + 2
              const isCenter = index === visualCenterIndex

              return (
                <div
                  key={`gallery-${index}`}
                  className="gallery__item flex-none"
                  style={{ willChange: 'width' }}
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
              )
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

export default SolutionsDesktop
