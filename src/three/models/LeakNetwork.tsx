import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Hotspot } from '../core/Hotspot'
import { NO_HOTSPOTS, type HotspotContext } from '../core/hotspots'
import { materials } from '../materials'
import { PipeFlange, PipeRun, WaterFlow } from '../parts'

/*
 * Monitored water supply — solution concept:
 * pulse-output meter → communicating module, motorised valve for remote
 * shut-off, and an illustrative leak downstream of the meter.
 */

const PIPE_R = 0.26
const METER_X = -1.35
const VALVE_X = 0.25
const LEAK_X = 1.65
const FLOOR_Y = -1.05

function Coupling({ x }: { x: number }) {
  return (
    <group position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <mesh material={materials.steel} castShadow>
        <cylinderGeometry args={[PIPE_R * 1.14, PIPE_R * 1.14, 0.16, 40]} />
      </mesh>
      <mesh material={materials.darkSteel} position={[0, 0.09, 0]}>
        <torusGeometry args={[PIPE_R * 1.12, 0.012, 10, 48]} />
      </mesh>
    </group>
  )
}

function Cable({ points }: { points: [number, number, number][] }) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 64, 0.014, 8, false),
    [points],
  )
  return <mesh geometry={geo} material={materials.rubber} />
}

const PULSE_CABLE: [number, number, number][] = [
  [METER_X + 0.1, 0.53, 0.06],
  [METER_X + 0.2, 0.8, 0.25],
  [-0.95, 1.0, 0.5],
  [-0.78, 0.98, 0.6],
]
const VALVE_CABLE: [number, number, number][] = [
  [VALVE_X - 0.1, 0.62, 0.05],
  [VALVE_X - 0.2, 0.95, 0.3],
  [-0.3, 1.05, 0.55],
  [-0.5, 1.0, 0.6],
]

