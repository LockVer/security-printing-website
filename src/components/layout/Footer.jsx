import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useSlotMachineFlip } from '../../hooks/animations'
import LanguageSwitcher from '../common/LanguageSwitcher'

// 带 slot machine flip 动效的列表项组件
const FooterNavItem = ({ children, className = '' }) => {
  const whiteTextRef = useRef();
  const orangeTextRef = useRef();

  const { play, reverse } = useSlotMachineFlip(
    { white: whiteTextRef, orange: orangeTextRef },
    {
      duration: 0.3
    }
  );

  return (
    <li className={className}>
      <div
        className="relative overflow-hidden cursor-pointer"
        onMouseEnter={play}
        onMouseLeave={reverse}
        style={{
          transform: 'translate3d(0, 0, 0)',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitFontSmoothing: 'antialiased',
          contain: 'layout style paint'
        }}
      >
        <span
          ref={whiteTextRef}
          className="block whitespace-nowrap"
          style={{
            transform: 'translate3d(0, 0, 0)',
            willChange: 'transform',
            backfaceVisibility: 'hidden'
          }}
        >
          {children}
        </span>
        <span
          ref={orangeTextRef}
          className="block whitespace-nowrap absolute left-0 top-full"
          style={{
            color: '#FF6B35',
            transform: 'translate3d(0, 0, 0)',
            willChange: 'transform',
            backfaceVisibility: 'hidden'
          }}
        >
          {children}
        </span>
      </div>
    </li>
  );
};

const Footer = () => {
  const { t } = useTranslation('footer');

  return (
    <footer className="bg-footer-dark text-white">
      <div className="px-18 py-14">
        <div className="flex justify-between items-start mb-6">
          {/* Left side - Logo and navigation */}
          <div className="flex gap-28">
            <div className="text-white font-helvetica text-xs">
              {t('logo')}
            </div>

            <div className="flex gap-14">
              {/* Contents Section */}
              <div className="w-69">
                <div className="border-t-2 border-silver py-2 mb-3">
                  <h3 className="text-silver font-helvetica text-xs">{t('contents.title')}</h3>
                </div>
                <div className="flex gap-9">
                  <div className="w-33">
                    <ul className="text-white font-helvetica text-lg font-bold space-y-5">
                      <FooterNavItem>{t('contents.top')}</FooterNavItem>
                      <FooterNavItem>{t('contents.solutions')}</FooterNavItem>
                      <FooterNavItem>{t('contents.news')}</FooterNavItem>
                      <FooterNavItem>{t('contents.products')}</FooterNavItem>
                      <FooterNavItem>{t('contents.techDesign')}</FooterNavItem>
                    </ul>
                  </div>
                  <div className="w-20">
                    <ul className="text-white font-helvetica text-lg font-bold space-y-5">
                      <FooterNavItem>{t('contents.business')}</FooterNavItem>
                      <FooterNavItem>{t('contents.contact')}</FooterNavItem>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Legal and Social Section */}
              <div className="w-33">
                <div className="mb-7">
                  <div className="border-t-2 border-silver py-2 mb-2">
                    <h3 className="text-silver font-helvetica text-xs">{t('legal.title')}</h3>
                  </div>
                  <ul className="text-white font-helvetica text-xs space-y-4">
                    <FooterNavItem className="drop-shadow-sm">{t('legal.top')}</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">{t('legal.company')}</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">{t('legal.news')}</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">{t('legal.products')}</FooterNavItem>
                  </ul>
                </div>

                <div>
                  <div className="border-t-2 border-silver py-2 mb-2">
                    <h3 className="text-silver font-helvetica text-xs">{t('socialMedia.title')}</h3>
                  </div>
                  <ul className="text-white font-helvetica text-xs space-y-4">
                    <FooterNavItem>{t('socialMedia.top')}</FooterNavItem>
                    <FooterNavItem>{t('socialMedia.company')}</FooterNavItem>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Language switch */}
          <LanguageSwitcher isDarkBackground={true} currentLanguage="EN" />
        </div>

        {/* Copyright */}
        <div className="text-right">
          <p className="text-silver font-helvetica text-xs">
            {t('copyright')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer