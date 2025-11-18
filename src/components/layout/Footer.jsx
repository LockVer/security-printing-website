import React, { useRef } from 'react'
import { useSlotMachineFlip } from '../../hooks/animations'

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
  return (
    <footer className="bg-footer-dark text-white">
      <div className="px-18 py-14">
        <div className="flex justify-between items-start mb-6">
          {/* Left side - Logo and navigation */}
          <div className="flex gap-28">
            <div className="text-white font-helvetica text-xs">
              logooooooooooooooooooo
            </div>
            
            <div className="flex gap-14">
              {/* Contents Section */}
              <div className="w-69">
                <div className="border-t-2 border-silver py-2 mb-3">
                  <h3 className="text-silver font-helvetica text-xs">Contents</h3>
                </div>
                <div className="flex gap-9">
                  <div className="w-33">
                    <ul className="text-white font-helvetica text-lg font-bold space-y-5">
                      <FooterNavItem>Top</FooterNavItem>
                      <FooterNavItem>Solutions</FooterNavItem>
                      <FooterNavItem>News</FooterNavItem>
                      <FooterNavItem>Products</FooterNavItem>
                      <FooterNavItem>Tech & Design</FooterNavItem>
                    </ul>
                  </div>
                  <div className="w-20">
                    <ul className="text-white font-helvetica text-lg font-bold space-y-5">
                      <FooterNavItem>Business</FooterNavItem>
                      <FooterNavItem>Contact</FooterNavItem>
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Legal and Social Section */}
              <div className="w-33">
                <div className="mb-7">
                  <div className="border-t-2 border-silver py-2 mb-2">
                    <h3 className="text-silver font-helvetica text-xs">Legal</h3>
                  </div>
                  <ul className="text-white font-helvetica text-xs space-y-4">
                    <FooterNavItem className="drop-shadow-sm">Top</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">Company</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">News</FooterNavItem>
                    <FooterNavItem className="drop-shadow-sm">Products</FooterNavItem>
                  </ul>
                </div>
                
                <div>
                  <div className="border-t-2 border-silver py-2 mb-2">
                    <h3 className="text-silver font-helvetica text-xs">Social Media</h3>
                  </div>
                  <ul className="text-white font-helvetica text-xs space-y-4">
                    <FooterNavItem>Top</FooterNavItem>
                    <FooterNavItem>Company</FooterNavItem>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right side - Language switch */}
          <div className="flex items-center gap-2">
            <span className="text-white font-helvetica text-base">(</span>
            <div className="flex items-center gap-2">
              <span className="text-white font-helvetica text-base">CN</span>
              <div className="w-px h-4 bg-white transform rotate-90"></div>
              <span className="text-white font-helvetica text-base border-b border-white">EN</span>
            </div>
            <span className="text-white font-helvetica text-base">)</span>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="text-right">
          <p className="text-silver font-helvetica text-xs">
            DDDDD版权信息
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer