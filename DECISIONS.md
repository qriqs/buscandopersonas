# Decisiones del rediseño

- La rama `redesign/v2` nace del merge `8a0d08e` de `origin/master`.
  La captura compartida coincide con su sitio Astro. La auditoría
  `context/07-current-site-audit.md` corresponde al sitio anterior.
- Se conserva Astro y Firebase Hosting estático en `dist/`. CSS con tokens
  y TypeScript nativo cubren la interfaz y el formulario con menos
  dependencias. El sitio se entrega en español.
- Se compararon tres conceptos y los pases Impeccable y Tastemaker. El
  atlas es la dirección elegida. La composición y las fuentes se detallan
  en [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md). El brief autorizó decidir
  de forma autónoma durante los pases.
- El globo vectorial toma el relieve y los meridianos de la marca
  compartida. La portada usa SVG y un grano estático, con dos efectos de
  desplazamiento breves. El sitio prescinde de WebGL y vídeo.
- TODO-CONFIRM: conectar un endpoint cuando el responsable defina la
  recepción, el aviso y la conservación de datos. El formulario prepara
  un borrador local. La persona elige el canal y confirma el envío en
  WhatsApp o su aplicación de correo.
- TODO-CONFIRM: las autorizaciones de relatos y las citas están pendientes.
  La revisión usa resúmenes anónimos del archivo público y un aviso que
  describe su procedencia. La fórmula «Historias compartidas con
  autorización. Algunos nombres se han cambiado para proteger la
  privacidad.» corresponde a la publicación con permisos registrados.
- Las familias de skills enumeradas en la sección 4 se verificaron desde
  el worktree mediante la instalación compartida en `~/.agents/skills`.
  Impeccable cargó el contexto. El diseño emplea la escala modular, la
  revisión de contrastes, las capas de grabado procedural y un recorrido
  de luz adaptado de *Flowing paths*. La verificación se apoya en
  `site-check` y Playwright.
- Estado inicial: dirección registrada, implementación en curso.
