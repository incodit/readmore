import { defineConfig } from "vite";

// `vite build --mode plugin` -> ./readmore.js      (the published file; expects a global jQuery)
// `vite build --mode demo`   -> ./demo/demo.js     (demo bundle; includes jQuery)
export default defineConfig(({ mode }) => {
  const entry = mode === "demo" ? "demo.js" : "index.js";
  const outFile = mode === "demo" ? "demo/demo.js" : "readmore.js";
  const [outDir, fileName] = outFile.includes("/")
    ? [outFile.slice(0, outFile.lastIndexOf("/")), outFile.slice(outFile.lastIndexOf("/") + 1)]
    : [".", outFile];

  return {
    publicDir: false,
    build: {
      // Vite warns when outDir is the project root, so set the real target on the
      // bundler output instead. Never wipe it: it is the project itself.
      outDir: "dist-unused",
      emptyOutDir: false,
      copyPublicDir: false,
      lib: {
        entry,
        name: "ReadMore",
        formats: ["iife"],
        fileName: () => fileName,
      },
      rollupOptions: { output: { dir: outDir } },
    },
  };
});
