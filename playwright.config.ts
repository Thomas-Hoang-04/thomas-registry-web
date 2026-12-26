import { defineConfig } from "@playwright/test";

const HUB = "http://localhost:3000";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: HUB, channel: "chrome" },
  webServer: {
    command: "yarn dev",
    url: `${HUB}/en/login`,
    reuseExistingServer: true,
  },
});
