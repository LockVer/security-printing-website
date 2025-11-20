import React, { useState } from 'react'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../../common/AnimatedButton'
import ParticleCircle from '../../common/ParticleCircle'
import StaggeredText from '../../common/StaggeredText'
import { useSequentialPopIn } from '../../../hooks/animations'

/**
 * PartnersMobile - 移动版合作伙伴
 * 2x2 网格布局，调整尺寸
 */
const PartnersMobile = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const { visibleItems, triggerRef } = useSequentialPopIn(4, 250, 0.15)

  const businessPrinciples = [
    {
      title: "Manufactured & supplied",
      size: "small",
    },
    {
      title: "Local factory",
      size: "small",
    },
    {
      title: "Technical Support",
      size: "small",
    },
    {
      title: "Customization",
      size: "small",
    }
  ]

  // 移动端的好处列表
  const benefits = [
    "High efficiency",
    "Strategic reserves",
    "Government procurement",
    "Stable supply",
    "Low risk"
  ]

  return (
    <section className="bg-bg-light text-black">
      <div className="px-4 py-12">
        {/* Content Container */}
        <div className="flex flex-col gap-8">
          {/* Title and Button */}
          <div ref={triggerRef} className="flex flex-col gap-6">
            <StaggeredText
              text="Best partners"
              className="font-helvetica text-3xl font-normal leading-normal"
              wordDelay={100}
              triggerPoint={0.75}
            />

            <AnimatedButton
              icon={chevronRightBlack}
              textColor="black"
              className="bg-white"
            >
              Business
            </AnimatedButton>
          </div>

          {/* Description */}
          <div>
            <StaggeredText
              text="Our company adheres to two core business principles: prioritizing national interests with advanced anti-counterfeiting technology, and upholding mutual benefit through stable partnerships with governments worldwide."
              className="font-helvetica text-sm leading-relaxed text-black"
              wordDelay={20}
              triggerPoint={0.75}
            />
          </div>

          {/* Business Circles - 2x2 Grid */}
          <div className="grid grid-cols-2 gap-4 py-4">
            {businessPrinciples.map((principle, index) => (
              <div
                key={index}
                className="flex justify-center"
                onClick={() => setActiveIndex(index)}
              >
                <ParticleCircle
                  title={principle.title}
                  size={principle.size}
                  highlight={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  isVisible={visibleItems[index]}
                />
              </div>
            ))}
          </div>

          {/* Benefits List - 移动端用列表代替长条 */}
          <div
            className="rounded-2xl px-4 py-4 bg-[#d4d4d6]"
            style={{
              transform: activeIndex === 0 ? 'translateY(0)' : 'translateY(20px)',
              opacity: activeIndex === 0 ? 1 : 0,
              transition: 'transform 0.4s ease, opacity 0.4s ease',
              pointerEvents: activeIndex === 0 ? 'auto' : 'none'
            }}
          >
            <div className="flex flex-wrap justify-center gap-2">
              {benefits.map((benefit, index) => (
                <span
                  key={index}
                  className="font-helvetica text-sm text-black"
                >
                  {benefit}
                  {index < benefits.length - 1 && <span className="mx-1">/</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersMobile
