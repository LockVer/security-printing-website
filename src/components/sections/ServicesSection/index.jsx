import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import ServicesDesktop from './ServicesDesktop'
import ServicesMobile from './ServicesMobile'

/**
 * ServicesSection - 响应式服务组件
 */
const ServicesSection = () => {
  const breakpoint = useBreakpoint()

  if (breakpoint === 'mobile') {
    return <ServicesMobile />
  }

  return <ServicesDesktop />
}

export default ServicesSection
