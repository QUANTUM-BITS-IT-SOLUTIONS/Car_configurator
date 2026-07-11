export interface Vehicle {
  id: string
  name: string
  /** Short marketing subtitle shown under the name */
  tagline: string
  /** Path to a GLB model. Leave empty to use the built-in placeholder body. */
  modelUrl?: string
  /** Keywords in mesh or material names to identify the vehicle's paint body */
  bodyKeywords?: string[]
  /** Optional scale override — use 0.01 for cm-unit FBX exports that appear tiny */
  scale?: number
}

export interface PaintColor {
  id: string
  name: string
  /** Hex color applied to the body material */
  hex: string
  /** Optional category grouping for the color picker UI */
  category?: "standard" | "neon" | "metallic" | "special"
  // Physical material overrides for realistic special wraps
  iridescence?: number
  iridescenceIOR?: number
  iridescenceThicknessRange?: [number, number]
  metalness?: number
  roughness?: number
  clearcoat?: number
  clearcoatRoughness?: number
}

export interface PaintCategory {
  id: string
  label: string
  colors: PaintColor[]
}

export type FinishId = "gloss" | "matte" | "satin" | "chrome"

export interface Finish {
  id: FinishId
  name: string
  /** MeshPhysicalMaterial parameters — never recreate the material, only assign these. */
  params: {
    metalness: number
    roughness: number
    clearcoat: number
    clearcoatRoughness: number
    envMapIntensity?: number
  }
}

export interface Configuration {
  vehicleId: string
  colorId: string
  finishId: FinishId
}
