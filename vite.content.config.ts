import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false,
    lib: {
      entry: "src/content/index.ts",
      name: "content",
      formats: ["iife"],
      fileName: () => "content/index.js",
    },
    rollupOptions: {
      output: { extend: true },
    },
  },
});
