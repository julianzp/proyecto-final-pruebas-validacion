# Proyecto final de calidad de software · SauceDemo + API local

**ESEIT · Pruebas de Software · Docente: Francisco Samacá · Diciembre de 2026**

| Integrante | Aportes |
|---|---|
| Julián Zapata Parra | Plan de pruebas, diseño y ejecución de los 10 casos manuales, registro de hallazgos, automatización con Playwright, colección de Postman, escenarios k6, informe final y video. Entrega individual, permitida por el docente. |

- **Repositorio:** https://github.com/julianzp/proyecto-final-pruebas-validacion
- **Issues (hallazgos):** https://github.com/julianzp/proyecto-final-pruebas-validacion/issues
- **Página elegida:** [SauceDemo](https://www.saucedemo.com) · **API:** `http://127.0.0.1:3035` (`05_Postman/api/api.cjs`)
- **Video de sustentación:** https://youtu.be/_nSYg7pyvPc

## Resultados en una línea

| Sistema | Resultado | Decisión |
|---|---|---|
| Web SauceDemo | Manuales 7/10 aprobados (70 %), Playwright 8/8, 5 hallazgos (3 defectos, 1 riesgo, 1 mejora) | **Aplazar** |
| API local | Postman 5/5 solicitudes y 29/29 aserciones, k6 humo y carga cumplen umbrales | **Publicar** (en el alcance probado) |

## Estructura

| Carpeta | Contenido |
|---|---|
| `01_Plan/` | Plan de pruebas (máx. 2 páginas) |
| `02_Casos/` | `Matriz_Casos_SauceDemo.xlsx`: 10 casos ejecutados y hoja de técnicas (partición y valor límite) |
| `03_Hallazgos/` | `Indice_Hallazgos.md` con enlaces a los Issues, texto de cada Issue en `issues/` y copias de evidencias |
| `04_Playwright/` | Pruebas, `playwright.config.ts`, `package.json`, `package-lock.json`, reporte HTML (`playwright-report/`), salida de consola y script de evidencias |
| `05_Postman/` | Colección, entorno (sin secretos), API local y resultados de ejecución |
| `06_k6/` | `humo.js`, `carga.js`, `comun.js` y salidas en `resultados/` |
| `07_Evidencias/` | Capturas nombradas con el ID del caso o hallazgo (`MAN-xx`, `HAL-xx`) |
| `08_Informe/` | Informe final |
| `09_Video/` | Guion de la sustentación (solo local, no se versiona) |

### Códigos de trazabilidad
`MAN-01…MAN-10` casos manuales · `HAL-01…HAL-05` hallazgos · `API-01…API-05` solicitudes Postman · `K6-01` humo y `K6-02` carga. Las pruebas de Playwright conservan el ID en su nombre (por ejemplo `MAN-07 Compra completa…`).

## Requisitos
- Node.js 20 o superior (probado con 22.23)
- Postman de escritorio (o Newman 6 por consola)
- k6 (probado con 2.4; en macOS: `brew install k6`)

## Cómo reproducir

### 1. Playwright (web)
```bash
cd 04_Playwright
npm ci
npx playwright install chromium
npx playwright test              # 8 pruebas
npx playwright show-report       # abre el reporte HTML
npm run evidencias               # opcional: regenera las capturas de 07_Evidencias
```

### 2. API local (dejar esta terminal abierta)
```bash
cd 05_Postman/api
node api.cjs
```
Comprobar `http://127.0.0.1:3035/productos` → `[{"id":1,"nombre":"Cuaderno","precio":5000}]`.

### 3. Postman
Importar `05_Postman/QA_ESEIT_API_Productos.postman_collection.json` y `API_local_3035.postman_environment.json`, elegir el entorno **API local 3035** y ejecutar la colección en orden (Run collection). Por consola:
```bash
cd 05_Postman
npx newman run QA_ESEIT_API_Productos.postman_collection.json -e API_local_3035.postman_environment.json
```
> Reinicie `node api.cjs` antes de cada corrida si quiere que el POST vuelva a crear el ID 2.

### 4. k6 (otra terminal, con la API encendida)
```bash
cd 06_k6
k6 run humo.js     # K6-01: 1 VU, 30 s
k6 run carga.js    # K6-02: 10 VU, 60 s
```

**Umbrales (definidos antes de medir):** `http_req_failed < 1 %`, `checks > 99 %`, `p(95) < 100 ms` en humo y `< 200 ms` en carga. La API es local y en memoria: 100 ms es lo que un usuario percibe como inmediato y con 10 VU se tolera el doble por la cola de un servidor Node de un hilo.

## Uso de inteligencia artificial
Se usó un asistente de inteligencia artificial como apoyo para: estructurar el plan y la matriz, redactar borradores de los Issues e informe, y escribir el código de Playwright, Postman y k6. **Verificación:** todas las pruebas se ejecutaron localmente (Playwright 8/8 en tres corridas seguidas, Newman 29/29 aserciones, k6 con las salidas guardadas en `06_k6/resultados/`); los pasos de los casos manuales y de los hallazgos se ejecutaron en Chromium con el script asistido `04_Playwright/scripts/capturar-evidencias.mjs`, que generó las capturas de `07_Evidencias/`. Las cifras del informe salen de los archivos de resultados, no de estimaciones. El integrante revisó y puede explicar cada prueba, localizador, aserción y umbral.

## Datos y ética
Solo se usaron datos ficticios (cliente «Ana Prueba», código postal 110111, producto «Lápiz QA») y las credenciales públicas de demostración que la propia página de SauceDemo muestra en su login. No se envió carga a sitios públicos: k6 solo apunta a la API local.
