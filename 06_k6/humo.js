// K6-01 Escenario de humo: 1 VU constante durante 30 s para verificar el funcionamiento.
import { umbrales, consultarProductos } from './comun.js';

export const options = {
  scenarios: {
    humo: { executor: 'constant-vus', vus: 1, duration: '30s' },
  },
  thresholds: umbrales(100),
};

export default function () { consultarProductos(); }
