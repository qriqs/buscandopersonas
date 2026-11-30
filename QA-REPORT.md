# Informe de QA

Rama `redesign/v2`, worktree `/home/developer/buscandopersonas-v2`.
La compilación verificada usa Astro en modo estático. `npm run build`
generó las cuatro páginas y `npm run dev` respondió con la portada.

[Comparación de portadas](qa/comparacion-portadas.jpg) ·
[Capturas de partida](qa/antes/) ·
[Capturas de la revisión](qa/despues/) ·
[Referencias visuales](inspiration/NOTES.md)

## Tres ciclos independientes

| Ciclo | Hallazgos | Verificación |
| --- | --- | --- |
| 1. Comparación visual y de tamaños | El espacio inferior del archivo no sostenía el área fija durante el avance. En algunas pantallas el titular se cruzaba con el globo. Había un desfase en el margen de la cabecera móvil, metadatos repetidos y un botón flotante sobre controles. | El archivo tiene espacio en el flujo del documento. Se corrigieron el encuadre y contraste del globo, cabecera, composición de retrato y acceso al formulario. Se limitaron las zonas donde aparece la acción flotante. |
| 2. Interacción y accesibilidad | Se revisaron relato fijo, salida en ambas direcciones, avance por teclado y gesto táctil, consulta, validación, consentimiento y edición. También se comprobó el mapa bajo demanda y el foco del menú en 640 × 240. | Los relatos 2 y 3 se mantuvieron visibles en y = 84 px a 1440 × 900. El flujo y el mapa pasaron. Axe WCAG 2.2 AA reportó cero infracciones en escritorio y en móvil con la validación desplegada. |
| 3. Crítica visual final | La señal de confianza aún cruzaba un continente dorado en 844 × 390. | La franja esmeralda corrigió el contraste. El revisor midió un mínimo de 13,29:1 en el área del enlace. Las secciones finales quedaron entre 9,0 y 9,3. |

Se conservaron el archivo exacto del globo y la ilustración y el texto de
ética. La comparación con la captura del dueño y con el punto de partida
muestra un cambio de composición en portada, relatos y cierre. Las
capturas de los estados interactivos contienen datos sintéticos de prueba.

## Matriz de tamaños

Playwright validó las dimensiones, los encabezados, el margen de la
cabecera, las anclas y las respuestas locales. Se verificó el botón
flotante con foco visible y las posiciones fuera de pantalla que son
propias del carrusel horizontal.

| Ancho × alto | Resultado |
| --- | --- |
| 320 × 568, reflujo adicional | Pasa |
| 360 × 640 | Pasa |
| 390 × 844 | Pasa |
| 430 × 932 | Pasa |
| 768 × 1024 | Pasa |
| 1024 × 768 | Pasa |
| 1280 × 800 | Pasa |
| 1440 × 900 | Pasa |
| 1920 × 1080 | Pasa |
| 2560 × 1440 | Pasa |
| 844 × 390, horizontal | Pasa |

[Salida de Playwright](qa/matriz.json) ·
[Tablet](qa/despues/768-inicio.jpg) ·
[Móvil horizontal](qa/despues/844-inicio.jpg)

Site Check completó siete vistas con cero incidencias en Chromium y siete
en WebKit GTK con pantalla virtual. Se revisaron portada a tres anchos,
tres posiciones de desplazamiento de escritorio y movimiento reducido.
Son pruebas de motor en este entorno, con renderizado de software en
WebKit.

[Capturas de Chromium](qa/chromium.jpg) · [Capturas de WebKit](qa/webkit.jpg)

## Flujos y contraste

- Menú, enlace de salto, foco, Escape y navegación con el encabezado fijo.
  Los principales controles tienen un área táctil de 44 px o más.
- Vínculo preseleccionado, consulta de tres pasos, avance y regreso, error
  en línea, consentimiento obligatorio, borrador con foco y edición.
  Se inspeccionaron las URI de WhatsApp y correo.
- Relatos 2 y 3 visibles, gesto táctil, salida con desplazamiento nativo,
  lectura estática en movimiento reducido y alternativa a la consulta
  con JavaScript desactivado.
- Acordeón, anclas, carga del mapa por decisión de la persona, privacidad,
  aviso legal, sitemap, robots e imagen social.
- Cero errores de consola y respuestas 404 inesperadas en la matriz.
  El mapa se verificó con una respuesta interceptada y el envío se
  comprobó hasta el borrador.
- Contraste WCAG calculado con luminancia relativa: tinta sobre marfil
  13,46:1, texto secundario sobre marfil 7,13:1, marfil sobre esmeralda
  9,79:1, oro claro sobre esmeralda profundo 11,64:1 y texto del botón
  sobre oro 10,73:1. El foco y la lectura con zoom se verificaron
  mediante teclado y reflujo de 320 px.
- El escaneo de `src/` y `public/` dejó solo `button--gold` y
  `button--solid` para acciones primarias, más enlaces de texto.
  WhatsApp usa un SVG de un color heredado. Se verificaron el NAP,
  el trato de usted y la ausencia de cifras o testimonios de plantilla.

[Relato 2](qa/despues/1440-historia-2.jpg) ·
[Relato 3](qa/despues/1440-historia-3.jpg) ·
[Borrador](qa/despues/390-borrador.jpg)

## Rendimiento móvil

| Prueba local | Resultado |
| --- | --- |
| Lighthouse 13.6, rendimiento | 100 |
| Lighthouse, accesibilidad | 100 |
| Lighthouse, buenas prácticas | 100 |
| Lighthouse, SEO | 100 |
| LCP de Lighthouse móvil, CPU ×4 | 1,52 s |
| CLS de Lighthouse móvil | 0 |
| LCP en Chrome, 3G de 409,6 kbit/s y 400 ms, CPU ×4 | 2,05 s |
| CLS en 3G | 0 |

La segunda prueba usó Chrome DevTools Protocol con caché deshabilitada.
La primera repetición 3G había dado CLS 0,051 por el cambio tardío de la
fuente de lectura. Con `font-display: optional`, la fuente de sistema
permanece estable cuando se demora el archivo. Las cifras son de laboratorio.

[Datos medidos](qa/metricas.json) · [Captura en 3G](qa/despues/390-3g.jpg)

## Puntuación visual independiente

| Sección | Nota |
| --- | --- |
| Cabecera | 9,1 |
| Portada | 9,3 |
| Portada horizontal a 844 × 390 | 9,0 |
| Búsqueda familiar | 9,0 |
| Historias | 9,1 |
| Proceso | 9,1 |
| Equipo y verificación | 9,0 |
| Otras investigaciones | 9,0 |
| Cada persona decide | 9,2 |
| Preguntas | 9,0 |
| Contacto | 9,2 |
| Pie | 9,1 |
| Privacidad y aviso legal | 9,0 |

Los permisos de relatos e imágenes y el aviso operativo de privacidad
siguen en [CONTENT-TODO.md](CONTENT-TODO.md). El sitio explica el envío
manual por WhatsApp o correo.
