import { defineConfig } from "vite";

export default defineConfig({
  root: ".",
  server: {
    port: 4173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: "demo/index.html",
    },
    outDir: "demo-dist",
    emptyOutDir: true,
  },
});
