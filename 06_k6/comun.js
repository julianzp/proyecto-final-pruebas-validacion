// Funciones compartidas por los dos escenarios. Solo se prueba GET /productos en la API local.
import http from 'k6/http';
import { check, sleep } from 'k6';

export const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3035';

/*
 * Umbrales definidos ANTES de medir (justificación en el README y en el informe):
 * - http_req_failed < 1 %: una API local sin red no debería fallar; 1 % tolera un error aislado.
 * - checks > 99 %: estado 200 y contenido correcto en prácticamente todas las respuestas.
 * - p(95) de http_req_duration: 100 ms con 1 VU y 200 ms con 10 VU. La API es local y en memoria;
 *   100 ms es el límite que un usuario percibe como respuesta instantánea y con 10 VU se tolera el doble
 *   por la cola de un servidor Node de un solo hilo.
 */
export function umbrales(p95ms) {
  return {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
    http_req_duration: [`p(95)<${p95ms}`],
  };
}

export function consultarProductos() {
  const res = http.get(`${BASE_URL}/productos`, { tags: { endpoint: 'GET /productos' } });
  check(res, {
    'estado 200': (r) => r.status === 200,
    'content-type JSON': (r) => (r.headers['Content-Type'] || '').includes('application/json'),
    'cuerpo es un arreglo no vacío': (r) => Array.isArray(r.json()) && r.json().length > 0,
    'incluye el producto Cuaderno': (r) => r.json().some((p) => p.nombre === 'Cuaderno' && p.precio > 0),
  });
  sleep(1); // tiempo de "pensar" del usuario: 1 s entre solicitudes por VU
}
