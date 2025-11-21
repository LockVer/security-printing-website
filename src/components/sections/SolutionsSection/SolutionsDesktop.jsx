import React, { useRef, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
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
  const { t } = useTranslation('solutions')
  const { show3DBackground } = useBackground()
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const buttonTextColor = show3DBackground ? 'white' : 'black'
  const buttonIcon = show3DBackground ? chevronRightWhite : chevronRightBlack
  const cardTitleColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const cardDescColor = show3DBackground ? 'text-white/80' : 'text-bg-dark/80'

  const galleryRef = useRef()
  const buttonRef = useRef()
  const rafIdRef = useRef(null)

  // 从翻译文件获取解决方案数据
  const solutionItems = t('items', { returnObjects: true })

  // 原始画廊数据
  const originalItems = [
    {
      src: solution1,
      title: solutionItems[0].title,
      description: solutionItems[0].description
    },
    {
      src: solution2,
      title: solutionItems[1].title,
      description: solutionItems[1].description
    },
    {
      src: solution3,
      title: solutionItems[2].title,
      description: solutionItems[2].description
    },
    {
      src: solution4,
      title: solutionItems[3].title,
      description: solutionItems[3].description
    },
    {
      src: solution5,
      title: solutionItems[4].title,
      description: solutionItems[4].description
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
              {t('title')}
            </h2>

            <AnimatedButton
              icon={buttonIcon}
              textColor={buttonTextColor}
              style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
            >
              {t('button')}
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
