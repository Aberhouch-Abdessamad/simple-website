import { useMemo } from 'react'
import * as THREE from 'three'
import { ExplodePart } from '../core/ExplodePart'
import { Hotspot } from '../core/Hotspot'
import { NO_HOTSPOTS, type HotspotContext } from '../core/hotspots'
import { flangePlate, rectRing, waveguideTube } from '../geometry'
import { materials } from '../materials'

/*
 * Representative rectangular waveguide line (2:1 aspect ratio, like WR-90),
 * built along local Z and rotated so the line runs along world X:
 * coax transition | joint shim | straight section | metallo-elastic joint | load
 */

const OUT_W = 0.56
const OUT_H = 0.3
const WALL = 0.045
const IN_W = OUT_W - WALL * 2
const IN_H = OUT_H - WALL * 2
const FL = { size: 0.86, t: 0.07, bolt: 0.31, boltR: 0.032 }

function useGeometries() {
  return useMemo(() => {
    const flange = flangePlate({ size: FL.size, apertureW: IN_W, apertureH: IN_H, thickness: FL.t, boltOffset: FL.bolt, boltRadius: FL.boltR })
    const shim = flangePlate({ size: FL.size, apertureW: IN_W, apertureH: IN_H, thickness: 0.02, boltOffset: FL.bolt, boltRadius: FL.boltR, corner: 0.03 })
    const jointFrame = flangePlate({ size: FL.size, apertureW: IN_W + 0.1, apertureH: IN_H + 0.1, thickness: 0.035, boltOffset: FL.bolt, boltRadius: FL.boltR, corner: 0.03 })
    const seal = rectRing(IN_W + 0.1, IN_H + 0.1, 0.035, 0.05)
    const transition = waveguideTube(OUT_W, OUT_H, WALL, 0.6)
    const straight = waveguideTube(OUT_W, OUT_H, WALL, 1.78)
    const loadBody = waveguideTube(OUT_W, OUT_H, WALL, 0.615)
    // tapered termination: 4-sided frustum scaled to the guide's aspect ratio
    const taper = new THREE.CylinderGeometry(0.06, Math.SQRT1_2, 0.38, 4, 1)
    // 4 radial segments + 45° turn = unit square base; large end towards -Z
    taper.rotateY(Math.PI / 4)
    taper.rotateX(Math.PI / 2)
    taper.scale(OUT_W, OUT_H, 1)
    return { flange, shim, jointFrame, seal, transition, straight, loadBody, taper }
  }, [])
}

