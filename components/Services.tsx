'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Code, Smartphone, Cloud, Settings, Lightbulb, Database } from 'lucide-react'
import { useRef } from 'react'

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Modern, responsive web applications built with cutting-edge technologies.',
    features: ['React/Next.js', 'TypeScript', 'Performance Optimized']
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile solutions for iOS and Android.',
    features: ['React Native', 'Flutter', 'Native iOS/Android']
  },
  {
    icon: Database,
    title: 'Custom Software',
    description: 'Tailored software solutions designed for your specific business needs.',
    features: ['Enterprise Solutions', 'API Development', 'System Integration']
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automated deployment pipelines.',
    features: ['AWS/Azure/GCP', 'CI/CD Pipelines', 'Container Orchestration']
  },
  {
    icon: Settings,
    title: 'IT Consulting',
    description: 'Strategic technology consulting to drive digital transformation.',
    features: ['Digital Strategy', 'Architecture Design', 'Technology Audit']
  },
  {
    icon: Lightbulb,
    title: 'Innovation Labs',
    description: 'Emerging technology solutions including AI, ML, and blockchain.',
    features: ['AI/ML Solutions', 'Blockchain', 'IoT Development']
  },
]

function GlassModule({ service, index }: { service: typeof services[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]))
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]))
  const z = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 20]))
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouseX.set((e.clientX - centerX) / rect.width)
    mouseY.set((e.clientY - centerY) / rect.height)
  }
  
  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        z,
        transformStyle: "preserve-3d",
      }}
      className="group relative cursor-pointer"
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl p-8 h-full"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          transform: "translateZ(50px)",
        }}
        whileHover={{ 
          y: -15,
          transition: { duration: 0.4, ease: "easeOut" }
        }}
      >
        {/* Glassmorphism Glow Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
        <div className="absolute inset-[1px] rounded-2xl bg-gray-900/80 group-hover:bg-gray-900/60 transition-colors duration-500" />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon with Micro-motion */}
          <motion.div 
            className="mb-6"
            style={{ transform: "translateZ(25px)" }}
          >
            <motion.div 
              className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 relative overflow-hidden"
              whileHover={{ 
                scale: 1.1,
                rotateY: 180,
              }}
              transition={{ duration: 0.6 }}
            >
              <service.icon className="w-8 h-8 text-white relative z-10" />
              
              {/* Icon glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.div>
            
            <h3 className="font-display font-bold text-xl mb-3 text-white">
              {service.title}
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
          
          {/* Features with Staggered Animation */}
          <ul className="space-y-3">
            {service.features.map((feature, featureIndex) => (
              <motion.li 
                key={feature} 
                className="flex items-center text-sm text-gray-300"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ 
                  delay: index * 0.1 + featureIndex * 0.05,
                  duration: 0.5
                }}
              >
                <motion.div 
                  className="w-2 h-2 bg-cyan-400 rounded-full mr-3 flex-shrink-0"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: featureIndex * 0.3
                  }}
                />
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>
        
        {/* Depth Shadow */}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            transform: "translateZ(-20px)",
            filter: "blur(30px)",
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export function Services() {
  return (
    <section className="py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Tech Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #00d4ff 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #8b5cf6 2px, transparent 2px)`,
          backgroundSize: '100px 100px'
        }} />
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
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
            Comprehensive technology solutions engineered for excellence
          </p>
        </motion.div>

        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
          style={{ perspective: "1200px" }}
        >
          {services.map((service, index) => (
            <GlassModule key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}