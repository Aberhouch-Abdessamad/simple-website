import { ContactShadows, Environment, Lightformer } from '@react-three/drei'

/**
 * Studio lighting rig: key/rim lights plus a procedural environment map built
 * from Lightformers (no external HDR download), which gives metals realistic
 * reflections.
 */
export function Studio({ shadowY = -1, shadows = true, intensity = 1 }: { shadowY?: number; shadows?: boolean; intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.25 * intensity} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.2 * intensity}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <spotLight position={[-6, 3, -5]} angle={0.5} penumbra={1} intensity={60 * intensity} color="#58b8d2" />
      <pointLight position={[0, -2, 4]} intensity={6 * intensity} color="#2586a6" />

      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#091725']} />
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#9fd8e8" position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[6, 2, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#58b8d2" position={[0, 6, 4]} scale={3} />
        <Lightformer form="rect" intensity={0.6} position={[0, -4, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>

      {shadows && <ContactShadows position={[0, shadowY, 0]} opacity={0.55} scale={14} blur={2.6} far={5} resolution={512} color="#000814" />}
    </>
  )
}
