'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, Lock, Users } from 'lucide-react'

const pillars = [
  {
    icon: Zap,
    title: 'Engineering Excellence',
    description: 'World-class development practices with cutting-edge technologies and proven methodologies.',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: Shield,
    title: 'Scalable Architecture',
    description: 'Future-proof solutions designed to grow with your business and handle enterprise-scale demands.',
    color: 'from-accent-cyan to-blue-500'
  },
  {
    icon: Lock,
    title: 'Security-First Mindset',
    description: 'Enterprise-grade security protocols and compliance standards built into every solution.',
    color: 'from-red-400 to-pink-500'
  },
  {
    icon: Users,
    title: 'Long-Term Partnership',
    description: 'Dedicated support and continuous optimization to ensure your sustained success.',
    color: 'from-accent-purple to-indigo-500'
  }
]

export function WhyXentora() {
  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #00d4ff 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #8b5cf6 2px, transparent 2px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Why Global Businesses Choose <span className="gradient-text">Xentora</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            Four core pillars that set us apart in the competitive landscape of IT consulting
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="glass-effect rounded-2xl p-8 text-center hover:bg-white/5 transition-all duration-500 relative overflow-hidden">
                {/* Animated background glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Icon */}
                <motion.div
                  className={`w-20 h-20 bg-gradient-to-br ${pillar.color} rounded-2xl flex items-center justify-center mx-auto mb-6 relative`}
                  whileHover={{ 
                    scale: 1.1,
                    rotateY: 360
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <pillar.icon className="w-10 h-10 text-white" />
                  
                  {/* Pulsing ring */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${pillar.color} rounded-2xl`}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5
                    }}
                  />
                </motion.div>
                
                {/* Content */}
                <h3 className="font-display font-bold text-xl mb-4 text-white">
                  {pillar.title}
                </h3>
                <p className="text-dark-muted leading-relaxed text-sm">
                  {pillar.description}
                </p>
                
                {/* Hover indicator */}
                <motion.div
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  layoutId={`indicator-${index}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-dark-muted mb-6">
            Ready to experience the Xentora difference?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-accent-cyan to-accent-purple text-white px-8 py-3 rounded-lg font-semibold hover:shadow-2xl hover:shadow-accent-cyan/25 transition-all duration-300"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}