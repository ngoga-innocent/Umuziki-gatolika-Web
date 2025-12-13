import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import  VitePluginSitemap  from "vite-plugin-sitemap";

export default defineConfig({
  plugins: [
    react(),
    VitePluginSitemap({
      hostname: "https://umuzikigatolika.com",
      dynamicRoutes: [
        "/", 
        "/songs",
        "/about",
        "/contact",
        "/events",
      ],
      changefreq: "weekly",
      priority: 0.8,
    }),
  ],
  base: "/",
  build: {
    outDir: "dist",
  },
});
