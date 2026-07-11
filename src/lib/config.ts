import type { Vehicle, PaintColor, Finish, PaintCategory } from "./types"

/**
 * VEHICLES
 * Add your own entries here. To load a real GLB, set `modelUrl` to the
 * public path of your model (e.g. "/models/roadster.glb"). When `modelUrl`
 * is omitted the viewer shows a built-in placeholder body so you can test
 * the full configurator experience before your models are ready.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: "scorpio",
    name: "Scorpio-N",
    tagline: "Premium Off-Roader",
    modelUrl: "/models/mahindra_scorpioN.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "g63",
    name: "Mercedes-Benz G63",
    tagline: "Luxury Off-Roader",
    modelUrl: "/models/mersedes-benz_g63_amg.glb",
    bodyKeywords: ["bodypaint"]
  },
  {
    id: "endeavour",
    name: "Ford Endeavour",
    tagline: "Rugged Premium SUV",
    modelUrl: "/models/ford_endeavour.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "m4",
    name: "BMW M4",
    tagline: "Sport Coupe",
    modelUrl: "/models/bmw_m4_f82.glb",
    bodyKeywords: ["arm4_main"]
  },
  {
    id: "sl63",
    name: "Mercedes-Benz SL63",
    tagline: "Luxury Roadster",
    modelUrl: "/models/mersedes-benz_sl63_amg_free.glb",
    bodyKeywords: ["sl63_paint"]
  },
  {
    id: "lambo",
    name: "Lamborghini Huracan",
    tagline: "Twin Turbo V10",
    modelUrl: "/models/lamborghini_huracan_twin_turbo_lost.glb",
    bodyKeywords: ["blue"]
  },
  {
    id: "porsche",
    name: "Porsche GT3 RS",
    tagline: "Track Master",
    modelUrl: "/models/porsche_gt3_rs.glb",
    bodyKeywords: ["carpaint"]
  },
  {
    id: "hilux",
    name: "Toyota Hilux",
    tagline: "Unstoppable Pickup",
    modelUrl: "/models/2022_toyota_hilux.glb",
    bodyKeywords: ["primary"],
    scale: 1  // Scale adjusted to 1 (previous 0.01 was too small)
  },
  {
    id: "safari",
    name: "Tata Safari",
    tagline: "Modern Family SUV",
    modelUrl: "/models/2021_tata_safari.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "virtus",
    name: "Volkswagen Virtus",
    tagline: "German Precision",
    modelUrl: "/models/2022_volkswagen_virtus_gt.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "superb",
    name: "Skoda Superb",
    tagline: "Executive Elegance",
    modelUrl: "/models/2017_skoda_superb.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "ciaz",
    name: "Suzuki Ciaz",
    tagline: "Refined Sedan",
    modelUrl: "/models/2021_suzuki_ciaz.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "800",
    name: "Maruti 800",
    tagline: "The Icon",
    modelUrl: "/models/maruti_800_ac.glb",
    bodyKeywords: ["primary"]
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner",
    tagline: "Bold Adventure",
    modelUrl: "/models/toyota_fortuner_2021.glb",
    bodyKeywords: ["carpaint"]
  },
  {
    id: "laferrari",
    name: "Ferrari LaFerrari",
    tagline: "Hybrid Hypercar",
    modelUrl: "/models/laferrari.glb",
    bodyKeywords: ["body"]
  },
  {
    id: "rangerover",
    name: "Range Rover",
    tagline: "Ultra-Luxury SUV",
    modelUrl: "/models/2022_land_rover_range_rover.glb",
    bodyKeywords: ["carro_pintura", "carro_plastico", "carro_plastico_1", "=carro_metal_preto"]
  },
]

/**
 * COLORS
 * Organized into categories: Standard, Metallic, Neon, Special.
 * Only the BODY material receives these colors.
 */
