'use client'

import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'

const globalPoints = [
  { x: 20, y: 40, name: 'North America', delay: 0 },
  { x: 50, y: 35, name: 'Europe', delay: 0.2 },
  { x: 75, y: 45, name: 'Asia Pacific', delay: 0.4 },
  { x: 25, y: 65, name: 'South America', delay: 0.6 },
  { x: 55, y: 60, name: 'Africa', delay: 0.8 },
  { x: 80, y: 70, name: 'Australia', delay: 1.0 },
]

const connections = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 0, to: 3 },
  { from: 1, to: 4 },
  { from: 2, to: 5 },
]

export function GlobalPresence() {
  return (
    <section className="py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-6">
            Global <span className="gradient-text">Reach</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Trusted by innovative companies across six continents
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* World Map Wireframe */}
          <motion.div
            className="relative w-full h-96 rounded-2xl glass-effect p-8"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            {/* Animated Globe Icon */}
            <motion.div
              className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Globe className="w-6 h-6 text-white" />
            </motion.div>

            {/* Global Points */}
            {globalPoints.map((point, index) => (
              <motion.div
                key={point.name}
                className="absolute w-4 h-4 bg-cyan-400 rounded-full shadow-lg"
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: point.delay }}
                viewport={{ once: true }}
              >
                {/* Pulsing effect */}
                <motion.div
                  className="absolute inset-0 bg-cyan-400 rounded-full"
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.8, 0, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: point.delay
                  }}
                />
                
                {/* Location label */}
                <motion.div
                  className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-gray-900/90 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: point.delay + 0.3 }}
                >
                  {point.name}
                </motion.div>
              </motion.div>
            ))}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map((connection, index) => {
                const from = globalPoints[connection.from]
                const to = globalPoints[connection.to]
                
                return (
                  <motion.line
                    key={index}
                    x1={`${from.x}%`}
                    y1={`${from.y}%`}
                    x2={`${to.x}%`}
                    y2={`${to.y}%`}
                    stroke="url(#connectionGradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.6 }}
                    transition={{
                      duration: 2,
                      delay: Math.max(from.delay, to.delay) + 0.5,
                      ease: "easeInOut"
                    }}
                    viewport={{ once: true }}
                  />
                )
              })}
              
              <defs>
                <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Animated data flow */}
            {connections.map((connection, index) => {
              const from = globalPoints[connection.from]
              const to = globalPoints[connection.to]
              
              return (
                <motion.div
                  key={`flow-${index}`}
                  className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                  style={{
                    left: `${from.x}%`,
                    top: `${from.y}%`,
                  }}
                  animate={{
                    left: [`${from.x}%`, `${to.x}%`],
                    top: [`${from.y}%`, `${to.y}%`],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                    ease: "easeInOut"
                  }}
                />
              )
            })}
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
          >
            {[
              { number: '50+', label: 'Global Clients' },
              { number: '15+', label: 'Countries' },
              { number: '24/7', label: 'Support' },
              { number: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <motion.div
                  className="text-4xl font-bold gradient-text mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}