'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle breathing animation
      const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05
      meshRef.current.scale.setScalar(breathe)
      
      // Slow rotation
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  const geometry = useMemo(() => new THREE.SphereGeometry(0.8, 64, 64), [])
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#00d4ff'),
    emissive: new THREE.Color('#001a33'),
    emissiveIntensity: 0.4,
    roughness: 0.1,
    metalness: 0.9,
    transmission: 0.2,
    thickness: 0.5,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  }), [])

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} />
  )
}

function TorusRings() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = state.clock.elapsedTime * 0.2
      ring1Ref.current.rotation.z = state.clock.elapsedTime * 0.1
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = state.clock.elapsedTime * 0.15
      ring2Ref.current.rotation.z = -state.clock.elapsedTime * 0.05
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -state.clock.elapsedTime * 0.1
      ring3Ref.current.rotation.y = state.clock.elapsedTime * 0.25
    }
  })

  const ringGeometry = useMemo(() => new THREE.TorusGeometry(2, 0.02, 16, 100), [])
  const ringGeometry2 = useMemo(() => new THREE.TorusGeometry(2.5, 0.015, 16, 100), [])
  const ringGeometry3 = useMemo(() => new THREE.TorusGeometry(3, 0.01, 16, 100), [])
  
  const ringMaterial = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#00d4ff',
    transparent: true,
    opacity: 0.3,
    side: THREE.DoubleSide,
  }), [])

  return (
    <group>
      <mesh ref={ring1Ref} geometry={ringGeometry} material={ringMaterial} />
      <mesh ref={ring2Ref} geometry={ringGeometry2} material={ringMaterial} />
      <mesh ref={ring3Ref} geometry={ringGeometry3} material={ringMaterial} />
    </group>
  )
}

function OrbitingParticles() {
  const groupRef = useRef<THREE.Group>(null)
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < 12; i++) {
      const radius = 4 + Math.random() * 2
      const angle = (i / 12) * Math.PI * 2
      temp.push({
        position: [
          Math.cos(angle) * radius,
          (Math.random() - 0.5) * 2,
          Math.sin(angle) * radius
        ],
        speed: 0.5 + Math.random() * 0.5
      })
    }
    return temp
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05
      
      groupRef.current.children.forEach((child, i) => {
        const particle = particles[i]
        child.position.y = Math.sin(state.clock.elapsedTime * particle.speed + i) * 0.5
      })
    }
  })

  const particleGeometry = useMemo(() => new THREE.SphereGeometry(0.05, 8, 8), [])
  const particleMaterial = useMemo(() => new THREE.MeshBasicMaterial({ color: '#8b5cf6' }), [])

  return (
    <group ref={groupRef}>
      {particles.map((particle, i) => (
        <mesh 
          key={i} 
          position={particle.position as [number, number, number]}
          geometry={particleGeometry}
          material={particleMaterial}
        />
      ))}
    </group>
  )
}

function ParallaxController() {
  const { mouse, camera } = useThree()
  
  useFrame(() => {
    // Subtle parallax effect
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 0.5, 0.02)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 0.3, 0.02)
    camera.lookAt(0, 0, 0)
  })

  return null
}

function FloatingAnimation({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return <group ref={groupRef}>{children}</group>
}

export function DigitalCore() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <fog attach="fog" args={['#0a0a0a', 8, 25]} />
          <ambientLight intensity={0.1} />
          <pointLight position={[0, 0, 0]} intensity={0.8} color="#00d4ff" />
          <pointLight position={[5, 5, 5]} intensity={0.3} color="#8b5cf6" />
          <directionalLight position={[-5, 5, 5]} intensity={0.2} color="#00d4ff" />
          
          <FloatingAnimation>
            <CoreSphere />
          </FloatingAnimation>
          
          <TorusRings />
          <OrbitingParticles />
          <ParallaxController />
        </Suspense>
      </Canvas>
    </div>
  )
}