'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi'
import { FaInstagram, FaPinterest } from 'react-icons/fa'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-linen relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-5">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#C4836A" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="60" fill="none" stroke="#C4836A" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="40" fill="none" stroke="#C4836A" strokeWidth="0.5"/>
          <circle cx="100" cy="100" r="20" fill="none" stroke="#C4836A" strokeWidth="0.5"/>
        </svg>
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-title">Get in Touch</span>
          <h2 className="section-heading">Contact Us</h2>
          <p className="mt-4 text-lg text-charcoal-light">
            Please reach out for a consultation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="text-terracotta" size={20} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-[0.15em] uppercase text-charcoal mb-2">Visit Us</h4>
                  <address className="not-italic text-charcoal-light leading-relaxed">
                    #34, Floors 1 & 2, Sankey<br />
                    Cross Road, Sadashivanagar,<br />
                    Bengaluru, Karnataka - 560080
                  </address>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <FiMail className="text-terracotta" size={20} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-[0.15em] uppercase text-charcoal mb-2">Email</h4>
                  <a href="mailto:hello@kannasu.com" className="text-charcoal-light hover:text-terracotta transition-colors">
                    hello@kannasu.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
                  <FiPhone className="text-terracotta" size={20} />
                </div>
                <div>
                  <h4 className="font-display text-sm tracking-[0.15em] uppercase text-charcoal mb-2">Phone</h4>
                  <div className="space-y-1">
                    <a href="tel:+919008601923" className="block text-charcoal-light hover:text-terracotta transition-colors">
                      +91 9008601923
                    </a>
                    <a href="tel:+919900799611" className="block text-charcoal-light hover:text-terracotta transition-colors">
                      +91 9900799611
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6">
                <h4 className="font-display text-sm tracking-[0.15em] uppercase text-charcoal mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-12 h-12 rounded-full border border-terracotta/30 flex items-center justify-center text-terracotta hover:bg-terracotta hover:text-cream transition-all"
                  >
                    <FaInstagram size={20} />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-12 h-12 rounded-full border border-terracotta/30 flex items-center justify-center text-terracotta hover:bg-terracotta hover:text-cream transition-all"
                  >
                    <FaPinterest size={20} />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-display text-xs tracking-[0.15em] uppercase text-charcoal mb-2">
                    First name<span className="text-terracotta">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="input-elegant"
                  />
                </div>
                <div>
                  <label className="block font-display text-xs tracking-[0.15em] uppercase text-charcoal mb-2">
                    Last name<span className="text-terracotta">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="input-elegant"
                  />
                </div>
              </div>

              <div>
                <label className="block font-display text-xs tracking-[0.15em] uppercase text-charcoal mb-2">
                  Email<span className="text-terracotta">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-elegant"
                />
              </div>

              <div>
                <label className="block font-display text-xs tracking-[0.15em] uppercase text-charcoal mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="input-elegant"
                />
              </div>

              <div>
                <label className="block font-display text-xs tracking-[0.15em] uppercase text-charcoal mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="input-elegant resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
