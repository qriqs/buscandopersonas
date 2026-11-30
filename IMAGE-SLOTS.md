# Imágenes y sustituciones

`ImageSlot.astro` reserva la proporción, recorta con `object-fit: cover` y
sirve AVIF con WebP de respaldo y carga diferida. Los archivos de fotos se
guardan en `src/assets/slots/`. Al agregar o sustituir el archivo con el
nombre indicado, vuelva a ejecutar el build. Mantenga el encuadre descrito.
Actualice el texto alternativo si cambia el sujeto o la situación.

| Archivo | Tamaño recomendado | Ubicación y dirección de arte | Encuadre móvil |
| --- | --- | --- | --- |
| `src/assets/slots/directores.jpg` | 1536 × 2048 px, 3:4 original. Ventana 6:5. | Dirección. El archivo actual procede de `assets/img/team/ceos.jpg`. Para reemplazarlo, use un retrato vigente autorizado de ambas personas. | Mantenga ambas cabezas en el tercio superior y deje margen lateral. La ventana toma la parte alta. |
| `src/assets/slots/relatos.webp` | 1440 × 720 px, 2:1 | Relatos. Opcional. Foto real autorizada de un reencuentro o un objeto de la familia con datos fuera de cuadro. El sitio muestra un grabado propio mientras falta el archivo. | Sitúe el motivo en la zona central. Evite datos personales y menores identificables. |
| `public/media/globo-dorado.svg` | Vista vectorial cuadrada de 480 × 480 | Portada a sangre, cabecera, pie e icono. Continentes repujados y meridianos de la marca. Los contornos geográficos proceden de [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/). | El diseño encuadra el globo entero. |
| `public/buscando-personas.jpg` | 1200 × 630 px, 1,91:1 | Miniatura social de la portada. Mantenga el globo, nombre y esmeralda. | Reserve un margen interior para recortes del servicio que muestra la imagen. |
| `public/favicon.png` | 144 × 144 px, 1:1 | Icono histórico de respaldo con el globo dorado. | Precisión de trazos a 16 y 32 px. |
| `public/media/whatsapp.svg` | Vector cuadrado | Símbolo del canal en sus enlaces de contacto. Procede del archivo histórico de la marca. | La etiqueta sigue visible en cabeceras compactas. |

## Archivo histórico

Se inspeccionaron `assets/img/hero.webp`, `assets/img/about.png`,
`assets/img/team/ceos.jpg`, `assets/img/favicon.png` y
`assets/img/whatsapp.svg` de `830b699`. Los globos de la portada y del
collage informaron el relieve del vector. La portada antigua combina
reencuentros y menores cuya procedencia debe verificarse. El collage de
800 × 565 px tiene retratos pequeños y una composición laboral antigua.
Ambos permanecen en Git. Use solo fotos de familias con permiso registrado.
