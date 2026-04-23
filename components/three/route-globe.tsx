'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function GlobeMesh() {
  const globeRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.18
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.08
  })

  return (
    <group>
      <mesh ref={globeRef}>
        <sphereGeometry args={[1.45, 64, 64]} />
        <meshStandardMaterial
          color="#0f1720"
          metalness={0.45}
          roughness={0.35}
          emissive="#0b1117"
        />
      </mesh>

      <group ref={ringRef}>
        <mesh rotation={[0.6, 0.15, 0.2]}>
          <torusGeometry args={[2.1, 0.01, 16, 200]} />
          <meshStandardMaterial
            color="#fcd34d"
            emissive="#f59e0b"
            emissiveIntensity={0.5}
          />
        </mesh>

        <mesh rotation={[-0.5, 0.6, -0.3]}>
          <torusGeometry args={[1.75, 0.008, 16, 200]} />
          <meshStandardMaterial
            color="#fde68a"
            emissive="#f59e0b"
            emissiveIntensity={0.35}
          />
        </mesh>

        <mesh rotation={[0.1, -0.9, 0.7]}>
          <torusGeometry args={[2.35, 0.006, 16, 200]} />
          <meshStandardMaterial
            color="#fff7ed"
            emissive="#fbbf24"
            emissiveIntensity={0.22}
          />
        </mesh>
      </group>
    </group>
  )
}

export function RouteGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 4, 4]} intensity={2} color="#fff4d7" />
      <GlobeMesh />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </Canvas>
  )
}