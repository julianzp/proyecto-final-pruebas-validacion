<!-- Título: [HAL-03] Se puede completar una orden con el carrito vacío (total $0.00) -->
<!-- Etiquetas: defecto, severidad: media, prioridad: media -->
**ID del hallazgo:** HAL-03  
**Tipo:** Defecto  
**ID del caso:** MAN-08 — Verificar que no se puede completar una orden sin productos.  
**Severidad:** Media  
**Prioridad:** Media

### Entorno
macOS 27 (Apple Silicon) · Chromium 160 (Playwright 1.66) · https://www.saucedemo.com · ejecución 17-dic-2026  
Cuenta: standard_user (credencial pública de demostración)

### Pasos para reproducir
1. Iniciar sesión con standard_user sin agregar productos.
2. Abrir el carrito y pulsar Checkout.
3. Llenar Ana / Prueba / 110111 y Continue.
4. Pulsar Finish.

### Comportamiento observado
El resumen muestra Item total $0 y Total $0.00, y Finish confirma «Thank you for your order!».

### Comportamiento esperado
El botón Checkout debería estar deshabilitado o mostrar un aviso cuando no hay productos.

### Impacto y justificación de la prioridad
Genera órdenes vacías y datos basura en un sistema real; no hay pérdida económica, por eso media/media.

### Evidencia
![MAN-08_HAL-03_carrito_vacio.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-08_HAL-03_carrito_vacio.png?raw=true)
![MAN-08_HAL-03_resumen_0_items.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-08_HAL-03_resumen_0_items.png?raw=true)
![MAN-08_HAL-03_orden_vacia_confirmada.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-08_HAL-03_orden_vacia_confirmada.png?raw=true)

Archivos: `07_Evidencias/MAN-08_HAL-03_carrito_vacio.png`, `07_Evidencias/MAN-08_HAL-03_resumen_0_items.png`, `07_Evidencias/MAN-08_HAL-03_orden_vacia_confirmada.png`
