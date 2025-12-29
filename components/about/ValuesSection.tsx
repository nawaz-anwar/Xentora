'use client'

import { motion } from 'framer-motion'
import { Shield, Globe, Zap, Users } from 'lucide-react'

const values = [
  {
    icon: Shield,
    title: 'Reliability',
    description: 'We deliver on our promises with consistent, high-quality results that you can depend on.'
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'Our worldwide experience brings diverse insights and best practices to every project.'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We stay at the forefront of technology to provide cutting-edge solutions.'
  },
  {
    icon: Users,
    title: 'Partnership',
    description: 'We work as an extension of your team, committed to your long-term success.'
  }
]

export function ValuesSection() {
  return (
    <section className="py-24 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4 text-white">
                {value.title}
              </h3>
              <p className="text-dark-muted leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}