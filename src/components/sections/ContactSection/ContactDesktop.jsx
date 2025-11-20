import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import externalLinkWhite from '../../../assets/images/external-link-white.svg'
import { useSlotMachineFlip } from '../../../hooks/animations'

/**
 * ContactDesktop - 桌面版联系我们
 */
const ContactDesktop = () => {
  const { t } = useTranslation('contact')
  const whiteTextRef = useRef()
  const orangeTextRef = useRef()

  const { play, reverse } = useSlotMachineFlip(
    { white: whiteTextRef, orange: orangeTextRef },
    {
      duration: 0.3,
      ease: 'none'
    }
  )

  return (
    <section className="text-white relative">
      <div className="px-4 sm:px-8 lg:px-18 py-32 min-h-screen flex flex-col items-center justify-center">
        {/* Content Container */}
        <div className="flex flex-col items-center justify-center gap-12 text-center">
          {/* Main Title */}
          <h2 className="font-helvetica text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-normal leading-normal text-white">
            {t('title')}
          </h2>

          {/* Inquiries Button */}
          <div
            className="inline-flex items-center justify-between px-5 py-3 rounded-md w-87 h-14 cursor-pointer transition-opacity"
            style={{ backgroundColor: 'rgba(241, 241, 243, 0.2)' }}
            onMouseEnter={play}
            onMouseLeave={reverse}
          >
            <div className="relative inline-block overflow-hidden" style={{ height: '2rem', lineHeight: '2rem' }}>
              <span
                ref={whiteTextRef}
                className="block font-helvetica text-2xl text-white whitespace-nowrap"
                style={{ lineHeight: '2rem' }}
              >
                {t('button')}
              </span>
              <span
                ref={orangeTextRef}
                className="block font-helvetica text-2xl whitespace-nowrap absolute left-0"
                style={{ color: '#FF6B35', top: '2rem', lineHeight: '2rem' }}
              >
                {t('button')}
              </span>
            </div>
            <img
              src={externalLinkWhite}
              alt="External Link"
              className="w-4 h-4"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactDesktop
