import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

// The Presseinfo app imports this package's TypeScript source directly.
// Vercel also created a project named `quanta` with this folder as its root.
// That project sees the Vite devDependency and runs `vite build`. Vite 6's
// default entry is index.html, which a component library does not have, so
// every production deploy failed before transforming a single module.
//
// Build the public entry points (runtime + each component barrel) the same
// way `@higgsfield/fnf` does. `@higgsfield-ai/icons` is an optional private
// package and is not installed in this repo; leave those imports external.
const root = dirname(fileURLToPath(import.meta.url));

function libraryEntries(): Record<string, string> {
  const entries: Record<string, string> = {
    runtime: join(root, "src/runtime/index.ts"),
  };
  const componentsDir = join(root, "src/components");
  for (const name of readdirSync(componentsDir)) {
    const entry = join(componentsDir, name, "index.ts");
    if (existsSync(entry)) entries[name] = entry;
  }
  return entries;
}

function externalPrivateIcons(): Plugin {
  return {
    name: "external-higgsfield-icons",
    resolveId(id) {
      if (id === "@higgsfield-ai/icons" || id.startsWith("@higgsfield-ai/icons/")) {
        return { id, external: true };
      }
    },
  };
}

// Library bundling concatenates modules, and Rollup drops a per-file
// "use client" directive (it warns that module-level directives cannot be
// kept). The app never loads this dist; it imports the original source,
// which still starts with "use client".
function stripUseClient(): Plugin {
  return {
    name: "strip-use-client",
    transform(code) {
      if (!/^['"]use client['"];?/.test(code)) return null;
      return code.replace(/^['"]use client['"];?\s*/, "");
    },
  };
}

export default defineConfig({
  plugins: [externalPrivateIcons(), stripUseClient()],
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    minify: false,
    sourcemap: false,
    lib: {
      entry: libraryEntries(),
      formats: ["es"],
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        /^@base-ui\/react(\/.*)?$/,
      ],
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});
