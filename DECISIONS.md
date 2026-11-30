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

## Revisión del dueño

- Continuamos desde `bcb2da1`. Conservamos los textos de servicio, los
  relatos anonimizados, el globo original y el texto y SVG de ética.
  Se tomaron referencias de composición de Oil UI, Taste y otros
  catálogos. Se documentan en [INSPIRATION-MAP.md](INSPIRATION-MAP.md).
- Las cifras grandes de las láminas presentan años de archivo y los
  28 años que constan en la segunda historia. Se prescinde de calcular
  una duración para las historias de 2012.
- Las historias se fijan con espacio de desplazamiento nativo en
  escritorio alto. En pantallas compactas o con movimiento reducido
  mantienen desplazamiento horizontal y controles visibles. La rotación
  del globo responde al desplazamiento para conservar un plano quieto.
- El mapa se carga tras una acción y su enlace sigue disponible para
  abrirlo directamente. El formulario usa datos locales y tres pasos.
  Las comprobaciones de contacto y consentimiento se hacen antes de
  preparar el borrador. El backend sigue en TODO-CONFIRM.
- Se eligió un glifo monocromo de WhatsApp y dos superficies para la
  misma acción primaria. El acceso flotante se retira de las secciones
  con controles en el borde y durante la navegación con foco visible.
- La revisión usa el aviso verdadero sobre el origen de los resúmenes.
  La nota de autorización se incorporará cuando haya permisos registrados.
- El primer perfil 3G mostró un cambio de altura al llegar la fuente
  de lectura. Se eligió `font-display: optional` para conservar la
  composición visible en ese primer acceso. La medición se repitió
  con CLS 0. Evidencias y límites en [QA-REPORT.md](QA-REPORT.md).
