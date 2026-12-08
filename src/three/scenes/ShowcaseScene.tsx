import { Float, Sparkles } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { CameraIntro, Parallax, Spin } from '../core/rigs'
import { Studio } from '../core/Studio'
import { HydrantSystem } from '../models/HydrantSystem'
import { LeakNetwork } from '../models/LeakNetwork'
import { MicrowaveAssembly } from '../models/MicrowaveAssembly'
import { PrecisionCore } from '../models/PrecisionCore'
import { Hydrant } from '../parts'

export type ShowcaseModel = 'fire' | 'microwave' | 'leak' | 'trio' | 'core'
type Vec3 = [number, number, number]

const FRAMING: Record<ShowcaseModel, { camera: Vec3; look: Vec3; shadowY: number; fov: number }> = {
  fire: { camera: [3.6, 1.3, 4.6], look: [-0.25, -0.2, 0], shadowY: -1.25, fov: 34 },
  microwave: { camera: [2.4, 1.7, 3.6], look: [0, 0.1, 0], shadowY: -0.55, fov: 34 },
  leak: { camera: [2.6, 1.5, 4.6], look: [-0.2, 0.1, 0], shadowY: -0.82, fov: 36 },
  trio: { camera: [0, 1.4, 7.2], look: [0, 0.05, 0], shadowY: -0.9, fov: 32 },
  core: { camera: [0, 0.4, 6.2], look: [0, 0, 0], shadowY: -2.6, fov: 32 },
}

function Model({ model, reduced, explode }: { model: ShowcaseModel; reduced: boolean; explode: boolean }) {
  switch (model) {
    case 'fire':
      return <HydrantSystem explode={explode} />
    case 'microwave':
      return (
        <Spin speed={0.12} enabled={!reduced}>
          <MicrowaveAssembly explode={explode} />
        </Spin>
      )
    case 'leak':
      return <LeakNetwork leak compact />
    case 'core':
      return <PrecisionCore animate={!reduced} />
    case 'trio':
      return (
        <group>
          <Hydrant position={[-2.3, -0.9, 0]} rotation={[0, 0.5, 0]} scale={1.05} />
          <Float speed={reduced ? 0 : 1.1} floatIntensity={reduced ? 0 : 0.4} rotationIntensity={reduced ? 0 : 0.2}>
            <group position={[0, 0.25, 0]} scale={0.42} rotation={[0.3, -0.6, 0]}>
              <MicrowaveAssembly explode />
            </group>
          </Float>
          <group position={[2.4, -0.4, 0]} scale={0.38}>
            <LeakNetwork leak compact />
          </group>
        </group>
      )
  }
}

/**
 * Non-interactive presentation scene (pointer parallax only).
 * `align` shifts the composition to leave room for overlaid text.
 */
export default function ShowcaseScene({
  model,
  align = 'center',
  explode = false,
  sparkles = true,
}: {
  model: ShowcaseModel
  align?: 'center' | 'right'
  explode?: boolean
  sparkles?: boolean
}) {
  const reduced = usePrefersReducedMotion()
  const f = FRAMING[model]
  const look: Vec3 = align === 'right' ? [f.look[0] - 1.1, f.look[1], f.look[2]] : f.look
  const start: Vec3 = [f.camera[0] * 1.5, f.camera[1] * 1.2, f.camera[2] * 1.5]

  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: reduced ? f.camera : start, fov: f.fov, near: 0.1, far: 60 }}
    >
      <fog attach="fog" args={['#091725', 8, 20]} />
      <Studio shadowY={f.shadowY} shadows={model !== 'core'} />
      <CameraIntro to={f.camera} lookAt={look} reduced={reduced} />
      <Parallax enabled={!reduced} strength={0.14}>
        <Model model={model} reduced={reduced} explode={explode} />
      </Parallax>
      {sparkles && <Sparkles count={40} scale={[8, 4, 6]} size={2} speed={reduced ? 0 : 0.2} color="#58b8d2" opacity={0.45} />}
    </Canvas>
  )
}
