import React from 'react'
import { useBackground } from '../../contexts/BackgroundContext'
import lineDivider from '../../assets/images/line-divider.svg'
import chevronRightWhite from '../../assets/images/chevron-right-white.svg'
import AnimatedButton from '../common/AnimatedButton'

const NewsSection = () => {
  const { show3DBackground } = useBackground();
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark';
  // 新闻数据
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
    },
    {
      date: "2025.03.25",
      title: "Microtext Printing Technology",
      category: "Lasted Technology"
    },
    {
      date: "2025.03.25",
      title: "3D True Color Dynamic Depth Effect",
      category: "Lasted Technology"
    }
  ]

  return (
    <section className={`transition-colors duration-800 ${textColor}`}>
      <div className="px-4 sm:px-8 lg:px-18 pt-20 pb-45">
        {/* Top Divider Line */}
        <div className="w-full h-px mb-0">
          <img 
            src={lineDivider} 
            alt="Divider Line" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Content Container */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-0">
          {/* Left Side - Title and News Button */}
          <div className="flex flex-col gap-8 lg:gap-9 lg:w-69 lg:shrink-0">
            <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal min-w-max">
              New Topics
            </h2>
            
            {/* News Button */}
            <AnimatedButton
              icon={chevronRightWhite}
              textColor="white"
              style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
            >
              News
            </AnimatedButton>
          </div>
          
          {/* Right Side - News List */}
          <div className="flex flex-col gap-5 lg:w-229 lg:max-w-229">
            {newsItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className="flex gap-6 items-start border-b border-text-gray pb-10 last:border-b-0 cursor-pointer"
                style={{ '--dot-delay': `${index * 0.1}s` }}
              >
                {/* Date */}
                <div className="w-20 sm:w-21 shrink-0">
                  <p className="font-helvetica text-base leading-normal">
                    {item.date}
                  </p>
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col gap-4">
                  <h3 className="font-helvetica text-base leading-normal relative overflow-hidden group/title cursor-pointer inline-block w-fit">
                    <span className="relative z-10 group-hover/title:text-black transition-colors duration-300">{item.title}</span>
                    <span 
                      className="absolute left-0 top-0 h-full bg-white w-0 group-hover/title:w-full transition-all duration-300 ease-out"
                      style={{ zIndex: -1 }}
                    ></span>
                  </h3>
                  <p className="font-helvetica text-xs leading-normal opacity-80">
                    {item.category}
                  </p>
                </div>
                
                {/* Orange Dot */}
                <span 
                  className="news-list-dot shrink-0 w-2 h-2 rounded-full mt-2"
                  style={{ 
                    backgroundColor: 'rgb(239, 104, 34)',
                    animation: 'pulse-dot 1s ease-in-out infinite',
                    animationDelay: 'var(--dot-delay, 0s)'
                  }}
                  aria-hidden="true"
                ></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsSection