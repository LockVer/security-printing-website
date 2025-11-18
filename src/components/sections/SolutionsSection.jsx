import React from 'react'
import { useBackground } from '../../contexts/BackgroundContext'
import chevronRightWhite from '../../assets/images/chevron-right-white.svg'
import AnimatedButton from '../common/AnimatedButton'
import { ImageGallery } from '../Gallery'
import solution1 from '../../assets/images/solution-1.png'
import solution2 from '../../assets/images/solution-2.png'
import solution3 from '../../assets/images/solution-3.png'
import solution4 from '../../assets/images/solution-4.png'
import solution5 from '../../assets/images/solution-5.png'

const SolutionsSection = () => {
  const { show3DBackground } = useBackground();
  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark';

  // 画廊数据 - 每张图片都有标题和描述
  const galleryItems = [
    {
      image: solution1,
      title: 'Anti-Counterfeit Tax Stamps',
      description: 'Advanced security printing technology\nEnsuring fiscal revenue protection\nMulti-layer anti-counterfeiting features'
    },
    {
      image: solution2,
      title: 'Secure Documents',
      description: 'High-security confidential printing\nMicro-text and holographic elements\nTamper-evident design'
    },
    {
      image: solution3,
      title: 'Anti-Counterfeit ID Cards',
      description: 'Biometric integration ready\nAdvanced material composition\nUnique identification features'
    },
    {
      image: solution4,
      title: 'Securities Printing',
      description: 'Bank-grade security standards\nIntaglio printing technology\nComplex pattern generation'
    },
    {
      image: solution5,
      title: 'Instant Lottery Tickets',
      description: 'Variable data printing\nScratch-off coating technology\nSecure random number generation'
    }
  ];

  return (
    <section
      data-section="solutions"
      className={`transition-colors duration-800 ${textColor}`}
    >
      <div className="px-4 sm:px-8 lg:px-18 pt-12 pb-45">
        {/* Content Container */}
        <div className="flex flex-col gap-12">
          {/* Top Section - Title and Solutions Button */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-0">
            <div className="flex flex-col gap-8 lg:gap-9">
              <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal">
                What can we do?
              </h2>

              {/* Solutions Button */}
              <AnimatedButton
                icon={chevronRightWhite}
                textColor="white"
                style={{ backgroundColor: 'rgba(161, 161, 161, 0.2)' }}
              >
                Solutions
              </AnimatedButton>
            </div>
          </div>

          {/* Solutions Gallery */}
          <ImageGallery
            items={galleryItems}
            autoPlayInterval={5000}
          />
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection