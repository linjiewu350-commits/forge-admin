import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const adminRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(adminRoot, "src"),
    },
  },
  server: {
    host: true,
    port: Number(process.env.FORGE_ADMIN_PORT || process.env.VITE_ADMIN_PORT || 5174),
    strictPort: false,
  },
});
