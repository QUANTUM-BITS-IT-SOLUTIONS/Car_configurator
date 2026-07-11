import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Vehicle } from "@/lib/types"

interface VehicleSelectorProps {
  vehicles: Vehicle[]
  selectedId: string
  onSelect: (id: string) => void
}

export function VehicleSelector({ vehicles, selectedId, onSelect }: VehicleSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const selectedVehicle = vehicles.find((v) => v.id === selectedId) || vehicles[0]

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="flex flex-col gap-3 relative" ref={dropdownRef}>
      <SectionLabel>Vehicle Model</SectionLabel>

      {/* Dropdown Trigger */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.98 }}
        className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#121212]/90 px-4 py-3.5 text-left transition-all duration-300 hover:border-[#d4af37]/40 cursor-pointer shadow-[0_4px_20px_-5px_rgba(0,0,0,0.5)]"
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-semibold text-[#f5f5f5] tracking-wide">
            {selectedVehicle.name}
          </span>
          <span className="text-[10px] text-[#8a8a8a] uppercase tracking-wider font-semibold">
            {selectedVehicle.tagline}
          </span>
        </div>
        
        {/* Chevron Icon */}
        <svg
          className={`h-4 w-4 text-[#d4af37] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.button>

      {/* Dropdown List */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-dropdown absolute left-0 right-0 top-[calc(100%+4px)] z-[100] max-h-60 overflow-y-auto premium-scroll rounded-xl p-1.5"
          >
            {vehicles.map((vehicle) => {
              const isActive = vehicle.id === selectedId
              return (
                <button
                  key={vehicle.id}
                  type="button"
                  onClick={() => {
                    onSelect(vehicle.id)
                    setIsOpen(false)
                  }}
                  className={`w-full flex flex-col gap-0.5 rounded-lg px-3 py-2.5 text-left transition-all duration-200 cursor-pointer relative ${
                    isActive
                      ? "bg-gradient-to-r from-[#d4af37]/20 to-transparent border-l-2 border-[#d4af37]"
                      : "hover:bg-white/5 border-l-2 border-transparent"
                  }`}
                >
                  <span className={`text-xs font-semibold ${isActive ? "text-[#d4af37]" : "text-[#f5f5f5]"}`}>
                    {vehicle.name}
                  </span>
                  <span className="text-[10px] text-[#8a8a8a] tracking-wide">
                    {vehicle.tagline}
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a8a8a]">
      {children}
    </span>
  )
}
