'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden floral-corners dotted-pattern">
      {/* Decorative Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <pattern id="mandala" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="15" fill="none" stroke="#722F37" strokeWidth="0.5"/>
              <circle cx="20" cy="20" r="10" fill="none" stroke="#722F37" strokeWidth="0.5"/>
              <circle cx="20" cy="20" r="5" fill="none" stroke="#722F37" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#mandala)"/>
        </svg>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-title">Who We Are</span>
            <h2 className="section-heading mb-6">
              At <span className="gradient-text">KANNASU</span>, we believe
            </h2>
            <div className="space-y-6 text-lg text-charcoal-light leading-relaxed">
              <p>
                A space is a living field of feeling, of movement, of becoming.
              </p>
              <p>
                Our work sits at the intersection of <span className="text-maroon font-medium">beauty and utility</span>, 
                form and function, and <span className="text-burgundy font-medium">ritual and reinvention</span>. 
                We view furnishings and furniture as elements that add value and meaning to spaces.
              </p>
              <p>
                At the heart of KANNASU is <span className="text-rose-gold font-medium">collaboration</span>, 
                the coming together of many minds and skillsets.
              </p>
            </div>

            {/* Decorative Line */}
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-maroon to-transparent" />
              <span className="text-maroon text-2xl">✦</span>
            </div>
          </motion.div>

          {/* Right - Story */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-cream p-8 lg:p-12 rounded-sm border border-maroon/10 relative">
              {/* Corner Decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-maroon/30" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-maroon/30" />

              <span className="section-title">Our Story</span>
              <h3 className="font-serif text-2xl lg:text-3xl text-charcoal mb-6">
                Two sides of the same coin
              </h3>

              <div className="space-y-6 text-charcoal-light leading-relaxed">
                <div className="pl-4 border-l-2 border-maroon/30">
                  <h4 className="font-display text-sm tracking-[0.15em] uppercase text-maroon mb-2">Petals</h4>
                  <p>
                    A brand built over two decades through trust and familiarity. It carries legacy, 
                    care, and the quiet rhythm of making that endures.
                  </p>
                </div>

                <div className="pl-4 border-l-2 border-rose-gold/50">
                  <h4 className="font-display text-sm tracking-[0.15em] uppercase text-rose-gold mb-2">Moire</h4>
                  <p>
                    A brand with young and bold energy: instinctive, imaginative, always reaching. 
                    It thrives on curiosity, experimentation, and the confidence to reimagine space.
                  </p>
                </div>

                <p className="text-charcoal pt-4">
                  <span className="gradient-text font-semibold">KANNASU</span> weaves these forces together — 
                  legacy with depth, vision with reach. It is the lived wisdom of Petals and the 
                  creative force of Moire, unfolding as a shared dream.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Founders Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 text-center"
        >
          <span className="section-title">The Visionaries</span>
          <h3 className="font-serif text-3xl lg:text-4xl text-charcoal mb-12">Meet the Founders</h3>

          <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
            {[
              { name: 'M Mahendra', role: 'Co-Founder' },
              { name: 'Satabdi Choudhury', role: 'Co-Founder' },
            ].map((founder) => (
              <motion.div
                key={founder.name}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-maroon/20 to-rose-gold/20 flex items-center justify-center border border-maroon/20">
                  <span className="font-display text-3xl text-maroon">
                    {founder.name.charAt(0)}
                  </span>
                </div>
                <h4 className="font-serif text-xl text-charcoal">{founder.name}</h4>
                <p className="text-maroon text-sm tracking-wider uppercase mt-1">{founder.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
