import * as THREE from 'three'

/**
 * Physically based materials shared by all procedural models.
 * Three.js tracks GPU resources per renderer, so sharing material instances
 * between canvases is safe.
 */
export const materials = {
  steel: new THREE.MeshPhysicalMaterial({ color: '#c9d4dc', metalness: 1, roughness: 0.26, clearcoat: 0.3, clearcoatRoughness: 0.4 }),
  brushed: new THREE.MeshStandardMaterial({ color: '#9fb0bd', metalness: 1, roughness: 0.42 }),
  darkSteel: new THREE.MeshStandardMaterial({ color: '#3b4c5a', metalness: 0.9, roughness: 0.38 }),
  gunmetal: new THREE.MeshStandardMaterial({ color: '#1d2c39', metalness: 0.85, roughness: 0.45 }),
  ductile: new THREE.MeshStandardMaterial({ color: '#25394a', metalness: 0.55, roughness: 0.55 }),
  hydrantPaint: new THREE.MeshPhysicalMaterial({ color: '#a3302a', metalness: 0.25, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
  hydrantCap: new THREE.MeshStandardMaterial({ color: '#8e8f8c', metalness: 0.9, roughness: 0.35 }),
  concrete: new THREE.MeshStandardMaterial({ color: '#7f878d', metalness: 0, roughness: 0.95 }),
  castIron: new THREE.MeshStandardMaterial({ color: '#2a2f33', metalness: 0.7, roughness: 0.6 }),
  copper: new THREE.MeshPhysicalMaterial({ color: '#c47a46', metalness: 1, roughness: 0.24, clearcoat: 0.4 }),
  brass: new THREE.MeshStandardMaterial({ color: '#b8935a', metalness: 1, roughness: 0.3 }),
  aluminium: new THREE.MeshStandardMaterial({ color: '#d6dde3', metalness: 1, roughness: 0.3 }),
  gold: new THREE.MeshStandardMaterial({ color: '#e0b14f', metalness: 1, roughness: 0.2 }),
  rubber: new THREE.MeshStandardMaterial({ color: '#16191c', metalness: 0, roughness: 0.85 }),
  housing: new THREE.MeshStandardMaterial({ color: '#e5edf1', metalness: 0.1, roughness: 0.5 }),
  housingDark: new THREE.MeshStandardMaterial({ color: '#183f5b', metalness: 0.3, roughness: 0.45 }),
  accentGlow: new THREE.MeshStandardMaterial({ color: '#58b8d2', emissive: '#58b8d2', emissiveIntensity: 2.2, toneMapped: false }),
  signalGlow: new THREE.MeshStandardMaterial({ color: '#f2a541', emissive: '#f2a541', emissiveIntensity: 2, toneMapped: false }),
  glass: new THREE.MeshPhysicalMaterial({
    color: '#cfeef7',
    metalness: 0,
    roughness: 0.06,
    transparent: true,
    opacity: 0.22,
    clearcoat: 1,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  water: new THREE.MeshStandardMaterial({ color: '#58b8d2', emissive: '#2586a6', emissiveIntensity: 0.9, roughness: 0.2, transparent: true, opacity: 0.9 }),
  ground: new THREE.MeshStandardMaterial({ color: '#0d2133', metalness: 0.2, roughness: 0.9, transparent: true, opacity: 0.55 }),
}
