"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"
import dynamic from "next/dynamic"

const RodOfAsclepiusCanvas = dynamic(() => import("./rod-of-asclepius-canvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/5 to-emerald-500/5 rounded-lg">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
        <p className="text-sm text-muted-foreground">Loading 3D Model...</p>
      </div>
    </div>
  ),
})

function RodModel() {
  const groupRef = useRef<THREE.Group>(null)
  const snakeRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
    }
    if (snakeRef.current) {
      snakeRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 2) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Central Staff */}
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 8, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Staff Top Sphere */}
      <mesh position={[0, 4.2, 0]} castShadow>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Snake wrapping around the staff */}
      <group ref={snakeRef}>
        {/* Snake body segments */}
        {Array.from({ length: 40 }).map((_, i) => {
          const t = i / 40
          const angle = t * Math.PI * 4 // 2 full wraps
          const radius = 0.4
          const x = Math.cos(angle) * radius
          const z = Math.sin(angle) * radius
          const y = (t - 0.5) * 7 // Height along the staff
          const size = 0.12 * (1 - Math.abs(t - 0.5) * 0.3) // Taper towards ends

          return (
            <mesh key={i} position={[x, y, z]} castShadow>
              <sphereGeometry args={[size, 16, 16]} />
              <meshStandardMaterial
                color={t < 0.1 ? "#10b981" : "#059669"}
                metalness={0.6}
                roughness={0.3}
                emissive={t < 0.1 ? "#10b981" : "#000000"}
                emissiveIntensity={t < 0.1 ? 0.3 : 0}
              />
            </mesh>
          )
        })}

        {/* Snake Head */}
        <mesh position={[0.4, 3.5, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
          <coneGeometry args={[0.2, 0.4, 16]} />
          <meshStandardMaterial
            color="#10b981"
            metalness={0.6}
            roughness={0.3}
            emissive="#10b981"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Snake Eyes */}
        <mesh position={[0.45, 3.6, 0.08]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0.45, 3.6, -0.08]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
        </mesh>
      </group>

      {/* Decorative rings on staff */}
      {[2, 0, -2].map((y, i) => (
        <mesh key={i} position={[0, y, 0]} castShadow>
          <torusGeometry args={[0.25, 0.05, 16, 32]} />
          <meshStandardMaterial color="#3b82f6" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Ambient light particles */}
      {Array.from({ length: 20 }).map((_, i) => {
        const angle = (i / 20) * Math.PI * 2
        const radius = 2 + Math.random() * 0.5
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius
        const y = (Math.random() - 0.5) * 6

        return (
          <mesh key={`particle-${i}`} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#3b82f6" : "#10b981"}
              emissive={i % 2 === 0 ? "#3b82f6" : "#10b981"}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        )
      })}
    </group>
  )
}

export function RodOfAsclepius3D() {
  return (
    <div className="w-full h-full">
      <RodOfAsclepiusCanvas />
    </div>
  )
}
