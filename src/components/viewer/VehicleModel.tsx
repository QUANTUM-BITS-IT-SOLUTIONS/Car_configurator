import { useEffect, useMemo } from "react"
import { Mesh, Material, MeshPhysicalMaterial, Color, Box3, Vector3 } from "three"
import { useGLTF } from "@react-three/drei"
import type { Finish, PaintColor } from "@/lib/types"
import { useBodyMaterial } from "@/hooks/useBodyMaterial"
import { PlaceholderVehicle } from "./PlaceholderVehicle"

// Enable Draco decoder globally for compressed models using Google's versioned Draco CDN
useGLTF.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.5/")

interface VehicleModelProps {
  modelUrl?: string
  color: PaintColor
  finish: Finish
  bodyKeywords?: string[]
  scale?: number
}

const DEFAULT_BODY_KEYWORDS = ["body", "paint", "carpaint", "shell", "chassis", "exterior"]

function isBodyPart(mesh: Mesh, keywords: string[]) {
  const meshName = mesh.name.toLowerCase()
  const matName = mesh.material && (mesh.material as Material).name
    ? (mesh.material as Material).name.toLowerCase()
    : ""

  return keywords.some((kw) => {
    // Prefix '=' means exact match; otherwise substring match
    if (kw.startsWith("=")) {
      const exact = kw.slice(1)
      return meshName === exact || matName === exact
    }
    return meshName.includes(kw) || matName.includes(kw)
  })
}

function isRimPart(mesh: Mesh) {
  const meshName = mesh.name.toLowerCase()
  const matName = mesh.material && (mesh.material as Material).name
    ? (mesh.material as Material).name.toLowerCase()
    : ""

  const rimKeywords = ["rim", "alloy", "wheel", "spoke", "hub", "velg", "roda", "esr", "cs1"]
  const isMatch = rimKeywords.some(kw => meshName.includes(kw) || matName.includes(kw))

  // Tires
  const isTire = meshName.includes("tire") || meshName.includes("tyre") || matName.includes("tire") || matName.includes("tyre") || meshName.includes("rubber") || matName.includes("rubber")

  // Exclude body/interior parts
  const excludeKeywords = [
    "primary", "trim", "steer", "button", "interior", "console", "dash",
    "mirror", "paddle", "seat", "window", "door", "boot", "bonnet",
    "chassis", "light", "glass", "caliper", "brake", "logo", "sticker", "decal"
  ]
  const isExcluded = excludeKeywords.some(kw => meshName.includes(kw) || matName.includes(kw))

  return isMatch && !isTire && !isExcluded
}

interface GLBModelProps {
  modelUrl: string
  material: MeshPhysicalMaterial
  bodyKeywords?: string[]
}

/** Helper to customize rim materials once on load */
function customizeRimMaterial(mat: Material) {
  const clonedMat = mat.clone()
  const m = clonedMat as any
  if (m.color && m.color instanceof Color) {
    m.color.set("#0b0b0b")
    if ('metalness' in m) m.metalness = 0.8
    if ('roughness' in m) m.roughness = 0.25
  }
  return clonedMat
}

/** Renders a user-supplied GLB, applying the shared body material to body meshes. */
function GLBModel({ modelUrl, material, bodyKeywords }: GLBModelProps) {
  const { scene } = useGLTF(modelUrl)
  const cloned = useMemo(() => scene.clone(true), [scene])

  useEffect(() => {
    // Reset positions to get clean calculations
    cloned.position.set(0, 0, 0)

    const keywords = bodyKeywords && bodyKeywords.length > 0 ? bodyKeywords : DEFAULT_BODY_KEYWORDS
    cloned.traverse((child) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
        if (isBodyPart(mesh, keywords)) {
          mesh.material = material
        } else if (isRimPart(mesh)) {
          if (mesh.material) {
            if (Array.isArray(mesh.material)) {
              mesh.material = mesh.material.map(customizeRimMaterial)
            } else {
              mesh.material = customizeRimMaterial(mesh.material)
            }
          }
        }
      }
    })

    // Compute bounding box of the parsed model to auto-center and auto-ground
    const box = new Box3().setFromObject(cloned)
    const center = box.getCenter(new Vector3())

    cloned.position.set(
      -center.x,
      -box.min.y,
      -center.z
    )
  }, [cloned, bodyKeywords]) // Removed stable 'material' reference from dependencies to avoid traversal on color changes

  return <primitive object={cloned} />
}

export function VehicleModel({ modelUrl, color, finish, bodyKeywords, scale = 1 }: VehicleModelProps) {
  const material = useBodyMaterial(color, finish)
  return (
    <group dispose={null} scale={scale}>
      {modelUrl ? (
        <GLBModel modelUrl={modelUrl} material={material} bodyKeywords={bodyKeywords} />
      ) : (
        <PlaceholderVehicle material={material} />
      )}
    </group>
  )
}
