import { Suspense, lazy, useCallback, useMemo, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/ui/Logo"
import { ConfiguratorPanel } from "@/components/configurator/ConfiguratorPanel"
import { VEHICLES, COLORS, COLOR_CATEGORIES, FINISHES, DEFAULT_CONFIG, getColorName } from "@/lib/config"
import type { FinishId } from "@/lib/types"

// Lazy-load the heavy 3D viewer so the shell paints instantly.
const VehicleViewer = lazy(() =>
  import("@/components/viewer/VehicleViewer").then((m) => ({ default: m.VehicleViewer })),
)

// Preload only the default vehicle on startup — avoids OOM from loading all ~700 MB at once.
const defaultVehicle = VEHICLES.find((v) => v.id === DEFAULT_CONFIG.vehicleId)
if (defaultVehicle?.modelUrl) {
  import("@react-three/drei").then(({ useGLTF }) => {
    useGLTF.preload(defaultVehicle.modelUrl!)
  })
}

export default function App() {
  const [vehicleId, setVehicleId] = useState(DEFAULT_CONFIG.vehicleId)
  const [colorId, setColorId] = useState(DEFAULT_CONFIG.colorId)
  const [finishId, setFinishId] = useState<FinishId>(DEFAULT_CONFIG.finishId as FinishId)
  // Desktop only — maximize the viewer, hiding the sidebar
  const [isMaximized, setIsMaximized] = useState(false)
  // Mobile only — open the bottom-sheet configurator
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const sheetDragY = useRef(0)

  const vehicle = useMemo(() => VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0], [vehicleId])
  const color = useMemo(() => {
    const predefined = COLORS.find((c) => c.id === colorId)
    if (predefined) return predefined
    if (colorId.startsWith("#")) {
      return { id: colorId, name: getColorName(colorId), hex: colorId, category: "special" as const }
    }
    return COLORS[0]
  }, [colorId])
  const finish = useMemo(() => FINISHES.find((f) => f.id === finishId) ?? FINISHES[0], [finishId])

  const openSheet = useCallback(() => setIsSheetOpen(true), [])
  const closeSheet = useCallback(() => setIsSheetOpen(false), [])

  // Shared configurator props — same state passed to desktop sidebar AND mobile sheet
  const configuratorProps = {
    vehicles: VEHICLES,
    categories: COLOR_CATEGORIES,
    finishes: FINISHES,
    selectedVehicleId: vehicleId,
    selectedColorId: colorId,
    selectedFinishId: finishId,
    onVehicleChange: setVehicleId,
    onColorChange: setColorId,
    onFinishChange: setFinishId,
  }

  return (
    <main className="flex h-[100dvh] w-full flex-col lg:flex-row overflow-hidden bg-[#050505] relative">
      {/* Ambient glow layer */}
      <div className="viewer-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════
          LEFT ZONE — 3D Viewer
          Mobile (<768px):  full screen, viewer is the whole page
          Tablet (768-1024): md:w-[60%] md:h-full (same as desktop)
          Desktop (>1024px): md:w-[60%] md:h-full — ORIGINAL UNCHANGED
      ═══════════════════════════════════════════════════════ */}
      <div
        className={`relative transition-all duration-500 ease-in-out overflow-hidden ${
          isMaximized
            ? "w-full h-full"
            : "w-full h-full lg:w-[60%] lg:h-full"
        }`}
      >
        {/* Logo + vehicle name overlay — original desktop classes preserved */}
        <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 lg:px-10 pointer-events-none">
          <div className="pointer-events-auto">
            <Logo />
          </div>
          <motion.div
            key={vehicle.id + color.id + finish.id}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-right flex flex-col items-end select-none pointer-events-auto"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#f5f5f5] lg:tracking-[0.2em] lg:text-xs">
              {vehicle.name}
            </span>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#d4af37] lg:tracking-[0.25em]">
              {finish.name} · {color.name}
            </span>
          </motion.div>
        </header>

        {/* 3D Canvas */}
        <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
          <Suspense fallback={<ViewerFallback vehicleName={vehicle.name} />}>
            <VehicleViewer
              modelUrl={vehicle.modelUrl}
              vehicleName={vehicle.name}
              color={color}
              finish={finish}
              bodyKeywords={vehicle.bodyKeywords}
              scale={vehicle.scale}
            />
          </Suspense>
        </div>

        {/* Cinematic vignette */}
        <div className="viewer-vignette absolute inset-0 z-10 pointer-events-none" aria-hidden="true" />

        {/* ── Maximize / Restore — desktop & tablet only ── */}
        <button
          type="button"
          onClick={() => setIsMaximized(!isMaximized)}
          title={isMaximized ? "Restore Configurator" : "Maximize Viewer"}
          aria-label={isMaximized ? "Restore Configurator" : "Maximize Viewer"}
          className="hidden lg:flex absolute bottom-12 right-6 z-30 h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#121212]/85 text-[#d4af37] transition-all duration-300 hover:border-[#d4af37]/50 hover:bg-[#1a1a1a] shadow-[0_4px_20px_rgba(0,0,0,0.55)] pointer-events-auto"
        >
          {isMaximized ? (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h6m0 0v6m0-6L9 15" />
            </svg>
          ) : (
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6m0 0v6m0-6L14 10M9 21H3m0 0v-6m0 6l7-7" />
            </svg>
          )}
        </button>

        {/* ── Mobile: Floating "Configure" button — hidden on tablet/desktop ── */}
        <motion.button
          type="button"
          onClick={openSheet}
          aria-label="Open vehicle configurator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.96 }}
          className="lg:hidden absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5 pointer-events-auto
            rounded-full px-5 py-3
            bg-[#0e0e0e]/90 backdrop-blur-xl
            border border-[#d4af37]/40
            shadow-[0_8px_32px_rgba(0,0,0,0.7),0_0_0_1px_rgba(212,175,55,0.08)]
            text-[#d4af37] transition-all duration-300
            hover:border-[#d4af37]/70 hover:bg-[#141414]/95
            select-none"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" />
            <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
            <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
            <circle cx="9" cy="18" r="2" fill="currentColor" stroke="none" />
          </svg>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">Configure</span>
        </motion.button>
      </div>

      {/* ═══════════════════════════════════════════════════════
          RIGHT ZONE — Desktop & Tablet sidebar
          ORIGINAL desktop classes: bg-[#070707] border-l border-white/5
          flex items-center justify-center md:w-[40%] md:h-full p-6 md:p-8
          Hidden on mobile — drawer is used instead.
      ═══════════════════════════════════════════════════════ */}
      <div
        style={{ padding: isMaximized ? 0 : undefined }}
        className={`hidden lg:flex relative transition-all duration-500 ease-in-out bg-[#070707] lg:border-l border-white/5 items-center justify-center ${
          isMaximized
            ? "w-0 h-0 opacity-0 pointer-events-none overflow-hidden"
            : "lg:w-[40%] lg:h-full overflow-y-auto premium-scroll lg:p-8"
        }`}
      >
        <ConfiguratorPanel {...configuratorProps} />
      </div>

      {/* ═══════════════════════════════════════════════════════
          MOBILE ONLY — Bottom Sheet Drawer
          Completely invisible at lg+ via lg:hidden wrapper.
      ═══════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isSheetOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
            {/* Backdrop — tap to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
              onClick={closeSheet}
              aria-hidden="true"
            />

            {/* Sheet panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320, mass: 0.85 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.6 }}
              onDragStart={() => { sheetDragY.current = 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 500) closeSheet()
              }}
              className="relative z-10 w-full flex flex-col"
              style={{
                background: "rgba(9,9,9,0.97)",
                borderTop: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "24px 24px 0 0",
                height: "70dvh",
                maxHeight: "75dvh",
                willChange: "transform",
              }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0 cursor-grab active:cursor-grabbing">
                <div className="w-9 h-[3px] rounded-full bg-white/20" />
              </div>

              {/* Sheet header */}
              <div className="flex items-center justify-between px-5 pt-2 pb-3 shrink-0 border-b border-white/5">
                <div className="flex items-center gap-2.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" />
                    <circle cx="9" cy="6" r="2" fill="#d4af37" stroke="none" /><circle cx="15" cy="12" r="2" fill="#d4af37" stroke="none" /><circle cx="9" cy="18" r="2" fill="#d4af37" stroke="none" />
                  </svg>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d4af37]">Configure Vehicle</span>
                </div>
                <button
                  type="button"
                  onClick={closeSheet}
                  aria-label="Close configurator"
                  className="flex items-center justify-center w-8 h-8 rounded-full text-[#8a8a8a] hover:text-[#d4af37] hover:bg-white/5 transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Scrollable configurator — reuses existing component identically */}
              <div className="overflow-y-auto premium-scroll flex-1 px-4 sm:px-6 md:px-8 pt-4 pb-10">
                <ConfiguratorPanel {...configuratorProps} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="absolute bottom-2 inset-x-0 z-20 flex flex-col sm:flex-row items-center justify-between gap-1 px-4 sm:px-6 md:px-10 text-[8px] sm:text-[9px] font-medium tracking-wider text-white/30 select-none pointer-events-none">
        <div className="pointer-events-auto">
          Powered by{" "}
          <a
            href="https://qbitslabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d4af37] hover:underline hover:text-[#e6c860] font-semibold transition-colors"
          >
            Qbits
          </a>
        </div>
        <div className="text-center sm:text-right">
          © 2026 HydroWash Car Wash & Detailing Studio. All rights reserved.
        </div>
      </footer>
    </main>
  )
}

function ViewerFallback({ vehicleName }: { vehicleName: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#050505] gap-3 select-none">
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d4af37]">
        {vehicleName}
      </span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a] -mt-1">
        Initializing Viewer...
      </span>
      <div className="h-6 w-6 animate-spin rounded-full border border-white/5 border-t-[#d4af37] mt-1" />
    </div>
  )
}
