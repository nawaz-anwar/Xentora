'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function NeuralCore() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { mouse, viewport } = useThree()

  useFrame((state) => {
    if (meshRef.current) {
      // Slow rotation on Y-axis
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
      
      // Breathing scale animation
      const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
      meshRef.current.scale.setScalar(breathe)
      
      // Mouse-based parallax rotation
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mouse.y * viewport.height * 0.05,
        0.02
      )
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        mouse.x * viewport.width * 0.02,
        0.02
      )
    }
  })

  // Create neural network geometry
  const neuralGeometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(1, 2)
  }, [])

  // Create material
  const material = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#00d4ff'),
      emissive: new THREE.Color('#001a33'),
      emissiveIntensity: 0.3,
      roughness: 0.1,
      metalness: 0.9,
      transmission: 0.1,
      thickness: 0.5,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    })
  }, [])

  return (
    <group>
      {/* Floating animation wrapper */}
      <mesh ref={meshRef} geometry={neuralGeometry} material={material} scale={2.5} />
    </group>
  )
}

function NetworkNodes() {
  const nodesRef = useRef<THREE.Group>(null)
  const { mouse } = useThree()

  const nodes = useMemo(() => {
    const nodePositions = []
    for (let i = 0; i < 30; i++) {
      nodePositions.push({
        position: [
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 12
        ],
        scale: Math.random() * 0.08 + 0.03
      })
    }
    return nodePositions
  }, [])

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      
      // React to mouse movement
      nodesRef.current.children.forEach((child, i) => {
        const offset = i * 0.1
        child.position.y += Math.sin(state.clock.elapsedTime + offset) * 0.001
        
        // Subtle mouse interaction
        const mouseInfluence = mouse.x * 0.1 + mouse.y * 0.1
        child.rotation.z = mouseInfluence + state.clock.elapsedTime * 0.5
      })
    }
  })

  const nodeGeometry = useMemo(() => new THREE.SphereGeometry(1, 8, 8), [])
  const nodeMaterial = useMemo(() => new THREE.MeshBasicMaterial({ 
    color: '#8b5cf6', 
    opacity: 0.6, 
    transparent: true 
  }), [])

  return (
    <group ref={nodesRef}>
      {nodes.map((node, i) => (
        <mesh 
          key={i} 
          position={node.position as [number, number, number]} 
          scale={node.scale}
          geometry={nodeGeometry}
          material={nodeMaterial}
        />
      ))}
    </group>
  )
}

function ConnectionLines() {
  const linesRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.01
    }
  })

  const connections = useMemo(() => {
    const lines = []
    for (let i = 0; i < 15; i++) {
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      )
      const end = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      )
      lines.push({ start, end })
    }
    return lines
  }, [])

  const lineMaterial = useMemo(() => new THREE.LineBasicMaterial({ 
    color: '#00d4ff', 
    opacity: 0.3, 
    transparent: true 
  }), [])

  return (
    <group ref={linesRef}>
      {connections.map((connection, i) => {
        const points = [connection.start, connection.end]
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        
        return (
          <line key={i} geometry={geometry} material={lineMaterial} />
        )
      })}
    </group>
  )
}

export function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
          <directionalLight position={[0, 5, 5]} intensity={0.4} />
          
          {/* Depth fog */}
          <fog attach="fog" args={['#0a0a0a', 5, 20]} />
          
          {/* 3D Objects */}
          <NeuralCore />
          <NetworkNodes />
          <ConnectionLines />
        </Suspense>
      </Canvas>
    </div>
  )
}