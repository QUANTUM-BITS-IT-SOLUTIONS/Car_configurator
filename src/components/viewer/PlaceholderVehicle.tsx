import { useMemo } from "react"
import { MeshPhysicalMaterial, MeshStandardMaterial } from "three"

interface PlaceholderVehicleProps {
  material: MeshPhysicalMaterial
}

/**
 * A lightweight, stylised placeholder "vehicle" assembled from primitives.
 * It exists purely so the configurator is fully interactive before real GLB
 * models are loaded. ONLY the body panels use the shared paint `material`.
 * Glass, tyres and lights use their own fixed materials and never change.
 */
export function PlaceholderVehicle({ material }: PlaceholderVehicleProps) {
  const glass = useMemo(
    () =>
      new MeshPhysicalMaterial({
        color: "#0a0f14",
        metalness: 0,
        roughness: 0.05,
        transmission: 0.9,
        transparent: true,
        opacity: 0.55,
        thickness: 0.5,
      }),
    [],
  )

  const tyre = useMemo(
    () => new MeshStandardMaterial({ color: "#0c0c0c", roughness: 0.9, metalness: 0 }),
    [],
  )

  const rim = useMemo(
    () => new MeshStandardMaterial({ color: "#0b0b0b", roughness: 0.25, metalness: 0.8 }),
    [],
  )

  const light = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#fff4d6",
        emissive: "#ffe9a8",
        emissiveIntensity: 1.4,
        roughness: 0.3,
      }),
    [],
  )

  const wheelPositions: [number, number, number][] = [
    [-1.15, -0.35, 0.95],
    [1.15, -0.35, 0.95],
    [-1.15, -0.35, -0.95],
    [1.15, -0.35, -0.95],
  ]

  return (
    <group position={[0, 0.35, 0]}>
      {/* Lower body */}
      <mesh material={material} castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[3.6, 0.7, 1.7]} />
      </mesh>

      {/* Rounded body shell */}
      <mesh material={material} castShadow receiveShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[3.4, 0.6, 1.55]} />
      </mesh>

      {/* Cabin / roof (body colored) */}
      <mesh material={material} castShadow receiveShadow position={[-0.15, 0.55, 0]}>
        <boxGeometry args={[1.7, 0.55, 1.35]} />
      </mesh>

      {/* Hood taper */}
      <mesh material={material} castShadow receiveShadow position={[1.4, 0.15, 0]} rotation={[0, 0, -0.05]}>
        <boxGeometry args={[1.1, 0.45, 1.5]} />
      </mesh>

      {/* Greenhouse glass */}
      <mesh material={glass} position={[-0.15, 0.56, 0]}>
        <boxGeometry args={[1.5, 0.42, 1.42]} />
      </mesh>

      {/* Windshield */}
      <mesh material={glass} position={[0.75, 0.45, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.7, 0.5, 1.36]} />
      </mesh>

      {/* Headlights */}
      <mesh material={light} position={[1.92, 0.1, 0.55]}>
        <boxGeometry args={[0.12, 0.18, 0.3]} />
      </mesh>
      <mesh material={light} position={[1.92, 0.1, -0.55]}>
        <boxGeometry args={[0.12, 0.18, 0.3]} />
      </mesh>

      {/* Wheels */}
      {wheelPositions.map((pos, i) => (
        <group key={i} position={pos} rotation={[Math.PI / 2, 0, 0]}>
          <mesh material={tyre} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.32, 32]} />
          </mesh>
          <mesh material={rim}>
            <cylinderGeometry args={[0.24, 0.24, 0.34, 24]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
