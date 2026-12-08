import { lazy } from 'react'

/*
 * WebGL scenes are code-split: three.js, R3F and drei are only downloaded
 * when the first 3D section approaches the viewport.
 */
export const HeroScene = lazy(() => import('../../three/scenes/HeroScene'))
export const ShowcaseScene = lazy(() => import('../../three/scenes/ShowcaseScene'))
export const LabScene = lazy(() => import('../../three/scenes/LabScene'))
