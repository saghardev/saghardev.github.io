import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Scene({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null)
  const cage = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const accent = dark ? '#4f8cff' : '#2f6bff'
  const accent2 = dark ? '#ff8a3d' : '#f2711c'

  useFrame((state, dt) => {
    const g = group.current
    if (g) {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.6, 0.05)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.4, 0.05)
    }
    if (cage.current) {
      cage.current.rotation.y += dt * 0.15
      cage.current.rotation.z += dt * 0.08
    }
    if (ring.current) ring.current.rotation.z -= dt * 0.25
  })

  const cubes = [
    [2.6, 1.2, -0.5],
    [-2.5, -1.1, 0.2],
    [-2.1, 1.7, -1],
    [2.2, -1.6, 0.6],
    [0.4, 2.5, -1.2],
    [-0.6, -2.5, -0.4],
  ] as const

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh>
          <icosahedronGeometry args={[1.25, 8]} />
          <MeshDistortMaterial color={accent} distort={0.32} speed={2} roughness={0.15} metalness={0.55} />
        </mesh>
      </Float>
      <mesh ref={cage}>
        <icosahedronGeometry args={[2, 1]} />
        <meshBasicMaterial color={accent2} wireframe transparent opacity={dark ? 0.35 : 0.5} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.7, 0.015, 16, 120]} />
        <meshBasicMaterial color={accent} transparent opacity={0.6} />
      </mesh>
      {cubes.map((p, i) => (
        <Float key={i} speed={2 + i * 0.3} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={p as unknown as [number, number, number]} scale={0.16 + (i % 3) * 0.06}>
            <boxGeometry />
            <meshStandardMaterial color={i % 2 ? accent : accent2} roughness={0.3} metalness={0.4} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

export default function HeroScene({ dark, active }: { dark: boolean; active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      eventSource={document.getElementById('root')!}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={dark ? 0.5 : 0.9} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={dark ? '#ff8a3d' : '#f2711c'} />
      <pointLight position={[3, 2, -2]} intensity={25} color="#8b5cf6" />
      <Scene dark={dark} />
    </Canvas>
  )
}
