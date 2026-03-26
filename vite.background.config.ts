import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false,
    lib: {
      entry: "src/background/index.ts",
      name: "background",
      formats: ["iife"],
      fileName: () => "background/index.js",
    },
    rollupOptions: {
      output: { extend: true },
    },
  },
});