export const COLORS: PaintColor[] = [
  // ── Standard ──────────────────────────────────────────────
  { id: "onyx", name: "Onyx Black", hex: "#0a0a0a", category: "standard" },
  { id: "pearl", name: "Pearl White", hex: "#ededed", category: "standard" },
  { id: "crimson", name: "Crimson Red", hex: "#8f1d1d", category: "standard" },
  { id: "cobalt", name: "Cobalt Blue", hex: "#1e3a8a", category: "standard" },
  { id: "emerald", name: "British Racing", hex: "#0f3d2e", category: "standard" },
  { id: "sunset", name: "Sunset Orange", hex: "#c2410c", category: "standard" },
  { id: "python", name: "Python Green", hex: "#45a03c", category: "standard" },
  { id: "amethyst", name: "Amethyst Purple", hex: "#4c2253", category: "standard" },
  { id: "navy", name: "Midnight Navy", hex: "#0b1437", category: "standard" },
  { id: "burgundy", name: "Burgundy", hex: "#5c1a2e", category: "standard" },

  // ── Metallic ──────────────────────────────────────────────
  { id: "graphite", name: "Graphite Grey", hex: "#3a3a3d", category: "metallic" },
  { id: "sky", name: "Ice Silver", hex: "#c7ccd1", category: "metallic" },
  { id: "nardo", name: "Nardo Grey", hex: "#5d6062", category: "metallic" },
  { id: "sanmarino", name: "San Marino Blue", hex: "#132563", category: "metallic" },
  { id: "chalk", name: "Chalk White", hex: "#e5e4de", category: "metallic" },
  { id: "champagne", name: "Champagne", hex: "#c9b48a", category: "metallic" },
  { id: "gold", name: "Signature Gold", hex: "#d4af37", category: "metallic" },
  { id: "bronzemet", name: "Bronze Metallic", hex: "#6b4226", category: "metallic" },
  { id: "steelblue", name: "Steel Blue", hex: "#4a6fa5", category: "metallic" },
  { id: "gunmetal", name: "Gunmetal", hex: "#2a2d2e", category: "metallic" },
  { id: "roseberry", name: "Frozen Berry", hex: "#a18590", category: "metallic" },
  { id: "oakgreen", name: "Oak Green", hex: "#2a4030", category: "metallic" },
  { id: "cherrymet", name: "Cherry Metallic", hex: "#58111a", category: "metallic" },
  { id: "miamiblu", name: "Miami Blue", hex: "#0080a4", category: "metallic" },
  { id: "coppermet", name: "Copper Metallic", hex: "#b87333", category: "metallic" },
  { id: "carbonblu", name: "Carbon Blue", hex: "#1a2636", category: "metallic" },

  // ── Neon ──────────────────────────────────────────────────
  { id: "neonred", name: "Neon Red", hex: "#ff073a", category: "neon" },
  { id: "neongrn", name: "Neon Green", hex: "#39ff14", category: "neon" },
  { id: "neonblu", name: "Neon Blue", hex: "#00bfff", category: "neon" },
  { id: "neonpur", name: "Neon Purple", hex: "#bf00ff", category: "neon" },
  { id: "neonorg", name: "Neon Orange", hex: "#ff6700", category: "neon" },
  { id: "neonpnk", name: "Neon Pink", hex: "#ff10f0", category: "neon" },
  { id: "neonyel", name: "Neon Yellow", hex: "#fff01f", category: "neon" },
  { id: "neonteal", name: "Neon Teal", hex: "#00ffcc", category: "neon" },

  // ── Special ───────────────────────────────────────────────
  {
    id: "chameleon_pg",
    name: "Chameleon Purple-Green",
    hex: "#3b0066",
    category: "special",
    iridescence: 1.0,
    iridescenceIOR: 1.8,
    iridescenceThicknessRange: [100, 400]
  },
  {
    id: "pearl_w",
    name: "Pearlescent White",
    hex: "#f4f6f9",
    category: "special",
    iridescence: 0.8,
    iridescenceIOR: 1.35,
    iridescenceThicknessRange: [100, 200]
  },
  {
    id: "stealth_blk",
    name: "Stealth Matte Black",
    hex: "#0e0e0e",
    category: "special",
    roughness: 0.5,
    metalness: 0.05,
    clearcoat: 0
  },
  {
    id: "candy_red",
    name: "Candy Red",
    hex: "#800000",
    category: "special",
    metalness: 0.9,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.01
  },
  {
    id: "chameleon_cm",
    name: "Chameleon Cyan-Magenta",
    hex: "#00a1d6",
    category: "special",
    iridescence: 1.0,
    iridescenceIOR: 1.9,
    iridescenceThicknessRange: [150, 450]
  },
  {
    id: "liquid_chrome",
    name: "Liquid Chrome",
    hex: "#cccccc",
    category: "special",
    metalness: 1.0,
    roughness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.01
  },
  {
    id: "south_sea_blue_magno",
    name: "South Sea Blue Magno",
    hex: "#1b2c45",
    category: "special",
    metalness: 0.85,
    roughness: 0.4,
    clearcoat: 0.1,
    clearcoatRoughness: 0.5
  },
]

