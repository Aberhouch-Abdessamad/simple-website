import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { ExplodePart } from '../core/ExplodePart'
import { Hotspot } from '../core/Hotspot'
import { NO_HOTSPOTS, type HotspotContext } from '../core/hotspots'
import { materials } from '../materials'
import { Hydrant, PipeFlange, PipeRun } from '../parts'

/*
 * Fire hydrant protection — solution concept:
 * hydrant above ground, supply branch below ground, connected solenoid valve in
 * a secured concrete chamber with autonomous power and a wireless module.
 * The chamber is shown as a cutaway (front wall removed).
 */

const CH = { x: -0.9, w: 1.4, h: 1.08, d: 1.06, top: -0.04, wall: 0.08 } // chamber
const PIPE_Y = -0.84
const PIPE_R = 0.085

function Cable({ points }: { points: [number, number, number][] }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
    return new THREE.TubeGeometry(curve, 48, 0.012, 8, false)
  }, [points])
  return <mesh geometry={geo} material={materials.rubber} />
}

function StatusLed({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (ref.current) ref.current.visible = Math.sin(clock.elapsedTime * 3) > -0.4
  })
  return (
    <mesh ref={ref} position={position} material={materials.accentGlow}>
      <sphereGeometry args={[0.018, 12, 12]} />
    </mesh>
  )
}

const CABLES: [number, number, number][][] = [
  [
    [-1.35, -0.55, -0.3],
    [-1.25, -0.42, -0.15],
    [-1.02, -0.44, -0.04],
    [-0.94, -0.5, 0],
  ],
  [
    [-0.42, -0.62, -0.37],
    [-0.55, -0.52, -0.2],
    [-0.76, -0.46, -0.05],
    [-0.86, -0.5, 0],
  ],
]

