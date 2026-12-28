import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  base: "./",
  build: { assetsInlineLimit: 0 },
  plugins: [react(), tailwindcss()],
  server: {
    fs: {
      deny: [
        "**/Madhusudhanan.pdf",
        "**/Madhu_BA_resume.pdf",
        "**/Madhusudhana-digital-marketing.pdf",
        "**/Screenshot*.png",
        "**/.git/**",
        "**/.env*",
      ],
    },
  },
});
