import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, type ReactNode } from 'react'
import * as THREE from 'three'

type Vec3 = [number, number, number]

/** Rotates children toward the pointer for a subtle parallax effect. */
export function Parallax({ children, strength = 0.18, enabled = true }: { children: ReactNode; strength?: number; enabled?: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    const g = ref.current
    if (!g) return
    const k = 1 - Math.exp(-delta * 2.5)
    const tx = enabled ? state.pointer.x * strength : 0
    const ty = enabled ? -state.pointer.y * strength * 0.35 : 0
    g.rotation.y += (tx - g.rotation.y) * k
    g.rotation.x += (ty - g.rotation.x) * k
  })
  return <group ref={ref}>{children}</group>
}

/** Continuous slow rotation around Y. */
export function Spin({ children, speed = 0.15, enabled = true }: { children: ReactNode; speed?: number; enabled?: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current && enabled) ref.current.rotation.y += delta * speed
  })
  return <group ref={ref}>{children}</group>
}

/** Cinematic dolly from the initial camera position to `to`, then a gentle idle drift. */
export function CameraIntro({ to, lookAt, reduced = false }: { to: Vec3; lookAt: Vec3; reduced?: boolean }) {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3(...to))
  const look = useRef(new THREE.Vector3(...lookAt))
  const start = useRef<number | null>(null)

  useEffect(() => {
    target.current.set(...to)
    look.current.set(...lookAt)
    if (reduced) camera.position.set(...to)
  }, [camera, reduced, to, lookAt])

  useFrame(({ clock }, delta) => {
    if (start.current === null) start.current = clock.elapsedTime
    const t = clock.elapsedTime - start.current
    const drift = reduced ? 0 : 1
    const goal = target.current
    const k = 1 - Math.exp(-delta * (t < 3 ? 1.4 : 2))
    camera.position.x += (goal.x + Math.sin(t * 0.25) * 0.25 * drift - camera.position.x) * k
    camera.position.y += (goal.y + Math.sin(t * 0.18) * 0.12 * drift - camera.position.y) * k
    camera.position.z += (goal.z - camera.position.z) * k
    camera.lookAt(look.current)
  })
  return null
}

export interface ViewCommand {
  /** Unit-ish direction from the target to the camera. */
  dir: Vec3
  nonce: number
}

export interface ZoomCommand {
  factor: number
  nonce: number
}

/**
 * Smoothly animates the default OrbitControls camera to preset views and zoom steps.
 */
export function CameraRig({
  target,
  distance,
  minDistance,
  maxDistance,
  view,
  zoom,
}: {
  target: Vec3
  distance: number
  minDistance: number
  maxDistance: number
  view: ViewCommand
  zoom: ZoomCommand
}) {
  const { camera, controls } = useThree() as unknown as {
    camera: THREE.PerspectiveCamera
    controls: { target: THREE.Vector3; update: () => void } | null
  }
  const goal = useRef<THREE.Vector3 | null>(null)
  const goalTarget = useRef(new THREE.Vector3(...target))

  useEffect(() => {
    const d = new THREE.Vector3(...view.dir).normalize()
    goalTarget.current.set(...target)
    goal.current = new THREE.Vector3(...target).addScaledVector(d, distance)
    // view changes intentionally keyed on nonce
  }, [view.nonce, distance]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (zoom.nonce === 0 || !controls) return
    const t = controls.target
    const offset = camera.position.clone().sub(t)
    const len = THREE.MathUtils.clamp(offset.length() * zoom.factor, minDistance, maxDistance)
    goal.current = t.clone().add(offset.setLength(len))
    goalTarget.current.copy(t)
  }, [zoom.nonce]) // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((_, delta) => {
    if (!goal.current) return
    const k = 1 - Math.exp(-delta * 4)
    camera.position.lerp(goal.current, k)
    if (controls) {
      controls.target.lerp(goalTarget.current, k)
      controls.update()
    } else {
      camera.lookAt(goalTarget.current)
    }
    if (camera.position.distanceTo(goal.current) < 0.01) goal.current = null
  })

  return null
}
