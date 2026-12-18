import { test, expect } from '@playwright/test';
import { iniciarSesion, iniciarSesionValida, aNumero, CLAVE_DEMO } from './helpers';

test.describe('SauceDemo · casos automatizados (IDs de la matriz 02_Casos)', () => {

  test('MAN-01 Acceso válido con standard_user muestra el catálogo', async ({ page }) => {
    await iniciarSesion(page, 'standard_user', CLAVE_DEMO);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('MAN-02 Acceso rechazado: usuario bloqueado y contraseña incorrecta', async ({ page }) => {
    await iniciarSesion(page, 'locked_out_user', CLAVE_DEMO);
    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);

    await iniciarSesion(page, 'standard_user', 'clave_incorrecta');
    await expect(page.getByTestId('error')).toContainText('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('MAN-03 Ordenar por precio de menor a mayor', async ({ page }) => {
    await iniciarSesionValida(page);
    await page.getByTestId('product-sort-container').selectOption('lohi');
    const precios = (await page.getByTestId('inventory-item-price').allTextContents()).map(aNumero);
    expect(precios).toHaveLength(6);
    expect(precios).toEqual([...precios].sort((a, b) => a - b));
    expect(precios[0]).toBe(7.99);
    expect(precios.at(-1)).toBe(49.99);
  });

  test('MAN-04 El detalle del producto coincide con la tarjeta del catálogo', async ({ page }) => {
    await iniciarSesionValida(page);
    const tarjeta = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Bolt T-Shirt' });
    const nombre = await tarjeta.getByTestId('inventory-item-name').textContent();
    const precio = await tarjeta.getByTestId('inventory-item-price').textContent();
    await tarjeta.getByTestId('inventory-item-name').click();
    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await expect(page.getByTestId('back-to-products')).toBeVisible();
    const detalle = page.getByTestId('inventory-container');
    await expect(detalle.getByTestId('inventory-item-name')).toHaveText(nombre!);
    await expect(detalle.getByTestId('inventory-item-price')).toHaveText(precio!);
  });

  test('MAN-05 Agregar dos productos y eliminar uno actualiza el carrito', async ({ page }) => {
    await iniciarSesionValida(page);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(2);
    await page.getByTestId('remove-sauce-labs-bike-light').click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(1);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('MAN-06 Código postal: valor límite 0 caracteres (rechaza) y 1 carácter (acepta)', async ({ page }) => {
    await iniciarSesionValida(page);
    await page.getByTestId('add-to-cart-sauce-labs-onesie').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('Ana');
    await page.getByTestId('lastName').fill('Prueba');

    // Límite inferior inválido: 0 caracteres
    await page.getByTestId('postalCode').fill('');
    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // Primer valor válido: 1 carácter
    await page.getByTestId('postalCode').fill('1');
    await page.getByTestId('continue').click();
    await expect(page).toHaveURL(/checkout-step-two\.html$/);
  });

  test('MAN-07 Compra completa: total = subtotal + impuesto y confirmación', async ({ page }) => {
    await iniciarSesionValida(page);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bolt-t-shirt').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('Ana');
    await page.getByTestId('lastName').fill('Prueba');
    await page.getByTestId('postalCode').fill('110111');
    await page.getByTestId('continue').click();

    const subtotal = aNumero(await page.getByTestId('subtotal-label').innerText());
    const impuesto = aNumero(await page.getByTestId('tax-label').innerText());
    const total = aNumero(await page.getByTestId('total-label').innerText());
    expect(subtotal).toBe(45.98);                       // 29.99 + 15.99
    expect(impuesto).toBeCloseTo(subtotal * 0.08, 2);    // tasa observada: 8 %
    expect(total).toBeCloseTo(subtotal + impuesto, 2);

    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });

  test('MAN-09 Cerrar sesión y bloquear el acceso directo al catálogo', async ({ page }) => {
    await iniciarSesionValida(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
    await expect(page.getByTestId('login-button')).toBeVisible();

    await page.goto('/inventory.html');
    await expect(page.getByTestId('error'))
      .toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
    await expect(page.getByTestId('inventory-list')).toHaveCount(0);
  });
});
