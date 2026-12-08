import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { materials } from './materials'

type Vec3 = [number, number, number]

/* ------------------------------------------------------------------ pipes */

function useSegment(from: Vec3, to: Vec3) {
  const key = `${from.join(',')}|${to.join(',')}`
  return useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const length = dir.length()
    const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize())
    const position = a.clone().add(b).multiplyScalar(0.5)
    return { position, quaternion, length, dir: dir.normalize(), a }
  }, [key]) // eslint-disable-line react-hooks/exhaustive-deps -- `key` serialises from/to
}

/** Straight pipe between two points, with optional flanged ends. */
export function PipeRun({
  from,
  to,
  radius,
  material = materials.ductile,
  flanges = false,
  segments = 32,
}: {
  from: Vec3
  to: Vec3
  radius: number
  material?: THREE.Material
  flanges?: boolean
  segments?: number
}) {
  const { position, quaternion, length } = useSegment(from, to)
  return (
    <group position={position} quaternion={quaternion}>
      <mesh material={material} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, length, segments, 1, material === materials.glass]} />
      </mesh>
      {flanges &&
        [-1, 1].map((s) => (
          <PipeFlange key={s} radius={radius} position={[0, (s * length) / 2 - s * 0.03, 0]} />
        ))}
    </group>
  )
}

/** Bolted pipe flange (oriented along local Y). */
export function PipeFlange({ radius, position = [0, 0, 0] }: { radius: number; position?: Vec3 }) {
  const bolts = 8
  return (
    <group position={position}>
      <mesh material={materials.darkSteel} castShadow>
        <cylinderGeometry args={[radius * 1.55, radius * 1.55, 0.06, 40]} />
      </mesh>
      {Array.from({ length: bolts }, (_, i) => {
        const a = (i / bolts) * Math.PI * 2
        return (
          <mesh key={i} material={materials.steel} position={[Math.cos(a) * radius * 1.3, 0, Math.sin(a) * radius * 1.3]}>
            <cylinderGeometry args={[radius * 0.1, radius * 0.1, 0.1, 6]} />
          </mesh>
        )
      })}
    </group>
  )
}

/* ------------------------------------------------------------------ water flow */

/**
 * Instanced particles travelling inside a pipe segment.
 * `speed` eases toward its target so the flow can stop smoothly (valve closure).
 */
export function WaterFlow({
  from,
  to,
  radius,
  count = 140,
  size = 0.035,
  speed = 1,
}: {
  from: Vec3
  to: Vec3
  radius: number
  count?: number
  size?: number
  speed?: number
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const { length, dir, a } = useSegment(from, to)
  const current = useRef(speed)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const data = useMemo(() => {
    // orthonormal basis perpendicular to the flow direction
    const up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)
    const u = new THREE.Vector3().crossVectors(dir, up).normalize()
    const v = new THREE.Vector3().crossVectors(dir, u).normalize()
    const particles = Array.from({ length: count }, () => {
      const r = Math.sqrt(Math.random()) * radius
      const theta = Math.random() * Math.PI * 2
      return {
        t: Math.random(),
        ou: Math.cos(theta) * r,
        ov: Math.sin(theta) * r,
        // particles near the centre move faster (laminar profile)
        k: 0.6 + 0.6 * (1 - r / radius),
        s: 0.6 + Math.random() * 0.8,
      }
    })
    return { u, v, particles }
  }, [count, radius, dir])

  useFrame((_, delta) => {
    const mesh = ref.current
    if (!mesh) return
    current.current += (speed - current.current) * (1 - Math.exp(-delta * 2.5))
    const step = (current.current * delta) / Math.max(length, 0.001)
    const { u, v, particles } = data
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      p.t = (p.t + step * p.k) % 1
      dummy.position.copy(a).addScaledVector(dir, p.t * length).addScaledVector(u, p.ou).addScaledVector(v, p.ov)
      const sc = size * p.s
      dummy.scale.set(sc, sc, sc)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} material={materials.water} frustumCulled={false}>
      <sphereGeometry args={[1, 10, 10]} />
    </instancedMesh>
  )
}

/* ------------------------------------------------------------------ fire hydrant */

/** Procedural pillar fire hydrant (base at y=0, ~1.25 high). */
export function Hydrant(props: { position?: Vec3; rotation?: Vec3; scale?: number }) {
  const bodyGeo = useMemo(() => {
    const pts = [
      [0.2, 0.07],
      [0.2, 0.11],
      [0.185, 0.14],
      [0.185, 0.84],
      [0.215, 0.86],
      [0.215, 0.92],
      [0.19, 0.94],
      [0.2, 0.98],
      [0.2, 1.02],
      [0.17, 1.06],
      [0.12, 1.12],
      [0.075, 1.15],
      [0.075, 1.2],
      [0.001, 1.2],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 56)
  }, [])

  const outlet = (radius: number, len: number) => (
    <>
      <mesh material={materials.hydrantPaint} position={[0, len / 2, 0]} castShadow>
        <cylinderGeometry args={[radius, radius * 1.08, len, 32]} />
      </mesh>
      <mesh material={materials.hydrantCap} position={[0, len + 0.025, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.18, radius * 1.18, 0.05, 32]} />
      </mesh>
      <mesh material={materials.hydrantCap} position={[0, len + 0.07, 0]} castShadow>
        <cylinderGeometry args={[radius * 0.45, radius * 0.45, 0.045, 5]} />
      </mesh>
    </>
  )

  return (
    <group position={props.position} rotation={props.rotation} scale={props.scale}>
      <mesh material={materials.hydrantPaint} position={[0, 0.035, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.32, 0.07, 48]} />
      </mesh>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8
        return (
          <mesh key={i} material={materials.hydrantCap} position={[Math.cos(a) * 0.26, 0.085, Math.sin(a) * 0.26]}>
            <cylinderGeometry args={[0.022, 0.022, 0.04, 6]} />
          </mesh>
        )
      })}
      <mesh geometry={bodyGeo} material={materials.hydrantPaint} castShadow receiveShadow />
      <mesh material={materials.hydrantCap} position={[0, 0.89, 0]}>
        <torusGeometry args={[0.217, 0.012, 12, 56]} />
      </mesh>
      {/* operating nut */}
      <mesh material={materials.hydrantCap} position={[0, 1.235, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.055, 0.07, 5]} />
      </mesh>
      {/* side outlets */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.17, 0.62, 0]} rotation={[0, 0, (-side * Math.PI) / 2]}>
          {outlet(0.062, 0.13)}
        </group>
      ))}
      {/* pumper outlet */}
      <group position={[0, 0.5, 0.165]} rotation={[Math.PI / 2, 0, 0]}>
        {outlet(0.09, 0.13)}
      </group>
    </group>
  )
}
