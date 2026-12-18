<!-- Título: [HAL-01] El ordenamiento por precio no se aplica y las imágenes no cargan con problem_user -->
<!-- Etiquetas: defecto, severidad: media, prioridad: media -->
**ID del hallazgo:** HAL-01  
**Tipo:** Defecto  
**ID del caso:** MAN-10 — Verificar catálogo, orden y checkout con otra cuenta de demostración.  
**Severidad:** Media  
**Prioridad:** Media

### Entorno
macOS 27 (Apple Silicon) · Chromium 160 (Playwright 1.66) · https://www.saucedemo.com · ejecución 17-dic-2026  
Cuenta: problem_user (credencial pública de demostración)

### Pasos para reproducir
1. Iniciar sesión con problem_user / secret_sauce.
2. Observar las imágenes del catálogo.
3. Elegir «Price (low to high)».

### Comportamiento observado
Las 6 imágenes usan el mismo archivo /assets/sl-404…jpg. Tras ordenar, los precios siguen en $29.99, $9.99, $15.99, $49.99, $7.99, $15.99.

### Comportamiento esperado
Cada producto con su imagen y lista en orden ascendente, igual que con standard_user (MAN-03).

### Impacto y justificación de la prioridad
El usuario no puede identificar productos ni compararlos por precio; afecta la decisión de compra, aunque existe un camino alterno (revisar la lista a mano). Prioridad media: no bloquea la compra.

### Evidencia
![MAN-10_HAL-01_imagenes_problem_user.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-10_HAL-01_imagenes_problem_user.png?raw=true)
![MAN-10_HAL-01_orden_no_aplicado.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-10_HAL-01_orden_no_aplicado.png?raw=true)

Archivos: `07_Evidencias/MAN-10_HAL-01_imagenes_problem_user.png`, `07_Evidencias/MAN-10_HAL-01_orden_no_aplicado.png`
