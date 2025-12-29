'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function PremiumDigitalCore() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Central Digital Core */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2"
        animate={{
          rotateY: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
        style={{
          transform: `translate(-50%, -50%) rotateX(${mousePosition.y * 8}deg) rotateZ(${mousePosition.x * 5}deg)`,
        }}
      >
        {/* Core Sphere with Glow */}
        <div className="relative w-full h-full">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-500 opacity-30 blur-2xl"
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Inner Core */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-60 blur-lg"
            animate={{
              scale: [0.8, 1.4, 0.8],
              rotate: [360, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Solid Core */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400 shadow-2xl"
            animate={{
              scale: [1, 1.2, 1],
              boxShadow: [
                '0 0 20px rgba(6, 182, 212, 0.5)',
                '0 0 40px rgba(6, 182, 212, 0.8)',
                '0 0 20px rgba(6, 182, 212, 0.5)'
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>

      {/* Torus Rings */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute top-1/2 left-1/2 border-2 border-cyan-400/30 rounded-full"
          style={{
            width: `${200 + i * 50}px`,
            height: `${200 + i * 50}px`,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            rotate: i % 2 === 0 ? [0, 360] : [360, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            rotate: { 
              duration: 15 + i * 5, 
              repeat: Infinity, 
              ease: "linear" 
            },
            scale: { 
              duration: 4 + i, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
        />
      ))}

      {/* Orbiting Particles */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 360
        const radius = 250 + Math.random() * 100
        
        return (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-3 h-3 bg-purple-400 rounded-full shadow-lg"
            style={{
              top: '50%',
              left: '50%',
            }}
            animate={{
              rotate: [0, 360],
              x: [
                Math.cos((angle * Math.PI) / 180) * radius,
                Math.cos(((angle + 360) * Math.PI) / 180) * radius
              ],
              y: [
                Math.sin((angle * Math.PI) / 180) * radius,
                Math.sin(((angle + 360) * Math.PI) / 180) * radius
              ],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              x: { duration: 20, repeat: Infinity, ease: "linear" },
              y: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 0.2
              }
            }}
          />
        )
      })}

      {/* Connection Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-40">
        {Array.from({ length: 8 }).map((_, i) => {
          const angle1 = (i / 8) * 360
          const angle2 = ((i + 2) / 8) * 360
          const radius = 200
          
          const x1 = 50 + (Math.cos((angle1 * Math.PI) / 180) * radius) / 10
          const y1 = 50 + (Math.sin((angle1 * Math.PI) / 180) * radius) / 10
          const x2 = 50 + (Math.cos((angle2 * Math.PI) / 180) * radius) / 10
          const y2 = 50 + (Math.sin((angle2 * Math.PI) / 180) * radius) / 10
          
          return (
            <motion.line
              key={`line-${i}`}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="url(#lineGradient)"
              strokeWidth="1"
              strokeDasharray="5,5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 0], 
                opacity: [0, 0.6, 0] 
              }}
              transition={{
                duration: 4,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          )
        })}
        
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Energy Pulses */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`pulse-${i}`}
          className="absolute top-1/2 left-1/2 w-2 h-2 bg-cyan-300 rounded-full"
          animate={{
            scale: [0, 4, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Volumetric Fog Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-transparent via-cyan-500/5 to-transparent"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  )
}