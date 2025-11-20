import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'

/**
 * GalleryCard - 画廊卡片组件（桌面和移动端共享）
 */
const GalleryCard = ({ image, title, description, isCenter, isActive, titleColor, descColor }) => {
  const titleCharsRef = useRef([])
  const descriptionCharsRef = useRef([])
  const prevActiveRef = useRef(false)

  // 根据\n分割描述文本
  const descriptionLines = description.split('\n').filter(line => line.trim())

  // 将文本拆分成字符数组
  const titleChars = title.split('')
  const descriptionText = descriptionLines.join(' ')
  const descriptionChars = descriptionText.split('')

  useEffect(() => {
    // 只在 isActive 从 false 变为 true 时才触发动画
    if (isActive && !prevActiveRef.current) {
      const tl = gsap.timeline()

      // 标题动画
      titleCharsRef.current.forEach((char, index) => {
        if (char) {
          gsap.set(char, {
            opacity: 0,
            y: 10
          })

          tl.to(char, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          }, index * 0.03)
        }
      })

      // 描述动画
      descriptionCharsRef.current.forEach((char, index) => {
        if (char) {
          gsap.set(char, {
            opacity: 0,
            y: 10
          })

          tl.to(char, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          }, 0.3 + index * 0.02)
        }
      })
    }

    // 当离开中心时，重置状态
    if (!isActive && prevActiveRef.current) {
      [...titleCharsRef.current, ...descriptionCharsRef.current].forEach((char) => {
        if (char) {
          gsap.set(char, { opacity: 0, y: 0 })
        }
      })
    }

    prevActiveRef.current = isActive
  }, [isActive, title, descriptionText])

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* 图片区域 */}
      <div className="gallery__image overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 文字描述区域 - 只在中心位置显示 */}
      {isCenter && (
        <div className="flex flex-col gap-2">
          {/* 标题 */}
          <h3
            className={`text-lg font-bold ${titleColor}`}
            aria-label={title}
          >
            {titleChars.map((char, index) => (
              <span
                key={index}
                ref={(el) => (titleCharsRef.current[index] = el)}
                aria-hidden="true"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  opacity: 0
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h3>

          {/* 内容 */}
          <p
            className={`text-xs ${descColor} leading-relaxed`}
            aria-label={descriptionText}
          >
            {descriptionChars.map((char, index) => (
              <span
                key={index}
                ref={(el) => (descriptionCharsRef.current[index] = el)}
                aria-hidden="true"
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  opacity: 0
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  )
}

export default GalleryCard
