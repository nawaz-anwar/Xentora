'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, Palette, Code, Rocket } from 'lucide-react'
import { useRef } from 'react'

const processSteps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'Deep analysis of your business requirements and strategic objectives.',
    duration: '1-2 weeks'
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Comprehensive solution architecture and technology roadmap.',
    duration: '2-3 weeks'
  },
  {
    icon: Code,
    title: 'Engineer',
    description: 'Agile development with continuous feedback and quality assurance.',
    duration: '8-16 weeks'
  },
  {
    icon: Rocket,
    title: 'Scale',
    description: 'Launch, monitor, and continuously optimize for peak performance.',
    duration: 'Ongoing'
  }
]

export function ConsultingProcess() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const lineProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 100])

  return (
    <section ref={containerRef} className="py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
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
          className="text-center mb-20"
        >
          <h2 className="font-display font-bold text-5xl md:text-6xl mb-6">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            A systematic approach that ensures exceptional results from concept to scale
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Glowing Progress Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 transform -translate-y-1/2 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full relative"
              style={{ 
                width: useTransform(lineProgress, (v) => `${v}%`)
              }}
            >
              {/* Animated glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-sm"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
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
                {/* Step Node */}
                <div className="flex justify-center mb-8">
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center relative z-10 shadow-2xl">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                    
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-cyan-400">{index + 1}</span>
                    </div>
                    
                    {/* Pulsing ring */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                      animate={{
                        scale: [1, 1.4, 1],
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
                  className="glass-effect rounded-2xl p-6 hover:bg-white/5 transition-all duration-300 text-center"
                  whileHover={{ y: -5 }}
                >
                  <h3 className="font-display font-bold text-2xl mb-3 text-white">
                    {step.title}
                  </h3>
                  <div className="text-sm text-cyan-400 font-medium mb-4">
                    {step.duration}
                  </div>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-12">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="flex items-start space-x-6"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center relative shadow-xl">
                  <step.icon className="w-8 h-8 text-white" />
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gray-900 border-2 border-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-cyan-400">{index + 1}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 glass-effect rounded-2xl p-6">
                <h3 className="font-display font-bold text-xl mb-2 text-white">
                  {step.title}
                </h3>
                <div className="text-sm text-cyan-400 font-medium mb-3">
                  {step.duration}
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}