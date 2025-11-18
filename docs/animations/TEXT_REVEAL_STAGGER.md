# 图片描述文字动态贴上动效设计规范

## 📋 基本信息
- **动效位置**: What can we do section - 图片下方的描述文字
- **触发条件**: 图片切换时
- **优先级**: P1 (重要体验)
- **复杂度**: 中等
- **可复用性**: 高（可用于任何图文展示场景）
- **技术选择**: GSAP

---

## 📝 动效概览

### 用户观察描述
> "图片下方有标题和内容描述。图片切换时，标题从左往右横向滑入（约1秒），然后内容从下往上逐行连贯贴上（约3秒）。移动过程中有快速移动的视觉残留效果（类似拖影），无明显透明度和缩放变化。"

### 动效目的
- **功能目的**: 配合图片切换，渐进式展示文字信息
- **用户体验**: 建立视觉层次，避免信息一次性出现
- **情感传达**: 动态感、专业感、流畅的信息展现

---

## 🎨 交互行为拆解

### 动画时序流程

```javascript
{
  图片切换触发: {
    
    // 阶段1: 标题横向滑入
    标题动画: {
      效果: "从左往右滑入",
      起始位置: "translateX(-100%)",
      结束位置: "translateX(0)",
      时长: "1s",
      缓动: "power3.out",
      拖影效果: "快速移动的视觉残留"
    },
    
    // 阶段2: 内容逐行贴上（标题完成后开始）
    内容动画: {
      效果: "从下往上逐行贴上",
      起始位置: "translateY(100%)",
      结束位置: "translateY(0)",
      时长: "3s",
      缓动: "power2.out",
      交错: "连贯（上一行贴上立即开始下一行）",
      拖影效果: "快速移动的视觉残留"
    }
  }
}
```

### 视觉拖影效果实现

```javascript
{
  拖影技术: {
    方法: "motion blur模拟 或 SVG filter",
    原理: "快速移动时保留运动轨迹",
    实现: "GSAP MotionPathPlugin 或 CSS filter: blur()",
    效果: "视觉残留感，增强速度感"
  }
}
```

---

## 🔧 可复用动画Hook设计

### Hook定义

```jsx
// hooks/animations/useTextReveal.js
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * 文字揭示动画Hook
 * 标题横向滑入 + 内容逐行贴上
 * 
 * @param {RefObject} titleRef - 标题元素引用
 * @param {RefObject} contentRef - 内容容器引用
 * @param {object} config - 配置对象
 * @returns {object} 动画控制函数
 */
export const useTextReveal = (titleRef, contentRef, config = {}) => {
  const timelineRef = useRef();
  
  const defaults = {
    // 标题配置
    titleDuration: 1,
    titleEase: 'power3.out',
    
    // 内容配置
    contentDuration: 3,
    contentEase: 'power2.out',
    contentStagger: 'auto', // 自动计算间隔
    
    // 拖影效果
    motionBlur: true,
    blurAmount: 8
  };
  
  const settings = { ...defaults, ...config };
  
  // 播放动画
  const play = () => {
    if (!titleRef.current || !contentRef.current) return;
    
    // 获取内容的所有行（假设每个段落是一行）
    const contentLines = contentRef.current.children;
    
    // 创建时间线
    const tl = gsap.timeline();
    
    // 阶段1: 标题从左往右滑入
    tl.fromTo(titleRef.current, 
      {
        x: '-100%',
        filter: settings.motionBlur ? `blur(${settings.blurAmount}px)` : 'none'
      },
      {
        x: 0,
        filter: 'blur(0px)',
        duration: settings.titleDuration,
        ease: settings.titleEase
      }
    );
    
    // 阶段2: 内容逐行从下往上贴上
    tl.fromTo(contentLines,
      {
        y: '100%',
        filter: settings.motionBlur ? `blur(${settings.blurAmount}px)` : 'none'
      },
      {
        y: 0,
        filter: 'blur(0px)',
        duration: settings.contentDuration,
        ease: settings.contentEase,
        stagger: {
          amount: settings.contentDuration, // 总时长内均匀分布
          ease: 'none' // 连贯的节奏
        }
      },
      '-=0.2' // 与标题稍微重叠，更流畅
    );
    
    timelineRef.current = tl;
  };
  
  // 重置动画
  const reset = () => {
    if (!titleRef.current || !contentRef.current) return;
    
    gsap.set(titleRef.current, { x: '-100%', filter: 'none' });
    gsap.set(contentRef.current.children, { y: '100%', filter: 'none' });
  };
  
  // 销毁动画
  const kill = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
  };
  
  // 清理
  useEffect(() => {
    return () => {
      kill();
    };
  }, []);
  
  return {
    play,
    reset,
    kill
  };
};
```

---

## 💻 完整组件实现

### 组件代码

