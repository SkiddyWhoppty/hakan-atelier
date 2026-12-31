import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative base so the build also runs from a GitHub Pages subfolder.
  base: "./",
  plugins: [react(), tailwindcss()],
});
