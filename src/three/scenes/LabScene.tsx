import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import type { HotspotContext } from '../core/hotspots'
import { CameraRig, type ViewCommand, type ZoomCommand } from '../core/rigs'
import { Studio } from '../core/Studio'
import { LAB_FRAMING, VIEW_DIRS, type LabModel, type Vec3 } from '../labConfig'
import { HydrantSystem } from '../models/HydrantSystem'
import { LeakNetwork } from '../models/LeakNetwork'
import { MicrowaveAssembly } from '../models/MicrowaveAssembly'

export interface LabSceneProps {
  model: LabModel
  explode: boolean
  hotspots: HotspotContext
  view: ViewCommand
  zoom: ZoomCommand
  autoRotate: boolean
  leak: boolean
  valveClosed: boolean
}

/** Interactive inspection scene: orbit, zoom, preset views, hotspots and exploded view. */
export default function LabScene({ model, explode, hotspots, view, zoom, autoRotate, leak, valveClosed }: LabSceneProps) {
  const f = LAB_FRAMING[model]
  const iso = VIEW_DIRS.iso
  const d = Math.hypot(...iso)
  const initial: Vec3 = [
    f.target[0] + (iso[0] / d) * f.distance,
    f.target[1] + (iso[1] / d) * f.distance,
    f.target[2] + (iso[2] / d) * f.distance,
  ]

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: initial, fov: 35, near: 0.05, far: 60 }}
    >
      <Studio shadowY={f.shadowY} />
      <OrbitControls
        makeDefault
        target={f.target}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        minDistance={f.min}
        maxDistance={f.max}
        maxPolarAngle={Math.PI * 0.62}
        autoRotate={autoRotate}
        autoRotateSpeed={0.6}
      />
      <CameraRig target={f.target} distance={f.distance} minDistance={f.min} maxDistance={f.max} view={view} zoom={zoom} />
      {model === 'fire' && <HydrantSystem explode={explode} hotspots={hotspots} />}
      {model === 'microwave' && <MicrowaveAssembly explode={explode} hotspots={hotspots} />}
      {model === 'leak' && <LeakNetwork leak={leak} valveClosed={valveClosed} hotspots={hotspots} />}
    </Canvas>
  )
}
