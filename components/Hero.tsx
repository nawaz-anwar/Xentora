'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { AmbientTechSpace } from './3d/AmbientTechSpace'
import { PremiumDigitalCore } from './3d/PremiumDigitalCore'

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()
  
  // Energy flow effect based on scroll
  const energyFlow = useTransform(scrollY, [0, 500], [0, 1])

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dark Ambient Tech Space Background */}
      <AmbientTechSpace />
      
      {/* Premium Digital Core */}
      {mounted && <PremiumDigitalCore />}
      
      {/* Energy Flow Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent pointer-events-none"
        style={{ opacity: energyFlow }}
      />
      
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Main Headline */}
          <motion.h1 
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ 
              textShadow: '0 0 40px rgba(0, 0, 0, 0.9), 0 0 80px rgba(0, 0, 0, 0.5)' 
            }}
          >
            <span className="gradient-text">Xentora</span>
            <br />
            <span className="text-white">Engineering Digital</span>
            <br />
            <span className="gradient-text">Excellence</span>
          </motion.h1>
          
          {/* Subtext */}
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            style={{ 
              textShadow: '0 0 30px rgba(0, 0, 0, 0.8)' 
            }}
          >
            Global IT consulting, software engineering, and cloud solutions 
            for modern businesses.
          </motion.p>
          
          {/* CTA Buttons with Magnetic Hover */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <Link href="/contact">
              <motion.button
                className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-10 py-5 rounded-xl font-semibold text-lg overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0, 212, 255, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Magnetic glow effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{
                    background: [
                      'linear-gradient(45deg, rgba(6, 182, 212, 0.8), rgba(37, 99, 235, 0.8))',
                      'linear-gradient(135deg, rgba(37, 99, 235, 0.8), rgba(6, 182, 212, 0.8))',
                      'linear-gradient(225deg, rgba(6, 182, 212, 0.8), rgba(37, 99, 235, 0.8))',
                      'linear-gradient(315deg, rgba(37, 99, 235, 0.8), rgba(6, 182, 212, 0.8))'
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                <span className="relative z-10 flex items-center space-x-3">
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </motion.button>
            </Link>
            
            <Link href="/services">
              <motion.button
                className="group glass-effect text-white px-10 py-5 rounded-xl font-semibold text-lg border border-white/20 hover:border-cyan-500/50 transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center space-x-3">
                  <Play className="w-5 h-5" />
                  <span>Explore Services</span>
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <motion.div
            className="w-8 h-12 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-sm"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-4 bg-gradient-to-b from-cyan-400 to-transparent rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}