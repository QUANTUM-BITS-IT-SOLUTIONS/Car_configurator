import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Vehicle, PaintCategory, Finish, FinishId } from "@/lib/types"
import { VehicleSelector } from "./VehicleSelector"
import { ColorPicker } from "./ColorPicker"
import { FinishSelector } from "./FinishSelector"

interface ConfiguratorPanelProps {
  vehicles: Vehicle[]
  categories: PaintCategory[]
  finishes: Finish[]
  selectedVehicleId: string
  selectedColorId: string
  selectedFinishId: FinishId
  onVehicleChange: (id: string) => void
  onColorChange: (id: string) => void
  onFinishChange: (id: FinishId) => void
}

export function ConfiguratorPanel({
  vehicles,
  categories,
  finishes,
  selectedVehicleId,
  selectedColorId,
  selectedFinishId,
  onVehicleChange,
  onColorChange,
  onFinishChange,
}: ConfiguratorPanelProps) {
  const [showCredits, setShowCredits] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className="pointer-events-auto w-full lg:max-w-md mx-auto"
    >
      <div className="glass-panel w-full rounded-2xl p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] flex flex-col gap-6 md:gap-7 relative overflow-hidden">
        {/* Vehicle Selector */}
        <VehicleSelector
          vehicles={vehicles}
          selectedId={selectedVehicleId}
          onSelect={onVehicleChange}
        />

        <div className="h-px bg-white/5" />

        {/* Color Picker */}
        <ColorPicker categories={categories} selectedId={selectedColorId} onSelect={onColorChange} />

        <div className="h-px bg-white/5" />

        {/* Finish Selector */}
        <FinishSelector
          finishes={finishes}
          selectedId={selectedFinishId}
          onSelect={onFinishChange}
        />

        {/* Credits Button */}
        <div className="flex justify-center mt-1 select-none">
          <button
            type="button"
            onClick={() => setShowCredits(true)}
            className="text-[9px] font-semibold uppercase tracking-wider text-[#8a8a8a] hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            Model Credits
          </button>
        </div>

        {/* Credits Modal Overlay */}
        <AnimatePresence>
          {showCredits && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm pointer-events-auto">
              {/* Click outside to close */}
              <div
                className="absolute inset-0 cursor-default"
                onClick={() => setShowCredits(false)}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-lg bg-[#0d0d0d]/90 backdrop-blur-xl border border-[#d4af37]/20 rounded-2xl p-6 shadow-[0_30px_70px_rgba(0,0,0,0.85)] flex flex-col gap-5 select-none"
              >
                {/* Header with Title and Close X Button */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#d4af37]">
                    Asset Attributions
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCredits(false)}
                    className="text-[#8a8a8a] hover:text-[#d4af37] transition-colors p-1 cursor-pointer"
                    aria-label="Close Credits"
                  >
                    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Content List */}
                <div className="flex flex-col gap-4 overflow-y-auto premium-scroll max-h-[350px] pr-2">
                  {/* Mahindra Scorpio-N */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Mahindra Scorpio-N (2022)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oRBnD" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oRBnD
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Ford Endeavour */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Ford Endeavour (2018)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oXR9W" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oXR9W
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Mercedes-Benz G63 AMG */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Mercedes-Benz G63 AMG</span>
                    <span>Model: Black Snow</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oRJID" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oRJID
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* BMW M4 */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">BMW M4 f82</span>
                    <span>Model: Black Snow</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oSqwz" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oSqwz
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Mercedes-Benz SL63 AMG */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Mercedes-Benz SL63 AMG</span>
                    <span>Model: Black Snow</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oRzVx" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oRzVx
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Lamborghini Huracan */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Lamborghini Huracan Twin Turbo</span>
                    <span>Model: Black Snow</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oWROM" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oWROM
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Porsche GT3 RS */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Porsche GT3 RS</span>
                    <span>Model: Black Snow</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oR999" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oR999
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Toyota Hilux */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Toyota Hilux (2022)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oRCQT" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oRCQT
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Tata Safari */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Tata Safari (2021)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/prTEN" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/prTEN
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Volkswagen Virtus */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Volkswagen Virtus GT (2022)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oPYSY" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oPYSY
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Skoda Superb */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Skoda Superb (2017)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oVuGW" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oVuGW
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Suzuki Ciaz */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Suzuki Ciaz (2021)</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oPWnt" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oPWnt
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Maruti 800 */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Maruti 800 AC</span>
                    <span>Model: BHP3D</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oLA8K" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oLA8K
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Toyota Fortuner */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Toyota Fortuner (2021)</span>
                    <span>Model: Asadawut.Kaewma</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/oPzJQ" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/oPzJQ
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Ferrari LaFerrari */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Ferrari LaFerrari</span>
                    <span>Model: Echoo</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/pDoCQ" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/pDoCQ
                      </a>
                    </span>
                    <span>License: CC BY-NC-ND 4.0</span>
                  </div>

                  <div className="h-px bg-white/5" />

                  {/* Range Rover */}
                  <div className="text-xs text-[#c9c9c9] leading-relaxed flex flex-col gap-0.5">
                    <span className="font-bold text-[#d4af37]">Range Rover (2022)</span>
                    <span>Model: tonielpro520</span>
                    <span>
                      Source:{" "}
                      <a href="https://skfb.ly/pF9zJ" target="_blank" rel="noopener noreferrer" className="text-[#d4af37]/80 hover:underline">
                        https://skfb.ly/pF9zJ
                      </a>
                    </span>
                    <span>License: CC BY 4.0</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
