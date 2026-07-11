import { Html, useProgress } from "@react-three/drei"

interface ViewerLoaderProps {
  vehicleName: string
}

export function ViewerLoader({ vehicleName }: ViewerLoaderProps) {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3 select-none text-center min-w-[200px] bg-[#0a0a0a]/90 backdrop-blur-md border border-white/5 p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#d4af37]">
          {vehicleName}
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8a8a8a] -mt-1">
          Loading {Math.round(progress)}%
        </span>
        <div className="h-6 w-6 animate-spin rounded-full border border-white/5 border-t-[#d4af37] mt-1" />
      </div>
    </Html>
  )
}
