import { defineConfig } from "vite";

// Content scripts cannot be ES modules, so the bundle is a single IIFE.
export default defineConfig({
  build: {
    lib: { entry: "src/content.ts", formats: ["iife"], name: "WordRadar", fileName: () => "content.js" },
  },
});
