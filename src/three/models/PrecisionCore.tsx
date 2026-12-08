import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { materials } from '../materials'

/**
 * Abstract machined "core" used as the brand object on About / Contact pages:
 * concentric precision rings rotating on different axes around a steel core.
 */
export function PrecisionCore({ animate = true }: { animate?: boolean }) {
  const rings = useRef<(THREE.Group | null)[]>([])
  const sensors = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    if (!animate) return
    rings.current.forEach((r, i) => {
      if (!r) return
      r.rotation.x += delta * (0.08 + i * 0.05) * (i % 2 ? -1 : 1)
      r.rotation.y += delta * (0.12 - i * 0.02)
    })
    if (sensors.current) sensors.current.rotation.y -= delta * 0.25
  })

  return (
    <group>
      <mesh material={materials.steel} castShadow>
        <icosahedronGeometry args={[0.55, 4]} />
      </mesh>
      <mesh material={materials.accentGlow}>
        <torusGeometry args={[0.58, 0.006, 8, 96]} />
      </mesh>
      {[
        { r: 0.95, tube: 0.06, mat: materials.brushed, seg: 6 },
        { r: 1.3, tube: 0.035, mat: materials.copper, seg: 64 },
        { r: 1.65, tube: 0.05, mat: materials.darkSteel, seg: 8 },
      ].map((ring, i) => (
        <group key={i} ref={(el) => {
            rings.current[i] = el
          }} rotation={[i * 0.7, i * 0.4, 0]}>
          <mesh material={ring.mat} castShadow>
            <torusGeometry args={[ring.r, ring.tube, ring.seg === 64 ? 24 : 4, ring.seg === 64 ? 160 : 120]} />
          </mesh>
          {/* machined index marks */}
          {Array.from({ length: 24 }, (_, k) => {
            const a = (k / 24) * Math.PI * 2
            return (
              <mesh key={k} material={materials.steel} position={[Math.cos(a) * ring.r, Math.sin(a) * ring.r, 0]} rotation={[0, 0, a]}>
                <boxGeometry args={[ring.tube * 2.6, 0.012, ring.tube * 2.6]} />
              </mesh>
            )
          })}
        </group>
      ))}
      <group ref={sensors}>
        {Array.from({ length: 6 }, (_, k) => {
          const a = (k / 6) * Math.PI * 2
          return (
            <mesh key={k} material={k % 3 === 0 ? materials.signalGlow : materials.accentGlow} position={[Math.cos(a) * 2.05, Math.sin(k) * 0.3, Math.sin(a) * 2.05]}>
              <sphereGeometry args={[0.03, 12, 12]} />
            </mesh>
          )
        })}
      </group>
      <mesh>
        <sphereGeometry args={[2.3, 32, 24]} />
        <meshBasicMaterial color="#2586a6" wireframe transparent opacity={0.06} />
      </mesh>
    </group>
  )
}
