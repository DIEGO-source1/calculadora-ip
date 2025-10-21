Calculadora IP - React
======================

Este proyecto implementa una calculadora completa de subneteo y superneteo en React.
Incluye:
- Validación de IP y máscaras (decimal punteado y CIDR).
- Cálculos: clase, tipo (pública/privada), dirección de red, broadcast, primera y última IP usable, total de hosts y hosts utilizables.
- Superneteo: consolidación de redes en la superred mínima que las contiene.
- Interfaz limpia estilo limpio (fondo blanco, tarjetas, tipografía clara).
- Pruebas unitarias (Jest) para funciones críticas.

Cómo usar:
1. Instala dependencias: `npm install`
2. Ejecuta: `npm start`
3. Ejecuta tests: `npm test`

Archivos importantes:
- src/utils/ipUtils.js : lógica principal de cálculo.
- src/components/FormularioIP.js : formulario de ingreso.
- src/components/Resultados.js : vista de resultados.
-  : guía de diseño estilo limpio (fondo blanco).
- src/__tests__/ipUtils.test.js : pruebas unitarias de utilidades.

