# Observatorio de Fábrica Chile

## Actualización de datos del 28-12-2026

La matriz del 28 de diciembre agrega siete mediciones, para un total de 159: Cadem del 27-12 (21 / 74 / 5 %), Pulso Ciudadano del 26-12 (17,1 / 74,4 / 8,5 %), Criteria del 24-12 (15 / 75 / 10 %), Data Influye del 23-12 (17 / 77 / 6 %, donde el 6 % es «No aprueba ni desaprueba») y tres de Panel Ciudadano que faltaban, del 16-11 (22 / 71 / 7 %), 07-12 (19 / 73 / 8 %) y 21-12 (19 / 71 / 10 %), tomadas de la serie del informe UDD de diciembre. Al 27 de diciembre, las cinco fuentes están vigentes dentro de la ventana de 30 días y promedian 17,82 % de aprobación, 74,28 % de desaprobación y 7,90 % de NS/NR. Las tres mediciones de Panel cambian también algunos promedios históricos desde el 16 de noviembre. La copia del Excel y sus 122 promedios históricos están en `public/observatorio/`. El Excel se editó a nivel de XML para conservar gráficos y comentarios, y se marcó para recalcular al abrir.

## Actualización de datos del 21-12-2026

La matriz del 21 de diciembre agrega dos mediciones del 20 de diciembre, de Cadem (21 / 75 / 4 %) y Criteria (19 / 72 / 9 %), para un total de 152 mediciones. Al 20 de diciembre, las cuatro fuentes vigentes dentro de la ventana de 30 días promedian 20,35 % de aprobación, 70,88 % de desaprobación y 8,78 % de NS/NR. La última medición de Panel Ciudadano es del 10 de noviembre y queda fuera de esa ventana. La copia del Excel y sus 115 promedios históricos están en `public/observatorio/`.

## Actualización de datos del 14-12-2026

La matriz del 14 de diciembre agrega dos mediciones del 13 de diciembre, de Cadem (22 / 73 / 5 %) y Criteria (19 / 72 / 9 %), para un total de 150 mediciones. Al 13 de diciembre, las cuatro fuentes vigentes dentro de la ventana de 30 días promedian 20,60 % de aprobación, 70,38 % de desaprobación y 9,03 % de NS/NR. La última medición de Panel Ciudadano es del 10 de noviembre y queda fuera de esa ventana. La copia del Excel y sus 114 promedios históricos, incluido el del 13 de diciembre calculado con cinco fuentes, están en `public/observatorio/`.

## Actualización de datos del 07-12-2026

La matriz del 7 de diciembre incorpora seis mediciones (dos de Cadem, dos de Criteria, una de Pulso Ciudadano y una de Data Influye) y conserva las 142 anteriores. Ecosistema muestra 148 mediciones. Al 6 de diciembre, las cinco fuentes están vigentes y promedian 23,28 % de aprobación, 68,10 % de desaprobación y 8,62 % de NS/NR. La copia del Excel y sus 113 promedios históricos están en `public/observatorio/`.

## Actualización de datos del 23-11-2026

La sección `/ecosistema` usa `MATRIZ_actualizada_23-11-2026.xlsx`, conservada también en `public/observatorio/`. Se agregaron las mediciones de Cadem (28 / 69 / 3 %) y Criteria (23 / 68 / 9 %) del 22-11-2026. Las 140 observaciones anteriores se cotejaron con las cinco hojas del Excel y se conservaron sin cambios. El total es de 142 mediciones: Cadem (68), Criteria (37), Pulso Ciudadano (13), Data Influye (8) y Panel Ciudadano (16).

La última medición es del 22-11-2026. Las cinco fuentes siguen vigentes en la ventana de 30 días: aprobación 24,42 %, desaprobación 65,70 % y NS/NR 9,90 %. `workbook_averages.json` conserva los 110 promedios cacheados de la matriz como procedencia, sin alimentar los gráficos. Se actualizó `MATRIX_DATE`, compartida por el banner, las fuentes, los títulos, los metadatos y el CSV. Se conserva la matriz pública anterior para trazabilidad.

## Actualización de datos del 16-11-2026

La sección `/ecosistema` usa `MATRIZ_actualizada_16-11-2026.xlsx`, conservada también en `public/observatorio/`. Se importaron las cinco hojas de encuestadoras a `measurements.json`: 140 mediciones, distribuidas en Cadem (67), Criteria (36), Pulso Ciudadano (13), Data Influye (8) y Panel Ciudadano (16). Se conservaron las 126 observaciones anteriores y se agregaron 14, incluidas diez de Panel Ciudadano desde junio. Las series se ordenan por fecha y los porcentajes se leen del Excel sin completar ni normalizar indicadores.