export function HydrantSystem({
  explode = false,
  hotspots = NO_HOTSPOTS,
  showUnderground = true,
}: {
  explode?: boolean
  hotspots?: HotspotContext
  showUnderground?: boolean
}) {
  const chamberY = CH.top - CH.h / 2

  return (
    <group position={[0.55, 0, 0]}>
      {/* Ground: translucent slab with survey grid */}
      <mesh position={[-0.6, -0.02, 0]} material={materials.ground} receiveShadow>
        <boxGeometry args={[6.4, 0.04, 3.6]} />
      </mesh>
      <gridHelper args={[6.4, 32, '#2586a6', '#183f5b']} position={[-0.6, 0.002, 0]} scale={[1, 1, 3.6 / 6.4]} />

      {/* Hydrant */}
      <ExplodePart offset={[0, 0.55, 0]} explode={explode} position={[0.9, 0, 0]}>
        <Hydrant />
        <Hotspot ctx={hotspots} id="hydrant" position={[0.25, 1.0, 0.1]} />
      </ExplodePart>

      {showUnderground && (
        <>
          {/* Supply pipe: riser + branch */}
          <PipeRun from={[0.9, -0.02, 0]} to={[0.9, PIPE_Y, 0]} radius={PIPE_R} />
          <mesh position={[0.9, PIPE_Y, 0]} material={materials.ductile}>
            <sphereGeometry args={[PIPE_R * 1.05, 24, 16]} />
          </mesh>
          <PipeRun from={[0.9, PIPE_Y, 0]} to={[-2.9, PIPE_Y, 0]} radius={PIPE_R} />
          <group position={[-2.3, PIPE_Y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <PipeFlange radius={PIPE_R} />
          </group>
          <Hotspot ctx={hotspots} id="pipe" position={[-2.0, PIPE_Y + 0.16, 0.12]} />

          {/* Secured concrete chamber (cutaway) */}
          <ExplodePart offset={[0, -0.3, -0.55]} explode={explode} position={[CH.x, chamberY, 0]}>
            <mesh material={materials.concrete} position={[0, -CH.h / 2 + CH.wall / 2, 0]} receiveShadow>
              <boxGeometry args={[CH.w, CH.wall, CH.d]} />
            </mesh>
            <mesh material={materials.concrete} position={[0, 0, -CH.d / 2 + CH.wall / 2]} receiveShadow castShadow>
              <boxGeometry args={[CH.w, CH.h, CH.wall]} />
            </mesh>
            {[-1, 1].map((s) => (
              <mesh key={s} material={materials.concrete} position={[(s * (CH.w - CH.wall)) / 2, 0, 0]} receiveShadow castShadow>
                <boxGeometry args={[CH.wall, CH.h, CH.d]} />
              </mesh>
            ))}
            {/* low front stub to read the cutaway */}
            <mesh material={materials.concrete} position={[0, -CH.h / 2 + 0.12, CH.d / 2 - CH.wall / 2]}>
              <boxGeometry args={[CH.w, 0.24, CH.wall]} />
            </mesh>
            <Hotspot ctx={hotspots} id="enclosure" position={[-CH.w / 2 + 0.04, 0.2, CH.d / 2]} />
          </ExplodePart>

          {/* Chamber cover */}
          <ExplodePart offset={[0, 0.9, 0]} explode={explode} position={[CH.x, 0.0, 0]}>
            <mesh material={materials.castIron} castShadow receiveShadow>
              <boxGeometry args={[CH.w + 0.08, 0.05, CH.d + 0.08]} />
            </mesh>
            {Array.from({ length: 7 }, (_, i) => (
              <mesh key={i} material={materials.darkSteel} position={[-0.54 + i * 0.18, 0.03, 0]}>
                <boxGeometry args={[0.03, 0.012, CH.d - 0.1]} />
              </mesh>
            ))}
            <Hotspot ctx={hotspots} id="lid" position={[0.45, 0.1, 0.35]} />
          </ExplodePart>

          {/* Connected solenoid valve */}
          <ExplodePart offset={[0, 0.6, 0.85]} explode={explode} position={[CH.x, PIPE_Y, 0]}>
            <group rotation={[0, 0, Math.PI / 2]}>
              <mesh material={materials.darkSteel} castShadow>
                <cylinderGeometry args={[0.13, 0.13, 0.34, 32]} />
              </mesh>
              {[-1, 1].map((s) => (
                <PipeFlange key={s} radius={0.11} position={[0, s * 0.19, 0]} />
              ))}
            </group>
            <mesh material={materials.darkSteel} position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.05, 0.06, 0.1, 20]} />
            </mesh>
            <mesh material={materials.housingDark} position={[0, 0.3, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 0.2, 32]} />
            </mesh>
            <mesh material={materials.housing} position={[0, 0.45, 0]} castShadow>
              <boxGeometry args={[0.24, 0.12, 0.2]} />
            </mesh>
            <StatusLed position={[0.08, 0.45, 0.105]} />
            <Hotspot ctx={hotspots} id="valve" position={[0.2, 0.5, 0.15]} />
          </ExplodePart>

          {/* Battery pack with backup */}
          <ExplodePart offset={[-0.45, 0.55, 0.55]} explode={explode} position={[-1.35, -0.7, -0.36]}>
            <mesh material={materials.housingDark} castShadow>
              <boxGeometry args={[0.36, 0.3, 0.18]} />
            </mesh>
            <mesh material={materials.accentGlow} position={[0, 0.08, 0.092]}>
              <boxGeometry args={[0.26, 0.012, 0.004]} />
            </mesh>
            <mesh material={materials.gunmetal} position={[0, -0.21, 0]} castShadow>
              <boxGeometry args={[0.3, 0.12, 0.16]} />
            </mesh>
            <Hotspot ctx={hotspots} id="power" position={[0, 0.25, 0.12]} />
          </ExplodePart>

          {/* Wireless communication module */}
          <ExplodePart offset={[0.55, 1.0, 0.45]} explode={explode} position={[-0.42, -0.5, -0.42]}>
            <mesh material={materials.housing} castShadow>
              <boxGeometry args={[0.2, 0.28, 0.1]} />
            </mesh>
            <mesh material={materials.housingDark} position={[0, 0.02, 0.052]}>
              <boxGeometry args={[0.14, 0.14, 0.004]} />
            </mesh>
            <mesh material={materials.darkSteel} position={[0.06, 0.3, 0]}>
              <cylinderGeometry args={[0.012, 0.016, 0.34, 10]} />
            </mesh>
            <StatusLed position={[-0.05, -0.09, 0.055]} />
            <Hotspot ctx={hotspots} id="comms" position={[0.06, 0.52, 0.05]} />
          </ExplodePart>

          {!explode && CABLES.map((pts, i) => <Cable key={i} points={pts} />)}
        </>
      )}
    </group>
  )
}
