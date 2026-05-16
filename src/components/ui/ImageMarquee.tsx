'use client'
import { motion } from 'framer-motion'

const marqueeImages = [
  { url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=400', alt: 'Living room' },
  { url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=400', alt: 'Interior' },
  { url: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?q=80&w=400', alt: 'Bedroom' },
  { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=400', alt: 'Furniture' },
  { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400', alt: 'Sofa' },
  { url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=400', alt: 'Chair' },
  { url: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=400', alt: 'Room' },
  { url: 'https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=400', alt: 'Rug' },
]

export default function ImageMarquee() {
  return (
    <div className="w-full overflow-hidden bg-cream-dark py-4">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex gap-4"
      >
        {/* Double the images for seamless loop */}
        {[...marqueeImages, ...marqueeImages].map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-64 h-40 overflow-hidden"
          >
            <div 
              className="w-full h-full bg-cover bg-center grayscale hover:grayscale-0 transition-all duration-500"
              style={{ backgroundImage: `url(${img.url})` }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
