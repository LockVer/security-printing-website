import React from 'react'
import chevronRightBlack from '../../../assets/images/chevron-right-black.svg'
import arrowUpRightWhite from '../../../assets/images/arrow-up-right-white.svg'
import service1 from '../../../assets/images/service-1.png'
import service2 from '../../../assets/images/service-2.png'
import service3 from '../../../assets/images/service-3.png'
import AnimatedButton from '../../common/AnimatedButton'

/**
 * ServicesMobile - 移动版服务
 * 垂直堆叠，简化卡片
 */
const ServicesMobile = () => {
  const services = [
    {
      image: service1,
      title: "Anti-counterfeiting Technology",
      subtitle: "Selection",
      description: "Your Role"
    },
    {
      image: service2,
      title: "Digital Tax Receipt Management System",
      subtitle: "Traceability",
      description: "Full Lifecycle"
    },
    {
      image: service3,
      title: "Anti-counterfeiting Design",
      subtitle: "Aesthetics",
      description: "Cultural Integration"
    }
  ]

  return (
    <section id="services" className="bg-bg-light text-black">
      <div className="px-4 py-12">
        {/* Title and Button */}
        <div className="flex flex-col gap-6 mb-8">
          <h2 className="font-helvetica text-3xl font-normal leading-normal">
            The services we offer
          </h2>

          <AnimatedButton
            icon={chevronRightBlack}
            textColor="black"
            className="bg-white"
          >
            Tech & Design
          </AnimatedButton>
        </div>

        {/* Services Cards */}
        <div className="flex flex-col gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative aspect-[3/2] rounded-lg overflow-hidden cursor-pointer"
            >
              {/* Background Image with Overlay */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                {/* Top Section - Title and Arrow */}
                <div className="flex justify-between items-start">
                  <h3 className="font-helvetica text-lg font-normal leading-tight max-w-[70%]">
                    {service.title}
                  </h3>
                  <img
                    src={arrowUpRightWhite}
                    alt="Arrow Up Right"
                    className="w-5 h-5"
                  />
                </div>

                {/* Bottom Section - Subtitle and Description */}
                <div className="text-right">
                  <h4 className="font-helvetica text-xl font-normal leading-normal">
                    {service.subtitle}
                  </h4>
                  <p className="font-helvetica text-xs leading-normal mt-0.5 opacity-80">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesMobile
