# 图片画廊轮播动效设计规范

## 📋 基本信息
- **动效位置**: What can we do section - 图片画廊
- **触发条件**: 自动播放 / 鼠标交互
- **优先级**: P0 (核心功能)
- **复杂度**: 复杂
- **可复用性**: 中（画廊组件可复用）
- **技术选择**: GSAP + React State

---

## 📝 动效概览

### 用户观察描述
> "横向排列的图片画廊，最多显示5张。鼠标移入时出现跟随鼠标的圆形按钮（左半Prev，右半Next），按钮像泡泡一样变大出现，离开时收缩消失。点击切换时，当前图片整体缩小（积压感），然后画廊滚动1张图的距离，动画3-5秒。默认每隔几秒自动滚动，手动点击后重置计时。"

### 动效目的
- **功能目的**: 展示多个案例/作品，提供浏览控制
- **用户体验**: 自动播放 + 手动控制的混合交互
- **情感传达**: 流畅、精致、可控制感

---

## 🎨 交互行为拆解

### 1. 鼠标进入/离开动画

```javascript
{
  // 鼠标进入画廊区域
  mouseEnter: {
    按钮出现: "scale(0) → scale(1)",
    效果: "像泡泡变大",
    时长: "0.3s",
    缓动: "back.out(1.7)" // 弹性缓动
  },
  
  // 鼠标离开画廊区域
  mouseLeave: {
    按钮消失: "scale(1) → scale(0)",
    效果: "像泡泡收缩",
    时长: "0.25s",
    缓动: "power2.in"
  }
}
```

### 2. 按钮跟随鼠标

```javascript
{
  鼠标移动: {
    按钮位置: "跟随鼠标中心",
    显示内容: "鼠标X < 容器宽度50% ? 'Prev' : 'Next'",
    平滑跟随: "GSAP quickTo"
  }
}
```

### 3. 图片切换动画

```javascript
{
  // 点击Prev/Next时
  切换动画: {
    阶段1_缩小: {
      目标: "当前可见的所有图片",
      效果: "scale(1) → scale(0.9)",
      时长: "0.8s",
      缓动: "power2.in",
      描述: "积压缩小效果"
    },
    
    阶段2_滚动: {
      目标: "画廊容器",
      效果: "translateX移动1张图的距离",
      时长: "1.5s",
      缓动: "power3.out",
      与阶段1: "部分重叠（stagger效果）"
    },
    
    阶段3_恢复: {
      目标: "新进入视野的图片",
      效果: "scale(0.9) → scale(1)",
      时长: "0.8s",
      缓动: "power2.out"
    },
    
    总时长: "3-5s"
  }
}
```

### 4. 自动播放

```javascript
{
  自动播放: {
    间隔: "5s", // 可配置
    方向: "Next（向右）",
    循环: "最后一张 → 第一张",
    暂停条件: "无（一直播放）",
    重置条件: "手动点击Prev/Next后重置计时器"
  }
}
```

---

## 🔧 组件实现方案

### 组件结构

