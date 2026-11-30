export const contact = {
  name: 'BuscandoPersonas.org Sin Fronteras',
  site: 'https://buscandopersonas.org',
  email: 'contacto@buscandopersonas.org',
  mobile: '+51 999 934 443',
  mobileHref: 'tel:+51999934443',
  phone: '+51 1 754 8441',
  phoneHref: 'tel:+5117548441',
  address: 'Av. República del Ecuador (antes Zorritos) Nro. 1025, Block 8, Dpto 502, Lima 15079, Perú',
  facebook: 'https://www.facebook.com/BuscandoPersonasSinFronteras',
  tiktok: 'https://www.tiktok.com/@buscandopersonas.org',
  missingPersonReport: 'https://www.gob.pe/84647-denunciar-la-desaparicion-de-una-persona',
};

export const maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(contact.address);
export const whatsappBase = 'https://wa.me/51999934443';
export const whatsapp = whatsappBase + '?text=' + encodeURIComponent('Hola, quisiera orientación sobre una búsqueda de personas.');

export const navigation = [
  { label: 'Búsqueda familiar', href: '/#servicios' },
  { label: 'Cómo trabajamos', href: '/#como-trabajamos' },
  { label: 'Nosotros', href: '/#nosotros' },
  { label: 'Preguntas', href: '/#preguntas' },
];

export const searches = [
  { title: 'Madre o padre', detail: 'Conocer a su madre o padre biológico.' },
  { title: 'Hija o hijo', detail: 'Retomar un vínculo que se interrumpió.' },
  { title: 'Hermana o hermano', detail: 'Volver a saber de quien creció lejos.' },
  { title: 'Otros familiares', detail: 'Encontrar a un familiar o conocer sus orígenes.' },
  { title: 'Persona desaparecida', detail: 'Buscar orientación cuando se desconoce su paradero.' },
  { title: 'Amistad', detail: 'Volver a saber de alguien con quien perdió contacto.' },
];

export const steps = [
  { title: 'Escuchamos su historia', detail: 'Puede empezar con lo que recuerda: un nombre, un lugar o una fecha aproximada. Le indicamos qué datos podrían ayudar.' },
  // TODO-CONFIRM: condiciones y honorarios de la consulta inicial.
  { title: 'Evaluamos la búsqueda', detail: 'Revisamos qué es posible investigar. Le informaremos los honorarios y el alcance tras entender su caso, antes de que decida continuar.' },
  { title: 'Contrastamos la información', detail: 'Revisamos las pistas por vías legales y le comunicamos qué se pudo confirmar y qué sigue siendo incierto.' },
  // TODO-CONFIRM: protocolo vigente de consentimiento, comunicación y protección de datos.
  { title: 'Respetamos su decisión', detail: 'Si ubicamos a la persona, le pedimos permiso antes de facilitar el contacto. Si prefiere mantener la distancia, respetamos su decisión y resguardamos sus datos.' },
];

export const otherServices = [
  { title: 'Asesoría jurídica', detail: 'Orientación en asuntos de familia, filiación, alimentos y herencias.' },
  { title: 'Deudores por alimentos', detail: 'Evaluación de solicitudes para ubicar a la persona obligada en un trámite de pensión de alimentos.' },
  { title: 'Investigación de infidelidades', detail: 'Consulta reservada sobre el alcance de una investigación y la documentación que puede obtenerse por vías legales.' },
  { title: 'Ubicación y recuperación de vehículos', detail: 'Evaluación con la documentación del vehículo y las autorizaciones que correspondan.' },
  { title: 'Investigación de estafas', detail: 'Revisión de la información disponible para determinar qué se puede investigar por vías legales.' },
  { title: 'Delitos informáticos', detail: 'Orientación ante casos de suplantación de identidad en redes sociales, para personas y empresas.' },
  { title: 'Robo interno en empresas', detail: 'Investigación reservada de posibles robos dentro de una empresa.' },
];

export const questions = [
  { question: '¿Cómo puedo verificar quiénes son?', answer: 'Puede consultar el historial de nuestra página oficial de Facebook, creada en febrero de 2014. También puede comunicarse con el teléfono fijo o consultar nuestra dirección en Lima.' },
  { question: '¿Es legal buscar a un familiar?', answer: 'Evaluamos el propósito de la búsqueda y trabajamos por vías legales. Respetamos la privacidad de todas las personas involucradas y pedimos permiso antes de facilitar un acercamiento.' },
  { question: '¿Puedo empezar si tengo pocos datos?', answer: 'Sí. Un nombre, un lugar aproximado o una fecha pueden servir para una primera evaluación. Cuéntenos qué recuerda y le diremos qué información podría ayudar.' },
  { question: '¿Y si la persona no quiere contacto?', answer: 'Respetamos su decisión. Sus datos quedan resguardados y el acercamiento se detiene.' },
  // TODO-CONFIRM: tarifas, estructura de pagos y plazos de referencia.
  { question: '¿Cuánto cuesta y cuánto puede demorar?', answer: 'La información disponible, el lugar y la complejidad influyen en el plazo. Tras entender su caso, le informaremos los honorarios y los próximos pasos.' },
  { question: '¿Qué datos conviene compartir al inicio?', answer: 'Basta con su nombre, un medio de contacto y una descripción breve. Reserve los documentos de identidad, direcciones, fotos privadas y datos de menores hasta conversar con el equipo.' },
  // TODO-CONFIRM: idiomas de atención y alcance por país.
  { question: '¿Puedo consultar desde el extranjero?', answer: 'Sí. Escríbanos por WhatsApp o correo. Indique en qué país se encuentra y qué vínculo tiene la búsqueda con el Perú para que podamos evaluar su alcance.' },
];

// TODO-CONFIRM: autorización individual y redacción final antes de publicar.
export const stories = [
  {
    date: '2012', place: 'Chile · Perú', bond: 'Padre e hija',
    title: 'La distancia entre dos países',
    text: 'Un padre en el Perú buscaba a su hija. Las últimas noticias que tenía de ella eran de Lima. La búsqueda permitió ubicarla en Chile y retomar el contacto.',
    mark: 'Reencuentro',
  },
  {
    date: '2018', place: 'Perú', bond: 'Madre e hija',
    title: 'Una llamada después de 28 años',
    text: 'Una hija que creció separada de su madre biológica pudo volver a oír su voz. Hablaron por teléfono después de 28 años. La posibilidad de verse quedó en manos de ambas.',
    mark: 'Primer contacto',
  },
  {
    date: '2012', place: 'Perú', bond: 'Hija y padre',
    title: 'Una respuesta en medio de la ausencia',
    text: 'Una hija pidió ayuda para saber qué había sido de su padre biológico. La búsqueda confirmó que había fallecido. El equipo le comunicó el hallazgo y le expresó sus condolencias.',
    mark: 'Respuesta a la familia',
  },
];
