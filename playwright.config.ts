import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const environments: Record<string, string> = {
  local: 'http://localhost:3000',
  stage: 'https://www.saucedemo.com',
  prod: 'https://www.saucedemo.com',
};

const currentEnv = process.env.TEST_ENV ?? 'stage';
const baseURL = environments[currentEnv];

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 4,
  reporter: 'html',
  use: {
    testIdAttribute: 'data-test',
    baseURL,
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'setup',
      testMatch: 'global-setup.ts',
    },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'state.json',
      },
      dependencies: ['setup'],
      testIgnore: ['global-setup.ts'],
    },
  ],
});