/**
 * COLOR_CATEGORIES
 * Groups colors into labeled sections for the UI.
 */
export const COLOR_CATEGORIES: PaintCategory[] = [
  {
    id: "standard",
    label: "Standard",
    colors: COLORS.filter((c) => c.category === "standard"),
  },
  {
    id: "metallic",
    label: "Metallic",
    colors: COLORS.filter((c) => c.category === "metallic"),
  },
  {
    id: "neon",
    label: "Neon",
    colors: COLORS.filter((c) => c.category === "neon"),
  },
  {
    id: "special",
    label: "Special",
    colors: COLORS.filter((c) => c.category === "special"),
  },
]

/**
 * FINISHES
 * Each finish maps to MeshPhysicalMaterial parameters. The material is
 * created once and reused — these values are simply assigned on change.
 */
export const FINISHES: Finish[] = [
  {
    id: "gloss",
    name: "Gloss",
    params: { metalness: 0.6, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.8 },
  },
  {
    id: "matte",
    name: "Matte",
    params: { metalness: 0.2, roughness: 0.85, clearcoat: 0.1, clearcoatRoughness: 0.6, envMapIntensity: 0.3 },
  },
  {
    id: "satin",
    name: "Satin",
    params: { metalness: 0.4, roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.8 },
  },
  {
    id: "chrome",
    name: "Chrome",
    params: { metalness: 1, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 2.5 },
  },
]

export const DEFAULT_CONFIG = {
  vehicleId: "scorpio",
  colorId: "onyx",          // Onyx Black as default
  finishId: FINISHES[0].id,
}

export function hexToRgb(hex: string) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    }
    : { r: 10, g: 10, b: 10 }
}

export function hslToHex(h: number, s: number, l: number) {
  l /= 100
  const a = (s * Math.min(l, 1 - l)) / 100
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, "0")
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

export function hexToHsl(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  const rNorm = r / 255
  const gNorm = g / 255
  const bNorm = b / 255
  const max = Math.max(rNorm, gNorm, bNorm)
  const min = Math.min(rNorm, gNorm, bNorm)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break
      case gNorm: h = (bNorm - rNorm) / d + 2; break
      case bNorm: h = (rNorm - gNorm) / d + 4; break
    }
    h /= 6
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  }
}

export function getColorName(hex: string): string {
  const { h, s, l } = hexToHsl(hex)

  if (l < 12) return "Midnight Onyx"
  if (l > 88 && s < 12) return "Arctic White"
  if (s < 12) {
    if (l < 40) return "Graphite Grey"
    if (l < 70) return "Nardo Grey"
    return "Platinum Silver"
  }

  const isMuted = s < 45
  const isDark = l < 35
  const isLight = l > 70

  let hueName = ""
  if (h >= 345 || h < 15) {
    hueName = isDark ? "Burgundy Red" : isLight ? "Rose Pink" : "Crimson Red"
  } else if (h >= 15 && h < 45) {
    hueName = isDark ? "Bronze Metallic" : isLight ? "Peach Pearl" : "Sunset Orange"
  } else if (h >= 45 && h < 75) {
    hueName = isDark ? "Olive Gold" : isLight ? "Champagne Gold" : "Signature Gold"
  } else if (h >= 75 && h < 155) {
    hueName = isDark ? "Forest Green" : isLight ? "Mint Green" : "Python Green"
  } else if (h >= 155 && h < 195) {
    hueName = isDark ? "Ocean Teal" : isLight ? "Ice Teal" : "Neon Teal"
  } else if (h >= 195 && h < 255) {
    hueName = isDark ? "Midnight Blue" : isLight ? "Ice Blue" : "Cobalt Blue"
  } else if (h >= 255 && h < 290) {
    hueName = isDark ? "Plum Purple" : isLight ? "Lavender" : "Amethyst Purple"
  } else if (h >= 290 && h < 345) {
    hueName = isDark ? "Deep Magenta" : isLight ? "Baby Pink" : "Neon Pink"
  }

  if (isMuted && !isDark && !isLight) {
    return `Muted ${hueName}`
  }
  return hueName
}
