# Imágenes y sustituciones

`ImageSlot.astro` reserva el espacio, aplica `object-fit: cover`, ofrece AVIF
con WebP de respaldo y difiere la carga. Para sustituir una foto, copie el
archivo con el nombre indicado en `src/assets/slots/` y vuelva a compilar.
Actualice el texto alternativo cuando cambien el sujeto o el encuadre.

| Archivo | Tamaño recomendado | Ubicación y dirección de arte | Encuadre móvil |
| --- | --- | --- | --- |
| `src/assets/slots/directores.jpg` | 1536 × 2048 px, 3:4 de origen. Ventana 5:6. | Retrato documental de Adolfo y Martín. El original procede de `assets/img/team/ceos.jpg`. Su antigüedad y detalle en pantalla grande hacen recomendable un retrato reciente y autorizado. | Mantenga las cabezas en el tercio superior y deje margen a ambos lados. La ventana de móvil es casi cuadrada. |
| `src/assets/slots/relato-fronteras.webp` | 1200 × 900 px, 4:3 | Relato Chile–Perú. Un recuerdo real y autorizado de la familia, como una carta sin texto identificable o un objeto del encuentro. | Motivo centrado y sin textos al borde. |
| `src/assets/slots/relato-llamada.webp` | 1200 × 900 px, 4:3 | Relato de los 28 años. Foto real autorizada o un objeto vinculado con la llamada. | Deje aire a los lados. Excluya números de teléfono y nombres visibles. |
| `src/assets/slots/relato-ausencia.webp` | 1200 × 900 px, 4:3 | Relato de fallecimiento. Recuerdo o imagen de archivo autorizada. Mantenga la reserva de la familia. | Objeto único centrado. Evite menores y datos identificables. |
| `public/media/globo-dorado.svg` | Vector cuadrado, vista de 480 × 480 | Obra original conservada. Se usa en la portada, la firma de marca y el cierre. Contornos geográficos de [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/). | La portada muestra el globo completo. En escritorio la figura tiene un margen de sangrado. |
| `public/buscando-personas.jpg` | 1200 × 630 px, 1,91:1 | Miniatura social de la portada. Globo, marca y fondo esmeralda. | Reserve margen para recortes sociales. |
| `public/favicon.png` | 144 × 144 px, 1:1 | Icono histórico de respaldo con el globo. | Revisar a 16 y 32 px. |

Los relatos incluyen un grabado propio en papel duotono mientras falta
una foto. El archivo de fotos históricas permanece en Git. Las imágenes de
menores o que identifiquen a una familia requieren permiso documentado.
