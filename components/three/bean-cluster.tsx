'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function Bean({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number]
  color: string
  scale?: number
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.35
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.15
  })

  return (
    <mesh ref={ref} position={position} scale={[1.1 * scale, 1.55 * scale, 0.95 * scale]}>
      <sphereGeometry args={[0.8, 32, 32]} />
      <meshStandardMaterial color={color} metalness={0.32} roughness={0.42} />
    </mesh>
  )
}

export function BeanCluster() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 3, 4]} intensity={2} color="#ffe8bf" />

      <Float speed={1.4} rotationIntensity={0.7} floatIntensity={1.2}>
        <group rotation={[0.2, -0.4, 0.1]}>
          <Bean position={[-1.4, 0.4, 0]} color="#60331a" scale={1} />
          <Bean position={[0.1, -0.1, -0.5]} color="#4b2713" scale={0.95} />
          <Bean position={[1.5, 0.5, 0.4]} color="#77411e" scale={1.05} />
          <Bean position={[0.6, 1.2, -0.2]} color="#5a2f16" scale={0.62} />
          <Bean position={[-0.7, -1.1, 0.3]} color="#6b3719" scale={0.7} />
        </group>
      </Float>

      <Environment preset="sunset" />
    </Canvas>
  )
}