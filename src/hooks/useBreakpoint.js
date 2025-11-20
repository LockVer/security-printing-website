import { useState, useEffect, useCallback } from 'react'
import { BREAKPOINTS } from '../config/breakpoints'

/**
 * useBreakpoint - 检测当前屏幕断点
 *
 * @returns {'mobile' | 'tablet' | 'desktop'} 当前断点
 *
 * @example
 * const breakpoint = useBreakpoint()
 * if (breakpoint === 'mobile') {
 *   // 移动端逻辑
 * }
 */
export const useBreakpoint = () => {
  const getBreakpoint = useCallback(() => {
    if (typeof window === 'undefined') return 'desktop'

    const width = window.innerWidth
    if (width <= BREAKPOINTS.mobile) {
      return 'mobile'
    } else if (width <= BREAKPOINTS.tablet) {
      return 'tablet'
    }
    return 'desktop'
  }, [])

  const [breakpoint, setBreakpoint] = useState(() => getBreakpoint())

  useEffect(() => {
    const handleResize = () => {
      const newBreakpoint = getBreakpoint()
      setBreakpoint(prev => prev !== newBreakpoint ? newBreakpoint : prev)
    }

    // 使用 ResizeObserver 或 matchMedia 可能更高效
    // 但 resize 事件更简单且兼容性好
    window.addEventListener('resize', handleResize)

    // 初始检测
    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [getBreakpoint])

  return breakpoint
}

/**
 * useIsMobile - 检测是否为移动端
 * @returns {boolean}
 */
export const useIsMobile = () => {
  return useBreakpoint() === 'mobile'
}

/**
 * useIsTablet - 检测是否为平板
 * @returns {boolean}
 */
export const useIsTablet = () => {
  return useBreakpoint() === 'tablet'
}

/**
 * useIsDesktop - 检测是否为桌面端
 * @returns {boolean}
 */
export const useIsDesktop = () => {
  return useBreakpoint() === 'desktop'
}

/**
 * useMediaQuery - 自定义媒体查询
 *
 * @param {string} query - CSS 媒体查询字符串
 * @returns {boolean}
 *
 * @example
 * const isLargeScreen = useMediaQuery('(min-width: 1440px)')
 */
export const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mediaQuery = window.matchMedia(query)

    const handleChange = (event) => {
      setMatches(event.matches)
    }

    // 现代浏览器使用 addEventListener
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    } else {
      // 旧浏览器兼容
      mediaQuery.addListener(handleChange)
      return () => mediaQuery.removeListener(handleChange)
    }
  }, [query])

  return matches
}

export default useBreakpoint
