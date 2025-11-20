import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../../common/AnimatedButton'
import ParticleCircle from '../../common/ParticleCircle'
import StaggeredText from '../../common/StaggeredText'
import { useSequentialPopIn } from '../../../hooks/animations'

/**
 * PartnersDesktop - 桌面版合作伙伴
 * 4个圆圈横向排列，部分重叠
 */
const PartnersDesktop = () => {
  const { t } = useTranslation('partners')
  const [activeIndex, setActiveIndex] = useState(0) // 默认第一个圆是活跃状态


  const { visibleItems, triggerRef } = useSequentialPopIn(4, 350, 0.15)

  // 从翻译文件获取业务原则
  const principles = t('principles', { returnObjects: true });

  const businessPrinciples = [
    {
      title: principles[0],
      size: "medium",
    },
    {
      title: principles[1],
      size: "medium",
    },
    {
      title: principles[2],
      size: "medium",
    },
    {
      title: principles[3],
      size: "medium",
    }
  ]

  return (
    <section className="bg-bg-light text-black">
      <div className="px-4 sm:px-8 lg:px-18 py-24">
        {/* Content Container */}
        <div className="flex flex-col gap-29">
          {/* Top Section - Title, Button and Description */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-40">
            {/* Left Side - Title and Business Button */}
            <div ref={triggerRef} className="flex flex-col gap-8 lg:gap-9 lg:w-83 lg:shrink-0">
              <StaggeredText
                text={t('title')}
                className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal whitespace-nowrap"
                wordDelay={100}
                triggerPoint={0.75}
              />

              {/* Business Button */}
              <AnimatedButton
                icon={chevronRightBlack}
                textColor="black"
                className="bg-white"
              >
                {t('button')}
              </AnimatedButton>
            </div>

            {/* Right Side - Description */}
            <div className="flex-1 lg:max-w-3xl">
              <StaggeredText
                text={t('description')}
                className="font-helvetica text-base sm:text-lg lg:text-xl leading-relaxed text-black break-words"
                wordDelay={25}
                triggerPoint={0.75}
              />
            </div>
          </div>

          {/* Bottom Section - Business Circles and Benefits */}
          <div className="flex flex-col gap-8">
            {/* Business Circles with Particle Effect */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-0 lg:-space-x-12 py-8">
              {businessPrinciples.map((principle, index) => (
                <ParticleCircle
                  key={index}
                  title={principle.title}
                  size={principle.size}
                  highlight={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  isVisible={visibleItems[index]}
                />
              ))}
            </div>

            {/* Benefits Bar */}
            <div className="flex justify-center">
              <div
                className="px-16 py-8"
                style={{
                  backgroundColor: '#d4d4d6',
                  borderRadius: '0.417vw',
                  transform: activeIndex === 0 ? 'translateY(0)' : 'translateY(80px)',
                  opacity: activeIndex === 0 ? 1 : 0,
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease',
                  pointerEvents: activeIndex === 0 ? 'auto' : 'none'
                }}
              >
                <p className="font-helvetica text-xl lg:text-2xl xl:text-3xl leading-relaxed text-black text-center whitespace-nowrap">
                  {t('benefits')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersDesktop
