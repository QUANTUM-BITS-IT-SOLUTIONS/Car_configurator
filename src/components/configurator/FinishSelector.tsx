import { motion } from "framer-motion"
import type { Finish, FinishId } from "@/lib/types"

interface FinishSelectorProps {
  finishes: Finish[]
  selectedId: FinishId
  onSelect: (id: FinishId) => void
}

export function FinishSelector({ finishes, selectedId, onSelect }: FinishSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8a8a8a] select-none">
        Body Finish
      </span>
      <div className="flex flex-wrap gap-2.5">
        {finishes.map((finish) => {
          const active = finish.id === selectedId
          return (
            <motion.button
              key={finish.id}
              onClick={() => onSelect(finish.id)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              aria-pressed={active}
              className={`relative rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-300 cursor-pointer ${
                active
                  ? "border-transparent text-[#050505]"
                  : "border-white/10 bg-[#121212] text-[#c9c9c9] hover:border-[#d4af37]/40 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="finish-active"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37] to-[#e6c860] shadow-[0_4px_15px_-4px_rgba(212,175,55,0.7)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{finish.name}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
