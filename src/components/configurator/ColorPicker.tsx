import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import type { PaintCategory } from "@/lib/types"
import { hexToHsl, hslToHex, getColorName } from "@/lib/config"

interface ColorPickerProps {
  categories: PaintCategory[]
  selectedId: string
  onSelect: (id: string) => void
}

export function ColorPicker({ categories, selectedId, onSelect }: ColorPickerProps) {
  // Find if selected color belongs to predefined categories
  const isPredefined = categories.some((cat) => cat.colors.some((c) => c.id === selectedId))

  // Tab states: Standard, Metallic, Neon, Special, or Custom
  const initialCat = isPredefined
    ? (categories.find((cat) => cat.colors.some((c) => c.id === selectedId))?.id ?? categories[0]?.id)
    : "custom"

  const [activeCategory, setActiveCategory] = useState<string>(initialCat)
  const [isDragging, setIsDragging] = useState(false)
  const [hexInput, setHexInput] = useState(selectedId || "")

  // Sync external color changes to local input state
  useEffect(() => {
    if (selectedId) {
      setHexInput(selectedId)
    }
  }, [selectedId])

  const handleHexChange = (val: string) => {
    setHexInput(val)
    let cleanVal = val.trim()
    if (cleanVal.startsWith("#")) {
      cleanVal = cleanVal.slice(1)
    }
    const isValidHex = /^[0-9A-Fa-f]{6}$/.test(cleanVal)
    if (isValidHex) {
      onSelect(`#${cleanVal.toUpperCase()}`)
    }
  }

  // Find color object
  const selectedColor =
    categories.flatMap((c) => c.colors).find((c) => c.id === selectedId) ||
    (!isPredefined && selectedId.startsWith("#")
      ? { id: selectedId, name: getColorName(selectedId), hex: selectedId, category: "special" }
      : null)

  const categoryColors = categories.find((c) => c.id === activeCategory)?.colors ?? []

  const hsl = hexToHsl(selectedColor?.hex || "#0a0a0a")

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    updateColorFromPointer(e)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      updateColorFromPointer(e)
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false)
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const updateColorFromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    let angle = Math.atan2(y, x) * (180 / Math.PI)
    if (angle < 0) angle += 360

    const distance = Math.min(1, Math.sqrt(x * x + y * y) / (rect.width / 2))

    const h = Math.round(angle)
    const s = Math.round(distance * 100)

    // Clamp brightness to keep realistic color range
    const nextHex = hslToHex(h, s, Math.max(15, Math.min(85, hsl.l)))
    onSelect(nextHex)
  }

  // Pointer indicator coordinates (radius is 50%)
  const rad = (hsl.h * Math.PI) / 180
  const dist = hsl.s / 100
  const pointerX = Math.cos(rad) * dist * 50 + 50
  const pointerY = Math.sin(rad) * dist * 50 + 50

  return (
    <div className="flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-baseline justify-between select-none">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a8a8a]">
          Body Color
        </span>
        {selectedColor && (
          <span className="text-xs font-semibold text-[#d4af37] tracking-wide transition-all duration-300">
            {selectedColor.name}
          </span>
        )}
      </div>

      {/* Category tab pills */}
      <div className="flex gap-1.5 flex-wrap">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`relative px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer border ${isActive
                  ? "border-[#d4af37]/60 text-[#d4af37] bg-[#d4af37]/10"
                  : "border-white/8 text-[#666] hover:text-[#aaa] hover:border-white/20 bg-transparent"
                }`}
            >
              {isActive && (
                <motion.span
                  layoutId="cat-bg"
                  className="absolute inset-0 rounded-full bg-[#d4af37]/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          )
        })}

        {/* Custom Wheel Tab */}
        <button
          type="button"
          onClick={() => setActiveCategory("custom")}
          className={`relative px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer border ${activeCategory === "custom"
              ? "border-[#d4af37]/60 text-[#d4af37] bg-[#d4af37]/10"
              : "border-white/8 text-[#666] hover:text-[#aaa] hover:border-white/20 bg-transparent"
            }`}
        >
          {activeCategory === "custom" && (
            <motion.span
              layoutId="cat-bg"
              className="absolute inset-0 rounded-full bg-[#d4af37]/10"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">Custom  </span>
        </button>
      </div>

      {/* Content panel */}
      <div className="min-h-[120px]">
        {activeCategory === "custom" ? (
          /* Custom Color Wheel UI */
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex gap-3 sm:gap-5 items-center pt-1"
          >
            {/* Color Wheel Container */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 select-none">
              {/* Color Wheel Circle (clipped to clean subpixel aliasing) */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="w-full h-full rounded-full cursor-crosshair touch-none border border-black/40 shadow-[0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden"
                style={{
                  backgroundColor: "#000000",
                  backgroundImage:
                    "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 50%), conic-gradient(from 0deg, red -0.5%, #ff0, #0f0, #0ff, #00f, #f0f, red 100.5%)",
                }}
              />
              {/* Pointer indicator ring (rendered outside to prevent clipping) */}
              <div
                className="absolute w-3.5 h-3.5 rounded-full border-2 border-black bg-white shadow-[0_2px_4px_rgba(0,0,0,0.5)] pointer-events-none -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${pointerX}%`,
                  top: `${pointerY}%`,
                }}
              />
            </div>

            {/* Brightness Controls & Custom Preview */}
            <div className="flex-1 flex flex-col gap-3">
              {/* Mini Preview & Name */}
              <div className="flex items-center gap-3">
                <div
                  className="h-8 w-8 rounded-full border border-white/20 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]"
                  style={{ backgroundColor: selectedColor?.hex || "#0a0a0a" }}
                />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-[#d4af37] leading-none uppercase tracking-wide">
                    {selectedColor?.name || "Custom paint"}
                  </span>
                  <span className="text-[9px] font-mono text-[#8a8a8a] uppercase mt-0.5">
                    {selectedColor?.hex}
                  </span>
                </div>
              </div>

              {/* Brightness slider */}
              <div className="flex flex-col gap-1 w-full select-none">
                <div className="flex justify-between text-[8px] font-bold text-[#8a8a8a] uppercase tracking-wider">
                  <span>Brightness</span>
                  <span>{hsl.l}%</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="85"
                  value={hsl.l}
                  onChange={(e) => {
                    const val = parseInt(e.target.value)
                    const nextHex = hslToHex(hsl.h, hsl.s, val)
                    onSelect(nextHex)
                  }}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#d4af37]"
                />
              </div>

              {/* HEX Color Input */}
              <div className="flex flex-col gap-1 w-full mt-1">
                <label htmlFor="hex-input" className="text-[8px] font-bold text-[#8a8a8a] uppercase tracking-wider">
                  HEX Color
                </label>
                <input
                  id="hex-input"
                  type="text"
                  value={hexInput}
                  onChange={(e) => handleHexChange(e.target.value)}
                  placeholder="#000000"
                  className="w-full rounded-lg border border-white/10 bg-[#121212]/90 px-3 py-1.5 text-xs font-mono text-[#f5f5f5] transition-all duration-300 focus:border-[#d4af37]/60 focus:outline-none placeholder-white/20"
                />
              </div>
            </div>
          </motion.div>
        ) : (
          /* Swatches for Predefined Categories */
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-wrap gap-3 max-h-28 overflow-y-auto premium-scroll pr-1 pt-0.5"
          >
            {categoryColors.map((color) => {
              const active = color.id === selectedId
              const isNeon = color.category === "neon"
              return (
                <button
                  key={color.id}
                  onClick={() => onSelect(color.id)}
                  title={color.name}
                  aria-label={color.name}
                  aria-pressed={active}
                  className="relative flex h-9 w-9 items-center justify-center rounded-full outline-none cursor-pointer"
                >
                  {active && (
                    <motion.span
                      layoutId="color-ring"
                      className="absolute inset-0 rounded-full border border-[#d4af37]"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <motion.span
                    whileHover={{ scale: 1.18 }}
                    whileTap={{ scale: 0.88 }}
                    transition={{ type: "spring", stiffness: 450, damping: 20 }}
                    className="h-7 w-7 rounded-full border border-white/15"
                    style={{
                      backgroundColor: color.hex,
                      boxShadow: isNeon
                        ? `0 0 8px 2px ${color.hex}88, inset 0 1px 3px rgba(0,0,0,0.4)`
                        : active
                          ? "inset 0 2px 4px rgba(0,0,0,0.6)"
                          : "none",
                    }}
                  />
                </button>
              )
            })}
          </motion.div>
        )}
      </div>
    </div>
  )
}
