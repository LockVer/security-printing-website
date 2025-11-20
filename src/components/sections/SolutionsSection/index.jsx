import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import SolutionsDesktop from './SolutionsDesktop'
import SolutionsMobile from './SolutionsMobile'

/**
 * SolutionsSection - 响应式解决方案组件
 * 包含画廊功能，桌面和移动端有完全不同的交互方式
 */
const SolutionsSection = () => {
  const breakpoint = useBreakpoint()

  if (breakpoint === 'mobile') {
    return <SolutionsMobile />
  }

  return <SolutionsDesktop />
}

export default SolutionsSection
