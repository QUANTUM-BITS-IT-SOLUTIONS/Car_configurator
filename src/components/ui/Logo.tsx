import { motion } from "framer-motion"

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center select-none"
    >
      <img
        src="/logo.png"
        alt="HydroWash Carwash & Detailing Studio"
        className="h-8 md:h-10 w-auto object-contain brightness-105"
      />
    </motion.div>
  )
}
