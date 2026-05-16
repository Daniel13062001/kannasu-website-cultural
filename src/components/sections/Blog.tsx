'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiArrowRight } from 'react-icons/fi'

const blogPosts = [
  {
    title: 'Design Alchemy: The 12 Elements That Transform a Home',
    excerpt: 'There\'s a quiet magic behind every beautiful space, and it begins with understanding how design really works.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600',
    date: 'December 2024'
  },
  {
    title: 'First Things First: A Thinking Guide to Home Decor',
    excerpt: 'Anyone who\'s decorated a home knows that the choices you make early on set the tone for everything that follows.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600',
    date: 'November 2024'
  },
]

export default function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 lg:py-32 bg-cream-dark relative overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-title">Insights</span>
          <h2 className="section-heading">Ways Of Seeing</h2>
          <p className="mt-4 text-lg text-charcoal-light italic">A Kannasu Blog</p>
        </motion.div>

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden mb-6">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/20 transition-colors duration-500" />
                
                {/* Date Badge */}
                <div className="absolute bottom-4 left-4 bg-cream px-4 py-2">
                  <span className="font-display text-xs tracking-[0.1em] uppercase text-terracotta">
                    {post.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl lg:text-2xl text-charcoal mb-3 group-hover:text-terracotta transition-colors duration-300">
                {post.title}
              </h3>
              <p className="text-charcoal-light leading-relaxed mb-4">
                {post.excerpt}
              </p>
              
              <motion.span
                className="inline-flex items-center gap-2 font-display text-sm tracking-[0.1em] uppercase text-terracotta"
                whileHover={{ x: 5 }}
              >
                Read More <FiArrowRight />
              </motion.span>
            </motion.article>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a href="#" className="btn-outline">
            View All Posts
          </a>
        </motion.div>
      </div>
    </section>
  )
}
