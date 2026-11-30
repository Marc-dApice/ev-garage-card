import { readFileSync } from "node:fs";
import { defineConfig } from "vite";

// Lit and its browser runtime packages carry the same BSD-3-Clause notice.
const litLicense = readFileSync(
  new URL("./node_modules/lit/LICENSE", import.meta.url),
  "utf8",
)
  .replaceAll("\r\n", "\n")
  .trim();

export default defineConfig({
  esbuild: { legalComments: "inline" },
  build: {
    lib: {
      entry: "src/index.ts",
      name: "EvGarageCard",
      formats: ["es"],
      fileName: () => "ev-garage-card.js",
    },
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      output: { banner: `/*! Bundled Lit runtime\n${litLicense}\n*/` },
    },
    minify: "esbuild",
  },
});
