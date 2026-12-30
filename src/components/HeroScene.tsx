import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Scene({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null)
  const cage = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const accent = dark ? '#4f8cff' : '#2f6bff'
  const accent2 = dark ? '#ff8a3d' : '#f2711c'

  // Auto-fit sculpture inside any canvas aspect ratio so the outer ring & cubes never clip.
  const fitScale = Math.min(1.04, Math.min(viewport.width, viewport.height) / 6.7)

  useFrame((state, dt) => {
    const g = group.current
    if (g) {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, state.pointer.x * 0.45, 0.05)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.32, 0.05)
    }
    if (cage.current) {
      cage.current.rotation.y += dt * 0.15
      cage.current.rotation.z += dt * 0.08
    }
    if (ring.current) ring.current.rotation.z -= dt * 0.25
  })

  const cubes = [
    [2.25, 1.15, -0.4],
    [-2.2, -1.05, 0.2],
    [-1.85, 1.55, -0.8],
    [1.95, -1.45, 0.5],
    [0.35, 2.25, -0.9],
    [-0.5, -2.2, -0.3],
  ] as const

  return (
    <group ref={group} scale={fitScale}>
      <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.85}>
        <mesh>
          <icosahedronGeometry args={[1.18, 8]} />
          <MeshDistortMaterial color={accent} distort={0.3} speed={2} roughness={0.15} metalness={0.55} />
        </mesh>
      </Float>
      <mesh ref={cage}>
        <icosahedronGeometry args={[1.88, 1]} />
        <meshBasicMaterial color={accent2} wireframe transparent opacity={dark ? 0.38 : 0.52} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.52, 0.018, 16, 140]} />
        <meshBasicMaterial color={accent} transparent opacity={0.68} />
      </mesh>
      {cubes.map((p, i) => (
        <Float key={i} speed={1.8 + i * 0.25} rotationIntensity={1.6} floatIntensity={0.75}>
          <mesh position={p as unknown as [number, number, number]} scale={0.15 + (i % 3) * 0.055}>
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
      camera={{ position: [0, 0, 9.2], fov: 40 }}
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      eventSource={document.getElementById('root')!}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={dark ? 0.55 : 0.95} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={dark ? '#ff8a3d' : '#f2711c'} />
      <pointLight position={[3, 2, -2]} intensity={25} color="#8b5cf6" />
      <Scene dark={dark} />
    </Canvas>
  )
}
