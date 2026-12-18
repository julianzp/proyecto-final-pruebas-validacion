# Índice de hallazgos (GitHub Issues)

Repositorio: https://github.com/julianzp/proyecto-final-pruebas-validacion/issues

| ID | Tipo | Título | Severidad | Prioridad | Caso | Issue | Evidencias |
|---|---|---|---|---|---|---|---|
| HAL-01 | Defecto | El ordenamiento por precio no se aplica y las imágenes no cargan con problem_user | Media | Media | MAN-10 | [#1](https://github.com/julianzp/proyecto-final-pruebas-validacion/issues/1) | [MAN-10_HAL-01_imagenes_problem_user.png](evidencias/MAN-10_HAL-01_imagenes_problem_user.png), [MAN-10_HAL-01_orden_no_aplicado.png](evidencias/MAN-10_HAL-01_orden_no_aplicado.png) |
| HAL-02 | Defecto | Con problem_user el campo Last Name no acepta texto y bloquea la compra | Alta | Alta | MAN-10 | [#2](https://github.com/julianzp/proyecto-final-pruebas-validacion/issues/2) | [MAN-10_HAL-02_apellido_no_se_escribe.png](evidencias/MAN-10_HAL-02_apellido_no_se_escribe.png), [MAN-10_HAL-02_error_last_name.png](evidencias/MAN-10_HAL-02_error_last_name.png) |
| HAL-03 | Defecto | Se puede completar una orden con el carrito vacío (total $0.00) | Media | Media | MAN-08 | [#3](https://github.com/julianzp/proyecto-final-pruebas-validacion/issues/3) | [MAN-08_HAL-03_carrito_vacio.png](evidencias/MAN-08_HAL-03_carrito_vacio.png), [MAN-08_HAL-03_resumen_0_items.png](evidencias/MAN-08_HAL-03_resumen_0_items.png), [MAN-08_HAL-03_orden_vacia_confirmada.png](evidencias/MAN-08_HAL-03_orden_vacia_confirmada.png) |
| HAL-04 | Riesgo | El checkout acepta datos sin formato: postal de solo espacios, letras o símbolos en nombres | N/A | Media | MAN-06 | [#4](https://github.com/julianzp/proyecto-final-pruebas-validacion/issues/4) | [MAN-06_HAL-04_postal_solo_espacios_aceptado.png](evidencias/MAN-06_HAL-04_postal_solo_espacios_aceptado.png), [HAL-04_datos_invalidos_aceptados.png](evidencias/HAL-04_datos_invalidos_aceptados.png) |
| HAL-05 | Mejora | Reset App State vacía el carrito pero deja los botones en «Remove» | N/A | Baja | MAN-09 | [#5](https://github.com/julianzp/proyecto-final-pruebas-validacion/issues/5) | [MAN-09_HAL-05_reset_boton_remove_persiste.png](evidencias/MAN-09_HAL-05_reset_boton_remove_persiste.png) |

Los defectos llevan severidad; los riesgos y mejoras solo prioridad. El texto completo de cada Issue está en `issues/`.
