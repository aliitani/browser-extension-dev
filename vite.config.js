import path from "path";
import tailwindCSS from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import webExtension from "vite-plugin-web-extension";

const target = process.env.TARGET || "chrome";
const browserTargets = {
  chrome: { manifest: "manifests/manifest.chrome.json" },
  firefox: { manifest: "manifests/manifest.firefox.json" },
  safari: { manifest: "manifests/manifest.safari.json" },
};

export default defineConfig({
  define: { __BROWSER__: target },
  plugins: [
    react(),
    tailwindCSS(),
    webExtension({ ...browserTargets[target] }),
  ],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
