'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import ImageMarquee from '@/components/ui/ImageMarquee'
import FloralBackground from '@/components/ui/FloralBackground'
import About from '@/components/sections/About'
import Offerings from '@/components/sections/Offerings'
import Dreamery from '@/components/sections/Dreamery'
import Journey from '@/components/sections/Journey'
import Blog from '@/components/sections/Blog'
import Contact from '@/components/sections/Contact'

// Loader Component
function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-[#FAF7F2] flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 mx-auto mb-6"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#722F37" strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#800020" strokeWidth="0.5" strokeDasharray="4 4" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="#B76E79" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="#722F37" strokeWidth="0.5" />
            {/* Flower petals */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <ellipse
                key={i}
                cx="50"
                cy="50"
                rx="20"
                ry="8"
                fill="#722F37"
                fillOpacity="0.2"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
          </svg>
        </motion.div>
        <h2 className="font-display text-2xl tracking-[0.3em] text-[#722F37]">KANNASU</h2>
        <p className="text-xs tracking-[0.2em] text-[#B76E79] mt-2 uppercase">Furnishing + Furniture Studio</p>
      </motion.div>
    </motion.div>
  )
}

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <FloralBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <ImageMarquee />
          <About />
          <Offerings />
          <Dreamery />
          <Journey />
          <Blog />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  )
}
