'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, Lightbulb, Code, Rocket } from 'lucide-react'
import { useRef } from 'react'

const processSteps = [
  {
    icon: Search,
    title: 'Discovery',
    description: 'Deep dive into your business requirements, challenges, and strategic objectives.',
    details: ['Stakeholder interviews', 'Technical assessment', 'Market analysis', 'Risk evaluation'],
    duration: '1-2 weeks'
  },
  {
    icon: Lightbulb,
    title: 'Strategy',
    description: 'Craft a comprehensive roadmap with technology recommendations and implementation plan.',
    details: ['Architecture design', 'Technology selection', 'Resource planning', 'Timeline creation'],
    duration: '1-3 weeks'
  },
  {
    icon: Code,
    title: 'Engineering',
    description: 'Agile development with continuous feedback loops and quality assurance.',
    details: ['Sprint planning', 'Development cycles', 'Quality testing', 'Client reviews'],
    duration: '8-24 weeks'
  },
  {
    icon: Rocket,
    title: 'Scale & Support',
    description: 'Launch, monitor, and continuously optimize your solution for peak performance.',
    details: ['Deployment', 'Performance monitoring', 'User training', 'Ongoing support'],
    duration: 'Ongoing'
  }
]

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <section ref={containerRef} className="py-24 bg-dark-surface relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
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
            Our Proven <span className="gradient-text">Process</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            A systematic approach that ensures successful delivery from concept to scale
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Progress Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-dark-border transform -translate-y-1/2">
            <motion.div
              className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
              style={{ width: `${lineProgress.get()}%` }}
            />
          </div>
          
          <div className="grid grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Number & Icon */}
                <div className="flex justify-center mb-8">
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center relative z-10">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark-surface border-2 border-accent-cyan rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-accent-cyan">{index + 1}</span>
                    </div>
                    
                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.5, 0, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.7
                      }}
                    />
                  </motion.div>
                </div>

                {/* Content Card */}
                <motion.div
                  className="glass-effect rounded-xl p-6 hover:bg-white/5 transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-center mb-4">
                    <h3 className="font-display font-bold text-xl mb-2 text-white">
                      {step.title}
                    </h3>
                    <div className="text-sm text-accent-cyan font-medium mb-3">
                      {step.duration}
                    </div>
                    <p className="text-dark-muted text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>
                  </div>
                  
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <motion.li
                        key={detail}
                        className="flex items-center text-xs text-dark-muted"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.2 + detailIndex * 0.1 }}
                      >
                        <div className="w-1 h-1 bg-accent-cyan rounded-full mr-2 flex-shrink-0" />
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="flex items-start space-x-4"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center relative">
                  <step.icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-dark-surface border-2 border-accent-cyan rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-accent-cyan">{index + 1}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 glass-effect rounded-xl p-6">
                <h3 className="font-display font-bold text-lg mb-2 text-white">
                  {step.title}
                </h3>
                <div className="text-sm text-accent-cyan font-medium mb-3">
                  {step.duration}
                </div>
                <p className="text-dark-muted text-sm leading-relaxed mb-4">
                  {step.description}
                </p>
                
                <ul className="space-y-1">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-center text-xs text-dark-muted">
                      <div className="w-1 h-1 bg-accent-cyan rounded-full mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}