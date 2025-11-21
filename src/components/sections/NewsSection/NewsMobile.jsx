import React from 'react'
import { useBackground } from '../../../contexts/BackgroundContext'
import chevronRightWhite from '../../../assets/images/chevron-right-white.svg'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import AnimatedButton from '../../common/AnimatedButton'

/**
 * NewsMobile - 移动版新闻
 * 垂直布局，简化显示
 */
const NewsMobile = () => {
  const { show3DBackground } = useBackground()
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark'
  const borderColor = show3DBackground ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.2)'
  const buttonIcon = show3DBackground ? chevronRightWhite : chevronRightBlack
  const buttonTextColor = show3DBackground ? 'white' : 'black'

  const newsItems = [
    {
      date: "2025.03.25",
      title: "About Our Patent Certificate",
      category: "Patent Certificate"
    },
    {
      date: "2025.03.25",
      title: "Brazil International Entertainment and Gaming Exhibition",
      category: "Exhibition"
    },
    {
      date: "2025.03.25",
      title: "Hologram Security Technology",
      category: "Lasted Technology"
    },
    {
      date: "2025.03.25",
      title: "QR Code & Digital Security Technology",
      category: "Lasted Technology"
    }
  ]

  return (
    <section className={`transition-colors duration-800 ${textColor}`}>
      <div className="px-4 pt-12 pb-16">
        {/* Top Divider Line */}
        <div className="w-full mb-8" style={{ height: '1px', backgroundColor: borderColor }}></div>

        {/* Title and Button */}
        <div className="flex flex-col gap-6 mb-8">
          <h2 className="font-helvetica text-3xl font-normal leading-normal">
            New Topics
          </h2>

          <AnimatedButton
            icon={buttonIcon}
            textColor={buttonTextColor}
            style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
          >
            News
          </AnimatedButton>
        </div>

        {/* News List */}
        <div className="flex flex-col gap-4">
          {newsItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex flex-col gap-2 border-b pb-4 last:border-b-0"
              style={{ borderBottomColor: borderColor }}
            >
              {/* Date and Category */}
              <div className="flex justify-between items-center">
                <p className="font-helvetica text-xs opacity-60">
                  {item.date}
                </p>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: 'rgb(239, 104, 34)',
                    animation: 'pulse-dot 1s ease-in-out infinite',
                    animationDelay: `${index * 0.1}s`
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Title */}
              <h3 className="font-helvetica text-sm leading-relaxed">
                {item.title}
              </h3>

              {/* Category */}
              <p className="font-helvetica text-xs opacity-60">
                {item.category}
              </p>
            </a>
          ))}
        </div>

        {/* View More Link */}
        <div className="mt-6 text-center">
          <a
            href="#"
            className="font-helvetica text-sm opacity-60 hover:opacity-100 transition-opacity"
          >
            View all news →
          </a>
        </div>
      </div>
    </section>
  )
}

export default NewsMobile
