import * as THREE from 'three'

/** Draws a centred rounded rectangle into a Shape or Path. */
export function roundedRect<T extends THREE.Path>(target: T, w: number, h: number, r: number): T {
  const rr = Math.max(0.0005, Math.min(r, w / 2, h / 2))
  const x = -w / 2
  const y = -h / 2
  target.moveTo(x + rr, y)
  target.lineTo(x + w - rr, y)
  target.quadraticCurveTo(x + w, y, x + w, y + rr)
  target.lineTo(x + w, y + h - rr)
  target.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  target.lineTo(x + rr, y + h)
  target.quadraticCurveTo(x, y + h, x, y + h - rr)
  target.lineTo(x, y + rr)
  target.quadraticCurveTo(x, y, x + rr, y)
  return target
}

function extrudeCentered(shape: THREE.Shape, depth: number, bevel = 0.004): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 18,
  })
  geo.translate(0, 0, -depth / 2)
  return geo
}

/** Hollow rectangular waveguide tube along Z. */
export function waveguideTube(outerW: number, outerH: number, wall: number, length: number) {
  const shape = roundedRect(new THREE.Shape(), outerW, outerH, 0.02)
  shape.holes.push(roundedRect(new THREE.Path(), outerW - wall * 2, outerH - wall * 2, 0.004))
  return extrudeCentered(shape, length, 0.003)
}

/** Square waveguide flange / shim plate with rectangular aperture and bolt holes, along Z. */
export function flangePlate({
  size,
  apertureW,
  apertureH,
  thickness,
  boltOffset,
  boltRadius,
  corner = 0.05,
}: {
  size: number
  apertureW: number
  apertureH: number
  thickness: number
  boltOffset: number
  boltRadius: number
  corner?: number
}) {
  const shape = roundedRect(new THREE.Shape(), size, size, corner)
  shape.holes.push(roundedRect(new THREE.Path(), apertureW, apertureH, 0.004))
  for (const [sx, sy] of [
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ]) {
    const hole = new THREE.Path()
    hole.absarc(sx * boltOffset, sy * boltOffset, boltRadius, 0, Math.PI * 2, true)
    shape.holes.push(hole)
  }
  return extrudeCentered(shape, thickness, Math.min(0.006, thickness / 6))
}

/** Rectangular ring (e.g. elastomer seal), along Z. */
export function rectRing(outerW: number, outerH: number, width: number, thickness: number) {
  const shape = roundedRect(new THREE.Shape(), outerW, outerH, 0.03)
  shape.holes.push(roundedRect(new THREE.Path(), outerW - width * 2, outerH - width * 2, 0.02))
  return extrudeCentered(shape, thickness, 0.004)
}