```jsx
// components/WhatCanWeDo/ImageDescriptionCard.jsx
import { useRef, useEffect } from 'react';
import { useTextReveal } from '@/hooks/animations';
import './ImageDescriptionCard.css';

const ImageDescriptionCard = ({ 
  image, 
  title, 
  description,
  isActive // 当前图片是否激活（用于触发动画）
}) => {
  const titleRef = useRef();
  const contentRef = useRef();
  
  // 使用文字揭示动画Hook
  const { play, reset } = useTextReveal(titleRef, contentRef, {
    titleDuration: 1,
    contentDuration: 3,
    motionBlur: true,
    blurAmount: 8
  });
  
  // 当图片切换到此卡片时，触发动画
  useEffect(() => {
    if (isActive) {
      reset(); // 先重置
      setTimeout(() => play(), 50); // 短暂延迟后播放
    }
  }, [isActive]);
  
  return (
    <div className="image-description-card">
      {/* 图片区域 */}
      <div className="image-description-card__image">
        <img src={image} alt={title} />
      </div>
      
      {/* 文字描述区域 */}
      <div className="image-description-card__text">
        {/* 标题 - 横向滑入 */}
        <h3 
          ref={titleRef}
          className="image-description-card__title"
        >
          {title}
        </h3>
        
        {/* 内容 - 逐行贴上 */}
        <div 
          ref={contentRef}
          className="image-description-card__content"
        >
          {/* 将描述文本按行分割 */}
          {description.split('\n').map((line, index) => (
            <p key={index} className="image-description-card__line">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageDescriptionCard;
```

```css
/* ImageDescriptionCard.css */
.image-description-card {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.image-description-card__image {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 8px;
}

.image-description-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 文字区域 */
.image-description-card__text {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* 标题 */
.image-description-card__title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #333;
  margin: 0;
  overflow: hidden; /* 裁剪滑入效果 */
  position: relative;
}

/* 内容容器 */
.image-description-card__content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  overflow: hidden; /* 裁剪贴上效果 */
}

/* 内容行 */
.image-description-card__line {
  font-size: 1rem;
  line-height: 1.6;
  color: #666;
  margin: 0;
  position: relative;
}
```

---

## 🎨 高级实现：运动模糊优化

### 方案1: CSS filter模拟拖影

```jsx
// 在动画中添加模糊效果
tl.fromTo(titleRef.current, 
  {
    x: '-100%',
    filter: 'blur(8px)' // 起始模糊
  },
  {
    x: 0,
    filter: 'blur(0px)', // 结束清晰
    duration: 1,
    ease: 'power3.out'
  }
);
```

### 方案2: SVG Motion Blur Filter（更真实）

```jsx
// 添加SVG滤镜到文档
const addMotionBlurFilter = () => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.position = 'absolute';
  svg.style.width = '0';
  svg.style.height = '0';
  
  svg.innerHTML = `
    <defs>
      <filter id="motion-blur">
        <feGaussianBlur in="SourceGraphic" stdDeviation="8,0" />
      </filter>
    </defs>
  `;
  
  document.body.appendChild(svg);
};

// 在动画中应用SVG滤镜
tl.fromTo(titleRef.current, 
  {
    x: '-100%',
    filter: 'url(#motion-blur)'
  },
  {
    x: 0,
    filter: 'none',
    duration: 1,
    ease: 'power3.out'
  }
);
```

### 方案3: GSAP MotionPathPlugin（最佳性能）

```jsx
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

// 使用GSAP的运动模糊插件
tl.fromTo(titleRef.current, 
  {
    x: '-100%'
  },
  {
    x: 0,
    duration: 1,
    ease: 'power3.out',
    motionPath: {
      path: 'M0,0 L100,0',
      autoRotate: false
    }
  }
);
```

---

## 🎯 配置参数

```typescript
interface TextRevealConfig {
  // 标题配置
  titleDuration?: number;      // 标题动画时长，默认1s
  titleEase?: string;          // 标题缓动函数，默认'power3.out'
  titleDelay?: number;         // 标题延迟，默认0
  
  // 内容配置
  contentDuration?: number;    // 内容总时长，默认3s
  contentEase?: string;        // 内容缓动函数，默认'power2.out'
  contentStagger?: number | string; // 行间隔，默认'auto'
  
  // 拖影效果
  motionBlur?: boolean;        // 是否启用拖影，默认true
  blurAmount?: number;         // 模糊程度，默认8px
  
  // 时序控制
  overlap?: number;            // 标题和内容重叠时间，默认0.2s
}
```

---

## 📐 使用场景示例

### 场景1: 在图片画廊中使用

```jsx
// components/Gallery/GalleryWithDescription.jsx
import { useState } from 'react';
import ImageDescriptionCard from './ImageDescriptionCard';

const GalleryWithDescription = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handleSlide = (newIndex) => {
    setActiveIndex(newIndex);
  };
  
  return (
    <div className="gallery-with-description">
      {/* 图片轮播 */}
      <ImageCarousel 
        images={items}
        onSlide={handleSlide}
      />
      
      {/* 描述文字（跟随图片切换动画） */}
      <ImageDescriptionCard
        image={items[activeIndex].image}
        title={items[activeIndex].title}
        description={items[activeIndex].description}
        isActive={true} // 每次activeIndex变化时触发动画
        key={activeIndex} // 强制重新渲染
      />
    </div>
  );
};
```

### 场景2: 在产品展示中使用

