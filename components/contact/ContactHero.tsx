'use client'

import { motion } from 'framer-motion'

export function ContactHero() {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-b from-dark-bg to-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="font-display font-bold text-4xl md:text-6xl mb-6">
            Start Your Project with <span className="gradient-text">Xentora</span>
          </h1>
          <p className="text-xl md:text-2xl text-dark-muted max-w-4xl mx-auto leading-relaxed">
            Ready to transform your business with cutting-edge technology? 
            Let's discuss your project and explore how we can help you succeed.
          </p>
        </motion.div>
      </div>
    </section>
  )
}