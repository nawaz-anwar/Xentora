'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, MessageCircle, ArrowRight } from 'lucide-react'

export function PremiumCTA() {
  return (
    <section className="py-32 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Dimming Effect */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Floating Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Premium Glassmorphic Card */}
          <motion.div
            className="relative overflow-hidden rounded-3xl p-16 md:p-20"
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            {/* Soft Glow Edges */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl blur-xl" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              animate={{
                background: [
                  'linear-gradient(45deg, rgba(6, 182, 212, 0.05), rgba(139, 92, 246, 0.05))',
                  'linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(20, 184, 166, 0.05))',
                  'linear-gradient(225deg, rgba(20, 184, 166, 0.05), rgba(6, 182, 212, 0.05))',
                  'linear-gradient(315deg, rgba(6, 182, 212, 0.05), rgba(139, 92, 246, 0.05))'
                ]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative z-10">
              {/* Headline */}
              <motion.h2
                className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-8 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Let's Engineer Your Next
                <br />
                <span className="gradient-text">Digital Advantage</span>
              </motion.h2>
              
              {/* Subtext */}
              <motion.p
                className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed font-light"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Transform your vision into reality with our world-class engineering team. 
                Let's build something extraordinary together.
              </motion.p>
              
              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {/* Primary CTA */}
                <Link href="/contact">
                  <motion.button
                    className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-12 py-6 rounded-2xl font-semibold text-lg overflow-hidden shadow-2xl"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 25px 50px rgba(6, 182, 212, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Animated background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      animate={{
                        x: [-100, 300]
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 3
                      }}
                    />
                    
                    <span className="relative z-10 flex items-center space-x-3">
                      <Calendar className="w-6 h-6" />
                      <span>Schedule Strategy Call</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </motion.button>
                </Link>
                
                {/* Secondary CTA */}
                <Link href="/contact">
                  <motion.button
                    className="group glass-effect text-white px-12 py-6 rounded-2xl font-semibold text-lg border border-white/20 hover:border-cyan-500/50 transition-all duration-300"
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "rgba(255, 255, 255, 0.1)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="flex items-center space-x-3">
                      <MessageCircle className="w-6 h-6" />
                      <span>Start a Conversation</span>
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
              
              {/* Trust Indicators */}
              <motion.div
                className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-400"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>Free consultation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <span>No commitment required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <span>Response within 24 hours</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}