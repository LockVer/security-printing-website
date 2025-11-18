# 3D背景滚动显隐动效设计规范

## 📋 基本信息
- **动效位置**: 全局页面背景层
- **触发条件**: 页面滚动位置
- **优先级**: P0 (核心体验)
- **复杂度**: 中等
- **可复用性**: 中 (页面级全局逻辑)
- **技术选择**: GSAP + Intersection Observer + 条件渲染

---

## 📝 动效概览

### 用户观察描述
> "页面顶部到'What can we do'section中间位置显示3D背景。滚动到中间位置后，3D背景淡出消失，同时各section自己的背景淡入。到'Join our team'section时，3D背景直接显示（无过渡）。"

### 动效目的
- **功能目的**: 性能优化 - 在不需要时卸载3D背景节省GPU资源
- **用户体验**: 视觉层次分离 - 不同section有不同的视觉氛围
- **情感传达**: 首屏科技感 + 底部科技感呼应

---

## 🎨 背景显示区域规则

```javascript
// 3D背景显示区域
{
  区域1: {
    范围: "页面顶部 → What can we do section 50%位置",
    显示: "LiquidChrome 3D背景",
    过渡: "无（初始渲染）"
  },
  
  区域2: {
    范围: "What can we do 50% → Join our team 之前",
    显示: "各section自定义背景",
    过渡: "交叉淡化（3D淡出 + 纯色淡入）",
    时长: "0.8s",
    缓动: "power2.inOut"
  },
  
  区域3: {
    范围: "Join our team section",
    显示: "LiquidChrome 3D背景",
    过渡: "无（直接显示）"
  }
}
```

---

## 🔧 全局实现方案

### 实现说明

**为什么不做成Hook？**
- 这是页面级的全局背景控制逻辑
- 依赖特定的section DOM结构
- 需要协调多个区域的显示逻辑
- 直接在Layout组件中实现更清晰

**性能优化策略**：
- ✅ 使用条件渲染卸载3D背景（节省GPU）
- ✅ Intersection Observer监听关键section
- ✅ GSAP控制淡入淡出过渡
- ✅ 避免频繁的DOM操作

---

## 💻 完整实现代码

### 方案1：Layout组件实现（推荐）

```jsx
// components/layout/Layout.jsx
import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import LiquidChrome from '@/components/backgrounds/LiquidChrome';
import './Layout.css';

const Layout = ({ children }) => {
  const backgroundRef = useRef();
  const [show3DBackground, setShow3DBackground] = useState(true); // 初始显示
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  useEffect(() => {
    const whatCanWeDoSection = document.querySelector('[data-section="what-can-we-do"]');
    const joinOurTeamSection = document.querySelector('[data-section="join-our-team"]');
    
    if (!whatCanWeDoSection) return;
    
    // 监听"What can we do" section的中间位置
    const whatCanWeDoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          // entry.isIntersecting: section的50%位置进入视口
          if (entry.isIntersecting && show3DBackground) {
            // 触发淡出动画
            setIsTransitioning(true);
            
            gsap.to(backgroundRef.current, {
              opacity: 0,
              duration: 0.8,
              ease: 'power2.inOut',
              onComplete: () => {
                setShow3DBackground(false); // 卸载3D背景
                setIsTransitioning(false);
              }
            });
          }
        });
      },
      {
        threshold: 0.5, // section 50%位置
        rootMargin: '0px'
      }
    );
    
    whatCanWeDoObserver.observe(whatCanWeDoSection);
    
    // 监听"Join our team" section
    let joinTeamObserver;
    if (joinOurTeamSection) {
      joinTeamObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !show3DBackground) {
              // 直接显示，无过渡动画
              setShow3DBackground(true);
              if (backgroundRef.current) {
                gsap.set(backgroundRef.current, { opacity: 1 });
              }
            } else if (!entry.isIntersecting && show3DBackground && entry.boundingClientRect.top > 0) {
              // 向上滚动离开"Join our team"时，隐藏3D背景
              setShow3DBackground(false);
            }
          });
        },
        {
          threshold: 0.1, // section刚进入视口
          rootMargin: '0px'
        }
      );
      
      joinTeamObserver.observe(joinOurTeamSection);
    }
    
    // 清理
    return () => {
      whatCanWeDoObserver.disconnect();
      if (joinTeamObserver) {
        joinTeamObserver.disconnect();
      }
    };
  }, [show3DBackground]);
  
  return (
    <div className="layout">
      {/* 3D背景层 - 条件渲染 */}
      {show3DBackground && (
        <div 
          ref={backgroundRef} 
          className="background-3d"
          style={{ opacity: 1 }}
        >
          <LiquidChrome />
        </div>
      )}
      
      {/* 内容层 */}
      <div className="content-layer">
        {children}
      </div>
    </div>
  );
};

export default Layout;
```

