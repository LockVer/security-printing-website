import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useSlotMachineFlip } from '../../hooks/animations'

/**
 * LanguageSwitcher - 语言切换组件
 * @param {boolean} isDarkBackground - 是否在深色背景上（控制颜色）
 */
const LanguageSwitcher = ({ isDarkBackground = false }) => {
  const { i18n, t } = useTranslation('header')

  // CN 按钮的 refs 和动画
  const cnForwardRef = useRef()
  const cnBackwardRef = useRef()
  const { play: cnPlay, reverse: cnReverse } = useSlotMachineFlip(
    { white: cnForwardRef, orange: cnBackwardRef },
    { duration: 0.3, distance: '100%' }
  )

  // EN 按钮的 refs 和动画
  const enForwardRef = useRef()
  const enBackwardRef = useRef()
  const { play: enPlay, reverse: enReverse } = useSlotMachineFlip(
    { white: enForwardRef, orange: enBackwardRef },
    { duration: 0.3, distance: '100%' }
  )

  // 根据背景设置颜色
  const textColor = isDarkBackground ? 'text-white' : 'text-black'
  const fillColor = isDarkBackground ? 'white' : 'black'
  const fillOpacity = '0.4'

  // 获取当前激活的语言（i18n 语言码转换为 CN/EN）
  const activeLanguage = i18n.language === 'zh' ? 'CN' : 'EN'

  const handleLanguageClick = (lang) => {
    // 切换语言：CN -> zh, EN -> en
    const languageCode = lang === 'CN' ? 'zh' : 'en'
    i18n.changeLanguage(languageCode)
  }

  return (
    <div className="flex items-center gap-2 header-language-toggle">
      {/* 左括号装饰 */}
      <div className="header-language-toggle__start flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="4" height="16" viewBox="0 0 4 16" fill="none">
          <path
            d="M2.45703 15.7944C1.61035 14.66 0.987793 13.4287 0.589355 12.1006C0.196452 10.7669 0 9.39176 0 7.9751C0 6.55843 0.196452 5.19434 0.589355 3.88281C0.987793 2.56576 1.60758 1.34001 2.44873 0.205566L3.2041 0.687012C2.5013 1.75505 1.96729 2.91992 1.60205 4.18164C1.24235 5.44336 1.0625 6.72168 1.0625 8.0166C1.0625 9.30046 1.24235 10.5677 1.60205 11.8184C1.96175 13.069 2.49577 14.2256 3.2041 15.2881L2.45703 15.7944Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
          />
        </svg>
      </div>

      {/* CN 按钮 */}
      <button
        className="inline-block relative"
        onClick={() => handleLanguageClick('CN')}
        onMouseEnter={cnPlay}
        onMouseLeave={cnReverse}
        style={{ paddingBottom: '3px' }}
      >
        <div className="text-wrapper-container relative overflow-hidden" style={{ height: '1rem' }}>
          <span
            ref={cnForwardRef}
            className={`text-wrapper text-wrapper--forward block font-helvetica text-base whitespace-nowrap ${textColor}`}
            style={{
              lineHeight: '1rem'
            }}
          >
            {t('language.cn')}
          </span>
          <span
            ref={cnBackwardRef}
            className="text-wrapper text-wrapper--backward block font-helvetica text-base whitespace-nowrap absolute left-0"
            style={{
              color: '#FF6B35',
              lineHeight: '1rem',
              top: '1rem'
            }}
          >
            {t('language.cn')}
          </span>
        </div>
        {/* 静态下划线 */}
        {activeLanguage === 'CN' && (
          <div
            className="absolute left-0 right-0"
            style={{
              height: '1px',
              backgroundColor: isDarkBackground ? 'white' : 'black',
              bottom: '0px'
            }}
          />
        )}
      </button>

      {/* 中间分隔线 */}
      <div className="header-language-toggle__middle flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="2" height="12" viewBox="0 0 2 12" fill="none">
          <path
            d="M1.2041 0.75V11.25"
            stroke={fillColor}
            strokeOpacity={fillOpacity}
          />
        </svg>
      </div>

      {/* EN 按钮 */}
      <button
        className="inline-block relative"
        onClick={() => handleLanguageClick('EN')}
        onMouseEnter={enPlay}
        onMouseLeave={enReverse}
        style={{ paddingBottom: '3px' }}
      >
        <div className="text-wrapper-container relative overflow-hidden" style={{ height: '1rem' }}>
          <span
            ref={enForwardRef}
            className={`text-wrapper text-wrapper--forward block font-helvetica text-base whitespace-nowrap ${textColor}`}
            style={{
              lineHeight: '1rem'
            }}
          >
            {t('language.en')}
          </span>
          <span
            ref={enBackwardRef}
            className="text-wrapper text-wrapper--backward block font-helvetica text-base whitespace-nowrap absolute left-0"
            style={{
              color: '#FF6B35',
              lineHeight: '1rem',
              top: '1rem'
            }}
          >
            {t('language.en')}
          </span>
        </div>
        {/* 静态下划线 */}
        {activeLanguage === 'EN' && (
          <div
            className="absolute left-0 right-0"
            style={{
              height: '1px',
              backgroundColor: isDarkBackground ? 'white' : 'black',
              bottom: '0px'
            }} 
          />
        )}
      </button>

      {/* 右括号装饰 */}
      <div className="header-language-toggle__end flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" width="4" height="16" viewBox="0 0 4 16" fill="none">
          <path
            d="M0.951172 15.7944C1.79785 14.66 2.42041 13.4287 2.81885 12.1006C3.21175 10.7669 3.4082 9.39176 3.4082 7.9751C3.4082 6.55843 3.21175 5.19434 2.81885 3.88281C2.42041 2.56576 1.80062 1.34001 0.959473 0.205566L0.204102 0.687012C0.906901 1.75505 1.44092 2.91992 1.80615 4.18164C2.16585 5.44336 2.3457 6.72168 2.3457 8.0166C2.3457 9.30046 2.16585 10.5677 1.80615 11.8184C1.44645 13.069 0.912435 14.2256 0.204102 15.2881L0.951172 15.7944Z"
            fill={fillColor}
            fillOpacity={fillOpacity}
          />
        </svg>
      </div>
    </div>
  )
}

export default LanguageSwitcher
 