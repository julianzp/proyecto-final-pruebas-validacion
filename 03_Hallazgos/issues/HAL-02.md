<!-- Título: [HAL-02] Con problem_user el campo Last Name no acepta texto y bloquea la compra -->
<!-- Etiquetas: defecto, severidad: alta, prioridad: alta -->
**ID del hallazgo:** HAL-02  
**Tipo:** Defecto  
**ID del caso:** MAN-10 — Verificar catálogo, orden y checkout con otra cuenta de demostración.  
**Severidad:** Alta  
**Prioridad:** Alta

### Entorno
macOS 27 (Apple Silicon) · Chromium 160 (Playwright 1.66) · https://www.saucedemo.com · ejecución 17-dic-2026  
Cuenta: problem_user (credencial pública de demostración)

### Pasos para reproducir
1. Iniciar sesión con problem_user.
2. Agregar Sauce Labs Backpack y pulsar Checkout.
3. Escribir Ana en First Name, Prueba en Last Name y 110111 en Postal Code.
4. Pulsar Continue.

### Comportamiento observado
Lo escrito en Last Name aparece en First Name («Prueba») y Last Name queda vacío; al continuar sale «Error: Last Name is required».

### Comportamiento esperado
Cada campo conserva su propio valor y el flujo avanza al resumen.

### Impacto y justificación de la prioridad
Bloquea por completo la compra para esa cuenta y no hay alternativa: severidad y prioridad altas.

### Evidencia
![MAN-10_HAL-02_apellido_no_se_escribe.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-10_HAL-02_apellido_no_se_escribe.png?raw=true)
![MAN-10_HAL-02_error_last_name.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-10_HAL-02_error_last_name.png?raw=true)

Archivos: `07_Evidencias/MAN-10_HAL-02_apellido_no_se_escribe.png`, `07_Evidencias/MAN-10_HAL-02_error_last_name.png`
