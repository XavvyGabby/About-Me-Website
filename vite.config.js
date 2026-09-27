import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the build works under xavvygabby.github.io/<repo>/
// without hard-coding the repo name.
export default defineConfig({
  base: "./",
  plugins: [react()],
  // The React Bits Lanyard imports its 3D card model as an asset.
  assetsInclude: ["**/*.glb"],
});
