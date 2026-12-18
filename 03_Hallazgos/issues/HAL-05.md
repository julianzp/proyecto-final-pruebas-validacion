<!-- Título: [HAL-05] Reset App State vacía el carrito pero deja los botones en «Remove» -->
<!-- Etiquetas: mejora, usabilidad, prioridad: baja -->
**ID del hallazgo:** HAL-05  
**Tipo:** Mejora  
**ID del caso:** MAN-09 — Verificar Reset App State, Logout y la protección de rutas.  

**Prioridad:** Baja

### Entorno
macOS 27 (Apple Silicon) · Chromium 160 (Playwright 1.66) · https://www.saucedemo.com · ejecución 17-dic-2026  
Cuenta: standard_user (credencial pública de demostración)

### Pasos para reproducir
1. Iniciar sesión con standard_user.
2. Agregar Sauce Labs Backpack.
3. Menú > Reset App State y cerrar el menú.

### Comportamiento observado
El contador del carrito desaparece, pero el botón del Backpack sigue en «Remove» hasta recargar la página.

### Comportamiento propuesto
Propuesto: al restablecer, todos los botones deben volver a «Add to cart» para reflejar el carrito vacío.

### Impacto y justificación de la prioridad
Estado visual inconsistente que confunde al usuario; se corrige al recargar, por eso prioridad baja.

### Evidencia
![MAN-09_HAL-05_reset_boton_remove_persiste.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-09_HAL-05_reset_boton_remove_persiste.png?raw=true)

Archivos: `07_Evidencias/MAN-09_HAL-05_reset_boton_remove_persiste.png`
