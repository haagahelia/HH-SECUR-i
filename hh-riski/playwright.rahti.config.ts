
import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests/rahti',
  use: {
    baseURL: 'https://hh-riski-main-hh-secur-i-frontend.2.rahtiapp.fi/',
    headless: true,
  },
});
