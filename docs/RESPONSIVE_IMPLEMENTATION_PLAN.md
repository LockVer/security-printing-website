# Responsive Design Implementation Plan

## Overview

本文档描述了项目的响应式设计实施方案，采用**组件变体模式 + 配置驱动**的混合方案，实现低耦合的自适应设计。

---

## Project Structure

### New Directory Structure

```
src/
├── config/
│   └── breakpoints.js                 # 统一断点配置
│
├── hooks/
│   └── useBreakpoint.js               # 断点检测 hook
│
├── components/
│   ├── layout/
│   │   ├── Header/
│   │   │   ├── index.jsx              # 主入口
│   │   │   ├── HeaderDesktop.jsx      # 桌面导航
│   │   │   └── HeaderMobile.jsx       # 移动端汉堡菜单
│   │   ├── Footer.jsx
│   │   └── Layout.jsx
│   │
│   ├── sections/
│   │   ├── HeroSection/
│   │   │   ├── index.jsx              # 主入口，检测断点
│   │   │   ├── HeroDesktop.jsx        # 桌面版
│   │   │   └── HeroMobile.jsx         # 移动版
│   │   │
│   │   ├── SolutionsSection/
│   │   │   ├── index.jsx
│   │   │   ├── SolutionsDesktop.jsx
│   │   │   └── SolutionsMobile.jsx
│   │   │
│   │   ├── PartnersSection/
│   │   │   ├── index.jsx
│   │   │   ├── PartnersDesktop.jsx
│   │   │   └── PartnersMobile.jsx
│   │   │
│   │   ├── NewsSection/
│   │   │   ├── index.jsx
│   │   │   ├── NewsDesktop.jsx
│   │   │   └── NewsMobile.jsx
│   │   │
│   │   ├── ServicesSection/
│   │   │   ├── index.jsx
│   │   │   ├── ServicesDesktop.jsx
│   │   │   └── ServicesMobile.jsx
│   │   │
│   │   └── ContactSection/
│   │       ├── index.jsx
│   │       ├── ContactDesktop.jsx
│   │       └── ContactMobile.jsx
│   │
│   ├── Gallery/
│   │   ├── index.jsx
│   │   ├── GalleryDesktop.jsx         # 5张并排 + 鼠标跟随
│   │   ├── GalleryMobile.jsx          # 单张 + 触摸滑动
│   │   └── GalleryCard.jsx            # 共享卡片组件
│   │
│   └── common/
│       ├── AnimatedButton.jsx         # Tailwind 响应式类
│       ├── StaggeredText.jsx
│       └── ParticleCircle.jsx
```

---

## Breakpoints Configuration

### breakpoints.js

```javascript
// src/config/breakpoints.js

export const BREAKPOINTS = {
  mobile: 768,      // <= 768px
  tablet: 1024,     // 769px - 1024px
  desktop: 1025     // >= 1025px
}

// Tailwind 对应关系
// sm: 640px   - 大手机横屏
// md: 768px   - 平板竖屏（mobile 断点）
// lg: 1024px  - 平板横屏（tablet 断点）
// xl: 1280px  - 桌面
// 2xl: 1536px - 大屏桌面
```

### useBreakpoint Hook

```javascript
// src/hooks/useBreakpoint.js

import { useState, useEffect } from 'react'
import { BREAKPOINTS } from '../config/breakpoints'

export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState('desktop')

  useEffect(() => {
    const checkBreakpoint = () => {
      const width = window.innerWidth
      if (width <= BREAKPOINTS.mobile) {
        setBreakpoint('mobile')
      } else if (width <= BREAKPOINTS.tablet) {
        setBreakpoint('tablet')
      } else {
        setBreakpoint('desktop')
      }
    }

    checkBreakpoint()
    window.addEventListener('resize', checkBreakpoint)
    return () => window.removeEventListener('resize', checkBreakpoint)
  }, [])

  return breakpoint
}

// 辅助 hooks
export const useIsMobile = () => useBreakpoint() === 'mobile'
export const useIsTablet = () => useBreakpoint() === 'tablet'
export const useIsDesktop = () => useBreakpoint() === 'desktop'
```

---

## Implementation Strategy

### Priority Order

1. **Phase 1: Foundation** (基础设施)
   - [x] Create breakpoints config
   - [x] Create useBreakpoint hook
   - [ ] Update build/test setup if needed

2. **Phase 2: Desktop Optimization** (桌面优先)
   - [ ] Header - 桌面版优化
   - [ ] HeroSection - 桌面版优化
   - [ ] SolutionsSection - 桌面版优化
   - [ ] PartnersSection - 桌面版优化
   - [ ] NewsSection - 桌面版优化
   - [ ] ServicesSection - 桌面版优化
   - [ ] ContactSection - 桌面版优化

3. **Phase 3: Mobile Adaptation** (手机适配)
   - [ ] Header - 汉堡菜单实现
   - [ ] HeroSection - 移动版
   - [ ] SolutionsSection/Gallery - 移动版（触摸滑动）
   - [ ] PartnersSection - 移动版
   - [ ] NewsSection - 移动版
   - [ ] ServicesSection - 移动版
   - [ ] ContactSection - 移动版

4. **Phase 4: Tablet Refinement** (平板优化)
   - [ ] 中等屏幕布局调整
   - [ ] 横竖屏适配

---

## Component Implementation Pattern

### Entry Component Pattern

每个 Section 的入口组件负责断点检测和组件选择：

