import { Suspense, useState, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import {
  Environment,
  OrbitControls,
  ContactShadows,
  AdaptiveDpr,
  PerspectiveCamera,
} from "@react-three/drei"
import { ACESFilmicToneMapping, SRGBColorSpace } from "three"
import type { Finish, PaintColor } from "@/lib/types"
import { VehicleModel } from "./VehicleModel"
import { ViewerLoader } from "./ViewerLoader"

interface VehicleViewerProps {
  modelUrl?: string
  vehicleName: string
  color: PaintColor
  finish: Finish
  bodyKeywords?: string[]
  scale?: number
}

/** Sets ACES filmic tone mapping + correct exposure */
function RendererSetup() {
  const { gl } = useThree()
  useFrame(() => {
    if (gl.toneMapping !== ACESFilmicToneMapping) {
      gl.toneMapping = ACESFilmicToneMapping
      gl.toneMappingExposure = 0.9
      gl.outputColorSpace = SRGBColorSpace
    }
  }, -1)
  return null
}

/** Invisible shadow-catcher floor — no reflection, just shadows */
function ShadowFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <shadowMaterial opacity={0.45} transparent />
    </mesh>
  )
}

export function VehicleViewer({ modelUrl, vehicleName, color, finish, bodyKeywords, scale }: VehicleViewerProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      // Set to true only for mobile/tablet screen sizes (< 1024px)
      setIsTouchDevice(window.innerWidth < 1024)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 0.9,
      }}
    >
      <AdaptiveDpr pixelated />
      <RendererSetup />

      {/* Deep dark charcoal studio background */}
      <color attach="background" args={["#111111"]} />
      <fog attach="fog" args={["#0d0d0d", 20, 40]} />

      {/* ── CAMERA — fixed FOV, no zoom ── */}
      <PerspectiveCamera
        makeDefault
        position={[4.8, 1.5, 6.5]}
        fov={28}
        near={0.1}
        far={80}
      />

      {/* ── LIGHTING — matches reference: dramatic single key from upper-left ── */}

      {/* Very low ambient so shadows stay deep */}
      <ambientLight intensity={0.08} color="#c8d0e0" />

      {/* Primary key light — upper-left-front, strong and warm, main shadow caster */}
      <directionalLight
        position={[-5, 8, 6]}
        intensity={3.2}
        color="#f8f2e8"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={30}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0003}
      />

      {/* Very soft fill from lower-right — barely lifts the deep shadow side */}
      <directionalLight
        position={[6, 2, -4]}
        intensity={0.22}
        color="#d0d8f0"
      />

      {/* Subtle top bounce — catches the roofline */}
      <directionalLight
        position={[0, 12, 2]}
        intensity={0.35}
        color="#ffffff"
      />

      {/* Cold ground bounce — very subtle blue-grey underside */}
      <hemisphereLight args={["#8090b0", "#080808", 0.12]} />

      <Suspense fallback={<ViewerLoader vehicleName={vehicleName} />}>
        <group>
          <VehicleModel
            modelUrl={modelUrl}
            color={color}
            finish={finish}
            bodyKeywords={bodyKeywords}
            scale={scale}
          />
        </group>

        {/*
          Studio HDRI for metallic reflections — backgroundBlurriness=1 hides
          the HDRI image so only the reflections benefit.
        */}
        <Environment
          preset="studio"
          environmentIntensity={0.65}
          backgroundBlurriness={1}
        />
      </Suspense>

      {/* Soft shadow-only under tyres — no reflection */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.6}
        scale={12}
        blur={3.0}
        far={3.0}
        resolution={512}
        color="#000000"
      />

      {/* Shadow catcher floor — invisible, just catches directional shadow */}
      <ShadowFloor />

      {/* ── ORBIT CONTROLS — touch devices zoom out only; desktop zoom disabled ── */}
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={isTouchDevice}
        zoomSpeed={0.6}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
        minDistance={isTouchDevice ? 8.1 : 4.5}
        maxDistance={isTouchDevice ? 12.0 : 9}
        minPolarAngle={0.08}
        maxPolarAngle={Math.PI / 2 - 0.04}
        target={[0, 0.9, 0]}
      />
    </Canvas>
  )
}
