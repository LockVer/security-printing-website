# 图片悬停放大动效设计规范

## 📋 基本信息
- **动效位置**: 卡片图片、缩略图
- **触发条件**: 鼠标悬停
- **优先级**: P1 (重要体验)
- **复杂度**: 简单
- **可复用性**: 高（可用于所有卡片图片场景）
- **技术选择**: GSAP

---

## 📝 动效概览

### 用户观察描述
> "鼠标移动到图片上时，图片在当前容器中放大，有拉近距离的感觉。容器大小不变，超出部分被裁剪。鼠标离开后图片平滑缩回原大小。"

### 动效目的
- **功能目的**: 提供视觉反馈，增强可点击感
- **用户体验**: 拉近距离感，吸引用户关注细节
- **情感传达**: 互动感、精致感

### 时序控制
```javascript
{
  // 悬停进入
  mouseEnter: {
    缩放: "scale(1) → scale(1.2)",
    时长: "0.4s",
    缓动: "power2.out"
  },
  
  // 鼠标离开
  mouseLeave: {
    缩放: "scale(1.2) → scale(1)",
    时长: "0.4s",
    缓动: "power2.out"
  }
}
```

---

## 🔧 可复用动画Hook设计

### Hook定义

```jsx
// src/hooks/animations/useImageZoom.js
import { useEffect } from 'react';
import gsap from 'gsap';

/**
 * 图片悬停放大动画Hook
 * 鼠标悬停时图片放大，容器裁剪超出部分
 * 
 * @param {RefObject} imageRef - 图片元素引用
 * @param {string|object} config - 预设名称或配置对象
 * @returns {object} 动画控制函数
 * 
 * @example
 * // 使用默认配置
 * const { play, reverse } = useImageZoom(imageRef);
 * 
 * // 自定义配置
 * const { play, reverse } = useImageZoom(imageRef, {
 *   scale: 1.15,
 *   duration: 0.5
 * });
 */
export const useImageZoom = (imageRef, config = 'default') => {
  // 预设配置
  const PRESETS = {
    default: {
      scale: 1.2,           // 放大倍数
      duration: 0.4,        // 动画时长
      ease: 'power2.out'    // 缓动函数
    },
    subtle: {
      scale: 1.1,           // 轻微放大
      duration: 0.3,
      ease: 'power2.out'
    },
    strong: {
      scale: 1.3,           // 强烈放大
      duration: 0.5,
      ease: 'power3.out'
    }
  };
  
  // 合并配置
  const settings = typeof config === 'string'
    ? PRESETS[config]
    : { ...PRESETS.default, ...config };
  
  // 播放动画（悬停进入）
  const play = () => {
    if (!imageRef.current) return;
    
    gsap.to(imageRef.current, {
      scale: settings.scale,
      duration: settings.duration,
      ease: settings.ease
    });
  };
  
  // 反向恢复（鼠标离开）
  const reverse = () => {
    if (!imageRef.current) return;
    
    gsap.to(imageRef.current, {
      scale: 1,
      duration: settings.duration,
      ease: settings.ease
    });
  };
  
  // 立即重置
  const reset = () => {
    if (!imageRef.current) return;
    gsap.set(imageRef.current, { scale: 1 });
  };
  
  return {
    play,
    reverse,
    reset
  };
};
```

### 配置参数

```typescript
interface ImageZoomConfig {
  // 基础参数
  scale?: number;          // 放大倍数，默认1.2
  duration?: number;       // 动画时长（秒），默认0.4
  ease?: string;          // 缓动函数，默认'power2.out'
  
  // 预设
  preset?: 'default' | 'subtle' | 'strong'; // 使用预设配置
}

// 预设配置
const PRESETS = {
  default: { scale: 1.2, duration: 0.4 },  // 标准放大
  subtle: { scale: 1.1, duration: 0.3 },   // 轻微放大
  strong: { scale: 1.3, duration: 0.5 }    // 强烈放大
};
```

---

