<!-- Título: [HAL-04] El checkout acepta datos sin formato: postal de solo espacios, letras o símbolos en nombres -->
<!-- Etiquetas: riesgo, validación, prioridad: media -->
**ID del hallazgo:** HAL-04  
**Tipo:** Riesgo  
**ID del caso:** MAN-06 — Validar el campo obligatorio Código postal con valor límite y particiones.  

**Prioridad:** Media

### Entorno
macOS 27 (Apple Silicon) · Chromium 160 (Playwright 1.66) · https://www.saucedemo.com · ejecución 17-dic-2026  
Cuenta: standard_user (credencial pública de demostración)

### Pasos para reproducir
1. Iniciar sesión con standard_user y agregar un producto.
2. Checkout: Postal Code con 3 espacios y Continue.
3. Volver y probar First Name «123», Last Name «@@», Postal «ABC».

### Comportamiento observado
En ambos casos avanza al resumen sin ningún mensaje de validación.

### Comportamiento propuesto
Propuesto: aplicar trim() a los campos y validar formato (nombres con letras; postal alfanumérico con longitud mínima).

### Impacto y justificación de la prioridad
Riesgo de órdenes con direcciones no entregables. No se clasifica como defecto porque el sitio no publica reglas de formato; solo se verifica que el campo sea obligatorio.

### Evidencia
![MAN-06_HAL-04_postal_solo_espacios_aceptado.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/MAN-06_HAL-04_postal_solo_espacios_aceptado.png?raw=true)
![HAL-04_datos_invalidos_aceptados.png](https://github.com/julianzp/proyecto-final-pruebas-validacion/blob/main/07_Evidencias/HAL-04_datos_invalidos_aceptados.png?raw=true)

Archivos: `07_Evidencias/MAN-06_HAL-04_postal_solo_espacios_aceptado.png`, `07_Evidencias/HAL-04_datos_invalidos_aceptados.png`
