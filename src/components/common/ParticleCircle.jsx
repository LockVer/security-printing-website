import { useRef, useEffect, useState } from 'react';
import './ParticleCircle.css';

const ParticleCircle = ({
  title,
  size = 'medium',
  highlight = false,
  onMouseEnter,
  isVisible = true // 用于控制弹出动画
}) => {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  // 尺寸配置 - 参考GENEROSITY设计
  const sizeConfig = {
    large: { width: 380, height: 380, particles: 25000, radius: 180 },
    medium: { width: 320, height: 320, particles: 20000, radius: 150 },
    small: { width: 300, height: 300, particles: 18000, radius: 140 }
  };

  const config = sizeConfig[size];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // 设置canvas尺寸
    canvas.width = config.width * dpr;
    canvas.height = config.height * dpr;
    canvas.style.width = `${config.width}px`;
    canvas.style.height = `${config.height}px`;
    ctx.scale(dpr, dpr);

    const centerX = config.width / 2;
    const centerY = config.height / 2;
    const radius = config.radius;

    // 初始化粒子 - 填充整个圆形
    const initParticles = () => {
      particlesRef.current = [];

      for (let i = 0; i < config.particles; i++) {
        // 使用随机半径实现整个圆形的填充
        const angle = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * radius; // 使用sqrt确保均匀分布

        const x = centerX + Math.cos(angle) * r;
        const y = centerY + Math.sin(angle) * r;

        // 计算距离中心的距离，用于渐变效果
        const distFromCenter = r / radius;

        // 粒子大小：非常小，更细腻
        const particleSize = 0.15 + distFromCenter * 0.35;

        // 透明度：中心亮（少粒子），边缘暗（多粒子）
        const density = distFromCenter > 0.7 ? 1 : 0.3 + distFromCenter * 0.7;

        particlesRef.current.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size: particleSize,
          angle,
          distance: r,
          distFromCenter, // 保存距离中心的比例
          speed: Math.random() * 0.0003 + 0.0001,
          offset: Math.random() * Math.PI * 2,
          opacity: density
        });
      }
    };

    initParticles();

    // 动画循环
    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, config.width, config.height);

      time += 1;

      particlesRef.current.forEach((particle) => {
        // 微妙的呼吸动画
        const breathe = Math.sin(time * particle.speed + particle.offset) * 0.5;
        const hoverEffect = isHovered ? Math.sin(time * 0.01 + particle.angle) * 2 : 0;

        particle.x = particle.baseX + breathe + hoverEffect;
        particle.y = particle.baseY + breathe * 0.3 + hoverEffect * 0.5;

        // 绘制粒子
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);


        // 颜色：使用灰色系，中心亮边缘深
        // 中心 ~#c0c0c0 (192), 边缘 ~#202020 (32)
        const grayValue = Math.floor(192 - particle.distFromCenter * 160);
        const color = `rgb(${grayValue}, ${grayValue}, ${grayValue})`;

        ctx.fillStyle = color;
        ctx.globalAlpha = particle.opacity * 0.7; // 降低透明度，让粒子更柔和
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isHovered, config, highlight]);

  return (
    <div
      className="particle-circle-float"
      style={{
        marginLeft: highlight ? '5px' : '-25px',
        marginRight: highlight ? '5px' : '-25px',
        // 弹出动画：从小到大，从透明到不透明
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'scale(1)' : 'scale(0.3)',
        transition: 'margin 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease-out, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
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
          transform: highlight ? 'scale(1.25)' : 'scale(1)',
          transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          willChange: 'transform'
        }}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{
            transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
            transform: isHovered ? 'scale(1.03)' : 'scale(1)',
            willChange: 'transform'
          }}
        />

        {/* 文字层 */}
        <div className="relative z-10 px-8 max-w-[200px]">
          <p
            className={`
              font-helvetica text-xl lg:text-2xl xl:text-3xl leading-tight text-center
              ${isHovered ? 'scale-105' : 'scale-100'}
            `}
            style={{
              fontWeight: highlight ? '400' : '300',
              color: highlight ? '#e86621' : '#000000',
              transition: 'color 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), font-weight 0.6s ease',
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
