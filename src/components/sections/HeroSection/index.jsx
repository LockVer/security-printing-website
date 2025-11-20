import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import HeroDesktop from './HeroDesktop'
import HeroMobile from './HeroMobile'

/**
 * HeroSection - 响应式首屏组件
 * 根据断点自动选择桌面版或移动版
 */
const HeroSection = () => {
  const breakpoint = useBreakpoint()

  // 调试信息
  console.log('[HeroSection] Current breakpoint:', breakpoint, 'Window width:', typeof window !== 'undefined' ? window.innerWidth : 'N/A')

  if (breakpoint === 'mobile') {
    console.log('[HeroSection] Rendering HeroMobile')
    return <HeroMobile />
  }

  console.log('[HeroSection] Rendering HeroDesktop')
  return <HeroDesktop />
}

export default HeroSection