La última medición es del 15-11-2026. Las cinco fuentes están vigentes en la ventana de 30 días: aprobación 23,22 %, desaprobación 66,50 % y NS/NR 10,30 %. La incorporación del historial de Panel Ciudadano también actualiza los promedios históricos calculados. `workbook_averages.json` conserva por separado los 109 promedios cacheados de la nueva matriz; no alimenta los gráficos.

El banner calcula la cantidad de mediciones y la última fecha desde los datos. El banner, el pie de fuentes, los títulos de puntos, los metadatos y la procedencia CSV comparten `MATRIX_DATE`. Se mantienen las reglas de cálculo y el diseño. Verificación: `node scripts/observatorio/check.cjs` (283 comprobaciones), `npx tsc --noEmit --incremental false` y `npm run build` correctos. Las 140 mediciones se cotejaron mediante lectura XML independiente del Excel; el HTML de producción muestra las nuevas fechas, el total y el promedio. El parámetro ZIP opcional solo comprueba el Excel anterior conservado para trazabilidad.

Las notas siguientes documentan la implementación inicial y sus ajustes de presentación; las cifras y verificaciones anteriores corresponden a la matriz del 02-11-2026.

Acceso: `/observatorio`, enlace «Observatorio» en la navegación de escritorio y móvil. No se desplegó a producción.

## Estructura

- `src/lib/observatorio/measurements.json`: única fuente de las 126 mediciones (archivo exacto del ZIP).
- `src/lib/observatorio/model.ts`: funciones puras de fechas UTC, promedio, evolución, variaciones y CSV.
- `src/app/observatorio/`: página Next.js, controles React, gráfico SVG adaptable al ancho real (ResizeObserver) y estilos locales. Reutiliza Navbar, Footer, Playfair Display e Inter. Sin nuevas dependencias.
- `public/observatorio/`: Excel original y 100 promedios históricos originales como descarga de procedencia. Estos promedios no alimentan los gráficos nuevos.

La fecha de matriz es 02-11-2026; última medición 01-11-2026. Fecha de corte seleccionable entre el primer registro y la fecha de matriz. No hay actualizaciones automáticas. No se ejecutó `import_excel.py`: fue revisado como referencia y contiene rutas absolutas y reemplazos del HTML.

## Decisiones de cálculo

Para cada corte: última observación por fuente en [corte − 29 días, corte], peso igual por fuente, denominador propio por indicador no nulo. Todas las fuentes participan si tienen datos vigentes, independientemente de los controles de exploración. El promedio vacío es nulo. Nunca se deduce NS/NR.

La evolución se calcula diariamente, con la misma regla y sin datos futuros; se etiqueta como estimación diaria, no como nuevas mediciones. Esto permite reflejar también vencimientos en fechas sin publicaciones. Las líneas se interrumpen si no hay datos. El gráfico conjunto muestra solo observaciones originales, con todas las fuentes en un único plano. Cinco colores contrastantes y símbolos por encuestadora; indicadores diferenciados con trazos continuo, rayas y puntos y eje Y fijo de 0 a 100. Incluye enfoque de fuente desde la leyenda, aislamiento con «Solo», presets de comparación, promedio superpuesto opcional, inspección por proximidad del cursor, fijación por clic/toque y recorrido de fechas mediante deslizador o teclado (← →, Inicio, Fin y Escape). La inspección usa únicamente observaciones de la fecha exacta. El resumen es texto breve sin recuadro ni tabla: omite fuentes sin medición ese día e indicadores sin cambio; compara con la observación anterior original, aunque quede fuera del período visible. Valores absolutos en los títulos de los puntos. Participantes y denominadores del promedio se consultan en un desplegable compacto.

Se mantienen los períodos 30, 90 días y todo el registro, agregando 15 días. Los intervalos numéricos son inclusivos. Se mantienen las opciones de antigüedad 30, 60 y sin límite como filtro de las observaciones por fuente, sin modificar la vigencia fija del promedio. Al restablecer se muestran todo el historial y todas las series. CSV: selección de encuestadoras y registros hasta el corte, como en el demo; se explica que no recorta por período visible.

El demo admitía promedio sobre fuentes seleccionadas con antigüedad variable, usaba `edad <= 30` (31 días inclusivos), y mostraba una evolución independiente con los valores cacheados del Excel. Ahora el resumen y la curva aplican la misma regla fija.

