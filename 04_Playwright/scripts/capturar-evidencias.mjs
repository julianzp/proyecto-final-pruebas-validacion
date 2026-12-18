// Captura evidencias de los casos manuales (MAN-xx) y de los hallazgos (HAL-xx).
// Cada captura se nombra con el ID para enlazarla con la matriz de Excel y los Issues.
// Uso: node scripts/capturar-evidencias.mjs   (salida: ../07_Evidencias)
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const OUT = fileURLToPath(new URL('../../07_Evidencias/', import.meta.url));
mkdirSync(OUT, { recursive: true });
const U = 'https://www.saucedemo.com/';
const b = await chromium.launch();
const t = (p, s) => p.locator(`[data-test="${s}"]`);
async function sesion(usuario = 'standard_user', clave = 'secret_sauce', entrar = true) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); await p.goto(U);
  await t(p, 'username').fill(usuario); await t(p, 'password').fill(clave);
  if (entrar) await t(p, 'login-button').click();
  return p;
}
const foto = (p, id) => p.screenshot({ path: `${OUT}${id}.png`, fullPage: true });
const checkout = async (p, n, a, z) => { await t(p,'firstName').fill(n); await t(p,'lastName').fill(a); await t(p,'postalCode').fill(z); };
const log = [];

let p = await sesion(); await t(p,'inventory-list').waitFor(); await foto(p,'MAN-01_acceso_valido'); log.push(['MAN-01', p.url()]);

p = await sesion('locked_out_user'); await t(p,'error').waitFor(); await foto(p,'MAN-02_usuario_bloqueado'); log.push(['MAN-02', await t(p,'error').innerText()]);
p = await sesion('', ''); await t(p,'error').waitFor(); await foto(p,'MAN-02_campos_vacios'); log.push(['MAN-02b', await t(p,'error').innerText()]);

p = await sesion(); await t(p,'product-sort-container').selectOption('lohi'); await foto(p,'MAN-03_orden_precio_lohi');
log.push(['MAN-03', (await t(p,'inventory-item-price').allInnerTexts()).join(' ')]);

p = await sesion(); await t(p,'item-1-title-link').click(); await t(p,'back-to-products').waitFor(); await foto(p,'MAN-04_detalle_producto');

p = await sesion(); await t(p,'add-to-cart-sauce-labs-backpack').click(); await t(p,'add-to-cart-sauce-labs-bike-light').click();
await t(p,'shopping-cart-link').click(); await foto(p,'MAN-05_carrito_2_items');
await t(p,'remove-sauce-labs-bike-light').click(); await foto(p,'MAN-05_carrito_1_item');

p = await sesion(); await t(p,'add-to-cart-sauce-labs-onesie').click(); await t(p,'shopping-cart-link').click(); await t(p,'checkout').click();
await checkout(p,'Ana','Prueba',''); await t(p,'continue').click(); await foto(p,'MAN-06_postal_0_caracteres');
await checkout(p,'Ana','Prueba','   '); await t(p,'continue').click(); await p.waitForURL('**/checkout-step-two.html');
await foto(p,'MAN-06_HAL-04_postal_solo_espacios_aceptado'); log.push(['MAN-06 espacios', p.url()]);
await p.goBack(); await checkout(p,'123','@@','ABC'); await t(p,'continue').click(); await p.waitForURL('**/checkout-step-two.html');
await foto(p,'HAL-04_datos_invalidos_aceptados');

p = await sesion(); await t(p,'add-to-cart-sauce-labs-backpack').click(); await t(p,'add-to-cart-sauce-labs-bolt-t-shirt').click();
await t(p,'shopping-cart-link').click(); await t(p,'checkout').click(); await checkout(p,'Ana','Prueba','110111'); await t(p,'continue').click();
await foto(p,'MAN-07_resumen_total'); log.push(['MAN-07', await t(p,'subtotal-label').innerText(), await t(p,'tax-label').innerText(), await t(p,'total-label').innerText()]);
await t(p,'finish').click(); await foto(p,'MAN-07_confirmacion');

p = await sesion(); await t(p,'shopping-cart-link').click(); await foto(p,'MAN-08_HAL-03_carrito_vacio');
await t(p,'checkout').click(); await checkout(p,'Ana','Prueba','110111'); await t(p,'continue').click();
await foto(p,'MAN-08_HAL-03_resumen_0_items'); log.push(['MAN-08', await t(p,'total-label').innerText()]);
await t(p,'finish').click(); await foto(p,'MAN-08_HAL-03_orden_vacia_confirmada');

p = await sesion(); await t(p,'add-to-cart-sauce-labs-backpack').click();
await p.getByRole('button',{name:'Open Menu'}).click(); await t(p,'reset-sidebar-link').click();
await p.getByRole('button',{name:'Close Menu'}).click(); await p.waitForTimeout(400);
await foto(p,'MAN-09_HAL-05_reset_boton_remove_persiste'); log.push(['HAL-05 badge', await t(p,'shopping-cart-badge').count(), await t(p,'remove-sauce-labs-backpack').count()]);
await p.getByRole('button',{name:'Open Menu'}).click(); await t(p,'logout-sidebar-link').click(); await foto(p,'MAN-09_logout');
await p.goto(U+'inventory.html'); await foto(p,'MAN-09_acceso_directo_bloqueado');

p = await sesion('problem_user'); await t(p,'inventory-list').waitFor(); await foto(p,'MAN-10_HAL-01_imagenes_problem_user');
await t(p,'product-sort-container').selectOption('lohi'); await foto(p,'MAN-10_HAL-01_orden_no_aplicado');
log.push(['HAL-01', (await t(p,'inventory-item-price').allInnerTexts()).join(' ')]);
await t(p,'add-to-cart-sauce-labs-backpack').click(); await t(p,'shopping-cart-link').click(); await t(p,'checkout').click();
await checkout(p,'Ana','Prueba','110111'); await foto(p,'MAN-10_HAL-02_apellido_no_se_escribe');
log.push(['HAL-02', await t(p,'firstName').inputValue(), await t(p,'lastName').inputValue()]);
await t(p,'continue').click(); await foto(p,'MAN-10_HAL-02_error_last_name');
console.log(new Date().toISOString()); console.table(log);
await b.close();
