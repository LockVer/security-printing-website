import React, { useRef } from 'react'
import externalLinkWhite from '../../../assets/images/external-link-white.svg'
import { useSlotMachineFlip } from '../../../hooks/animations'

/**
 * ContactMobile - 移动版联系我们
 * 调整字体大小和间距
 */
const ContactMobile = () => {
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
      <div className="px-4 py-24 min-h-[80vh] flex flex-col items-center justify-center">
        {/* Content Container */}
        <div className="flex flex-col items-center justify-center gap-8 text-center">
          {/* Main Title */}
          <h2 className="font-helvetica text-4xl font-normal leading-normal text-white">
            Contact us
          </h2>

          {/* Inquiries Button */}
          <div
            className="inline-flex items-center justify-between px-4 py-3 rounded-md w-full max-w-xs h-12 cursor-pointer transition-opacity"
            style={{ backgroundColor: 'rgba(241, 241, 243, 0.2)' }}
            onMouseEnter={play}
            onMouseLeave={reverse}
          >
            <div className="relative inline-block overflow-hidden" style={{ height: '1.5rem', lineHeight: '1.5rem' }}>
              <span
                ref={whiteTextRef}
                className="block font-helvetica text-lg text-white whitespace-nowrap"
                style={{ lineHeight: '1.5rem' }}
              >
                Inquiries
              </span>
              <span
                ref={orangeTextRef}
                className="block font-helvetica text-lg whitespace-nowrap absolute left-0"
                style={{ color: '#FF6B35', top: '1.5rem', lineHeight: '1.5rem' }}
              >
                Inquiries
              </span>
            </div>
            <img
              src={externalLinkWhite}
              alt="External Link"
              className="w-4 h-4"
            />
          </div>

          {/* Additional contact info for mobile */}
          <div className="mt-8 text-center">
            <p className="font-helvetica text-sm opacity-60">
              Or email us directly at
            </p>
            <a
              href="mailto:info@example.com"
              className="font-helvetica text-base text-white hover:text-accent-orange transition-colors"
            >
              info@example.com
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactMobile
