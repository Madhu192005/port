import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: true,
  },
  timeout: 60000,
});
