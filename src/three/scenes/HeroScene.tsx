import { Float, Sparkles } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { usePrefersReducedMotion } from '../../lib/hooks'
import { CameraIntro, Parallax } from '../core/rigs'
import { Studio } from '../core/Studio'
import { materials } from '../materials'
import { MicrowaveAssembly } from '../models/MicrowaveAssembly'
import { Hydrant, PipeFlange, PipeRun, WaterFlow } from '../parts'

const FLOOR = -1.2

function Manifold() {
  return (
    <group position={[0, 0, -2.8]}>
      <PipeRun from={[-7, 0.9, 0]} to={[7, 0.9, 0]} radius={0.17} />
      <PipeRun from={[-7, -0.35, -0.4]} to={[7, -0.35, -0.4]} radius={0.24} />
      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <group key={x} position={[x, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
          <PipeFlange radius={0.17} />
        </group>
      ))}
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, -0.35, -0.4]} rotation={[0, 0, Math.PI / 2]}>
          <PipeFlange radius={0.24} />
        </group>
      ))}
      {[-2.6, 3.2].map((x) => (
        <group key={x}>
          <PipeRun from={[x, FLOOR, 0]} to={[x, 0.9, 0]} radius={0.17} flanges />
          <mesh position={[x, 0.9, 0]} material={materials.ductile}>
            <sphereGeometry args={[0.19, 24, 16]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function Composition({ reduced, variant }: { reduced: boolean; variant: 'home' | 'wide' }) {
  return (
    <group>
      {/* Floor */}
      <mesh position={[0, FLOOR - 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0a1a29" metalness={0.5} roughness={0.55} />
      </mesh>
      <gridHelper args={[24, 48, '#1d4b6a', '#12304a']} position={[0, FLOOR, 0]} />

      {/* Hero hydrant on a concrete plinth */}
      <group position={[0.35, FLOOR, 0.2]} rotation={[0, -0.55, 0]}>
        <mesh material={materials.concrete} position={[0, 0.05, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.62, 0.66, 0.1, 64]} />
        </mesh>
        <mesh material={materials.accentGlow} position={[0, 0.101, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.6, 0.605, 96]} />
        </mesh>
        <Hydrant position={[0, 0.1, 0]} scale={1.35} />
      </group>

      {/* Monitored transparent line with flowing water */}
      <group position={[0, 0, -1.25]}>
        <PipeRun from={[-7, -0.75, 0]} to={[2.2, -0.75, 0]} radius={0.2} material={materials.glass} segments={40} />
        <WaterFlow from={[-7, -0.75, 0]} to={[2.2, -0.75, 0]} radius={0.15} count={150} speed={reduced ? 0.3 : 1.2} />
        {[-4, -1.2].map((x) => (
          <group key={x} position={[x, -0.75, 0]} rotation={[0, 0, Math.PI / 2]}>
            <PipeFlange radius={0.2} />
          </group>
        ))}
        {/* sensor clamp */}
        <group position={[-2.6, -0.75, 0]}>
          <mesh material={materials.housing} position={[0, 0.27, 0]} castShadow>
            <boxGeometry args={[0.26, 0.14, 0.2]} />
          </mesh>
          <mesh material={materials.accentGlow} position={[0.08, 0.27, 0.101]}>
            <boxGeometry args={[0.05, 0.02, 0.002]} />
          </mesh>
          <mesh material={materials.steel} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.215, 0.02, 10, 48]} />
          </mesh>
        </group>
      </group>

      <Manifold />

      {/* Exploded waveguide line floating above */}
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.25} floatIntensity={reduced ? 0 : 0.6}>
        <group position={variant === 'wide' ? [2.4, 1.5, -1.6] : [2.1, 1.3, -1.3]} rotation={[0.25, -0.5, -0.12]} scale={0.48}>
          <MicrowaveAssembly explode />
        </group>
      </Float>
    </group>
  )
}

export default function HeroScene({ variant = 'home' }: { variant?: 'home' | 'wide' }) {
  const reduced = usePrefersReducedMotion()
  const camTo: [number, number, number] = variant === 'wide' ? [5.2, 2.2, 7.4] : [3.4, 1.0, 6.0]
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: reduced ? camTo : [1.5, 0.4, 11], fov: 32, near: 0.1, far: 60 }}
    >
      <fog attach="fog" args={['#091725', 7, 19]} />
      <Studio shadowY={FLOOR + 0.005} />
      {/* look-at offset to the left keeps the composition clear of the headline */}
      <CameraIntro to={camTo} lookAt={variant === 'wide' ? [-1.6, 0.2, 0] : [-1.25, 0.15, 0]} reduced={reduced} />
      <Parallax enabled={!reduced} strength={0.12}>
        <Composition reduced={reduced} variant={variant} />
      </Parallax>
      <Sparkles count={70} scale={[12, 5, 8]} position={[0, 0.8, 0]} size={2.2} speed={reduced ? 0 : 0.25} color="#58b8d2" opacity={0.55} />
    </Canvas>
  )
}
