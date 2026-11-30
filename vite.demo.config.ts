import { defineConfig, type Plugin } from "vite";

const demoHtml = "demo/index.html";

function standaloneDemo(): Plugin {
  return {
    name: "standalone-demo",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const html = bundle[demoHtml];
        const entries = Object.values(bundle);
        const script = entries.find((entry) => entry.type === "chunk");
        const styles = entries.find(
          (entry) => entry.type === "asset" && entry.fileName.endsWith(".css"),
        );
        if (
          html?.type !== "asset" ||
          script?.type !== "chunk" ||
          !script.isEntry ||
          script.imports.length ||
          script.dynamicImports.length ||
          styles?.type !== "asset" ||
          entries.length !== 3
        ) {
          this.error(
            "Expected one demo HTML file, one script and one stylesheet.",
          );
        }

        const markup = String(html.source);
        const scriptTag = `<script type="module" crossorigin src="../${script.fileName}"></script>`;
        const styleTag = `<link rel="stylesheet" crossorigin href="../${styles.fileName}">`;
        if (!markup.includes(scriptTag) || !markup.includes(styleTag)) {
          this.error("Could not find the demo's generated asset tags.");
        }

        html.source = markup
          .replace(
            scriptTag,
            () =>
              `<script type="module">${script.code.replace(/<\/script/gi, "<\\/script")}</script>`,
          )
          .replace(
            styleTag,
            () =>
              `<style>${String(styles.source).replace(/<\/style/gi, "<\\/style")}</style>`,
          );
        delete bundle[script.fileName];
        delete bundle[styles.fileName];
      },
    },
  };
}

export default defineConfig({
  root: ".",
  base: "./",
  plugins: [standaloneDemo()],
  server: {
    port: 4173,
    strictPort: true,
  },
  build: {
    modulePreload: false,
    rollupOptions: {
      input: demoHtml,
    },
    outDir: "demo-dist",
    emptyOutDir: true,
  },
});
