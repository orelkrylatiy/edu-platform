import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
export default defineConfig({
  plugins: [react(), {
    name: "offline-shell",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const assets = Object.keys(bundle).filter(name => /\.(html|js|css)$/.test(name) && !name.endsWith(".map"));
      if (!assets.includes("index.html")) assets.push("index.html");
      assets.push("favicon.svg");
      const hash = createHash("sha256");
      for (const name of Object.keys(bundle).sort()) {
        const item = bundle[name];
        hash.update(name).update(item.type === "chunk" ? item.code : item.source);
      }
      const prefix = "edu-workspace-shell:" + (process.env.WORKSPACE_BASE || "/") + ":";
      const template = readFileSync(new URL("./src/features/sync/sw-template.js", import.meta.url), "utf8");
      hash.update(template);
      const source = template.replace('"__CACHE_NAME__"', JSON.stringify(prefix + hash.digest("hex").slice(0,16)))
        .replace('"__CACHE_PREFIX__"', JSON.stringify(prefix)).replace("const ASSETS = __ASSET_LIST__;", "const ASSETS = " + JSON.stringify(assets) + ";");
      this.emitFile({ type:"asset", fileName:"sw.js", source });
    },
  }],
  // Set WORKSPACE_BASE for deployments served from a subpath.
  base: process.env.WORKSPACE_BASE || "/",
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
});