```css
/* Layout.css */
.layout {
  position: relative;
  min-height: 100vh;
  width: 100%;
}

.background-3d {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  z-index: 0;
  pointer-events: none; /* 不阻挡内容交互 */
}

.content-layer {
  position: relative;
  z-index: 1;
}
```

---

### 方案2：更精确的滚动控制（备选）

如果需要更平滑的渐进式淡出效果：

```jsx
// 渐进式淡出版本
useEffect(() => {
  const whatCanWeDoSection = document.querySelector('[data-section="what-can-we-do"]');
  if (!whatCanWeDoSection || !backgroundRef.current) return;
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        // 根据section可见比例计算背景透明度
        // intersectionRatio: 0 (完全不可见) → 1 (完全可见)
        // 当section滚动到50%可见时开始淡出
        if (entry.intersectionRatio >= 0.5) {
          const fadeProgress = (entry.intersectionRatio - 0.5) * 2; // 0 → 1
          const opacity = 1 - fadeProgress;
          
          gsap.to(backgroundRef.current, {
            opacity: opacity,
            duration: 0.3,
            ease: 'none', // 跟随滚动
            onUpdate: () => {
              // 当完全透明时卸载
              if (opacity <= 0 && show3DBackground) {
                setShow3DBackground(false);
              }
            }
          });
        }
      });
    },
    {
      threshold: [0.5, 0.6, 0.7, 0.8, 0.9, 1], // 多个阈值实现渐进
      rootMargin: '0px'
    }
  );
  
  observer.observe(whatCanWeDoSection);
  
  return () => observer.disconnect();
}, [show3DBackground]);
```

---

## 📐 Section标记规范

为了让Layout组件能够正确识别section，需要在各section上添加`data-section`属性：

```jsx
// pages/HomePage.jsx
const HomePage = () => {
  return (
    <>
      {/* Hero Section - 有3D背景 */}
      <section data-section="hero">
        <HeroSection />
      </section>
      
      {/* What can we do Section - 关键触发点 */}
      <section data-section="what-can-we-do">
        <WhatCanWeDoSection />
      </section>
      
      {/* 中间sections - 各自背景 */}
      <section data-section="solutions">
        <SolutionsSection />
      </section>
      
      <section data-section="partners">
        <PartnersSection />
      </section>
      
      <section data-section="services">
        <ServicesSection />
      </section>
      
      {/* Join our team Section - 重新显示3D背景 */}
      <section data-section="join-our-team">
        <JoinOurTeamSection />
      </section>
      
      <footer>
        <Footer />
      </footer>
    </>
  );
};
```

---

## ⏱️ 时序参数配置

```javascript
// 动画时序配置
const BACKGROUND_TRANSITION_CONFIG = {
  // "What can we do"淡出
  fadeOut: {
    duration: 0.8,        // 业内标准：中等时长过渡
    ease: 'power2.inOut', // 平滑的进出缓动
    trigger: 0.5          // section 50%位置触发
  },
  
  // "Join our team"直接显示
  directShow: {
    duration: 0,          // 无过渡
    opacity: 1,
    trigger: 0.1          // section刚进入视口
  },
  
  // 性能优化
  performance: {
    unmountDelay: 0,      // 淡出后立即卸载
    throttle: 100         // 滚动事件节流（如需要）
  }
};
```

---

## 🎯 业内最佳实践应用

### 1. 过渡时长选择
```
0.8秒 - 中等时长过渡
- 不会太快导致突兀
- 不会太慢导致拖沓
- 符合Material Design和Apple HIG建议
```

### 2. 触发点位置
```
Intersection Observer threshold: 0.5
- section滚动到50%可见时触发
- 用户有充分时间感知变化
- 避免过早或过晚触发的不适感
```

