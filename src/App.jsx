import React from 'react'
import Layout from './components/layout/Layout'
import HeroSection from './components/sections/HeroSection'
import NewsSection from './components/sections/NewsSection'
import SolutionsSection from './components/sections/SolutionsSection'
import PartnersSection from './components/sections/PartnersSection'
import ServicesSection from './components/sections/ServicesSection'
import StandardSection from './components/sections/StandardSection'
import ContactSection from './components/sections/ContactSection'

function App() {
  return (
    <Layout>
      <section data-section="hero">
        <HeroSection />
      </section>
      <section data-section="news">
        <NewsSection />
      </section>
      <section data-section="solutions">
        <SolutionsSection />
      </section>
      <section data-section="partners">
        <PartnersSection />
      </section>
      <section data-section="services">
        <ServicesSection />
      </section>
      <section data-section="standard">
        <StandardSection />
      </section>
      <section data-section="contact">
        <ContactSection />
      </section>
    </Layout>
  )
}

export default App
