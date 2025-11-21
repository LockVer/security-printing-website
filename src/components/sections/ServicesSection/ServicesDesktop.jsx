import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useImageZoom } from '../../../hooks/animations'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import arrowUpRightWhite from '../../../assets/images/arrow-up-right-white.svg'
import service1 from '../../../assets/images/service-1.png'
import service2 from '../../../assets/images/service-2.png'
import service3 from '../../../assets/images/service-3.png'
import AnimatedButton from '../../common/AnimatedButton'

/**
 * ServicesDesktop - 桌面版服务
 */
const ServicesDesktop = () => {
  const { t } = useTranslation('services')
  const image1Ref = useRef()
  const image2Ref = useRef()
  const image3Ref = useRef()

  const zoom1 = useImageZoom(image1Ref)
  const zoom2 = useImageZoom(image2Ref)
  const zoom3 = useImageZoom(image3Ref)

  // 从翻译文件获取服务数据
  const serviceItems = t('items', { returnObjects: true })

  const services = [
    {
      image: service1,
      title: serviceItems[0].title,
      subtitle: serviceItems[0].subtitle,
      description: serviceItems[0].description
    },
    {
      image: service2,
      title: serviceItems[1].title,
      subtitle: serviceItems[1].subtitle,
      description: serviceItems[1].description
    },
    {
      image: service3,
      title: serviceItems[2].title,
      subtitle: serviceItems[2].subtitle,
      description: serviceItems[2].description
    }
  ]

  return (
    <section id="services" className="bg-bg-light text-black">
      <div className="px-4 sm:px-8 lg:px-20 py-24">
        {/* Content Container */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-16">
          {/* Left Side - Title and Tech & Design Button */}
          <div className="flex flex-col gap-8 lg:gap-9 lg:w-79 lg:shrink-0">
            <h2 className="font-helvetica text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-normal">
              {t('title')}
            </h2>

            {/* Tech & Design Button */}
            <AnimatedButton
              icon={chevronRightBlack}
              textColor="black"
              className="bg-white"
            >
              {t('button')}
            </AnimatedButton>
          </div>

          {/* Right Side - Services Cards */}
          <div className="flex flex-col gap-6 lg:w-210 lg:max-w-210">
            {services.map((service, index) => {
              const imageRef = index === 0 ? image1Ref : index === 1 ? image2Ref : image3Ref
              const zoom = index === 0 ? zoom1 : index === 1 ? zoom2 : zoom3

              return (
                <div
                  key={index}
                  className="relative h-65 rounded-lg overflow-hidden group cursor-pointer"
                  onMouseEnter={zoom.play}
                  onMouseLeave={zoom.reverse}
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0 overflow-hidden rounded-lg">
                    <img
                      ref={imageRef}
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      style={{
                        transformOrigin: 'center center',
                        willChange: 'transform',
                        transform: 'translateZ(0)'
                      }}
                    />
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-9 text-white pointer-events-none">
                    {/* Top Section - Title and Arrow */}
                    <div className="flex justify-between items-start">
                      <h3 className="font-helvetica text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal leading-normal max-w-82">
                        {service.title}
                      </h3>
                      <img
                        src={arrowUpRightWhite}
                        alt="Arrow Up Right"
                        className="w-7 h-7 group-hover:transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                      />
                    </div>

                    {/* Bottom Section - Subtitle and Description */}
                    <div className="text-right">
                      <h4 className="font-helvetica text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-normal leading-normal">
                        {service.subtitle}
                      </h4>
                      <p className="font-helvetica text-base leading-normal mt-1">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesDesktop
