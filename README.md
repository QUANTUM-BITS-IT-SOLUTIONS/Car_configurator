# 🚗 HydroWash 3D Car Configurator

An interactive, high-fidelity 3D car visualizer and paint/wrap configurator custom-built for **HydroWash Car Wash & Detailing Studio**. 

This application allows customers to select from a premium fleet of vehicles, experiment with a diverse selection of high-end paint finishes and wraps, and view the results in real-time within an immersive, cinematic 3D environment.

---

## 🌟 Key Features

*   **Immersive 3D Viewport:** Spin, orbit, and zoom using responsive mouse drag or multi-touch gestures. Fully powered by Three.js and React Three Fiber.
*   **Premium Fleet (16 Vehicles):** Dynamic loading support for a wide range of highly-detailed vehicle models including:
    *   *SUVs & Off-roaders:* Scorpio-N, Mercedes-Benz G63 AMG, Ford Endeavour, Toyota Fortuner, Tata Safari, Range Rover
    *   *Sports & Performance:* BMW M4 Coupe, Mercedes-Benz SL63 Roadster, Lamborghini Huracan, Porsche GT3 RS, Ferrari LaFerrari
    *   *Sedans & Utility:* Toyota Hilux, Volkswagen Virtus, Skoda Superb, Suzuki Ciaz, Maruti 800
*   **Diverse Paint & Wrap Categories:**
    *   **Standard:** Timeless solid colors (e.g., Onyx Black, Pearl White, Sunset Orange, Crimson Red).
    *   **Metallic:** High-lustre, light-catching flakes (e.g., Graphite Grey, Nardo Grey, Frozen Berry, Signature Gold).
    *   **Neon:** Eye-popping, vibrant hues (e.g., Neon Teal, Neon Green, Neon Pink).
    *   **Special Wraps:** High-end premium wraps featuring advanced material properties like iridescence for Chameleon finishes, satin/matte physical surfaces, liquid chrome, and custom-tuned roughness metrics.
*   **Dynamic Finish Styles:** Configure the paint's physical properties instantly:
    *   **Gloss:** High reflection, clearcoat intensity, and crisp environment maps.
    *   **Matte:** Low reflection, high roughness for a stealth, flat appearance.
    *   **Satin:** A smooth, semi-gloss silky aesthetic.
    *   **Chrome:** Near-perfect metallic reflection for mirror-like highlights.
*   **Cinematic Maximize Mode:** Click the toggle button to hide the sidebar panel and enjoy an unobstructed, full-screen look at your configured ride.
*   **Mobile-First Design:** Fully responsive layout offering a slide-up configurator bottom-sheet drawer for touch screen devices, ensuring seamless configuration on the go.
*   **Performance Optimized:** Utilizing component lazy-loading and smart preloading of default assets to ensure instantaneous initial paint and prevent memory overhead or OOM issues on lower-end devices.

---

## 🛠️ Tech Stack

*   **Core:** React 19, TypeScript
*   **Build & Tooling:** Vite 8
*   **3D Rendering:** Three.js, `@react-three/fiber` (R3F), `@react-three/drei`
*   **Animations:** Framer Motion (for UI transitions and gestures)
*   **Styling:** TailwindCSS v4, Custom premium scrollbars & CSS overlays

---

## 📁 Project Structure

```text
├── lib/
│   └── utils.ts              # Tailwind/class merger utility
├── public/
│   ├── models/               # Directory housing all 3D .glb vehicle models
│   ├── logo.png              # HydroWash logo
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── configurator/     # UI controls (Vehicles, Colors, Finishes)
│   │   │   ├── ColorPicker.tsx
│   │   │   ├── ConfiguratorPanel.tsx
│   │   │   ├── FinishSelector.tsx
│   │   │   └── VehicleSelector.tsx
│   │   ├── ui/               # Core UI elements (Logos, Buttons, wrappers)
│   │   │   └── Logo.tsx
│   │   └── viewer/           # Three.js 3D Rendering pipeline
│   │       ├── PlaceholderVehicle.tsx
│   │       ├── VehicleModel.tsx
│   │       ├── VehicleViewer.tsx
│   │       └── ViewerLoader.tsx
│   ├── hooks/
│   │   └── useBodyMaterial.ts # Key hook creating & updating the physical paint material
│   ├── lib/
│   │   ├── config.ts         # Central catalog for all vehicles, paint colors, and finishes
│   │   └── types.ts          # TypeScript type definitions
│   ├── App.tsx               # Main layout & responsive viewport wrapper
│   ├── main.tsx              # React entrypoint
│   └── index.css             # Main styling & ambient glow rules
├── package.json
└── vite.config.ts            # Vite bundle settings & vendor chunking rules
```

---

## 🎨 Advanced 3D Material Pipeline

The application features an efficient, single-instance rendering pipeline for vehicle paint via [useBodyMaterial.ts](file:///c:/Users/user/Desktop/Car_configurator/src/hooks/useBodyMaterial.ts).

Instead of disposing and re-instantiating materials upon changes (which triggers laggy shader recompilations in WebGL), it:
1. Instantiates a single `MeshPhysicalMaterial` once.
2. Directly mutates properties (`color`, `metalness`, `roughness`, `clearcoat`, `clearcoatRoughness`, `iridescence`, and `iridescenceIOR`) inside React layout updates.
3. Automatically maps iridescence fields to custom metallic-chameleon styles.
4. Cleans up WebGL memory by properly disposing of materials when unmounting.

---

## 🚀 Getting Started

Follow these steps to run the configurator locally:

### 1. Prerequisites
Make sure you have Node.js (version 18+ recommended) installed.

### 2. Installation
Install the project dependencies using npm or pnpm:
```bash
# Using npm
npm install

# Or using pnpm
pnpm install
```

### 3. Run Development Server
Start the local Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 4. Build for Production
To bundle the application for production, compile TypeScript and package using Vite:
```bash
npm run build
```
The optimized bundle will be compiled into the `dist/` directory.

### 5. Preview Production Build
You can test the production build locally:
```bash
npm run preview
```

---

## ⚙️ Adding New Vehicles & Colors

### Adding a Vehicle Model
1. Place your `.glb` model file inside `public/models/`.
2. Open [src/lib/config.ts](file:///c:/Users/user/Desktop/Car_configurator/src/lib/config.ts) and add an object to the `VEHICLES` array:
   ```typescript
   {
     id: "my-car-id",
     name: "Car Name",
     tagline: "Engaging Car Tagline",
     modelUrl: "/models/my_car_model.glb",
     bodyKeywords: ["paint", "body_mesh_prefix"], // Keywords matching your GLTF's body paint meshes
     scale: 1 // Optional scale factor adjustment (defaults to 1)
   }
   ```

### Adding a Custom Color
1. Open [src/lib/config.ts](file:///c:/Users/user/Desktop/Car_configurator/src/lib/config.ts).
2. Append a new color object to the `COLORS` array:
   ```typescript
   {
     id: "candy_purple",
     name: "Candy Purple",
     hex: "#5c007a",
     category: "special",
     metalness: 0.95,
     roughness: 0.08,
     clearcoat: 1.0,
     clearcoatRoughness: 0.02
   }
   ```

---

## 🤝 Credits & Copyright

*   **Development:** Powered by [Qbits](https://qbitslabs.com)
*   **Client:** © 2026 **HydroWash Car Wash & Detailing Studio**. All rights reserved.
