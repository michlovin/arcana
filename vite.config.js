import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project site URL: https://<user>.github.io/arcana/
  base: "/arcana/",
  plugins: [react()],
});
