import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [react()],
  // Set WORKSPACE_BASE for deployments served from a subpath.
  base: process.env.WORKSPACE_BASE || "/",
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
});