```jsx
// components/Gallery/ImageGallery.jsx
import { useRef, useState, useEffect } from 'react';
import { useGalleryNavigation } from '@/hooks/animations';
import './ImageGallery.css';

const ImageGallery = ({ images, autoPlayInterval = 5000 }) => {
  const galleryRef = useRef();
  const buttonRef = useRef();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [buttonType, setButtonType] = useState('next'); // 'prev' | 'next'
  
  // 使用画廊导航Hook
  const {
    slideTo,
    autoPlay,
    resetAutoPlay
  } = useGalleryNavigation(galleryRef, {
    totalImages: images.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval
  });
  
  // 鼠标进入画廊
  const handleMouseEnter = () => {
    setIsHovering(true);
    // 泡泡变大动画
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'back.out(1.7)'
    });
  };
  
  // 鼠标离开画廊
  const handleMouseLeave = () => {
    setIsHovering(false);
    // 泡泡收缩动画
    gsap.to(buttonRef.current, {
      scale: 0,
      duration: 0.25,
      ease: 'power2.in'
    });
  };
  
  // 鼠标移动
  const handleMouseMove = (e) => {
    const rect = galleryRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // 更新鼠标位置
    setMousePosition({ x, y });
    
    // 判断Prev/Next（左右50%分界）
    const isLeftHalf = x < rect.width / 2;
    setButtonType(isLeftHalf ? 'prev' : 'next');
    
    // 按钮跟随鼠标
    gsap.to(buttonRef.current, {
      x: x,
      y: y,
      duration: 0.2,
      ease: 'power2.out'
    });
  };
  
  // 点击切换
  const handleClick = () => {
    if (buttonType === 'prev') {
      slideTo(currentIndex - 1);
    } else {
      slideTo(currentIndex + 1);
    }
    resetAutoPlay(); // 重置自动播放计时器
  };
  
  // 自动播放
  useEffect(() => {
    autoPlay();
  }, []);
  
  return (
    <div 
      className="gallery"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      {/* 画廊容器 */}
      <div ref={galleryRef} className="gallery__track">
        {images.map((image, index) => (
          <div 
            key={index}
            className="gallery__item"
            data-index={index}
          >
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
      
      {/* 跟随鼠标的按钮 */}
      <div 
        ref={buttonRef}
        className={`gallery__button gallery__button--${buttonType}`}
        style={{
          transform: 'scale(0)', // 初始隐藏
          left: 0,
          top: 0
        }}
      >
        {buttonType === 'prev' ? 'Prev' : 'Next'}
      </div>
    </div>
  );
};

export default ImageGallery;
```

```css
/* ImageGallery.css */
.gallery {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  cursor: none; /* 隐藏默认鼠标，用自定义按钮代替 */
  background: #f5f5f5;
}

.gallery__track {
  display: flex;
  gap: 2rem;
  height: 100%;
  will-change: transform;
}

.gallery__item {
  flex-shrink: 0;
  width: calc((100% - 8rem) / 5); /* 显示5张图 */
  height: 100%;
  will-change: transform;
}

.gallery__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

/* 跟随鼠标的按钮 */
.gallery__button {
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #000;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  pointer-events: none; /* 不阻挡点击事件 */
  transform-origin: center;
  z-index: 10;
  user-select: none;
  margin-left: -40px; /* 居中对齐鼠标 */
  margin-top: -40px;
}

.gallery__button--prev {
  /* 可选：添加箭头图标 */
}

.gallery__button--next {
  /* 可选：添加箭头图标 */
}
```

---

## 🎯 核心Hook实现

### useGalleryNavigation Hook

