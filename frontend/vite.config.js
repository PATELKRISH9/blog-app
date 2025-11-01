import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const target = process.env.VITE_API_TARGET || "http://localhost:3000";
const isHttps = /^https:\/\//i.test(target);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    proxy: {
      "/api": {
        target,
        changeOrigin: true,
        secure: isHttps,
        cookieDomainRewrite: "localhost",
      },
    },
  },
})
