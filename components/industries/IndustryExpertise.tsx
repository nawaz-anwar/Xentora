'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function IndustryExpertise() {
  return (
    <section className="py-24 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Don't See Your <span className="gradient-text">Industry?</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto mb-12">
            Our adaptable expertise and proven methodologies allow us to deliver 
            exceptional results across diverse industries and business models.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-dark-muted">Industries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">200+</div>
              <div className="text-dark-muted">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">15+</div>
              <div className="text-dark-muted">Countries Worldwide</div>
            </div>
          </div>
          
          <Link
            href="/contact"
            className="group bg-gradient-to-r from-accent-cyan to-accent-purple text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-accent-cyan/25 transition-all duration-300 inline-flex items-center space-x-2"
          >
            <span>Discuss Your Industry Needs</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}