```jsx
// hooks/animations/useGalleryNavigation.js
import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';

/**
 * 图片画廊导航Hook
 * 处理滚动动画、自动播放、循环逻辑
 */
export const useGalleryNavigation = (
  galleryRef, 
  { 
    totalImages, 
    currentIndex, 
    onSlide, 
    autoPlayInterval = 5000 
  }
) => {
  const autoPlayTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  
  // 计算单张图片宽度（包括gap）
  const getItemWidth = useCallback(() => {
    if (!galleryRef.current) return 0;
    const firstItem = galleryRef.current.querySelector('.gallery__item');
    if (!firstItem) return 0;
    
    const itemWidth = firstItem.offsetWidth;
    const gap = parseFloat(getComputedStyle(galleryRef.current).gap) || 0;
    return itemWidth + gap;
  }, []);
  
  // 滑动到指定索引
  const slideTo = useCallback((targetIndex) => {
    if (isAnimatingRef.current) return;
    
    // 循环逻辑
    let newIndex = targetIndex;
    if (targetIndex < 0) {
      newIndex = totalImages - 1; // 跳到最后一张
    } else if (targetIndex >= totalImages) {
      newIndex = 0; // 跳到第一张
    }
    
    isAnimatingRef.current = true;
    
    const itemWidth = getItemWidth();
    const items = galleryRef.current.querySelectorAll('.gallery__item');
    
    // 创建时间线
    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        onSlide(newIndex);
      }
    });
    
    // 阶段1: 当前可见图片缩小（积压效果）
    tl.to(items, {
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.in',
      stagger: 0.05
    });
    
    // 阶段2: 画廊滚动（部分重叠）
    tl.to(galleryRef.current, {
      x: -newIndex * itemWidth,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=0.4'); // 提前0.4s开始，制造重叠效果
    
    // 阶段3: 图片恢复原大小
    tl.to(items, {
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.05
    }, '-=0.6');
    
  }, [totalImages, getItemWidth, onSlide]);
  
  // 重置自动播放计时器
  const resetAutoPlay = useCallback(() => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }
    
    autoPlayTimerRef.current = setInterval(() => {
      slideTo(currentIndex + 1);
    }, autoPlayInterval);
  }, [currentIndex, autoPlayInterval, slideTo]);
  
  // 启动自动播放
  const autoPlay = useCallback(() => {
    resetAutoPlay();
  }, [resetAutoPlay]);
  
  // 清理
  useEffect(() => {
    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, []);
  
  return {
    slideTo,
    autoPlay,
    resetAutoPlay
  };
};
```

---

## 🎨 高级优化

### 优化1: 平滑的鼠标跟随

使用GSAP的`quickTo`实现更高性能的鼠标跟随：

```jsx
// 在组件中
const xTo = useRef();
const yTo = useRef();

useEffect(() => {
  if (buttonRef.current) {
    xTo.current = gsap.quickTo(buttonRef.current, 'x', {
      duration: 0.2,
      ease: 'power2.out'
    });
    yTo.current = gsap.quickTo(buttonRef.current, 'y', {
      duration: 0.2,
      ease: 'power2.out'
    });
  }
}, []);

const handleMouseMove = (e) => {
  const rect = galleryRef.current.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  // 使用quickTo更新位置
  xTo.current(x);
  yTo.current(y);
  
  // 判断Prev/Next
  setButtonType(x < rect.width / 2 ? 'prev' : 'next');
};
```

### 优化2: 无限循环轮播

使用克隆图片实现无缝循环：

```jsx
const ImageGallery = ({ images }) => {
  // 克隆首尾图片实现无缝循环
  const extendedImages = [
    images[images.length - 1], // 克隆最后一张到开头
    ...images,
    images[0] // 克隆第一张到末尾
  ];
  
  // 滚动逻辑需要相应调整
  // 当滚动到克隆图片时，瞬间跳转到真实图片位置
};
```

### 优化3: 响应式图片数量

```css
/* 不同屏幕显示不同数量 */
.gallery__item {
  width: calc((100% - 8rem) / 5); /* 桌面: 5张 */
}

@media (max-width: 1024px) {
  .gallery__item {
    width: calc((100% - 4rem) / 3); /* 平板: 3张 */
  }
}

@media (max-width: 768px) {
  .gallery__item {
    width: calc(100% - 2rem); /* 手机: 1张 */
  }
}
```

---

## 📐 配置参数

```typescript
interface GalleryConfig {
  // 图片数据
  images: Array<{
    src: string;
    alt: string;
  }>;
  
  // 自动播放
  autoPlayInterval?: number;  // 自动播放间隔（毫秒），默认5000
  autoPlay?: boolean;         // 是否启用自动播放，默认true
  
  // 显示数量
  visibleCount?: number;      // 可见图片数量，默认5
  
  // 动画时长
  animationDuration?: {
    shrink?: number;          // 缩小时长，默认0.8
    slide?: number;           // 滚动时长，默认1.5
    expand?: number;          // 恢复时长，默认0.8
  };
  
  // 按钮样式
  buttonStyle?: {
    size?: number;            // 按钮大小，默认80
    background?: string;      // 背景色，默认'#000'
    color?: string;           // 文字色，默认'#fff'
  };
}
```

