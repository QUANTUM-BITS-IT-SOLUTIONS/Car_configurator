import { motion } from "framer-motion"

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden select-none"
    >
      <img
        src="/logo.png"
        alt="QbitsLabs"
        className="absolute left-[-13.48%] top-[-88.04%] w-[117.17%] h-[272.61%] max-w-none invert brightness-105"
      />
    </motion.div>
  )
}