## 💻 使用示例

### 示例1：在新闻卡片中使用

```jsx
// components/NewsCard/NewsCard.jsx
import { useRef } from 'react';
import { useImageZoom } from '@/hooks/animations';
import './NewsCard.css';

const NewsCard = ({ image, title, date, description }) => {
  const imageRef = useRef();
  
  // 使用图片放大Hook
  const { play, reverse } = useImageZoom(imageRef, {
    scale: 1.2,
    duration: 0.4
  });
  
  return (
    <article className="news-card">
      {/* 图片容器 - 必须设置overflow: hidden */}
      <div 
        className="news-card__image-container"
        onMouseEnter={play}
        onMouseLeave={reverse}
      >
        <img 
          ref={imageRef}
          src={image}
          alt={title}
          className="news-card__image"
        />
      </div>
      
      <div className="news-card__content">
        <time className="news-card__date">{date}</time>
        <h3 className="news-card__title">{title}</h3>
        <p className="news-card__description">{description}</p>
      </div>
    </article>
  );
};

export default NewsCard;
```

```css
/* NewsCard.css */
.news-card {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 图片容器 - 关键：overflow: hidden */
.news-card__image-container {
  position: relative;
  width: 100%;
  height: 240px;
  overflow: hidden; /* 裁剪超出部分 */
  background: #f0f0f0;
}

/* 图片 - 关键：transform-origin居中 */
.news-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: center center; /* 从中心放大 */
  display: block;
}

.news-card__content {
  padding: 1.5rem;
}

.news-card__date {
  display: block;
  font-size: 0.875rem;
  color: #666;
  margin-bottom: 0.5rem;
}

.news-card__title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #333;
}

.news-card__description {
  font-size: 0.875rem;
  color: #666;
  line-height: 1.6;
}
```

---

### 示例2：在产品卡片中使用

```jsx
// components/ProductCard/ProductCard.jsx
import { useRef } from 'react';
import { useImageZoom } from '@/hooks/animations';
import './ProductCard.css';

const ProductCard = ({ image, name, category, price }) => {
  const imageRef = useRef();
  
  // 使用轻微放大预设
  const { play, reverse } = useImageZoom(imageRef, 'subtle');
  
  return (
    <div className="product-card">
      <div 
        className="product-card__image-wrapper"
        onMouseEnter={play}
        onMouseLeave={reverse}
      >
        <img 
          ref={imageRef}
          src={image}
          alt={name}
          className="product-card__image"
        />
      </div>
      
      <div className="product-card__info">
        <span className="product-card__category">{category}</span>
        <h4 className="product-card__name">{name}</h4>
        <p className="product-card__price">{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
```

```css
/* ProductCard.css */
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  transition: box-shadow 0.3s ease;
}

.product-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.product-card__image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1; /* 正方形容器 */
  overflow: hidden;
  background: #fafafa;
}

.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: center;
}

.product-card__info {
  padding: 1rem;
}

.product-card__category {
  font-size: 0.75rem;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.product-card__name {
  font-size: 1rem;
  font-weight: 600;
  margin: 0.5rem 0;
  color: #333;
}

.product-card__price {
  font-size: 1.125rem;
  font-weight: 700;
  color: #FF6B35;
}
```

---

### 示例3：在画廊/相册中使用

```jsx
// components/Gallery/GalleryItem.jsx
import { useRef } from 'react';
import { useImageZoom } from '@/hooks/animations';
import './GalleryItem.css';

const GalleryItem = ({ image, title, onClick }) => {
  const imageRef = useRef();
  
  // 使用强烈放大效果
  const { play, reverse } = useImageZoom(imageRef, 'strong');
  
  return (
    <button 
      className="gallery-item"
      onClick={onClick}
      onMouseEnter={play}
      onMouseLeave={reverse}
    >
      <div className="gallery-item__image-container">
        <img 
          ref={imageRef}
          src={image}
          alt={title}
          className="gallery-item__image"
        />
        
        {/* 可选：叠加遮罩层增强效果 */}
        <div className="gallery-item__overlay">
          <span className="gallery-item__title">{title}</span>
        </div>
      </div>
    </button>
  );
};

export default GalleryItem;
```