function Bolts({ z, length = 0.16 }: { z: number; length?: number }) {
  return (
    <>
      {[
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1],
      ].map(([sx, sy]) => (
        <group key={`${sx}${sy}`} position={[sx * FL.bolt, sy * FL.bolt, z]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={materials.steel}>
            <cylinderGeometry args={[FL.boltR * 0.8, FL.boltR * 0.8, length, 12]} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={s} material={materials.steel} position={[0, (s * length) / 2, 0]}>
              <cylinderGeometry args={[FL.boltR * 1.5, FL.boltR * 1.5, 0.035, 6]} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

export function MicrowaveAssembly({ explode = false, hotspots = NO_HOTSPOTS }: { explode?: boolean; hotspots?: HotspotContext }) {
  const g = useGeometries()

  return (
    <group rotation={[0, Math.PI / 2, 0]} position={[0, 0.15, 0]}>
      <group position={[0, 0, 0.15]}>
        {/* Coax-to-waveguide transition */}
        <ExplodePart offset={[0, 0, -0.75]} explode={explode}>
          <mesh geometry={g.transition} material={materials.aluminium} position={[0, 0, -1.55]} castShadow />
          <mesh material={materials.aluminium} position={[0, 0, -1.85]} castShadow>
            <boxGeometry args={[OUT_W, OUT_H, 0.04]} />
          </mesh>
          <mesh geometry={g.flange} material={materials.brushed} position={[0, 0, -1.285]} castShadow />
          {/* N-type style connector on the broad wall */}
          <group position={[0, OUT_H / 2, -1.68]}>
            <mesh material={materials.brushed} position={[0, 0.02, 0]}>
              <boxGeometry args={[0.2, 0.04, 0.2]} />
            </mesh>
            <mesh material={materials.steel} position={[0, 0.12, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.06, 0.16, 6]} />
            </mesh>
            <mesh material={materials.brass} position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.12, 24]} />
            </mesh>
            <mesh material={materials.gold} position={[0, 0.32, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.04, 12]} />
            </mesh>
          </group>
          <Hotspot ctx={hotspots} id="coax" position={[0.1, OUT_H / 2 + 0.38, -1.68]} />
          <Hotspot ctx={hotspots} id="transition" position={[OUT_W / 2 + 0.05, -0.05, -1.6]} />
        </ExplodePart>

        {/* Joint shim between two flat flanges */}
        <ExplodePart offset={[0, 0.35, -0.38]} explode={explode}>
          <mesh geometry={g.shim} material={materials.copper} position={[0, 0, -1.24]} castShadow />
          <Hotspot ctx={hotspots} id="shim" position={[FL.size / 2, FL.size / 2, -1.24]} />
        </ExplodePart>

        {/* Straight waveguide section */}
        <ExplodePart offset={[0, 0, 0]} explode={explode}>
          <mesh geometry={g.straight} material={materials.aluminium} position={[0, 0, -0.34]} castShadow receiveShadow />
          <mesh geometry={g.flange} material={materials.brushed} position={[0, 0, -1.195]} castShadow />
          <mesh geometry={g.flange} material={materials.brushed} position={[0, 0, 0.515]} castShadow />
          {/* engraved band */}
          <mesh material={materials.steel} position={[0, OUT_H / 2 + 0.001, -0.34]}>
            <boxGeometry args={[0.2, 0.002, 0.4]} />
          </mesh>
          <Hotspot ctx={hotspots} id="waveguide" position={[0, OUT_H / 2 + 0.12, -0.5]} />
          <Hotspot ctx={hotspots} id="flange" position={[-FL.size / 2 - 0.02, -FL.size / 2 + 0.06, 0.515]} />
        </ExplodePart>
        {!explode && <Bolts z={-1.24} />}

        {/* Metallo-elastic joint (grooved-flange side) */}
        <ExplodePart offset={[0, 0.35, 0.38]} explode={explode}>
          <mesh geometry={g.jointFrame} material={materials.aluminium} position={[0, 0, 0.5675]} castShadow />
          <mesh geometry={g.seal} material={materials.rubber} position={[0, 0, 0.5675]} />
          <Hotspot ctx={hotspots} id="joint" position={[FL.size / 2, FL.size / 2, 0.57]} />
        </ExplodePart>
        {!explode && <Bolts z={0.5675} length={0.2} />}

        {/* Waveguide load with cooling fins */}
        <ExplodePart offset={[0, 0, 0.75]} explode={explode}>
          <mesh geometry={g.flange} material={materials.brushed} position={[0, 0, 0.62]} castShadow />
          <mesh geometry={g.loadBody} material={materials.gunmetal} position={[0, 0, 0.8925]} castShadow />
          <mesh geometry={g.taper} material={materials.gunmetal} position={[0, 0, 1.39]} castShadow />
          {Array.from({ length: 6 }, (_, i) => (
            <group key={i} position={[0, 0, 0.7 + i * 0.09]}>
              <mesh material={materials.darkSteel} position={[0, OUT_H / 2 + 0.07, 0]} castShadow>
                <boxGeometry args={[OUT_W + 0.16, 0.14, 0.02]} />
              </mesh>
              <mesh material={materials.darkSteel} position={[0, -OUT_H / 2 - 0.07, 0]} castShadow>
                <boxGeometry args={[OUT_W + 0.16, 0.14, 0.02]} />
              </mesh>
            </group>
          ))}
          <Hotspot ctx={hotspots} id="load" position={[0, OUT_H / 2 + 0.25, 1.05]} />
        </ExplodePart>
      </group>
    </group>
  )
}