Ejemplo al 01-11-2026: cuatro fuentes vigentes; Panel Ciudadano excluida (última 10-06-2026). Promedios: 24,525 / 64,875 / 10,625 %. Cinco últimas mediciones sin límite: 27,62 / 62,10 / 10,30 %. Último NS/NR histórico cacheado del Excel: 10,28 %. Los valores se conservan en sus archivos de origen; la interfaz redondea para lectura sin modificar cálculos ni descargas.

Variaciones: últimas dos observaciones de la misma fuente hasta el corte, sin filtro de intervalo. Fecha y estado de vigencia explícitos. Flechas neutrales y diferencia en pp; faltantes o ausencia de anterior no se reemplazan por cero.

## Verificación

```
node scripts/observatorio/check.cjs /ruta/FabricaChile_codigo_original.zip
npx tsc --noEmit
npm run build
npm run start -- --port 3100
```

261 comprobaciones automatizadas con el ZIP: cantidades por fuente (65, 34, 13, 8, 6), comparación byte a byte de los tres archivos originales, ventanas inclusivas y filtros de períodos, promedio contra cálculo independiente en cada fecha, exclusión de futuro y caducidad, indicadores faltantes y cero real, promedio vacío, variaciones positivas/negativas/sin cambio/sin anterior y exportación CSV. Se verifica también el render React de un único SVG con las cinco fuentes, los cinco colores de fuente y los estados sin fuentes o sin indicadores.

También se cotejaron directamente las 126 fechas y ternas de porcentajes contra las cinco hojas del XLSX mediante lectura XML sin modificarlo. TypeScript y build de producción pasan. El build con acceso a red muestra advertencias existentes de Sanity y token de Instagram inválido en la portada; el observatorio no usa servicios externos.

Pendiente: revisión visual interactiva en escritorio y móvil. El navegador disponible estaba siendo usado por el usuario y no se pudo completar esa revisión. El diseño adapta el ancho del SVG sin reducir el tamaño del texto, apila controles y cifras en móvil y permite desplazar horizontalmente las tablas. Foco visible, controles etiquetados, tooltips por foco/toque y animación desactivada con prefers-reduced-motion.

## Ajuste de presentación solicitado

La evolución se divide ahora en tres gráficos de ancho completo, uno por indicador, con todas las fuentes seleccionadas en cada gráfico y colores consistentes por encuestadora. Los controles «Gráficos visibles» permiten ocultarlos y el promedio se puede superponer en cada uno. Cada deslizador tiene una etiqueta e identificador únicos.

Se retiraron de la interfaz el párrafo largo bajo los gráficos, la sección de metodología, la comparación con el demo y todos los controles de descarga (Excel, CSV y JSON). El cierre muestra solo una referencia discreta a fuentes y fecha de la matriz. Los archivos originales se conservan en el repositorio para trazabilidad; los cálculos no cambian.

La presentación final vuelve a un único gráfico conjunto a pedido del usuario: colores por encuestadora, trazo por indicador (continuo/rayas/puntos), con los tres indicadores activos por defecto. Se conservan el resumen breve, las fuentes discretas y la eliminación de descargas.

La selección final de encuestadoras está integrada en la leyenda del gráfico: botones grandes con nombre, símbolo y color; clic, Enter o Espacio alternan la fuente. Las fuentes ocultas permanecen en la leyenda con menor opacidad para reactivarlas. Se retiraron los checks y botones «Solo» externos. La selección no reinicia el componente ni pierde el foco de teclado; sí limpia la fecha fijada para evitar detalles de una fuente recién ocultada.

Nombre público final: **Ecosistema**. Ruta `/ecosistema`, navegación y título actualizados. `/observatorio` redirige permanentemente a `/ecosistema` para conservar enlaces anteriores.

El banner de Ecosistema reutiliza AnimatedPageTitle, AnimatedWord, FadeInScroll y HeroPixelTrail del sitio; reproduce la escala tipográfica, pesos, colores, espaciado y tuerca `/assets/gear.png` del banner de Nosotros. Con movimiento reducido se muestra el título estático y no se monta la estela.

Se retiró la barra inmediatamente bajo el banner (fecha de corte, antigüedad y restablecer). La sección utiliza la última fecha registrada del archivo, no la fecha actual. Permanecen los filtros de período, fuentes e indicadores dentro de la exploración del gráfico.
