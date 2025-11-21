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

  return (
    <div
      className="particle-circle-float"
      style={{
        marginLeft: highlight ? '5px' : '-25px',
        marginRight: highlight ? '5px' : '-25px',
        // 弹出动画：从小到大，从透明到不透明
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.3)',
        transition: 'margin 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease-out, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        width: `${config.width}px`,
        height: `${config.height}px`
      }}
    >
      <div
        className={`relative flex items-center justify-center shrink-0 cursor-pointer ${highlight ? 'highlight' : ''}`}
        onMouseEnter={(e) => {
          setIsHovered(true);
          if (onMouseEnter) onMouseEnter(e);
        }}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: `${config.width}px`,
          height: `${config.height}px`,
          transform: `${highlight ? 'scale(1.25)' : 'scale(1)'} ${isHovered ? 'scale(1.03)' : ''}`,
          transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          willChange: 'transform',
          background: `url(${businessCircle})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex'
        }}
      >
        {/* 文字层 */}
        <div className="relative z-10 px-8 max-w-[200px] flex items-center justify-center">
          <p
            className={`
              font-helvetica text-xl lg:text-2xl xl:text-3xl leading-tight text-center break-words
              ${isHovered ? 'scale-105' : 'scale-100'}
            `}
            style={{
              fontWeight: highlight ? '400' : '300',
              color: highlight ? '#e86621' : '#000000',
              transition: 'color 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), font-weight 0.6s ease, transform 0.3s ease',
              willChange: 'color, font-weight'
            }}
          >
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ParticleCircle;
