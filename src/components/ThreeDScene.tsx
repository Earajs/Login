import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function FloatingOrb({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!meshRef.current) return

    // Smooth mouse follow with easing
    const targetRotationX = mousePosition.y * 0.3
    const targetRotationY = mousePosition.x * 0.3

    meshRef.current.rotation.x += (targetRotationX - meshRef.current.rotation.x) * 0.05
    meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.05

    // Gentle floating animation
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
  })

  return (
    <Sphere
      ref={meshRef}
      args={[1.5, 64, 64]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.1 : 1}
    >
      <MeshDistortMaterial
        color="#2F2F33"
        emissive="#2F2F33"
        emissiveIntensity={0.1}
        roughness={0.4}
        metalness={0.8}
        distort={0.4}
        speed={2}
      />
    </Sphere>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#F5F6F7" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4A4A50" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.8}
        castShadow
      />
    </>
  )
}

export default function ThreeDScene({ mousePosition }: { mousePosition: { x: number; y: number } }) {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Lights />
        <FloatingOrb mousePosition={mousePosition} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
