import React, { useRef } from 'react'
import { useSlotMachineFlip, useImageZoom } from '../../../hooks/animations'
import { useBackground } from '../../../contexts/BackgroundContext'
import intaglioTech from '../../../assets/images/intaglio-tech.png'
import techCardBg from '../../../assets/images/tech-card-bg.svg'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'

/**
 * HeroMobile - 移动版首屏
 * 上下堆叠布局，自适应高度
 */
const HeroMobile = () => {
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
      {/* Main Content Area - 垂直布局 */}
      <div className="min-h-screen flex flex-col justify-end px-4 pb-8 pt-24 gap-8">
        {/* Mission Text */}
        <div className="flex flex-col gap-4">
          <h1 className={`font-helvetica font-bold text-3xl leading-tight ${textColor}`}>
            INNOVATIVE SECURITY PRINTING
          </h1>
          <p className={`font-helvetica text-base leading-relaxed ${textColor}`}>
            Safeguarding national tax governance security with innovative anti-counterfeiting technology,
            becoming a trusted strategic partner for governments around the world!
          </p>
        </div>

        {/* Technology Card - 全宽 */}
        <div className="w-full relative" style={{ paddingBottom: '40%' }}>
          {/* SVG Background */}
          <img
            src={techCardBg}
            alt="Technology Card Background"
            className="absolute inset-0 w-full h-full object-contain z-10"
          />

          {/* View More Button */}
          <div
            className="absolute right-4 bottom-4 flex flex-row gap-0.5 justify-start items-center z-20 cursor-pointer"
            onMouseEnter={play}
            onMouseLeave={reverse}
          >
            <div className="relative inline-block overflow-hidden" style={{ height: '1em', lineHeight: '1em' }}>
              <span
                ref={viewMoreWhiteRef}
                className="block font-helvetica text-sm text-black whitespace-nowrap"
                style={{ lineHeight: '1em' }}
              >
                View More
              </span>
              <span
                ref={viewMoreOrangeRef}
                className="block font-helvetica text-sm text-black whitespace-nowrap absolute left-0"
                style={{ top: '1em', lineHeight: '1em' }}
              >
                View More
              </span>
            </div>
            <div className="w-3 h-3 flex items-center justify-center">
              <img
                src={chevronRightBlack}
                alt="Arrow Right"
                className="w-2 h-2"
              />
            </div>
          </div>

          {/* Technology Content */}
          <div className="absolute left-3 top-4 right-3 flex flex-col gap-3 z-30">
            <p className="font-helvetica text-xs text-black">
              Lasted Technology
            </p>
            {/* Technology details - 移动端横向排列 */}
            <div className="flex flex-row gap-3 items-start">
              {/* Technology Image */}
              <div
                className="w-24 h-16 flex-shrink-0 overflow-hidden rounded"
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
              <div className="flex flex-col gap-1">
                <h3 className="font-helvetica font-normal text-lg text-black">
                  INTAGLIO
                </h3>
                <p className="font-helvetica font-normal text-xs text-black leading-tight">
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

export default HeroMobile
