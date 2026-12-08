import { useFrame } from '@react-three/fiber'
import { useRef, type ReactNode } from 'react'
import * as THREE from 'three'

/**
 * Group that eases between its assembled position and an exploded offset.
 */
export function ExplodePart({
  position = [0, 0, 0],
  offset,
  explode,
  children,
}: {
  position?: [number, number, number]
  offset: [number, number, number]
  explode: boolean
  children: ReactNode
}) {
  const ref = useRef<THREE.Group>(null)
  const target = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    const k = explode ? 1 : 0
    target.current.set(position[0] + offset[0] * k, position[1] + offset[1] * k, position[2] + offset[2] * k)
    g.position.lerp(target.current, 1 - Math.exp(-delta * 5))
  })

  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  )
}
