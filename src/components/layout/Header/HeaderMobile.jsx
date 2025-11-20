import React, { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { useSlideIn } from '../../../hooks/animations'
import LanguageSwitcher from '../../common/LanguageSwitcher'

/**
 * HeaderMobile - 移动端头部
 * 包含汉堡菜单和全屏导航
 */
const HeaderMobile = () => {
  const headerRef = useRef()
  const menuRef = useRef()
  const [isDarkBackground, setIsDarkBackground] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useSlideIn(headerRef, {
    direction: 'top',
    distance: '100%',
    duration: 0.6,
    delay: 1,
    ease: 'power3.out',
    opacity: true
  })

  // 背景检测逻辑
  useEffect(() => {
    const checkBackground = () => {
      if (!headerRef.current) return

      const headerRect = headerRef.current.getBoundingClientRect()
      const centerY = headerRect.bottom + 10

      let element = document.elementFromPoint(window.innerWidth / 2, centerY)

      if (!element) {
        setIsDarkBackground(true)
        return
      }

      let maxDepth = 15
      let depth = 0

      while (element && depth < maxDepth) {
        if (element === headerRef.current) {
          element = element.nextElementSibling || element.parentElement
          depth++
          continue
        }

        const styles = window.getComputedStyle(element)
        const bgColor = styles.backgroundColor
        const bgImage = styles.backgroundImage

        if ((bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') ||
            (bgImage && bgImage !== 'none')) {

          if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
            const rgb = bgColor.match(/\d+/g)

            if (rgb && rgb.length >= 3) {
              const r = parseInt(rgb[0])
              const g = parseInt(rgb[1])
              const b = parseInt(rgb[2])
              const brightness = (r * 299 + g * 587 + b * 114) / 1000

              setIsDarkBackground(brightness < 128)
              return
            }
          }

          if (bgImage && bgImage !== 'none') {
            setIsDarkBackground(true)
            return
          }
        }

        element = element.parentElement
        depth++
      }

      setIsDarkBackground(true)
    }

    checkBackground()

    let ticking = false
    const scrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          checkBackground()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', scrollHandler, { passive: true })

    return () => {
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  // 菜单动画
  useEffect(() => {
    if (!menuRef.current) return

    if (isMenuOpen) {
      // 打开菜单动画
      gsap.to(menuRef.current, {
        x: 0,
        duration: 0.4,
        ease: 'power3.out'
      })
      // 禁止 body 滚动
      document.body.style.overflow = 'hidden'
    } else {
      // 关闭菜单动画
      gsap.to(menuRef.current, {
        x: '100%',
        duration: 0.3,
        ease: 'power3.in'
      })
      // 恢复 body 滚动
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const navItems = [
    { label: 'Top', href: '#'},
    { label: 'Solutions', href: '#' },
    { label: 'News', href: '#' },
    { label: 'Products', href: '#' },
    { label: 'Tech & Design +', href: '#' },
    { label: 'Business', href: '#' },
    { label: 'Contact', href: '#', active: true }
  ]

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <header
        ref={headerRef}
        className="w-full fixed top-0 left-0 z-50"
        style={{ opacity: 0 }}
      >
        <div className="flex items-center justify-between px-4 py-4">
          {/* Logo */}
          <div className={`font-helvetica font-bold text-xl transition-colors duration-300 ${isDarkBackground ? 'text-white' : 'text-black'}`}>
            logo
          </div>

          {/* Hamburger Button */}
          <button
            onClick={toggleMenu}
            className={`w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-md backdrop-blur-xl transition-colors duration-300 ${
              isDarkBackground ? 'bg-black/40' : 'bg-white/40'
            }`}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`w-5 h-0.5 transition-all duration-300 ${
                isDarkBackground ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`w-5 h-0.5 transition-all duration-300 ${
                isDarkBackground ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`w-5 h-0.5 transition-all duration-300 ${
                isDarkBackground ? 'bg-white' : 'bg-black'
              } ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </header>

      {/* Full Screen Menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-bg-dark flex flex-col"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Menu Header */}
        <div className="flex items-center justify-between px-4 py-4">
          <div className="font-helvetica font-bold text-xl text-white">
            logo
          </div>
          <button
            onClick={closeMenu}
            className="w-10 h-10 flex items-center justify-center rounded-md bg-white/10"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 flex flex-col justify-center px-8">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              onClick={closeMenu}
              className={`py-4 font-helvetica text-2xl text-white border-b border-white/10 transition-colors hover:text-accent-orange ${
                item.active ? 'font-bold' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Language Switcher */}
        <div className="px-8 py-8">
          <LanguageSwitcher isDarkBackground={true} currentLanguage="EN" />
        </div>
      </div>
    </>
  )
}

export default HeaderMobile
