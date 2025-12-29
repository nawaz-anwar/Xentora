'use client'

import { motion } from 'framer-motion'

export function TeamSection() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Global <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-4xl mx-auto mb-12 leading-relaxed">
            Our team of seasoned professionals brings together decades of experience 
            across diverse industries and cutting-edge technologies. We're committed 
            to continuous learning and staying ahead of the technological curve.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-3xl font-bold gradient-text mb-2">15+</div>
              <div className="text-dark-muted">Years Average Experience</div>
            </div>
            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-3xl font-bold gradient-text mb-2">25+</div>
              <div className="text-dark-muted">Technology Experts</div>
            </div>
            <div className="glass-effect rounded-xl p-8 text-center">
              <div className="text-3xl font-bold gradient-text mb-2">10+</div>
              <div className="text-dark-muted">Industry Certifications</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}