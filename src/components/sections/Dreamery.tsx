'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Dreamery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="dreamery" className="py-24 lg:py-32 section-maroon text-cream relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 mandala-pattern" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=800)'
                }}
              />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -right-8 bottom-12 bg-maroon p-6 max-w-xs hidden lg:block"
            >
              <p className="font-serif text-lg italic leading-relaxed">
                &ldquo;Ideas here are not just displayed. They are explored.&rdquo;
              </p>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-rose-gold/30" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-dusty-rose/30" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="font-display text-xs tracking-[0.2em] uppercase text-rose-gold mb-4 block">Second Floor</span>
            <h2 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
              The <span className="italic text-dusty-rose">Dreamery</span>
              <br />by Kannasu
            </h2>

            <div className="space-y-6 text-lg text-cream/80 leading-relaxed">
              <p>
                Tucked away on our second floor is The Dreamery, which is the heart of how we work.
              </p>
              <p>
                Whether you&apos;re looking to customise something from our existing collection or 
                begin entirely from scratch, <span className="text-rose-gold">The Dreamery is where it all begins for you.</span>
              </p>
              <p>
                This is where our design team meets you. Not with a pitch, but with questions, 
                textures, and room to co-create something that feels just right.
              </p>
            </div>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { label: 'Bespoke Designs', icon: '✦' },
                { label: 'Material Library', icon: '◈' },
                { label: 'Design Consultations', icon: '❖' },
                { label: 'Co-creation Space', icon: '✧' },
              ].map((feature) => (
                <div key={feature.label} className="flex items-center gap-3">
                  <span className="text-rose-gold text-xl">{feature.icon}</span>
                  <span className="text-cream/70">{feature.label}</span>
                </div>
              ))}
            </div>

            <motion.a
              href="#contact"
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-3 mt-10 font-display text-sm tracking-[0.15em] uppercase text-rose-gold hover:text-dusty-rose transition-colors"
            >
              <span>Visit The Dreamery</span>
              <span>→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
