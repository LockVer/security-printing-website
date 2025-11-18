import React, { useRef, useEffect } from 'react';
import { useTextReveal } from '../../hooks/animations';
import { useBackground } from '../../contexts/BackgroundContext';

/**
 * GalleryCard - 画廊卡片组件
 * 包含图片、标题、描述，支持文字动画
 *
 * @param {Object} props
 * @param {string} props.image - 图片URL
 * @param {string} props.title - 标题
 * @param {string} props.description - 描述（支持\n换行）
 * @param {boolean} props.isCenter - 是否在中心位置（控制图片比例）
 * @param {boolean} props.isActive - 是否激活（触发文字动画）
 */
const GalleryCard = ({
  image,
  title,
  description,
  isCenter = false,
  isActive = false
}) => {
  const titleRef = useRef();
  const contentRef = useRef();
  const { show3DBackground } = useBackground();

  // 根据背景设置文字颜色
  const titleColor = show3DBackground ? 'text-white' : 'text-black';
  const descriptionColor = show3DBackground ? 'text-white/80' : 'text-black/80';

  // 使用文字揭示动画Hook
  const { play, reset } = useTextReveal(titleRef, contentRef, {
    titleDuration: 1,
    contentDuration: 1,
    contentStagger: 0.8, // 每行间隔0.8s开始
    motionBlur: true,
    blurAmount: 8
  });

  // 当卡片激活时，触发动画
  useEffect(() => {
    if (isActive) {
      reset(); // 先重置
      setTimeout(() => play(), 100); // 短暂延迟后播放
    }
  }, [isActive, play, reset]);

  // 根据\n分割描述文本
  const descriptionLines = description.split('\n').filter(line => line.trim());

  return (
    <div className="gallery__item flex flex-col gap-4">
      {/* 图片区域 */}
      <div
        className={`gallery__image overflow-hidden rounded-lg ${
          isCenter
            ? 'aspect-square' // 1:1 正方形
            : 'aspect-[1/2]'   // 宽1:高2
        }`}
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 文字描述区域 */}
      <div className="gallery__text flex flex-col gap-2">
        {/* 标题 - 横向滑入 */}
        <div className="overflow-hidden">
          <h3
            ref={titleRef}
            className={`text-2xl font-bold transition-colors duration-800 ${titleColor}`}
          >
            {title}
          </h3>
        </div>

        {/* 内容 - 逐行贴上 */}
        <div
          ref={contentRef}
          className="flex flex-col gap-1 overflow-hidden"
        >
          {descriptionLines.map((line, index) => (
            <p
              key={index}
              className={`text-base leading-relaxed transition-colors duration-800 ${descriptionColor}`}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryCard;