```css
/* GalleryItem.css */
.gallery-item {
  position: relative;
  width: 100%;
  border: none;
  padding: 0;
  background: none;
  cursor: pointer;
}

.gallery-item__image-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 8px;
  background: #000;
}

.gallery-item__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: center;
}

/* 可选：悬停遮罩层 */
.gallery-item__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.8) 0%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-item:hover .gallery-item__overlay {
  opacity: 1;
}

.gallery-item__title {
  color: white;
  font-size: 1rem;
  font-weight: 600;
}
```

---

### 示例4：组合其他动画效果

```jsx
// 组合多个动画Hook
import { useRef } from 'react';
import { useImageZoom, useFadeIn } from '@/hooks/animations';

const EnhancedCard = ({ image, title }) => {
  const containerRef = useRef();
  const imageRef = useRef();
  
  // 组合放大 + 入场动画
  const zoom = useImageZoom(imageRef);
  useFadeIn(containerRef, { delay: 0.2 });
  
  return (
    <div 
      ref={containerRef}
      className="card"
      onMouseEnter={zoom.play}
      onMouseLeave={zoom.reverse}
    >
      <div className="card__image-wrapper">
        <img ref={imageRef} src={image} alt={title} />
      </div>
      <h3>{title}</h3>
    </div>
  );
};
```

---

## 🏗️ 架构原则

### 关注点分离
- ✅ Hook只负责图片缩放动画
- ✅ 容器的overflow由CSS控制
- ✅ 图片布局由CSS控制
- ✅ Hook可以应用到任何图片元素

### 必要的CSS要求

**容器样式**（必需）：
```css
.image-container {
  overflow: hidden; /* 裁剪超出部分 */
}
```

**图片样式**（必需）：
```css
.image {
  transform-origin: center center; /* 从中心放大 */
  display: block; /* 避免底部空隙 */
}
```

### 可复用场景
- ✅ 新闻卡片缩略图
- ✅ 产品卡片图片
- ✅ 画廊/相册图片
- ✅ 团队成员头像
- ✅ 客户案例展示图
- ✅ 任何需要悬停放大效果的图片

---

## ⚙️ 高级配置

### 变体1：不同放大倍数

```jsx
// 轻微放大 - 适合小图片
const zoom = useImageZoom(imageRef, 'subtle'); // scale: 1.1

// 标准放大 - 通用场景
const zoom = useImageZoom(imageRef, 'default'); // scale: 1.2

// 强烈放大 - 适合画廊
const zoom = useImageZoom(imageRef, 'strong'); // scale: 1.3
```

### 变体2：自定义缓动函数

```jsx
// 弹性缓动（更生动）
const zoom = useImageZoom(imageRef, {
  scale: 1.2,
  ease: 'back.out(1.2)'
});

// 平滑缓动（更优雅）
const zoom = useImageZoom(imageRef, {
  scale: 1.2,
  ease: 'power3.out'
});

// 快速缓动（更敏捷）
const zoom = useImageZoom(imageRef, {
  scale: 1.2,
  duration: 0.25,
  ease: 'power2.out'
});
```

### 变体3：非中心放大

如果需要从其他位置放大（如左上角）：

```css
.image {
  transform-origin: top left; /* 从左上角放大 */
}
```

```css
.image {
  transform-origin: bottom center; /* 从底部中心放大 */
}
```

---

## ✅ 验收标准

### 功能验收
- [ ] useImageZoom Hook可以独立使用
- [ ] 不强制要求特定DOM结构
- [ ] 提供预设 + 自定义配置能力
- [ ] 可以在卡片、画廊等多处复用
- [ ] 正确处理快速进出（防止动画冲突）

