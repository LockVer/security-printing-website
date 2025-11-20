/**
 * Breakpoints Configuration
 *
 * 统一管理项目的响应式断点配置
 * 与 Tailwind CSS 断点保持一致
 */

export const BREAKPOINTS = {
  // 断点值（px）
  mobile: 768,      // <= 768px  (md breakpoint)
  tablet: 1024,     // 769px - 1024px  (lg breakpoint)
  desktop: 1025     // >= 1025px
}

// Tailwind 断点对应关系
// sm: 640px   - 大手机横屏
// md: 768px   - 平板竖屏（mobile 上限）
// lg: 1024px  - 平板横屏（tablet 上限）
// xl: 1280px  - 桌面
// 2xl: 1536px - 大屏桌面

// 媒体查询字符串（用于 CSS-in-JS 或 window.matchMedia）
export const MEDIA_QUERIES = {
  mobile: `(max-width: ${BREAKPOINTS.mobile}px)`,
  tablet: `(min-width: ${BREAKPOINTS.mobile + 1}px) and (max-width: ${BREAKPOINTS.tablet}px)`,
  desktop: `(min-width: ${BREAKPOINTS.desktop}px)`,

  // 便捷查询
  mobileAndTablet: `(max-width: ${BREAKPOINTS.tablet}px)`,
  tabletAndDesktop: `(min-width: ${BREAKPOINTS.mobile + 1}px)`
}

export default BREAKPOINTS
