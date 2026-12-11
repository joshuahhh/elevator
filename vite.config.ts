import { defineConfig } from "vite";

// Deployed to GitHub Pages at /elevator/, but the dev server serves from the
// root, so only apply the subpath when building.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/elevator/" : "/",
  build: {
    target: "es2022",
    // OpenLayers alone is most of a megabyte.
    chunkSizeWarningLimit: 1500,
  },
}));
