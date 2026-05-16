'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'

const offerings = [
  {
    title: 'Curtains & Blinds',
    description: 'Elegant drapes and functional blinds to frame your views and control light beautifully.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800',
    color: 'from-terracotta/80'
  },
  {
    title: 'Wallcoverings',
    description: 'Transform walls into canvases with textures, patterns, and artistry that speaks.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800',
    color: 'from-sage/80'
  },
  {
    title: 'Upholstery',
    description: 'Breathe new life into furniture with fabrics that feel as good as they look.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800',
    color: 'from-gold/80'
  },
  {
    title: 'Furniture',
    description: 'Curated and custom pieces that become the soul of your space.',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=800',
    color: 'from-earth/80'
  },
  {
    title: 'Wooden Flooring',
    description: 'Ground your space in warmth with flooring that ages gracefully.',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800',
    color: 'from-terracotta-dark/80'
  },
  {
    title: 'Bed + Bath Linen',
    description: 'Softness meets style in linens designed for comfort and aesthetic delight.',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800',
    color: 'from-sage-dark/80'
  },
  {
    title: 'Mattresses',
    description: 'Premium sleep solutions crafted for restful nights and rejuvenated mornings.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=800',
    color: 'from-charcoal/80'
  },
  {
    title: 'Rugs',
    description: 'Handcrafted rugs that anchor spaces and tell stories underfoot.',
    image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=800',
    color: 'from-gold-dark/80'
  },
]

export default function Offerings() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="offerings" className="py-24 lg:py-32 bg-linen relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-title">Our Collections</span>
          <h2 className="section-heading">What You Can Bring Home</h2>
          <p className="mt-6 text-lg text-charcoal-light max-w-2xl mx-auto leading-relaxed">
            From soft furnishings to solid forms, Kannasu offers a considered range of products 
            for your space — all crafted to bring comfort, character, and quiet presence.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offerings.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />

              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${item.color} to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500`} />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-cream">
                <motion.div
                  initial={false}
                  animate={{ y: hoveredIndex === index ? 0 : 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display text-lg tracking-[0.1em] uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className={`text-cream/80 text-sm leading-relaxed transition-all duration-500 ${
                    hoveredIndex === index ? 'opacity-100 max-h-24' : 'opacity-0 max-h-0'
                  } overflow-hidden`}>
                    {item.description}
                  </p>
                  <motion.div 
                    className="flex items-center gap-2 mt-3 text-sm"
                    initial={false}
                    animate={{ x: hoveredIndex === index ? 5 : 0 }}
                  >
                    <span>Explore</span>
                    <FiArrowRight />
                  </motion.div>
                </motion.div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-cream/30 transition-all duration-500 group-hover:w-12 group-hover:h-12" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <a href="#contact" className="btn-primary">
            Request a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
