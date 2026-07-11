import { useMemo, useEffect } from "react"
import { MeshPhysicalMaterial, Color } from "three"
import type { Finish, PaintColor } from "@/lib/types"

/**
 * useBodyMaterial
 * ---------------
 * Creates ONE MeshPhysicalMaterial and reuses it for the lifetime of the
 * component. Color + finish changes only mutate existing properties — the
 * material is never recreated. This is the single source of truth for the
 * vehicle body paint and is designed to be attached to the "body" meshes of
 * a GLB while leaving glass, tyres, interior, chrome, lights and badges
 * untouched.
 */
export function useBodyMaterial(color: PaintColor, finish: Finish) {
  const material = useMemo(() => {
    const mat = new MeshPhysicalMaterial({
      color: new Color(color.hex),
      metalness: color.metalness ?? finish.params.metalness,
      roughness: color.roughness ?? finish.params.roughness,
      clearcoat: color.clearcoat ?? finish.params.clearcoat,
      clearcoatRoughness: color.clearcoatRoughness ?? finish.params.clearcoatRoughness,
      envMapIntensity: finish.params.envMapIntensity ?? 1.2,
      iridescence: color.iridescence ?? 0,
      iridescenceIOR: color.iridescenceIOR ?? 1.3,
      iridescenceThicknessRange: color.iridescenceThicknessRange ?? [100, 400],
    })
    return mat
    // Intentionally create only once — see effects below for updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update color and paint overrides.
  useEffect(() => {
    material.color.set(color.hex)
    
    // Apply special iridescence
    material.iridescence = color.iridescence ?? 0
    material.iridescenceIOR = color.iridescenceIOR ?? 1.3
    if (color.iridescenceThicknessRange) {
      material.iridescenceThicknessRange = color.iridescenceThicknessRange
    }

    // Apply color-specific overrides or fall back to finish
    material.metalness = color.metalness ?? finish.params.metalness
    material.roughness = color.roughness ?? finish.params.roughness
    material.clearcoat = color.clearcoat ?? finish.params.clearcoat
    material.clearcoatRoughness = color.clearcoatRoughness ?? finish.params.clearcoatRoughness

    if (finish.params.envMapIntensity !== undefined) {
      material.envMapIntensity = finish.params.envMapIntensity
    }

    material.needsUpdate = true
  }, [color, finish, material])

  // Dispose on unmount.
  useEffect(() => {
    return () => {
      material.dispose()
    }
  }, [material])

  return material
}