### 3. 缓动函数
```
power2.inOut - 平滑对称缓动
- 开始慢 → 中间快 → 结束慢
- 自然的视觉过渡体验
- GSAP推荐的通用缓动
```

### 4. 性能优化
```
条件渲染 + 淡出后卸载
- 不需要时完全移除DOM
- 释放GPU资源（WebGL渲染）
- 降低内存占用
```

---

## 🏗️ 架构决策

### 为什么是全局实现而非Hook？

**全局实现的优势**：
- ✅ 唯一的背景层，避免重复渲染
- ✅ 集中管理多个section的显示逻辑
- ✅ 性能最优（单一DOM节点）
- ✅ 状态管理清晰（单一状态源）

**如果做成Hook的问题**：
- ❌ 每个section都需要调用Hook
- ❌ 状态同步复杂
- ❌ 可能产生多个背景实例
- ❌ 难以实现跨section的过渡

### 条件渲染 vs Opacity控制

**条件渲染（推荐）**：
```jsx
{show3DBackground && <LiquidChrome />}
```
- ✅ 完全卸载WebGL上下文
- ✅ 释放GPU内存
- ✅ 降低电池消耗
- ⚠️ 重新挂载有短暂初始化时间

**Opacity控制（备选）**：
```jsx
<LiquidChrome style={{ opacity: visible ? 1 : 0 }} />
```
- ✅ 保持动画连续性
- ✅ 无重新初始化开销
- ❌ 持续占用GPU资源
- ❌ 隐藏时仍在后台渲染

**决策**：使用条件渲染
- "Join our team"直接显示，短暂初始化可接受
- 性能节省更重要（长时间滚动中间section）

---

## ✅ 验收标准

### 功能验收
- [ ] 页面顶部到"What can we do"50%显示3D背景
- [ ] 滚动到50%位置时触发淡出动画
- [ ] 淡出完成后3D背景DOM完全卸载
- [ ] "Join our team"进入视口时3D背景直接显示
- [ ] 向上滚动离开"Join our team"时3D背景隐藏

### 视觉验收
- [ ] 淡出动画时长0.8s，流畅自然
- [ ] 3D背景淡出时，section背景同步淡入（交叉淡化）
- [ ] "Join our team"的3D背景无闪烁，直接显示
- [ ] 过渡过程中无视觉跳动或撕裂

### 性能验收
- [ ] 3D背景卸载后GPU占用明显下降
- [ ] 滚动流畅度保持60fps
- [ ] 无内存泄漏（反复滚动测试）
- [ ] Chrome DevTools Performance面板验证

---

## 📝 实现检查清单

### 开发前准备
- [ ] 确认所有section都有`data-section`属性
- [ ] 确认LiquidChrome组件支持卸载和重新挂载
- [ ] 确认各section的背景样式已定义

### 开发中
- [ ] Layout组件正确引入GSAP
- [ ] Intersection Observer配置正确
- [ ] 条件渲染逻辑无误
- [ ] 状态管理（show3DBackground）正确

### 开发后
- [ ] 使用Chrome DevTools验证DOM卸载
- [ ] 测试快速滚动时的行为
- [ ] 测试向上/向下滚动的双向行为
- [ ] 在不同浏览器测试兼容性

---

## 🔍 调试建议

### 可视化调试工具

```jsx
// 开发环境下显示调试信息
{process.env.NODE_ENV === 'development' && (
  <div style={{
    position: 'fixed',
    top: 10,
    right: 10,
    background: 'rgba(0,0,0,0.7)',
    color: 'white',
    padding: '10px',
    zIndex: 9999,
    fontFamily: 'monospace',
    fontSize: '12px'
  }}>
    <div>3D Background: {show3DBackground ? '✅ Mounted' : '❌ Unmounted'}</div>
    <div>Transitioning: {isTransitioning ? '🔄' : '⏸️'}</div>
  </div>
)}
```

### Console日志

```javascript
console.log('[Background Control]', {
  show3DBackground,
  isTransitioning,
  timestamp: Date.now()
});
```

---

**文档版本**: 1.0  
**创建时间**: 2024-11-17  
**实现阶段**: 全局背景控制  
**技术栈**: React + GSAP + Intersection Observer  
**核心原则**: 性能优先、用户体验、业内最佳实践  
