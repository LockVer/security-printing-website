import { useState } from 'react';
import './ParticleCircle.css';
import businessCircle from '../../assets/images/business-circle.png';

const ParticleCircle = ({
  title,
  size = 'medium',
  highlight = false,
  onMouseEnter,
  isVisible = true // 用于控制弹出动画
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // 尺寸配置
  const sizeConfig = {
    large: { width: 380, height: 380 },
    medium: { width: 320, height: 320 },
    small: { width: 300, height: 300 }
  };

  const config = sizeConfig[size];

  // 计算 transform 值，分离出来避免和 CSS 动画冲突
  const getTransform = () => {
    const scale = highlight ? 1.25 : 1;
    const hoverScale = isHovered ? 1.03 : 1;
    const popInScale = isVisible ? 1 : 0.3;
    return `scale(${scale * hoverScale * popInScale})`;
  };

  // 容器需要额外空间以容纳放大后的圆球 (1.25倍 + 额外的安全边距)
  const containerSize = config.width * 1.4;
  // highlight 时减少负 margin，给圆球更多空间
  const baseMargin = -25;
  const highlightMargin = 15;

  return (
    <div
      className={`particle-circle-container ${isVisible ? 'visible' : ''} ${highlight ? 'container-highlight' : ''}`}
      style={{
        marginLeft: highlight ? `${highlightMargin}px` : `${baseMargin}px`,
        marginRight: highlight ? `${highlightMargin}px` : `${baseMargin}px`,
        width: `${containerSize}px`,
        height: `${containerSize}px`
      }}
    >
      <div
        className={`particle-circle ${highlight ? 'highlight' : ''}`}
        onMouseEnter={(e) => {
          setIsHovered(true);
          if (onMouseEnter) onMouseEnter(e);
        }}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: `${config.width}px`,
          height: `${config.height}px`,
          transform: getTransform(),
          backgroundImage: `url(${businessCircle})`
        }}
      >
        {/* 文字层 */}
        <div className="particle-circle-text">
          <p
            className={`particle-circle-title ${highlight ? 'active' : ''} ${isHovered ? 'hovered' : ''}`}
          >
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ParticleCircle;