### 视觉验收
- [ ] 悬停时图片放大到1.2倍
- [ ] 放大动画流畅（0.4s）
- [ ] 超出容器部分被正确裁剪
- [ ] 从图片中心向外放大
- [ ] 鼠标离开后平滑缩回原大小
- [ ] 进入和离开时长一致

### 性能验收
- [ ] 动画流畅度保持60fps
- [ ] 使用GPU加速（transform: scale）
- [ ] 无内存泄漏
- [ ] 多个图片同时悬停无卡顿

---

## 📝 实现检查清单

### 开发前准备
- [ ] 确认GSAP已安装
- [ ] 确认图片容器有overflow: hidden
- [ ] 确认图片有transform-origin: center

### 开发中
- [ ] Hook返回play/reverse/reset函数
- [ ] 正确处理ref.current为null的情况
- [ ] 预设配置合理
- [ ] 缓动函数选择恰当

### 开发后
- [ ] 测试快速进出行为
- [ ] 测试在列表中的性能
- [ ] 测试不同图片尺寸
- [ ] 验证在不同浏览器中的表现

---

## 🎯 最佳实践

### 1. 容器必须overflow: hidden

```css
/* ✅ 正确 */
.image-container {
  overflow: hidden;
}

/* ❌ 错误 - 图片会超出容器 */
.image-container {
  overflow: visible;
}
```

### 2. 图片必须设置transform-origin

```css
/* ✅ 正确 - 从中心放大 */
.image {
  transform-origin: center center;
}

/* ❌ 错误 - 默认可能不是center */
.image {
  /* 未设置 transform-origin */
}
```

### 3. 避免在父元素上绑定事件

```jsx
/* ✅ 正确 - 事件绑定在容器上 */
<div 
  className="container"
  onMouseEnter={play}
  onMouseLeave={reverse}
>
  <img ref={imageRef} />
</div>

/* ⚠️ 可以但不推荐 - 事件绑定在图片上 */
<img 
  ref={imageRef}
  onMouseEnter={play}
  onMouseLeave={reverse}
/>
```

### 4. 使用object-fit保持图片比例

```css
/* ✅ 正确 - 保持图片比例 */
.image {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 或 contain */
}

/* ❌ 错误 - 可能变形 */
.image {
  width: 100%;
  height: 100%;
}
```

### 5. 性能优化 - 使用will-change提示

```css
/* 可选：提示浏览器即将变换 */
.image {
  will-change: transform;
}

/* 注意：不要滥用will-change，仅在需要时使用 */
```

---

## 🔍 常见问题

### Q1: 图片放大后周围出现白边？
**A**: 增加放大倍数或调整容器尺寸
```jsx
const zoom = useImageZoom(imageRef, { scale: 1.25 }); // 增加到1.25
```

### Q2: 动画有卡顿？
**A**: 确保使用transform（GPU加速）而非width/height
```css
/* ✅ 正确 - GPU加速 */
transform: scale(1.2);

/* ❌ 错误 - CPU渲染 */
width: 120%;
height: 120%;
```

### Q3: 快速进出时动画错乱？
**A**: GSAP会自动处理，如果仍有问题，可以使用overwrite
```jsx
gsap.to(imageRef.current, {
  scale: settings.scale,
  duration: settings.duration,
  ease: settings.ease,
  overwrite: 'auto' // 自动覆盖冲突动画
});
```

### Q4: 图片不是从中心放大？
**A**: 检查transform-origin设置
```css
.image {
  transform-origin: center center; /* 确保从中心放大 */
}
```

---

## 📚 参考资源

- [GSAP Transform Plugin](https://greensock.com/docs/v3/GSAP/CorePlugins/CSSPlugin)
- [CSS Transform Origin](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-origin)
- [Object Fit](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)

---

**文档版本**: 1.0  
**创建时间**: 2024-11-17  
**实现阶段**: 桌面端基础实现  
**技术栈**: React + GSAP  
**核心原则**: 关注点分离、可复用性、性能优化  
