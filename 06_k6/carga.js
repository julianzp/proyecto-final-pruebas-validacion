// K6-02 Escenario de carga: 10 VU constantes durante 60 s para comparar el comportamiento.
import { umbrales, consultarProductos } from './comun.js';

export const options = {
  scenarios: {
    carga: { executor: 'constant-vus', vus: 10, duration: '60s' },
  },
  thresholds: umbrales(200),
};

export default function () { consultarProductos(); }
