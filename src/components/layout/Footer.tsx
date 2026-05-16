'use client'
import { motion } from 'framer-motion'
import { FaInstagram, FaPinterest, FaFacebook } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="section-maroon text-cream py-20 paisley-overlay">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl tracking-[0.3em] mb-4">KANNASU</h3>
            <p className="text-cream/60 leading-relaxed text-lg">
              A space is a living field of feeling, of movement, of becoming.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-rose-gold">
              Explore
            </h4>
            <ul className="space-y-3">
              {['Home', 'About', 'What We Offer', 'The Dreamery', 'Ways of Seeing'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-cream/70 hover:text-rose-gold transition-colors text-lg"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-rose-gold">
              Visit Us
            </h4>
            <address className="not-italic text-cream/70 space-y-3 text-lg leading-relaxed">
              <p>#34, Floors 1 & 2, Sankey</p>
              <p>Cross Road, Sadashivanagar,</p>
              <p>Bengaluru, Karnataka - 560080</p>
            </address>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase mb-6 text-rose-gold">
              Get in Touch
            </h4>
            <div className="space-y-3 text-lg text-cream/70">
              <p>
                <a href="mailto:hello@kannasu.com" className="hover:text-rose-gold transition-colors">
                  hello@kannasu.com
                </a>
              </p>
              <p>
                <a href="tel:+919008601923" className="hover:text-rose-gold transition-colors">
                  +91 9008601923
                </a>
              </p>
              <p>
                <a href="tel:+919900799611" className="hover:text-rose-gold transition-colors">
                  +91 9900799611
                </a>
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              {[
                { icon: FaInstagram, href: '#', label: 'Instagram' },
                { icon: FaPinterest, href: '#', label: 'Pinterest' },
                { icon: FaFacebook, href: '#', label: 'Facebook' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full border border-cream/30 flex items-center justify-center text-cream/70 hover:bg-rose-gold hover:border-rose-gold hover:text-cream transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-cream/20 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-cream/50">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} KANNASU. All rights reserved.
          </p>
          <p className="text-sm">
            Legacy of <span className="text-rose-gold">Petals</span> & <span className="text-dusty-rose">Moire</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
