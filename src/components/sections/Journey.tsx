'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const journeySteps = [
  {
    number: '01',
    title: 'Selection',
    description: 'It all begins with your vision. Whether you\'re browsing through our curated collections or seeking something bespoke, we guide you in selecting fabrics, finishes, and furnishings that speak to your space and sensibilities.',
    icon: '◇'
  },
  {
    number: '02',
    title: 'Site Visit',
    description: 'We come to you. Our team visits your space to understand its layout, light, proportions, and personality. This helps us measure with precision, assess practical needs, and envision the potential of every corner.',
    icon: '⬡'
  },
  {
    number: '03',
    title: 'Designing',
    description: 'This is where the magic unfolds. Based on your preferences and the site assessment, our design team crafts personalised solutions. We share mock-ups, layouts, and samples to ensure you\'re part of the process at every step.',
    icon: '✦'
  },
  {
    number: '04',
    title: 'Production',
    description: 'Once approved, your selections go into production. Our makers bring it to life with care, skill, and attention to every stitch and joinery. Timelines are communicated clearly and quality is never compromised.',
    icon: '◈'
  },
  {
    number: '05',
    title: 'Installation',
    description: 'Finally, we set it all up. Our team ensures everything is delivered, assembled, and installed to perfection. We leave your space feeling complete, and completely yours.',
    icon: '❖'
  },
]

export default function Journey() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="journey" className="py-24 lg:py-32 bg-cream relative overflow-hidden">
      {/* Decorative Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-terracotta/20 to-transparent hidden lg:block" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="section-title">The Process</span>
          <h2 className="section-heading">Your Journey With Kannasu</h2>
          <p className="mt-6 text-lg text-charcoal-light max-w-2xl mx-auto leading-relaxed">
            Every space tells a story. Ours begins with yours — and we&apos;re here to 
            walk with you, from first inspiration to final stitch.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-0">
          {journeySteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 py-12 ${
                index !== journeySteps.length - 1 ? 'border-b border-terracotta/10' : ''
              }`}
            >
              {/* Number Indicator */}
              <div className="absolute left-1/2 top-12 -translate-x-1/2 hidden lg:flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-cream border-2 border-terracotta flex items-center justify-center">
                  <span className="text-terracotta text-lg">{step.icon}</span>
                </div>
              </div>

              {/* Left/Right Content based on index */}
              <div className={`${index % 2 === 0 ? 'lg:text-right lg:pr-16' : 'lg:order-2 lg:pl-16'}`}>
                <div className="flex items-center gap-4 mb-4 lg:justify-end">
                  <span className="lg:hidden text-terracotta text-xl">{step.icon}</span>
                  <span className="font-display text-xs tracking-[0.3em] text-terracotta/60">
                    STEP {step.number}
                  </span>
                </div>
                <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-4">{step.title}</h3>
              </div>

              <div className={`${index % 2 === 0 ? 'lg:pl-16' : 'lg:order-1 lg:text-right lg:pr-16'}`}>
                <p className="text-charcoal-light leading-relaxed text-lg">
                  {step.description}
                </p>
              </div>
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
            Begin Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  )
}
