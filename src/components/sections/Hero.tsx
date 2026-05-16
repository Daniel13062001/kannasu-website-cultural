'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'

const heroImages = [
  {
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000',
    alt: 'Elegant living room with warm furnishings'
  },
  {
    url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000',
    alt: 'Modern interior with natural textures'
  },
  {
    url: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=2000',
    alt: 'Luxurious bedroom with soft linens'
  },
  {
    url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2000',
    alt: 'Minimalist furniture design'
  },
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Image Carousel */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${heroImages[currentIndex].url})` }}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-cream" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center pt-24">
        <div className="text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="font-display text-xs tracking-[0.4em] uppercase text-cream/90 mb-4 block">
              Furnishing + Furniture Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream mb-6 leading-[1.1]"
          >
            A space is a{' '}
            <span className="italic text-rose-gold">living field</span>
            <br />
            of becoming
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-xl md:text-2xl text-cream/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            Beauty and utility. Form and function. Ritual and reinvention.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#offerings" className="btn-primary">
              Explore Our Work
            </a>
            <a href="#contact" className="btn-outline border-cream/50 text-cream hover:bg-cream hover:text-charcoal">
              Book Consultation
            </a>
          </motion.div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="relative z-10 flex justify-center gap-2 pb-8">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-12 h-1 rounded-full transition-all duration-500 ${
              index === currentIndex ? 'bg-maroon' : 'bg-cream/30'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="scroll-indicator text-charcoal/60"
      >
        <span className="font-display text-xs tracking-[0.2em] uppercase">Scroll</span>
        <FiChevronDown className="animate-bounce" size={20} />
      </motion.div>
    </section>
  )
}
