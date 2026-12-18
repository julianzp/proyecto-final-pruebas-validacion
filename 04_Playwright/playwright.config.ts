import { defineConfig, devices } from '@playwright/test';

/**
 * Proyecto final QA ESEIT · SauceDemo
 * - testIdAttribute = data-test: SauceDemo expone atributos data-test estables,
 *   por eso los localizadores no dependen de clases CSS ni de textos traducibles.
 * - fullyParallel: cada prueba abre su propio contexto (sin cookies ni localStorage
 *   compartidos), así ninguna depende de otra.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 0,
  workers: 4,
  timeout: 30_000,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    screenshot: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
