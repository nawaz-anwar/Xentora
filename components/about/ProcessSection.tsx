'use client'

import { motion } from 'framer-motion'
import { Search, Code, Rocket } from 'lucide-react'

const processSteps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'We dive deep into your business requirements, challenges, and goals to understand the complete picture.',
    details: [
      'Comprehensive business analysis',
      'Technical requirements gathering',
      'Stakeholder interviews',
      'Market research and competitive analysis'
    ]
  },
  {
    icon: Code,
    title: 'Build',
    description: 'Our expert team designs and develops solutions using cutting-edge technologies and best practices.',
    details: [
      'Agile development methodology',
      'Continuous integration and testing',
      'Regular client feedback loops',
      'Quality assurance at every step'
    ]
  },
  {
    icon: Rocket,
    title: 'Scale',
    description: 'We ensure your solution grows with your business through ongoing support and optimization.',
    details: [
      'Performance monitoring and optimization',
      'Scalable architecture design',
      '24/7 technical support',
      'Continuous improvement and updates'
    ]
  }
]

export function ProcessSection() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            A proven methodology that ensures successful project delivery from concept to scale
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-teal transform -translate-y-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Number */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full flex items-center justify-center">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-dark-surface border-2 border-accent-cyan rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-accent-cyan">{index + 1}</span>
                    </div>
                  </div>
                </div>

                <div className="text-center lg:text-left">
                  <h3 className="font-display font-bold text-2xl mb-4 text-white">
                    {step.title}
                  </h3>
                  <p className="text-dark-muted mb-6 leading-relaxed">
                    {step.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start text-sm text-dark-muted">
                        <div className="w-1.5 h-1.5 bg-accent-cyan rounded-full mr-3 mt-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}