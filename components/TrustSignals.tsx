'use client'

import { motion } from 'framer-motion'
import { Award, Shield, Globe, CheckCircle } from 'lucide-react'

const trustLogos = [
  { name: 'TechCorp', width: 120 },
  { name: 'InnovateLabs', width: 140 },
  { name: 'GlobalSoft', width: 110 },
  { name: 'DataFlow', width: 130 },
  { name: 'CloudTech', width: 125 },
  { name: 'NextGen', width: 115 }
]

const certifications = [
  {
    icon: Shield,
    name: 'AWS Certified',
    description: 'Solutions Architecture'
  },
  {
    icon: Award,
    name: 'Azure Expert',
    description: 'DevOps Engineering'
  },
  {
    icon: CheckCircle,
    name: 'ISO 27001',
    description: 'Security Management'
  },
  {
    icon: Globe,
    name: 'SOC 2 Type II',
    description: 'Compliance Certified'
  }
]

const stats = [
  { number: '200+', label: 'Projects Delivered' },
  { number: '98%', label: 'Client Retention' },
  { number: '15+', label: 'Countries Served' },
  { number: '24/7', label: 'Global Support' }
]

export function TrustSignals() {
  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #00d4ff 1px, transparent 1px),
                           linear-gradient(-45deg, #8b5cf6 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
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
            Trusted by <span className="gradient-text">Innovative Teams</span> Worldwide
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            Join hundreds of companies that have transformed their business with our expertise
          </p>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {trustLogos.map((logo, index) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center"
              >
                <div 
                  className="glass-effect rounded-lg p-6 hover:bg-white/5 transition-all duration-300 flex items-center justify-center"
                  style={{ width: logo.width, height: 80 }}
                >
                  <div className="text-dark-muted font-semibold text-sm opacity-60 hover:opacity-80 transition-opacity duration-300">
                    {logo.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <motion.div
                className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                whileInView={{ scale: [0.8, 1.1, 1] }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-dark-muted font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display font-bold text-2xl text-center mb-12 text-white">
            Industry <span className="gradient-text">Certifications</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-xl p-6 text-center hover:bg-white/5 transition-all duration-300 group"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.6 }}
                >
                  <cert.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h4 className="font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors duration-300">
                  {cert.name}
                </h4>
                <p className="text-dark-muted text-sm">
                  {cert.description}
                </p>
                
                {/* Verification badge */}
                <motion.div
                  className="mt-4 inline-flex items-center text-xs text-accent-cyan"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}