---

## ✅ 验收标准

### 功能验收
- [ ] 鼠标进入画廊，按钮像泡泡变大出现
- [ ] 鼠标离开画廊，按钮像泡泡收缩消失
- [ ] 按钮跟随鼠标移动
- [ ] 左半区域显示Prev，右半区域显示Next
- [ ] 点击Prev向左滚动1张，点击Next向右滚动1张
- [ ] 切换时有积压缩小效果
- [ ] 自动播放每隔5秒滚动
- [ ] 手动点击后重置自动播放计时器
- [ ] 循环播放（最后→第一张，第一→最后张）

### 视觉验收
- [ ] 按钮出现动画0.3s，有弹性效果
- [ ] 按钮消失动画0.25s
- [ ] 图片缩小到0.9倍，有积压感
- [ ] 画廊滚动流畅，持续1.5s
- [ ] 整体动画3-5秒
- [ ] 按钮样式符合设计（圆形黑底白字）
- [ ] 最多显示5张图片

### 性能验收
- [ ] 60fps流畅动画
- [ ] 鼠标跟随无延迟
- [ ] 快速点击不会动画冲突
- [ ] 自动播放不会内存泄漏

---

## 📝 实现检查清单

### 开发前
- [ ] 确认图片数据结构
- [ ] 确认画廊容器尺寸
- [ ] 确认显示图片数量（5张）
- [ ] 确认自动播放间隔时间

### 开发中
- [ ] 实现鼠标进入/离开的泡泡动画
- [ ] 实现按钮跟随鼠标
- [ ] 实现左右区域判断逻辑
- [ ] 实现三阶段切换动画
- [ ] 实现自动播放逻辑
- [ ] 实现循环逻辑
- [ ] 实现点击重置计时器

### 开发后
- [ ] 测试快速点击
- [ ] 测试边界情况（第一张、最后一张）
- [ ] 测试自动播放 + 手动点击的组合
- [ ] 测试不同图片数量
- [ ] 验证内存是否泄漏

---

## 🔍 常见问题

### Q1: 按钮跟随鼠标有延迟？
**A**: 使用GSAP的`quickTo`优化
```jsx
const xTo = gsap.quickTo(buttonRef.current, 'x', { duration: 0.15 });
const yTo = gsap.quickTo(buttonRef.current, 'y', { duration: 0.15 });
```

### Q2: 快速点击导致动画错乱？
**A**: 使用`isAnimating`标志位阻止重复触发
```jsx
if (isAnimatingRef.current) return;
```

### Q3: 自动播放和手动点击冲突？
**A**: 每次手动点击后重置计时器
```jsx
const handleClick = () => {
  slideTo(nextIndex);
  resetAutoPlay(); // 重置
};
```

### Q4: 循环时出现闪烁？
**A**: 考虑使用无限循环方案（克隆首尾图片）

---

## 🎯 最佳实践

### 1. 性能优化
```css
.gallery__track,
.gallery__item {
  will-change: transform; /* 提示浏览器优化 */
}
```

### 2. 可访问性
```jsx
<div 
  className="gallery"
  role="region"
  aria-label="Image gallery"
  aria-live="polite"
>
  <button 
    onClick={handlePrev}
    aria-label="Previous image"
  >
    Prev
  </button>
</div>
```

### 3. 响应式设计
```jsx
const visibleCount = useResponsiveValue({
  base: 1,    // 手机
  md: 3,      // 平板
  lg: 5       // 桌面
});
```

---

**文档版本**: 1.0  
**创建时间**: 2024-11-17  
**实现阶段**: 桌面端基础实现  
**技术栈**: React + GSAP  
**核心原则**: 流畅交互、自动播放、用户可控  
