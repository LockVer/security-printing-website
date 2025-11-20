import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import ContactDesktop from './ContactDesktop'
import ContactMobile from './ContactMobile'

/**
 * ContactSection - 响应式联系我们组件
 */
const ContactSection = () => {
  const breakpoint = useBreakpoint()

  if (breakpoint === 'mobile') {
    return <ContactMobile />
  }

  return <ContactDesktop />
}

export default ContactSection
