import React, { useRef } from 'react'
import { useSlotMachineFlip, useImageZoom } from '../../../hooks/animations'
import { useBackground } from '../../../contexts/BackgroundContext'
import intaglioTech from '../../../assets/images/intaglio-tech.png'
import techCardBg from '../../../assets/images/tech-card-bg.svg'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'

/**
 * HeroDesktop - 桌面版首屏
 * 左右布局：Mission Text | Technology Card
 */
const HeroDesktop = () => {
  const { show3DBackground } = useBackground()
  const viewMoreWhiteRef = useRef()
  const viewMoreOrangeRef = useRef()
  const intaglioImageRef = useRef()

  const { play, reverse } = useSlotMachineFlip(
    { white: viewMoreWhiteRef, orange: viewMoreOrangeRef },
    { duration: 0.3 }
  )

  const imageZoom = useImageZoom(intaglioImageRef)

  const textColor = show3DBackground ? 'text-white' : 'text-bg-dark'

  return (
    <section className={`transition-colors duration-800 ${textColor}`}>
      {/* Main Content Area */}
      <div className="h-220 flex flex-row items-end px-18 pb-57" style={{ gap: 'max(2rem, 2vw)' }}>
        {/* Mission Text - Left side */}
        <div className="flex-1 flex flex-col gap-4 justify-start items-start">
          <h1
            className={`font-helvetica font-bold leading-tight ${textColor}`}
            style={{ fontSize: 'max(2rem, 3.5vw)', whiteSpace: 'nowrap' }}
          >
            INNOVATIVE SECURITY PRINTING
          </h1>
          <p
            className={`font-helvetica leading-relaxed ${textColor}`}
            style={{ fontSize: 'max(0.875rem, 1.25vw)', maxWidth: '85%' }}
          >
            Safeguarding national tax governance security with innovative anti-counterfeiting technology,
            becoming a trusted strategic partner for governments around the world!
          </p>
        </div>

        {/* Technology Card - Right side */}
        <div
          className="flex-shrink-0 relative"
          style={{
            width: 'max(28.5rem, 28.5vw)',
            height: 'max(11.25rem, 11.25vw)'
          }}
        >
          {/* SVG Background */}
          <img
            src={techCardBg}
            alt="Technology Card Background"
            className="absolute left-0 top-0 w-full h-full z-10"
          />

          {/* View More Button */}
          <div
            className="absolute flex flex-row gap-0.5 justify-start items-center z-20 cursor-pointer"
            style={{
              left: '74.5%',
              top: '75.5%'
            }}
            onMouseEnter={play}
            onMouseLeave={reverse}
          >
            <div className="relative inline-block overflow-hidden" style={{ height: '1em', lineHeight: '1em' }}>
              <span
                ref={viewMoreWhiteRef}
                className="block font-helvetica text-black whitespace-nowrap"
                style={{
                  lineHeight: '1em',
                  fontSize: 'max(1rem, 1vw)'
                }}
              >
                View More
              </span>
              <span
                ref={viewMoreOrangeRef}
                className="block font-helvetica text-black whitespace-nowrap absolute left-0"
                style={{
                  top: '1em',
                  lineHeight: '1em',
                  fontSize: 'max(1rem, 1vw)'
                }}
              >
                View More
              </span>
            </div>
            <div
              className="flex items-center justify-center"
              style={{
                width: 'max(1rem, 1vw)',
                height: 'max(1rem, 1vw)'
              }}
            >
              <img
                src={chevronRightBlack}
                alt="Arrow Right"
                className="w-3/4 h-3/4"
              />
            </div>
          </div>

          {/* Technology Content */}
          <div
            className="absolute flex flex-col justify-start items-start z-30"
            style={{
              left: '2.6%',
              top: '11%',
              width: '72.8%',
              gap: 'max(1.25rem, 1.25vw)'
            }}
          >
            <p
              className="font-helvetica text-black"
              style={{ fontSize: 'max(0.75rem, 0.75vw)' }}
            >
              Lasted Technology
            </p>
            {/* Technology details */}
            <div
              className="w-full flex flex-row justify-start items-start"
              style={{ gap: 'max(1.75rem, 1.75vw)' }}
            >
              {/* Technology Image */}
              <div
                className="flex-shrink-0 overflow-hidden rounded"
                style={{
                  width: '50.6%',
                  height: 'auto',
                  aspectRatio: '42/26'
                }}
                onMouseEnter={imageZoom.play}
                onMouseLeave={imageZoom.reverse}
              >
                <img
                  ref={intaglioImageRef}
                  src={intaglioTech}
                  alt="Intaglio Technology"
                  className="w-full h-full object-cover"
                  style={{ transformOrigin: 'center center' }}
                />
              </div>

              {/* Technology Text */}
              <div
                className="flex flex-col justify-start items-start"
                style={{
                  minWidth: '55%',
                  gap: 'max(0.25rem, 0.25vw)',
                }}
              >
                <h3
                  className="font-helvetica font-normal text-black"
                  style={{ fontSize: 'max(1.5rem, 1.5vw)' }}
                >
                  INTAGLIO
                </h3>
                <p
                  className="font-helvetica font-normal text-black leading-tight"
                  style={{ fontSize: 'max(1rem, 1vw)' }}
                >
                  3D True Color Dynamic Depth Effect
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroDesktop
