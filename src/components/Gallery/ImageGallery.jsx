import React, { useRef, useState, useEffect } from 'react';
import { useGalleryNavigation } from '../../hooks/animations';
import { useBackground } from '../../contexts/BackgroundContext';
import GalleryCard from './GalleryCard';

/**
 * ImageGallery - 图片画廊组件
 * 支持自动播放、手动切换、无限循环
 *
 * @param {Object} props
 * @param {Array} props.items - 画廊数据 [{image, title, description}, ...]
 * @param {number} props.autoPlayInterval - 自动播放间隔（毫秒）
 */
const ImageGallery = ({
  items = [],
  autoPlayInterval = 5000
}) => {
  const galleryRef = useRef();
  const [currentIndex, setCurrentIndex] = useState(0);
  const { show3DBackground } = useBackground();

  // 根据背景设置按钮和指示器颜色
  const buttonBgColor = show3DBackground ? 'bg-white/20 hover:bg-white/40 border-white/30' : 'bg-black/20 hover:bg-black/40 border-black/30';
  const buttonTextColor = show3DBackground ? 'text-white' : 'text-black';
  const indicatorActiveColor = show3DBackground ? 'bg-white' : 'bg-black';
  const indicatorInactiveColor = show3DBackground ? 'bg-white/40 hover:bg-white/60' : 'bg-black/40 hover:bg-black/60';

  // 使用画廊导航Hook
  const {
    slideTo,
    autoPlay,
    resetAutoPlay
  } = useGalleryNavigation(galleryRef, {
    totalImages: items.length,
    currentIndex,
    onSlide: setCurrentIndex,
    autoPlayInterval
  });

  // 启动自动播放
  useEffect(() => {
    if (items.length > 0) {
      autoPlay();
    }
  }, [autoPlay, items.length]);

  // 手动切换
  const handlePrev = () => {
    slideTo(currentIndex - 1);
    resetAutoPlay();
  };

  const handleNext = () => {
    slideTo(currentIndex + 1);
    resetAutoPlay();
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="gallery-container relative w-full overflow-hidden">
      {/* 画廊轨道 */}
      <div
        ref={galleryRef}
        className="gallery__track flex gap-7 py-8"
        style={{
          willChange: 'transform'
        }}
      >
        {items.map((item, index) => {
          // 计算是否在中心位置
          const offset = index - currentIndex;
          const isCenter = offset === 0;

          return (
            <div
              key={index}
              className="flex-shrink-0"
              style={{
                width: 'calc((100% - 7rem) / 5)', // 5张图，gap为1.75rem（7rem总gap）
                willChange: 'transform'
              }}
            >
              <GalleryCard
                image={item.image}
                title={item.title}
                description={item.description}
                isCenter={isCenter}
                isActive={isCenter} // 在中心位置时触发文字动画
              />
            </div>
          );
        })}
      </div>

      {/* 导航按钮 */}
      <div className="gallery__controls absolute top-1/3 left-0 right-0 flex justify-between px-4 -translate-y-1/2 pointer-events-none">
        <button
          onClick={handlePrev}
          className={`pointer-events-auto w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors border ${buttonBgColor} ${buttonTextColor}`}
          aria-label="Previous"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          onClick={handleNext}
          className={`pointer-events-auto w-12 h-12 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors border ${buttonBgColor} ${buttonTextColor}`}
          aria-label="Next"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* 指示器 */}
      <div className="gallery__indicators flex justify-center gap-2 mt-6">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              slideTo(index);
              resetAutoPlay();
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? `${indicatorActiveColor} w-8`
                : indicatorInactiveColor
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;
