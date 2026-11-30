# BuscandoPersonas.org Sin Fronteras

Sitio estático en español para iniciar una búsqueda familiar y consultar
otros servicios de investigación privada. Incluye un aviso de privacidad,
un aviso legal y una página de error.

## Ejecutar en local

Use Node 22.23.4 en la rama 22, Node 24 o Node 26 en adelante.

```sh
npm ci
npm run dev
```

Abra la dirección que indica Astro. Para revisar los archivos estáticos
de producción, ejecute:

```sh
npm run build
npm run preview
```

Astro escribe en `dist/`. Firebase Hosting ya apunta a ese directorio.
El formulario guía una consulta en tres pasos y prepara un borrador que
puede revisar antes de abrir WhatsApp o correo. El envío se confirma dentro del canal elegido.

## Revisar el rediseño

- [Mapa de inspiración](INSPIRATION-MAP.md) conecta cada sección con sus referencias visuales.
- [Dirección de diseño](DESIGN-DIRECTION.md) recoge el concepto y las fuentes.
- [Decisiones](DECISIONS.md) registra el alcance y las decisiones de entrega.
- [Confirmaciones de contenido](CONTENT-TODO.md) reúne lo pendiente de verificar.
- [Posiciones de imágenes](IMAGE-SLOTS.md) explica cómo sustituir los archivos.
- [Verificación](QA-REPORT.md) contiene la matriz de pruebas y las capturas.
