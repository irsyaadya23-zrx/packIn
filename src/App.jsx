import { MotionConfig } from 'framer-motion'
import Advantages from './components/Advantages.jsx'
import FAQ from './components/FAQ.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Navbar from './components/Navbar.jsx'
import PriceSimulator from './components/PriceSimulator.jsx'
import Pricing from './components/Pricing.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Pricing />
        <PriceSimulator />
        <Advantages />
        <section id="faq" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
          <FAQ />
          <FinalCTA />
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