```javascript
// src/components/sections/HeroSection/index.jsx

import React from 'react'
import { useBreakpoint } from '../../../hooks/useBreakpoint'
import HeroDesktop from './HeroDesktop'
import HeroMobile from './HeroMobile'

const HeroSection = () => {
  const breakpoint = useBreakpoint()

  // 平板暂时使用桌面版或移动版
  if (breakpoint === 'mobile') {
    return <HeroMobile />
  }

  return <HeroDesktop />
}

export default HeroSection
```

### Desktop Component

保留原有的桌面设计，必要时优化大屏显示：

```javascript
// src/components/sections/HeroSection/HeroDesktop.jsx

import React from 'react'
// ... 原有 imports

const HeroDesktop = () => {
  // 原有桌面版逻辑
  return (
    <section>
      {/* 桌面版 UI */}
    </section>
  )
}

export default HeroDesktop
```

### Mobile Component

为移动端重新设计 UI 和交互：

```javascript
// src/components/sections/HeroSection/HeroMobile.jsx

import React from 'react'
// ... imports

const HeroMobile = () => {
  return (
    <section>
      {/* 移动端优化的 UI */}
      {/* - 垂直布局 */}
      {/* - 简化动画 */}
      {/* - 触摸友好的交互 */}
    </section>
  )
}

export default HeroMobile
```

---

## Section-Specific Plans

### 1. Header

**Desktop:**
- 保持当前水平导航
- Logo + Navigation + Language Switcher

**Mobile:**
- Logo + 汉堡菜单按钮
- 全屏/侧边抽屉导航
- 平滑的展开/收起动画

### 2. HeroSection

**Desktop:**
- 左右布局：Mission Text | Technology Card
- 固定高度 h-220
- 复杂的 GSAP 动画

**Mobile:**
- 上下堆叠布局
- 自适应高度
- 简化动画
- 技术卡片调整为全宽

### 3. SolutionsSection (Gallery)

**Desktop:**
- 5张图片并排显示
- 鼠标跟随按钮
- 自动轮播 + hover 暂停

**Mobile:**
- 单张大图显示
- 固定的左右导航按钮
- 触摸滑动支持
- 底部指示器

### 4. PartnersSection

**Desktop:**
- 4个 ParticleCircle 横向排列，部分重叠
- 依次弹出动画

**Mobile:**
- 2x2 网格布局 或 垂直堆叠
- 调整圆圈尺寸
- 简化交互

### 5. NewsSection

**Desktop:**
- 新闻卡片网格布局

**Mobile:**
- 单列布局
- 卡片全宽

### 6. ServicesSection

**Desktop:**
- 服务项目网格/列表

**Mobile:**
- 单列折叠式或滚动列表

### 7. ContactSection

**Desktop:**
- 表单 + 联系信息并排

**Mobile:**
- 上下堆叠
- 全宽表单字段

---

## Animation Considerations

### Desktop
- 完整的 GSAP 动画
- 鼠标跟随效果
- 视差滚动
- 复杂的交互动画

### Mobile
- 简化动画（性能考虑）
- 移除鼠标跟随（无鼠标）
- 触摸友好的交互
- 可选：使用 CSS 动画替代复杂 GSAP

### Detection

```javascript
// 在动画 hook 中检测设备
import { useIsMobile } from '../hooks/useBreakpoint'

const useMyAnimation = () => {
  const isMobile = useIsMobile()

  if (isMobile) {
    // 简化动画或跳过
    return { play: () => {}, reverse: () => {} }
  }

  // 完整动画逻辑
}
```

---

## Testing Checklist

### Breakpoints to Test

- [ ] 375px (iPhone SE)
- [ ] 390px (iPhone 12/13/14)
- [ ] 414px (iPhone Plus)
- [ ] 768px (iPad Portrait)
- [ ] 1024px (iPad Landscape)
- [ ] 1280px (Laptop)
- [ ] 1440px (Desktop)
- [ ] 1920px (Full HD)
- [ ] 2560px (2K)

### Functionality Tests

- [ ] 导航菜单开关
- [ ] 画廊滑动
- [ ] 动画性能
- [ ] 触摸交互
- [ ] 表单输入
- [ ] 图片加载

---

## File Naming Convention

- `*Desktop.jsx` - 桌面版组件
- `*Mobile.jsx` - 移动版组件
- `*Tablet.jsx` - 平板版组件（如需要）
- `index.jsx` - 入口组件（断点检测）

---

## Notes

1. **渐进式实施**：先确保桌面版正常工作，再添加移动版
2. **共享逻辑提取**：如果桌面和移动版有共享逻辑，提取到单独文件
3. **平板策略**：初期平板可以使用桌面或移动版，后续再优化
4. **性能监控**：注意组件切换时的性能和闪烁问题

---

## Progress Tracking

| Component | Desktop | Mobile | Tablet | Status |
|-----------|---------|--------|--------|--------|
| Config/Hook | - | - | - | Pending |
| Header | Pending | Pending | - | Not Started |
| HeroSection | Pending | Pending | - | Not Started |
| SolutionsSection | Pending | Pending | - | Not Started |
| PartnersSection | Pending | Pending | - | Not Started |
| NewsSection | Pending | Pending | - | Not Started |
| ServicesSection | Pending | Pending | - | Not Started |
| ContactSection | Pending | Pending | - | Not Started |

---

*Last Updated: 2025-11-20*
