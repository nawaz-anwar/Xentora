'use client'

import { motion } from 'framer-motion'

export function AboutHero() {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-b from-dark-bg to-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
            About <span className="gradient-text">Xentora</span>
          </h1>
          <p className="text-xl md:text-2xl text-dark-muted max-w-4xl mx-auto leading-relaxed">
            We are a global IT consultancy dedicated to engineering digital excellence 
            for businesses of all sizes, from innovative startups to enterprise organizations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="font-display font-bold text-3xl mb-6 text-white">
              Our Mission
            </h2>
            <p className="text-lg text-dark-muted mb-6 leading-relaxed">
              At Xentora, we believe technology should empower businesses to achieve 
              their full potential. Our mission is to bridge the gap between complex 
              technical challenges and business objectives through innovative, 
              reliable, and scalable solutions.
            </p>
            <p className="text-lg text-dark-muted leading-relaxed">
              We combine deep technical expertise with a global perspective, 
              ensuring our clients stay ahead in an ever-evolving digital landscape.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-effect rounded-2xl p-8"
          >
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                <div className="text-dark-muted">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">15+</div>
                <div className="text-dark-muted">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">98%</div>
                <div className="text-dark-muted">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-dark-muted">Global Support</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}