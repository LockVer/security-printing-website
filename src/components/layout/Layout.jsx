import React from 'react'
import Header from './Header'
import Footer from './Footer'
import LiquidChromeBackground from './LiquidChromeBackground'

const Layout = ({ children }) => {
  return (
    <>
      <div className="fixed inset-0 bg-bg-light z-[-1]" />
      <LiquidChromeBackground>
        <div className="min-h-screen flex flex-col relative z-10">
          <Header />
          <main className="flex-1 pt-[118px]">
            {children}
          </main>
          <Footer />
        </div>
      </LiquidChromeBackground>
    </>
  )
}

export default Layout