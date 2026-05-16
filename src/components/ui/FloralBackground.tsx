'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Generate random petals
const generatePetals = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 10 + Math.random() * 10,
    size: 10 + Math.random() * 15,
  }))
}

export default function FloralBackground() {
  const [petals, setPetals] = useState<Array<{ id: number; left: number; delay: number; duration: number; size: number }>>([])

  useEffect(() => {
    setPetals(generatePetals(15))
  }, [])

  return (
    <>
      {/* Fixed Floral Pattern Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large decorative flowers - Top Left */}
        <svg className="absolute -top-20 -left-20 w-96 h-96 opacity-[0.04]" viewBox="0 0 400 400">
          <defs>
            <linearGradient id="flowerGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#722F37" />
              <stop offset="100%" stopColor="#800020" />
            </linearGradient>
          </defs>
          {/* Lotus-like flower */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="200"
              rx="80"
              ry="30"
              fill="url(#flowerGrad1)"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
          <circle cx="200" cy="200" r="25" fill="#B76E79" />
        </svg>

        {/* Decorative flower - Top Right */}
        <svg className="absolute -top-10 -right-10 w-80 h-80 opacity-[0.03]" viewBox="0 0 300 300">
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <path
              key={i}
              d={`M150 150 Q${150 + 60 * Math.cos((angle * Math.PI) / 180)} ${150 + 60 * Math.sin((angle * Math.PI) / 180)} ${150 + 100 * Math.cos(((angle + 30) * Math.PI) / 180)} ${150 + 100 * Math.sin(((angle + 30) * Math.PI) / 180)} Q${150 + 60 * Math.cos(((angle + 60) * Math.PI) / 180)} ${150 + 60 * Math.sin(((angle + 60) * Math.PI) / 180)} 150 150`}
              fill="#722F37"
              fillOpacity="0.5"
            />
          ))}
        </svg>

        {/* Bottom Left flower */}
        <svg className="absolute -bottom-32 -left-32 w-[500px] h-[500px] opacity-[0.03]" viewBox="0 0 500 500">
          {/* Paisley-inspired pattern */}
          <path
            d="M250 100 Q350 150 350 250 Q350 350 250 400 Q150 350 150 250 Q150 150 250 100"
            fill="none"
            stroke="#722F37"
            strokeWidth="2"
          />
          <path
            d="M250 130 Q320 170 320 250 Q320 330 250 370 Q180 330 180 250 Q180 170 250 130"
            fill="none"
            stroke="#800020"
            strokeWidth="1.5"
          />
          <circle cx="250" cy="250" r="40" fill="none" stroke="#B76E79" strokeWidth="1" />
          <circle cx="250" cy="250" r="20" fill="#722F37" fillOpacity="0.3" />
        </svg>

        {/* Bottom Right decorative */}
        <svg className="absolute -bottom-20 -right-20 w-72 h-72 opacity-[0.04]" viewBox="0 0 300 300">
          {/* Mandala-like pattern */}
          <circle cx="150" cy="150" r="120" fill="none" stroke="#722F37" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="150" cy="150" r="90" fill="none" stroke="#800020" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="150" cy="150" r="60" fill="none" stroke="#722F37" strokeWidth="0.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <line
              key={i}
              x1="150"
              y1="150"
              x2={150 + 120 * Math.cos((angle * Math.PI) / 180)}
              y2={150 + 120 * Math.sin((angle * Math.PI) / 180)}
              stroke="#722F37"
              strokeWidth="0.3"
            />
          ))}
        </svg>

        {/* Scattered dots pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.15]" preserveAspectRatio="none">
          <defs>
            <pattern id="dots" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1.5" fill="#722F37" />
              <circle cx="40" cy="25" r="1" fill="#800020" />
              <circle cx="25" cy="45" r="1.2" fill="#B76E79" />
              <circle cx="50" cy="50" r="0.8" fill="#722F37" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>

        {/* Vine patterns on sides */}
        <svg className="absolute top-0 left-0 h-full w-20 opacity-[0.06]" viewBox="0 0 80 800" preserveAspectRatio="none">
          <path
            d="M40 0 Q60 100 40 200 Q20 300 40 400 Q60 500 40 600 Q20 700 40 800"
            fill="none"
            stroke="#722F37"
            strokeWidth="1"
          />
          {/* Leaves */}
          {[100, 300, 500, 700].map((y, i) => (
            <ellipse key={i} cx="40" cy={y} rx="15" ry="8" fill="#722F37" fillOpacity="0.3" transform={`rotate(${i % 2 ? 30 : -30} 40 ${y})`} />
          ))}
        </svg>

        <svg className="absolute top-0 right-0 h-full w-20 opacity-[0.06]" viewBox="0 0 80 800" preserveAspectRatio="none">
          <path
            d="M40 0 Q20 100 40 200 Q60 300 40 400 Q20 500 40 600 Q60 700 40 800"
            fill="none"
            stroke="#722F37"
            strokeWidth="1"
          />
          {[150, 350, 550, 750].map((y, i) => (
            <ellipse key={i} cx="40" cy={y} rx="15" ry="8" fill="#800020" fillOpacity="0.3" transform={`rotate(${i % 2 ? -30 : 30} 40 ${y})`} />
          ))}
        </svg>
      </div>

      {/* Floating Petals Animation */}
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute"
            style={{
              left: `${petal.left}%`,
              top: -30,
              width: petal.size,
              height: petal.size * 1.3,
            }}
            initial={{ y: -50, rotate: 0, opacity: 0 }}
            animate={{
              y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
              rotate: 360,
              opacity: [0, 0.4, 0.4, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg viewBox="0 0 20 26" className="w-full h-full">
              <path
                d="M10 0 Q20 8 15 18 Q10 26 10 26 Q10 26 5 18 Q0 8 10 0"
                fill="#722F37"
                fillOpacity="0.3"
              />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Animated Mandala in center (very subtle) */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <motion.svg
          className="w-[800px] h-[800px] opacity-[0.02]"
          viewBox="0 0 400 400"
          animate={{ rotate: 360 }}
          transition={{ duration: 200, repeat: Infinity, ease: 'linear' }}
        >
          {/* Outer circles */}
          <circle cx="200" cy="200" r="180" fill="none" stroke="#722F37" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="#800020" strokeWidth="0.5" strokeDasharray="10 5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#722F37" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="90" fill="none" stroke="#B76E79" strokeWidth="0.5" strokeDasharray="5 5" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#722F37" strokeWidth="0.5" />
          
          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="200"
              rx="60"
              ry="20"
              fill="none"
              stroke="#722F37"
              strokeWidth="0.5"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
        </motion.svg>
      </div>
    </>
  )
}
