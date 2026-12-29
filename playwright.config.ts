import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:4321', trace: 'retain-on-failure' },
  webServer: {
    command: 'ng serve --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321',
    env: { SUPABASE_URL: '', SUPABASE_PUBLISHABLE_KEY: '' },
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
