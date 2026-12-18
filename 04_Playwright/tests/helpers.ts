import { Page, expect } from '@playwright/test';

/** Contraseña pública de demostración publicada en la propia página de SauceDemo. */
export const CLAVE_DEMO = 'secret_sauce';

/** Inicia sesión desde cero; cada prueba la llama para preparar su propio estado. */
export async function iniciarSesion(page: Page, usuario = 'standard_user', clave = CLAVE_DEMO) {
  await page.goto('/');
  await page.getByTestId('username').fill(usuario);
  await page.getByTestId('password').fill(clave);
  await page.getByTestId('login-button').click();
}

export async function iniciarSesionValida(page: Page) {
  await iniciarSesion(page);
  await expect(page).toHaveURL(/inventory\.html$/);
}

/** Convierte "$29.99" o "Item total: $29.99" en 29.99 */
export const aNumero = (texto: string) => Number(texto.replace(/[^0-9.]/g, ''));