```jsx
// components/ProductShowcase/ProductShowcase.jsx
const ProductShowcase = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  
  return (
    <div className="product-showcase">
      <ImageDescriptionCard
        image={selectedProduct.image}
        title={selectedProduct.name}
        description={selectedProduct.features.join('\n')}
        isActive={true}
        key={selectedProduct.id}
      />
    </div>
  );
};
```

### 场景3: 分段描述（多段落）

```jsx
// 自动分段处理
const description = `
Creating memorable experiences
by blending virtual and real.

Using interactive digital installations, we design experiences 
that leave lasting impressions. Leveraging cutting-edge technology, 
we help express your brand's unique world.
`;

// 按空行分段
const paragraphs = description.split('\n\n').filter(p => p.trim());

<div ref={contentRef} className="content">
  {paragraphs.map((para, index) => (
    <div key={index} className="content__paragraph">
      {para.split('\n').map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  ))}
</div>
```

---

## ✅ 验收标准

### 功能验收
- [ ] 图片切换时触发文字动画
- [ ] 标题从左往右横向滑入
- [ ] 标题动画时长约1秒
- [ ] 内容从下往上逐行贴上
- [ ] 内容动画总时长约3秒
- [ ] 内容逐行连贯出现（无明显停顿）
- [ ] 标题完成后内容开始（或稍有重叠）

### 视觉验收
- [ ] 移动过程中有视觉拖影效果
- [ ] 无明显透明度变化
- [ ] 无缩放效果
- [ ] 动画流畅自然（60fps）
- [ ] 快速切换图片时动画正确重置

### 性能验收
- [ ] 动画不阻塞主线程
- [ ] 快速切换无卡顿
- [ ] 内存占用合理
- [ ] 多个元素同时动画无性能问题

---

## 📝 实现检查清单

### 开发前
- [ ] 确认文字内容结构（标题 + 多行内容）
- [ ] 确认容器需要overflow: hidden
- [ ] 确认是否需要拖影效果
- [ ] 确认动画触发时机（图片切换）

### 开发中
- [ ] Hook正确处理标题和内容引用
- [ ] 使用GSAP Timeline组织动画
- [ ] 使用stagger实现逐行效果
- [ ] 添加motion blur或filter效果
- [ ] 正确处理动画重置

### 开发后
- [ ] 测试快速切换图片
- [ ] 测试不同长度的文字内容
- [ ] 测试不同行数的内容
- [ ] 验证拖影效果是否明显
- [ ] 检查内存泄漏

---

## 🔍 常见问题

### Q1: 拖影效果不明显？
**A**: 增加模糊量或使用SVG filter
```jsx
// 增加模糊
filter: 'blur(12px)'

// 或使用方向性模糊
filter: 'url(#motion-blur-horizontal)'
```

### Q2: 逐行动画不连贯？
**A**: 调整stagger配置
```jsx
stagger: {
  amount: 3, // 总时长
  ease: 'none', // 线性分布
  from: 'start' // 从第一个开始
}
```

### Q3: 快速切换时动画冲突？
**A**: 使用key强制重新渲染
```jsx
<ImageDescriptionCard
  key={activeIndex} // 每次切换都重新创建
  isActive={true}
/>
```

### Q4: 文字被裁剪？
**A**: 确保容器有overflow: hidden
```css
.text-container {
  overflow: hidden;
  position: relative;
}
```

---

## 🎯 最佳实践

### 1. 性能优化

```jsx
// 使用will-change提示浏览器
.image-description-card__title,
.image-description-card__line {
  will-change: transform, filter;
}

// 动画完成后移除will-change
tl.to(element, {
  x: 0,
  onComplete: () => {
    element.style.willChange = 'auto';
  }
});
```

### 2. 响应式处理

```css
/* 移动端缩短动画时长 */
@media (max-width: 768px) {
  /* 在配置中调整 */
}
```

```jsx
const isMobile = window.innerWidth < 768;
const config = {
  titleDuration: isMobile ? 0.6 : 1,
  contentDuration: isMobile ? 2 : 3
};
```

### 3. 可访问性

```jsx
// 减弱动画（尊重用户偏好）
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion) {
  // 禁用动画或使用更简单的淡入
  gsap.set([titleRef.current, contentRef.current.children], {
    opacity: 0
  });
  gsap.to([titleRef.current, contentRef.current.children], {
    opacity: 1,
    duration: 0.3
  });
}
```

### 4. 调试工具

```jsx
// 开发环境显示时间线控制
if (process.env.NODE_ENV === 'development') {
  // 使用GSAP DevTools
  GSDevTools.create({
    animation: timelineRef.current
  });
}
```

---

## 📚 参考资源

- [GSAP Stagger](https://greensock.com/docs/v3/Staggers)
- [GSAP Timeline](https://greensock.com/docs/v3/GSAP/Timeline)
- [CSS Motion Blur](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/blur)
- [SVG Filters](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/filter)

---

**文档版本**: 1.0  
**创建时间**: 2024-11-17  
**实现阶段**: 桌面端基础实现  
**技术栈**: React + GSAP  
**核心原则**: 流畅动画、视觉层次、拖影效果  
