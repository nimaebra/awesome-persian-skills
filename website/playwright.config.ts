import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4367/awesome-persian-skills/',
    channel: process.env.CI ? undefined : 'chrome',
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'pnpm exec astro preview --host 127.0.0.1 --port 4367 --ignore-lock',
    url: 'http://127.0.0.1:4367/awesome-persian-skills/',
    reuseExistingServer: !process.env.CI,
  },
});
