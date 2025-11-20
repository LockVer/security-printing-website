import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import HeaderDesktop from './HeaderDesktop'
import HeaderMobile from './HeaderMobile'

/**
 * Header - 响应式头部组件
 * 根据断点自动选择桌面版或移动版
 */
const Header = () => {
  const breakpoint = useBreakpoint()

  // 移动端和平板竖屏使用移动版
  if (breakpoint === 'mobile') {
    return <HeaderMobile />
  }

  // 平板横屏和桌面使用桌面版
  return <HeaderDesktop />
}

export default Header
