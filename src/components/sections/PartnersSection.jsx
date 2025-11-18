import React, { useState } from 'react'
import chevronRightBlack from '../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../common/AnimatedButton'
import ParticleCircle from '../common/ParticleCircle'
import StaggeredText from '../common/StaggeredText'
import { useSequentialPopIn } from '../../hooks/animations'

const PartnersSection = () => {
  const [activeIndex, setActiveIndex] = useState(0) // 默认第一个圆是活跃状态

  // 使用依次弹出动画 hook：4个圆圈，每个间隔350ms，距离顶部15%时触发
  const { visibleItems, triggerRef } = useSequentialPopIn(4, 350, 0.15)

  const businessPrinciples = [
    {
      title: "Manufactured & supplied",
      size: "medium",
    },
    {
      title: "Local factory",
      size: "medium",
    },
    {
      title: "Technical Support",
      size: "medium",
    },
    {
      title: "Customization",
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
                text="Best partners"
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
                Business
              </AnimatedButton>
            </div>
            
            {/* Right Side - Description */}
            <div className="lg:w-189 lg:max-w-189">
              <StaggeredText
                text="Our company adheres to two core business principles: First, we prioritize national interests, with advanced anti-counterfeiting technology serving as the primary prerequisite for safeguarding the security, economic sovereignty, and long-term developmental interests of partner nations. Second, we uphold the philosophy of mutual benefit and win-win cooperation, establishing stable partnerships with governments worldwide to drive synchronized progress for all parties involved."
                className="font-helvetica text-base sm:text-lg lg:text-xl leading-normal text-black"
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
                className="rounded-3xl px-16 py-8"
                style={{
                  backgroundColor: '#d4d4d6',
                  transform: activeIndex === 0 ? 'translateY(0)' : 'translateY(50px)',
                  opacity: activeIndex === 0 ? 1 : 0,
                  transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
                  pointerEvents: activeIndex === 0 ? 'auto' : 'none'
                }}
              >
                <p className="font-helvetica text-xl lg:text-2xl xl:text-3xl leading-relaxed text-black text-center whitespace-nowrap">
                  High efficiency / Strategic reserves / Government centralized procurement / Stable supply / Low risk
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersSection