import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import PartnersDesktop from './PartnersDesktop'
import PartnersMobile from './PartnersMobile'

/**
 * PartnersSection - 响应式合作伙伴组件
 */
const PartnersSection = () => {
  const breakpoint = useBreakpoint()

  if (breakpoint === 'mobile') {
    return <PartnersMobile />
  }

  return <PartnersDesktop />
}

export default PartnersSection
