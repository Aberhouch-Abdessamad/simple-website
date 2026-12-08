/**
 * Lab configuration shared by the DOM UI and the WebGL scene.
 * Must not import three.js so the UI chunk stays light.
 */
export type LabModel = 'fire' | 'microwave' | 'leak'
export type Vec3 = [number, number, number]
export type ViewPreset = 'front' | 'side' | 'top' | 'iso'

export const LAB_FRAMING: Record<LabModel, { target: Vec3; distance: number; min: number; max: number; shadowY: number }> = {
  fire: { target: [-0.2, -0.25, 0], distance: 5.6, min: 2.2, max: 10, shadowY: -1.25 },
  microwave: { target: [0, 0.15, 0], distance: 4.8, min: 1.6, max: 9, shadowY: -0.55 },
  leak: { target: [-0.1, 0.25, 0], distance: 5.8, min: 2, max: 10, shadowY: -0.82 },
}

export const VIEW_DIRS: Record<ViewPreset, Vec3> = {
  front: [0, 0.15, 1],
  side: [1, 0.15, 0],
  top: [0.001, 1, 0.08],
  iso: [1, 0.55, 1.1],
}
