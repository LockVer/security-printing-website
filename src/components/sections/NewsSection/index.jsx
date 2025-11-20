import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import NewsDesktop from './NewsDesktop'
import NewsMobile from './NewsMobile'

/**
 * NewsSection - 响应式新闻组件
 */
const NewsSection = () => {
  const breakpoint = useBreakpoint()

  if (breakpoint === 'mobile') {
    return <NewsMobile />
  }

  return <NewsDesktop />
}

export default NewsSection
