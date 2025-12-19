import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",
        secondary: "#6366f1",
        accent: "#8b5cf6",
        dark: "#1f2937",
        darker: "#111827",
        light: "#f3f4f6",
        lighter: "#f9fafb",
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