/** Falling droplets, a spreading puddle and an alert ring at the leak point. */
function LeakEffect({ active }: { active: boolean }) {
  const drops = useRef<THREE.InstancedMesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const puddle = useRef<THREE.Mesh>(null)
  const level = useRef(0)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const ringMat = useMemo(() => {
    const m = materials.signalGlow.clone()
    m.transparent = true
    return m
  }, [])
  const puddleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#58b8d2', emissive: '#2586a6', emissiveIntensity: 0.6, transparent: true, opacity: 0.5, roughness: 0.05 }),
    [],
  )
  const seeds = useMemo(() => Array.from({ length: 26 }, () => ({ t: Math.random(), dx: (Math.random() - 0.5) * 0.12, dz: (Math.random() - 0.5) * 0.12, s: 0.7 + Math.random() * 0.6 })), [])

  useFrame(({ clock }, delta) => {
    level.current += ((active ? 1 : 0) - level.current) * (1 - Math.exp(-delta * 3))
    const L = level.current
    const mesh = drops.current
    if (mesh) {
      const fall = -PIPE_R - FLOOR_Y
      seeds.forEach((d, i) => {
        d.t = (d.t + delta * 0.9 * d.s) % 1
        const y = -PIPE_R - d.t * d.t * fall
        dummy.position.set(LEAK_X + d.dx * (1 + d.t), y, d.dz * (1 + d.t))
        const sc = 0.028 * d.s * L
        dummy.scale.set(sc, sc * 1.5, sc)
        dummy.updateMatrix()
        mesh.setMatrixAt(i, dummy.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.visible = L > 0.01
    }
    if (ring.current) {
      const p = (clock.elapsedTime * 0.7) % 1
      ring.current.scale.setScalar(1 + p * 1.6)
      ringMat.opacity = (1 - p) * L
      ring.current.visible = L > 0.01
    }
    if (puddle.current) {
      puddle.current.scale.setScalar(0.001 + L * 1)
      puddleMat.opacity = 0.45 * L
    }
  })

  return (
    <>
      <instancedMesh ref={drops} args={[undefined, undefined, seeds.length]} material={materials.water} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 8]} />
      </instancedMesh>
      <mesh ref={ring} position={[LEAK_X, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={ringMat}>
        <torusGeometry args={[PIPE_R * 1.3, 0.008, 8, 64]} />
      </mesh>
      <mesh ref={puddle} position={[LEAK_X, FLOOR_Y + 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} material={puddleMat}>
        <circleGeometry args={[0.55, 48]} />
      </mesh>
    </>
  )
}

function ModuleLed({ alert }: { alert: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.material = alert ? materials.signalGlow : materials.accentGlow
    ref.current.visible = alert ? Math.sin(clock.elapsedTime * 10) > 0 : Math.sin(clock.elapsedTime * 2.5) > -0.3
  })
  return (
    <mesh ref={ref} position={[0.12, 0.17, 0.085]}>
      <sphereGeometry args={[0.022, 12, 12]} />
    </mesh>
  )
}

function ValveIndicator({ closed }: { closed: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(() => {
    if (ref.current) ref.current.material = closed ? materials.signalGlow : materials.accentGlow
  })
  return (
    <mesh ref={ref} position={[0, 0.13, 0.135]}>
      <circleGeometry args={[0.035, 24]} />
    </mesh>
  )
}

export function LeakNetwork({
  leak = true,
  valveClosed = false,
  hotspots = NO_HOTSPOTS,
  compact = false,
}: {
  leak?: boolean
  valveClosed?: boolean
  hotspots?: HotspotContext
  compact?: boolean
}) {
  const flowing = !valveClosed
  return (
    <group position={[0, 0.25, 0]}>
      {/* Floor */}
      <mesh position={[0, FLOOR_Y - 0.02, 0]} material={materials.ground} receiveShadow>
        <boxGeometry args={[7, 0.04, 3.2]} />
      </mesh>
      <gridHelper args={[7, 35, '#2586a6', '#183f5b']} position={[0, FLOOR_Y + 0.001, 0]} scale={[1, 1, 3.2 / 7]} />

      {/* Transparent main pipe with water flow */}
      <PipeRun from={[-3.2, 0, 0]} to={[3.2, 0, 0]} radius={PIPE_R} material={materials.glass} segments={48} />
      <WaterFlow from={[-3.2, 0, 0]} to={[3.2, 0, 0]} radius={PIPE_R * 0.78} count={compact ? 90 : 170} speed={flowing ? 1.1 : 0} />
      {[-2.6, LEAK_X, 2.75].map((x) => (
        <Coupling key={x} x={x} />
      ))}
      <Hotspot ctx={hotspots} id="pipe" position={[-2.4, PIPE_R + 0.15, 0.1]} />

      {/* Supports */}
      {[-2.2, 1.0, 2.4].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <PipeRun from={[0, -PIPE_R, 0]} to={[0, FLOOR_Y, 0]} radius={0.03} material={materials.darkSteel} />
          <mesh material={materials.darkSteel} position={[0, -PIPE_R - 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[PIPE_R + 0.02, 0.02, 8, 32, Math.PI]} />
          </mesh>
        </group>
      ))}

      {/* Water meter with pulse output */}
      <group position={[METER_X, 0, 0]}>
        <group rotation={[0, 0, Math.PI / 2]}>
          <mesh material={materials.brass} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.52, 40]} />
          </mesh>
          {[-1, 1].map((s) => (
            <PipeFlange key={s} radius={PIPE_R * 0.92} position={[0, s * 0.28, 0]} />
          ))}
        </group>
        <mesh material={materials.housingDark} position={[0, 0.36, 0]} castShadow>
          <cylinderGeometry args={[0.21, 0.21, 0.14, 40]} />
        </mesh>
        <mesh material={materials.housing} position={[0, 0.432, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.05, 0.19, 40]} />
        </mesh>
        <mesh material={materials.glass} position={[0, 0.44, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.012, 40]} />
        </mesh>
        {/* pulse emitter clipped on the register */}
        <mesh material={materials.housing} position={[0.1, 0.49, 0.02]} castShadow>
          <boxGeometry args={[0.13, 0.08, 0.15]} />
        </mesh>
        <Hotspot ctx={hotspots} id="meter" position={[-0.3, 0.42, 0.2]} />
        <Hotspot ctx={hotspots} id="pulse" position={[0.25, 0.62, 0.05]} />
      </group>

      {/* Motorised valve */}
      <group position={[VALVE_X, 0, 0]}>
        <mesh material={materials.darkSteel} castShadow>
          <sphereGeometry args={[0.3, 32, 24]} />
        </mesh>
        <group rotation={[0, 0, Math.PI / 2]}>
          {[-1, 1].map((s) => (
            <PipeFlange key={s} radius={PIPE_R * 0.92} position={[0, s * 0.3, 0]} />
          ))}
        </group>
        <mesh material={materials.darkSteel} position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.18, 16]} />
        </mesh>
        <group position={[0, 0.58, 0]}>
          <mesh material={materials.housingDark} castShadow>
            <boxGeometry args={[0.34, 0.26, 0.26]} />
          </mesh>
          <ValveIndicator closed={valveClosed} />
        </group>
        <Hotspot ctx={hotspots} id="valve" position={[0.25, 0.8, 0.15]} />
      </group>

      {/* Communicating module on a wall bracket */}
      <group position={[-0.65, 1.0, 0.62]}>
        <mesh material={materials.housing} castShadow>
          <boxGeometry args={[0.42, 0.56, 0.16]} />
        </mesh>
        <mesh material={materials.housingDark} position={[0, -0.03, 0.082]}>
          <boxGeometry args={[0.32, 0.3, 0.004]} />
        </mesh>
        <mesh material={materials.darkSteel} position={[0.14, 0.45, 0]}>
          <cylinderGeometry args={[0.014, 0.018, 0.36, 10]} />
        </mesh>
        <ModuleLed alert={leak && flowing} />
        <Hotspot ctx={hotspots} id="module" position={[-0.28, 0.32, 0.1]} />
      </group>
      <Cable points={PULSE_CABLE} />
      <Cable points={VALVE_CABLE} />

      {/* Leak */}
      <LeakEffect active={leak && flowing} />
      <Hotspot ctx={hotspots} id="leak" position={[LEAK_X + 0.2, -0.5, 0.25]} />
    </group>
  )
}
