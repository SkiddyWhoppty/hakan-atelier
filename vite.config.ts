import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative base so the build also runs from a GitHub Pages subfolder.
  base: "./",
  build: {
    rolldownOptions: {
      output: {
        // Libraries change less often than the site, so browsers can cache them separately.
        codeSplitting: { groups: [{ name: "vendor", test: /node_modules/ }] },
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
