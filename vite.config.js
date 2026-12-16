import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'
import { preciosMeta, preciosFaqs } from './src/data/precios.js'
import { zonas } from './src/data/zonas.js'

const SITE = 'https://royallclean.es'

// La marca solo cabe si el título no pasa de ~60 caracteres (Google corta el resto)
const conMarca = (t) => (`${t} | Royall Clean`.length <= 60 ? `${t} | Royall Clean` : t)

const blogRoutes = [
  {
    slug: 'cada-cuanto-limpiar-cristales-oficina-nave',
    title: 'Cada cuánto limpiar los cristales de una oficina o nave',
    description: 'Cada cuánto limpiar los cristales de oficinas, naves, comercios y residencias: frecuencias recomendadas, qué influye y cómo organizar el mantenimiento.',
    keywords: 'cada cuanto limpiar cristales oficina, frecuencia limpieza cristales empresa, limpieza cristales naves industriales, mantenimiento cristales oficinas madrid, limpieza lucernarios nave, contrato limpieza cristales empresa',
    date: '2026-12-16',
  },
  {
    slug: 'cristales-empanados-condensacion-ventanas',
    title: 'Cristales empañados: cómo evitar la condensación',
    description: 'Por qué se empañan los cristales en invierno y cómo evitar la condensación y el moho en ventanas y marcos. Consejos de un limpiacristales de Madrid.',
    keywords: 'cristales empañados, condensacion ventanas, ventanas empañadas por dentro, evitar condensacion cristales, moho en ventanas, humedad en ventanas invierno, doble acristalamiento empañado',
    date: '2026-12-16',
  },
  {
    slug: 'limpieza-paneles-solares-otono-guia-paso-a-paso',
    title: 'Limpieza de paneles solares en otoño: guía paso a paso',
    description: 'Guía de limpieza de paneles solares en otoño: pasos, errores a evitar y frecuencia recomendada para comercios, oficinas y comunidades en Madrid.',
    keywords: 'limpieza de paneles solares, limpiar placas solares, limpieza placas solares otono, paneles solares madrid, limpieza fotovoltaica comunidades, agua pura paneles solares',
    date: '2026-10-31',
  },
  {
    slug: 'como-quitar-pegamento-cristal',
    title: 'Cómo quitar pegamento de un cristal: guía paso a paso',
    description: 'Aprende a quitar pegamento de un cristal como lo hacen los profesionales: con un rascador de vitrocerámica. Rápido, económico y sin rayar el vidrio.',
    keywords: 'quitar pegamento cristal, eliminar adhesivo vidrio, rascador vitroceramica cristal, cinta adhesiva escaparate, pegamento en cristal madrid, quitar etiquetas cristal, limpiar restos adhesivo cristal',
    date: '2026-06-07',
  },
  {
    slug: 'limpieza-cristales-primavera-polen-pajaros-insectos',
    title: 'Limpieza de cristales en primavera: polen y pájaros',
    description: 'Limpieza de cristales en primavera: cómo quitar polen, heces de pájaros e insectos de escaparates y ventanas. Guía profesional para negocios en Madrid.',
    keywords: 'limpieza cristales primavera, eliminar polen cristales, limpiar heces pajaros cristal, escaparates primavera madrid',
    date: '2026-06-05',
  },
  {
    slug: 'como-limpiar-cristales-en-invierno',
    title: 'Cómo limpiar cristales en invierno sin dejar marcas',
    description: 'Cómo limpiar cristales en invierno sin dejar marcas: consejos contra la humedad, la condensación y el frío. Limpieza profesional de cristales en Madrid.',
    keywords: 'limpiar cristales invierno, condensacion cristales, limpieza cristales frio madrid, cristales sin marcas invierno',
    date: '2025-12-10',
  },
  {
    slug: 'como-mantener-cristales-limpios-verano',
    title: 'Cómo mantener los cristales limpios durante el verano',
    description: 'Cómo mantener los cristales limpios en verano: quita polvo, insectos y marcas de los escaparates. Limpieza profesional para comercios en Madrid.',
    keywords: 'cristales limpios verano, limpiar escaparates verano, polvo cristales verano madrid, limpieza cristales calor',
    date: '2025-06-15',
  },
  {
    slug: 'como-limpiar-cristales-despues-del-invierno',
    title: 'Limpiar cristales tras el invierno: guía para comercios',
    description: 'Cómo limpiar cristales después del invierno y quitar el polen de los escaparates. Guía profesional de primavera para negocios y comercios en Madrid.',
    keywords: 'limpiar cristales despues invierno, limpieza escaparates primavera, cristales negocios madrid, eliminar suciedad invierno cristal',
    date: '2026-03-20',
  },
  {
    slug: 'como-preparar-cristales-para-el-otono',
    title: 'Cómo preparar los cristales y escaparates para el otoño',
    description: 'Limpieza de cristales en otoño: quita manchas de lluvia, hojas y humedad de escaparates y fachadas. Prepara tu negocio para Black Friday en Madrid.',
    keywords: 'limpieza cristales otono, escaparates otono madrid, limpiar cristales lluvia, preparar negocio otono cristales',
    date: '2025-09-10',
  },
]

const serviceRoutes = [
  {
    slug: 'agua-pura-altura',
    name: 'Limpieza de cristales en altura con pértiga y agua pura en Madrid',
    title: 'Limpieza de Cristales en Altura en Madrid',
    description: 'Limpieza de cristales y fachadas en altura en Madrid: pértiga hasta 4 plantas y agua pura hasta 10 m, sin andamios. Presupuesto gratis en 24 h.',
    keywords: 'limpieza cristales en altura madrid, limpieza fachadas acristaladas, limpieza ventanas altura sin andamios, pertiga telescopica limpieza cristales, limpieza cristales agua pura madrid, sistema unger hydropower',
    breadcrumbLabel: 'Limpieza en altura',
    image: `${SITE}/og-image-agua-pura.webp`,
    faqs: [
      { q: '¿Hasta qué altura podéis limpiar sin andamio?', a: 'Con pértiga telescópica llegamos hasta 4 plantas, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para edificios más altos estudiamos cada caso.' },
      { q: '¿Qué significa "agua pura" y por qué no deja marcas en el cristal?', a: 'El sistema purifica el agua mediante resinas desionizadoras, eliminando los minerales que forman la cal. Al secarse de forma natural al aire, el cristal queda transparente, sin repasar con gamuza ni producto.' },
      { q: '¿Necesito pedir algún permiso para este tipo de limpieza?', a: 'Normalmente no: al trabajar desde el suelo, sin andamios ni ocupación de la vía pública, no suele hacer falta ningún permiso municipal.' },
      { q: '¿Por qué decís que es un servicio exclusivo?', a: 'Porque disponemos del sistema profesional Unger HydroPower, un equipo que no todas las empresas de limpieza de la zona tienen.' },
    ],
  },
  {
    slug: 'limpieza-cristales-hogares',
    name: 'Limpieza de cristales para hogares en Madrid',
    title: 'Limpieza de Cristales para Hogares en Madrid',
    description: 'Limpieza profesional de cristales para casas y pisos en Madrid. Interior y exterior, marcos y balcones. Presupuesto gratis en 24 h. ☎ 625 950 506',
    keywords: 'limpieza cristales hogar madrid, limpieza ventanas piso, limpiacristales domicilio madrid, limpieza cristales casa particular',
    breadcrumbLabel: 'Hogares',
    faqs: [
      { q: '¿Tengo que estar en casa durante la limpieza?', a: 'Lo recomendable es que sí, al menos para abrir la puerta y mostrarnos las ventanas, pero si no puedes estar presente podemos coordinar el acceso con un familiar, vecino o portero.' },
      { q: '¿Limpiáis también el cristal de la mampara de la ducha?', a: 'Sí, es un servicio adicional habitual dentro de la limpieza de hogares, sobre todo para eliminar la cal acumulada.' },
      { q: '¿Cuánto cuesta limpiar los cristales de un piso?', a: 'El precio depende del número de ventanas, si tienen mosquitera o persiana, y la altura del inmueble. Te damos un presupuesto cerrado y gratuito en menos de 24 horas, sin compromiso.' },
    ],
  },
  {
    slug: 'limpieza-cristales-viviendas-premium',
    name: 'Limpieza de cristales en chalets y viviendas de lujo en Madrid',
    title: 'Limpieza de Cristales en Chalets de Lujo en Madrid',
    description: 'Limpieza de cristales en chalets, áticos y viviendas de lujo en Pozuelo, La Moraleja, Las Rozas y Majadahonda: ventanales, barandillas y techos de cristal.',
    keywords: 'limpieza cristales chalets madrid, limpieza cristales viviendas de lujo, limpieza ventanales chalet, limpieza cristales la moraleja, limpieza cristales somosaguas, limpieza cristales aticos madrid, limpieza barandillas cristal, limpieza cristales casas premium, limpieza ventanales gran formato, limpieza lucernarios y claraboyas, limpieza cristales agua pura chalet, mantenimiento cristales vivienda de lujo',
    breadcrumbLabel: 'Viviendas premium',
    faqs: [
      { q: '¿Tengo que estar en casa durante la limpieza?', a: 'No es necesario: si no vas a estar, coordinamos la visita con el personal de servicio, el conserje o la persona que nos indiques.' },
      { q: '¿Llegáis a los ventanales de doble altura sin andamio?', a: 'Sí: con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre desde el suelo. El cristal se seca sin dejar marcas.' },
      { q: '¿Limpiáis barandillas y techos de cristal?', a: 'Sí: barandillas de escaleras, terrazas y piscinas, techos de cristal de porches y pérgolas, lucernarios y claraboyas.' },
      { q: '¿Cada cuánto conviene limpiar los cristales de un chalet?', a: 'Lo más habitual es cada 15 días o una vez al mes para mantenerlos siempre impecables, o más espaciado si la casa está protegida del polvo y la lluvia. Lo ajustamos a cada casa.' },
    ],
  },
  {
    slug: 'limpieza-cristales-comunidades',
    name: 'Limpieza de cristales para comunidades de vecinos en Madrid',
    title: 'Limpieza de Cristales para Comunidades de Vecinos en Madrid',
    description: 'Mantenimiento de cristales en portales y zonas comunes de comunidades de vecinos en Madrid. Presupuesto para administradores de fincas en 24 h.',
    keywords: 'limpieza cristales comunidad de vecinos, limpieza cristaleras portal madrid, mantenimiento cristales comunidad, limpieza zonas comunes edificio',
    breadcrumbLabel: 'Comunidades',
    faqs: [
      { q: '¿Podéis facturar directamente a la comunidad?', a: 'Sí, emitimos factura a nombre de la comunidad de propietarios para que el administrador pueda incluirla en la contabilidad habitual.' },
      { q: '¿Hace falta convocar una junta para contratar el servicio?', a: 'No es necesario para empezar: podemos dar un presupuesto orientativo que el administrador o el presidente puede presentar en la siguiente junta antes de firmar el contrato definitivo.' },
      { q: '¿Limpiáis también las plantas altas sin andamio?', a: 'Sí, con pértiga telescópica llegamos hasta 4 plantas de altura sin necesidad de andamios ni permisos especiales, lo que reduce considerablemente el coste frente a otros métodos.' },
    ],
  },
  {
    slug: 'limpieza-cristales-locales-comerciales',
    name: 'Limpieza de cristales para locales comerciales y escaparates en Madrid',
    title: 'Limpieza de Cristales para Locales Comerciales en Madrid',
    description: 'Limpieza de escaparates y cristales para negocios en Madrid, el día y la hora que acordemos. Factura para empresas. Presupuesto gratis en 24 h.',
    keywords: 'limpieza cristales locales comerciales madrid, limpieza escaparates madrid, limpiacristales negocios madrid, limpieza lunas tiendas',
    breadcrumbLabel: 'Locales comerciales',
    faqs: [
      { q: '¿Podéis limpiar sin afectar a mi negocio?', a: 'Sí: acordamos contigo el día y la hora de la visita para no afectar a tu actividad ni a tus clientes.' },
      { q: '¿Hacéis contratos de mantenimiento para varios locales?', a: 'Sí, si gestionas varias tiendas u oficinas en Madrid podemos coordinar un calendario único con condiciones especiales por volumen.' },
      { q: '¿Retiráis vinilos antiguos del escaparate?', a: 'Sí, retiramos vinilos y restos de adhesivo sin rayar el cristal, dejando la superficie lista para una nueva decoración o totalmente limpia.' },
    ],
  },
  {
    slug: 'limpieza-cristales-oficinas',
    name: 'Limpieza de cristales para oficinas y edificios en Madrid',
    title: 'Limpieza de Cristales para Oficinas en Madrid',
    description: 'Limpieza de cristales en oficinas, edificios y naves de Madrid: mamparas, cristaleras y fachadas. Contrato de mantenimiento y factura. Presupuesto en 24 h.',
    keywords: 'limpieza cristales oficinas madrid, limpieza mamparas oficina, limpieza cristales edificios empresas, limpieza fachadas acristaladas madrid, limpieza cristales naves industriales',
    breadcrumbLabel: 'Oficinas y edificios',
    faqs: [
      { q: '¿Limpiáis también las mamparas y divisiones interiores?', a: 'Sí: además de las ventanas exteriores limpiamos mamparas, puertas de cristal y divisiones de salas de reuniones, eliminando huellas y marcas por ambas caras.' },
      { q: '¿Cada cuánto conviene limpiar los cristales de una oficina?', a: 'Para la mayoría de oficinas recomendamos una limpieza mensual de las zonas de paso y mamparas, y trimestral de los ventanales exteriores. Lo ajustamos según la ubicación del edificio y el tráfico de la zona.' },
      { q: '¿Podéis limpiar la fachada acristalada de todo el edificio?', a: 'Sí. Con pértiga telescópica llegamos hasta 4 plantas sin andamios, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros de altura, con un acabado sin marcas.' },
    ],
  },
  {
    slug: 'limpieza-cristales-naves-industriales',
    name: 'Limpieza de cristales en naves industriales del sur de Madrid',
    title: 'Limpieza de Cristales en Naves Industriales, Madrid Sur',
    description: 'Cristales de naves y oficinas en polígonos de Getafe, Leganés, Fuenlabrada, Alcorcón, Pinto y Parla: fachadas y lucernarios. Factura y presupuesto en 24 h.',
    keywords: 'limpieza naves industriales madrid sur, limpieza cristales naves industriales, limpieza cristales poligono industrial getafe, limpieza naves leganes, limpieza naves fuenlabrada, limpieza lucernarios naves, limpieza fachada nave industrial',
    breadcrumbLabel: 'Naves industriales',
    faqs: [
      { q: '¿Trabajáis en los polígonos del sur de Madrid?', a: 'Sí: Getafe, Leganés, Fuenlabrada, Alcorcón, Móstoles, Pinto, Parla, Valdemoro y Humanes, además del resto de la Comunidad de Madrid.' },
      { q: '¿Hasta qué altura llegáis sin andamio ni plataforma?', a: 'Con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para alturas mayores estudiamos cada caso.' },
      { q: '¿Cada cuánto conviene limpiar los cristales de una nave?', a: 'Para la mayoría de naves recomendamos una limpieza cada mes o cada dos meses de la entrada y las oficinas, y cada trimestre de la fachada y los lucernarios. Lo ajustamos al polvo de la actividad y de la zona.' },
      { q: '¿Hacéis contrato y factura a nombre de la empresa?', a: 'Sí: fijamos un calendario de visitas y emitimos factura a nombre de la empresa en cada servicio.' },
    ],
  },
  {
    slug: 'limpieza-cristales-residencias',
    name: 'Limpieza de cristales en residencias de mayores y centros de día en Madrid',
    title: 'Limpieza de Cristales en Residencias y Centros de Día',
    description: 'Limpieza de cristales en residencias de mayores y centros de día de Madrid: ventanas, galerías y comedores, sin molestar a los residentes. Con factura.',
    keywords: 'limpieza cristales residencias de mayores, limpieza cristales residencia ancianos madrid, limpieza cristales centro de dia, limpieza ventanas residencia tercera edad, limpieza cristales residencias getafe leganes',
    breadcrumbLabel: 'Residencias y centros de día',
    faqs: [
      { q: '¿La limpieza molesta a los residentes?', a: 'No: acordamos con la dirección el día y la hora de cada visita para respetar el descanso, las comidas y las actividades, y entramos en las habitaciones solo cuando el personal nos lo indica.' },
      { q: '¿Qué productos utilizáis?', a: 'En el exterior trabajamos con agua pura, sin detergentes, que no deja olores ni restos. En el interior usamos productos profesionales de limpieza de cristales, y seguimos las indicaciones que tenga el centro.' },
      { q: '¿Hacéis contrato y factura a nombre del centro?', a: 'Sí: fijamos un calendario de visitas y emitimos factura a nombre de la residencia o de la entidad que la gestiona en cada servicio.' },
    ],
  },
  {
    slug: 'limpieza-agua-a-presion',
    name: 'Limpieza con agua a presión en Madrid',
    title: 'Limpieza con Agua a Presión en Madrid',
    description: 'Limpieza con agua a presión en Madrid: patios, terrazas, fachadas, toldos y suelos, con la presión justa para cada superficie. Presupuesto en 24 h.',
    keywords: 'limpieza agua a presion madrid, hidrolimpieza patios madrid, limpieza fachadas agua a presion, limpieza toldos madrid, limpieza terrazas agua a presion',
    breadcrumbLabel: 'Agua a presión',
    faqs: [
      { q: '¿La presión puede dañar los toldos o la fachada?', a: 'No. Ajustamos la presión y la boquilla a cada superficie: los toldos y las lonas se limpian con presión baja, y las juntas y materiales delicados con cuidado para no levantarlos ni rayarlos.' },
      { q: '¿Podéis limpiar también los cristales en la misma visita?', a: 'Sí. Si además necesitas limpiar ventanas, cerramientos o barandillas de cristal, podemos hacerlo todo en la misma visita.' },
      { q: '¿Cuánto cuesta una limpieza con agua a presión?', a: 'Depende de la superficie y de lo sucia que esté. Mándanos unas fotos por WhatsApp y te damos presupuesto gratis en menos de 24 horas.' },
    ],
  },
  {
    slug: 'limpieza-placas-solares',
    name: 'Limpieza de placas solares en Madrid',
    title: 'Limpieza de Placas Solares en Madrid',
    description: 'Limpieza profesional de placas solares en Madrid con agua desmineralizada. Recupera hasta un 25% de rendimiento. Presupuesto gratis en 24 h.',
    keywords: 'limpieza placas solares madrid, limpieza paneles fotovoltaicos, mantenimiento placas solares, limpieza paneles solares precio',
    breadcrumbLabel: 'Placas solares',
    faqs: [
      { q: '¿La limpieza puede dañar la garantía de los paneles?', a: 'No, usamos métodos no abrasivos (agua desmineralizada y cepillos suaves) que no afectan a la garantía del fabricante. Evitamos cualquier producto o herramienta que pueda rayar el cristal del panel.' },
      { q: '¿Cuánto se recupera de rendimiento con la limpieza?', a: 'Depende del nivel de suciedad acumulada, pero en instalaciones muy sucias hemos visto recuperaciones de rendimiento de hasta un 20-25%, especialmente tras meses sin lluvia.' },
      { q: '¿Trabajáis en cubiertas de difícil acceso?', a: 'Sí, contamos con equipo y formación para trabajar en cubiertas inclinadas y de difícil acceso con las medidas de seguridad necesarias.' },
    ],
  },
  {
    slug: 'limpieza-fin-de-obra',
    name: 'Limpieza de obras y fin de obra en Madrid',
    title: 'Limpieza de Obras y Fin de Obra en Madrid',
    description: 'Limpieza profesional de obras y fin de obra en Madrid. Cristales, suelos y azulejos listos para estrenar. Presupuesto gratis en 24 h.',
    keywords: 'limpieza fin de obra madrid, limpieza tras reforma, limpieza de obras precio, limpieza post obra cristales',
    breadcrumbLabel: 'Fin de obra',
    faqs: [
      { q: '¿Cuánto tiempo después de la obra se puede hacer la limpieza?', a: 'Lo ideal es justo al terminar los trabajos de pintura y antes de meter mobiliario, pero podemos adaptarnos a cualquier fase posterior de la obra.' },
      { q: '¿Quitáis los restos de pintura y silicona de los cristales?', a: 'Sí, eliminamos salpicaduras de pintura, restos de silicona y cinta de carrocero de los cristales sin rayar el vidrio.' },
      { q: '¿Trabajáis en locales comerciales antes de la apertura?', a: 'Sí, es uno de los servicios más solicitados: dejamos el local listo para abrir, con cristales, suelos y mobiliario limpios de polvo de obra.' },
    ],
  },
  {
    slug: 'limpieza-grafitis',
    name: 'Limpieza y eliminación de grafitis en Madrid',
    title: 'Limpieza de Grafitis en Madrid',
    description: 'Eliminación profesional de grafitis en fachadas, muros y portales en Madrid. Sin dañar la superficie. Presupuesto gratis en 24 h.',
    keywords: 'limpieza de grafitis madrid, eliminar grafitis fachada, quitar grafiti pared, limpieza antigrafiti madrid',
    breadcrumbLabel: 'Grafitis',
    faqs: [
      { q: '¿Podéis eliminar cualquier tipo de grafiti?', a: 'La gran mayoría se elimina sin problema. En pinturas muy antiguas o superficies muy porosas, el resultado puede no ser al 100%, pero siempre conseguimos una mejora muy notable.' },
      { q: '¿Cuánto tarda en eliminarse un grafiti?', a: 'Depende del tamaño y la superficie, pero la mayoría de los trabajos se resuelven en una sola visita de unas pocas horas.' },
      { q: '¿Recomendáis algo para evitar que vuelva a pasar?', a: 'Sí, en fachadas con grafitis recurrentes recomendamos un recubrimiento antigrafiti que facilita mucho la limpieza futura.' },
    ],
  },
  {
    slug: 'retirada-de-vinilos',
    name: 'Retirada de vinilos en escaparates y cristales en Madrid',
    title: 'Retirada de Vinilos en Escaparates y Cristales en Madrid',
    description: 'Retirada profesional de vinilos en escaparates y cristales en Madrid, sin rayar ni dejar adhesivo. Presupuesto gratis en 24 h.',
    keywords: 'retirada de vinilos madrid, quitar vinilo escaparate, eliminar rotulacion cristal, quitar adhesivo escaparate madrid',
    breadcrumbLabel: 'Vinilos',
    faqs: [
      { q: '¿Puede quedar el cristal rayado al retirar el vinilo?', a: 'No, con la técnica de calor y rascador de vitrocerámica que usamos, el vinilo se desprende sin rayar el cristal.' },
      { q: '¿También retiráis vinilos muy antiguos o resecos?', a: 'Sí, aunque los vinilos muy antiguos y resecos pueden requerir algo más de tiempo, los retiramos igualmente sin dañar la superficie.' },
      { q: '¿Podéis colocar también el vinilo nuevo?', a: 'Nuestro servicio se centra en la retirada y limpieza del cristal; dejamos la superficie perfectamente lista para que tu rotulista coloque la nueva decoración.' },
    ],
  },
]

// Páginas por municipio: mismo formato que serviceRoutes, con su ciudad
const zonaRoutes = zonas.map((z) => ({
  slug: z.slug,
  name: z.title,
  title: z.metaTitle,
  description: z.metaDescription,
  keywords: z.keywords,
  breadcrumbLabel: z.breadcrumbLabel,
  faqs: z.faqs,
  areaServed: z.areaServed,
}))

const staticPages = [
  {
    route: 'contacto',
    title: 'Presupuesto Limpieza de Cristales en Madrid | Royall Clean',
    description: 'Pide tu presupuesto gratuito de limpieza de cristales y ventanas en Madrid. Sin compromiso, respuesta en menos de 24 horas. ☎ 625 950 506',
    hreflang: { es: 'contacto', en: 'en/contact' },
  },
  {
    route: 'precios',
    title: preciosMeta.title,
    description: preciosMeta.description,
    keywords: preciosMeta.keywords,
    breadcrumbLabel: 'Precios',
    faqs: preciosFaqs,
  },
  {
    route: 'trabajos-realizados',
    title: 'Trabajos Realizados de Limpieza de Cristales | Royall Clean',
    description: 'Fotos reales y antes/después de nuestros trabajos de limpieza de cristales en Madrid: viviendas, comunidades, locales, oficinas y fachadas en altura.',
    keywords: 'trabajos limpieza cristales madrid, antes y despues limpieza cristales, fotos limpiacristales madrid, portfolio limpieza cristales',
    breadcrumbLabel: 'Trabajos realizados',
  },
  {
    route: 'sobre-mi',
    title: 'Roys Abreu, limpiacristales en Madrid | Royall Clean',
    description: 'Limpio cristales en Madrid desde 2013 y me especializo en los trabajos difíciles que otros no quieren hacer. Trato directo y cliente contento.',
    keywords: 'roys abreu limpiacristales, limpiacristales madrid autonomo, limpieza cristales trabajos dificiles, royall clean',
    breadcrumbLabel: 'Sobre mí',
  },
  {
    route: 'politica-privacidad',
    title: 'Política de Privacidad | Royall Clean',
    description: 'Consulta la política de privacidad de Royall Clean. Información sobre el tratamiento de tus datos personales conforme al RGPD.',
  },
  {
    route: 'aviso-legal',
    title: 'Aviso Legal | Royall Clean',
    description: 'Aviso legal de Royall Clean. Información sobre el titular del sitio web, condiciones de uso y propiedad intelectual.',
  },
  {
    route: 'en',
    title: 'Window & Glass Cleaning in Madrid | Royall Clean',
    description: 'Window and glass cleaning in Madrid for homes, communities and shops. Over 13 years of experience. Free quote within 24 h! ☎ +34 625 950 506',
    hreflang: { es: '', en: 'en' },
  },
  {
    route: 'en/contact',
    title: 'Free Quote for Window Cleaning in Madrid | Royall Clean',
    description: 'Request your free window cleaning quote in Madrid. No obligation, reply within 24 hours. ☎ +34 625 950 506',
    hreflang: { es: 'contacto', en: 'en/contact' },
  },
]

// El JSON-LD de la home incluye un FAQPage con preguntas específicas de la
// home (precios, zonas, etc.) que no corresponden al contenido visible de
// las demás páginas. Lo quitamos del HTML base que usan páginas secundarias
// para que cada una solo declare el FAQPage (si tiene) que coincide con su
// propio contenido.
function stripHomeFaqPage(html) {
  return html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (match, open, jsonStr, close) => {
      try {
        const data = JSON.parse(jsonStr)
        if (Array.isArray(data['@graph'])) {
          data['@graph'] = data['@graph'].filter((item) => item['@type'] !== 'FAQPage')
        }
        return open + JSON.stringify(data) + close
      } catch {
        return match
      }
    }
  )
}

function injectBlogHtmlPlugin() {
  return {
    name: 'inject-blog-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
      const baseHtmlNoFaq = stripHomeFaqPage(baseHtml)

      const patchHtml = (html, { fullTitle, description, keywords, url, image }) => {
        let patched = html
          .replace(/(<title>)[^<]*(<\/title>)/, `$1${fullTitle}$2`)
          .replace(/(<meta name="title"[^>]*content=")[^"]*(")/,        `$1${fullTitle}$2`)
          .replace(/(<meta name="description"[^>]*content=")[^"]*(")/,  `$1${description}$2`)
          .replace(/(<meta property="og:title"[^>]*content=")[^"]*(")/,       `$1${fullTitle}$2`)
          .replace(/(<meta property="og:description"[^>]*content=")[^"]*(")/,`$1${description}$2`)
          .replace(/(<meta property="og:url"[^>]*content=")[^"]*(")/,         `$1${url}$2`)
          .replace(/(<meta name="twitter:title"[^>]*content=")[^"]*(")/,      `$1${fullTitle}$2`)
          .replace(/(<meta name="twitter:description"[^>]*content=")[^"]*(")/,`$1${description}$2`)
          .replace(/(<link rel="canonical"[^>]*href=")[^"]*(")/,              `$1${url}$2`)
        if (keywords) {
          patched = patched.replace('</head>', `<meta name="keywords" content="${keywords}">\n</head>`)
        }
        if (image) {
          patched = patched
            .replace(/(<meta property="og:image"[^>]*content=")[^"]*(")/,     `$1${image}$2`)
            .replace(/(<meta property="og:image:alt"[^>]*content=")[^"]*(")/, `$1${fullTitle}$2`)
            .replace(/(<meta name="twitter:image"[^>]*content=")[^"]*(")/,    `$1${image}$2`)
        }
        return patched
      }

      // hreflang: le dice a los buscadores qué versión de idioma de una misma
      // página mostrar según el idioma de quien busca. Solo aplica a las
      // páginas que existen en los dos idiomas (home y contacto).
      const localeUrl = (route) => (route ? `${SITE}/${route}` : `${SITE}/`)
      const injectHreflang = (html, hreflang) => {
        if (!hreflang) return html
        const esUrl = localeUrl(hreflang.es)
        const enUrl = localeUrl(hreflang.en)
        const tags = [
          `<link rel="alternate" hreflang="es" href="${esUrl}">`,
          `<link rel="alternate" hreflang="en" href="${enUrl}">`,
          `<link rel="alternate" hreflang="x-default" href="${esUrl}">`,
        ].join('\n')
        return html.replace('</head>', `${tags}\n</head>`)
      }

      // Static pages (contacto, política de privacidad, aviso legal)
      // Se escriben como archivos planos (contacto.html), NO como contacto/index.html:
      // Firebase Hosting trata cualquier carpeta con index.html como un directorio y
      // redirige con 301 la URL sin barra final a la URL con barra, lo que rompe el
      // sitemap/canonical (que usan la URL sin barra) y hace que Google nunca llegue
      // al contenido real — exactamente el aviso "Página con redirección".
      for (const page of staticPages) {
        const pageUrl = `${SITE}/${page.route}`
        let html = patchHtml(baseHtmlNoFaq, {
          fullTitle: page.title,
          description: page.description,
          keywords: page.keywords,
          url: pageUrl,
        })
        html = injectHreflang(html, page.hreflang)
        // Páginas con migas propias (p. ej. /precios, /trabajos-realizados) y,
        // si la tienen, FAQPage que coincide con el contenido visible
        if (page.breadcrumbLabel) {
          const breadcrumbLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': `${SITE}/` },
              { '@type': 'ListItem', 'position': 2, 'name': page.breadcrumbLabel, 'item': pageUrl },
            ],
          })
          html = html.replace('</head>', `<script type="application/ld+json">${breadcrumbLd}</script>\n</head>`)
        }
        if (page.faqs) {
          const faqLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': page.faqs.map((f) => ({
              '@type': 'Question',
              'name': f.q,
              'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
            })),
          })
          html = html.replace('</head>', `<script type="application/ld+json">${faqLd}</script>\n</head>`)
        }
        const outPath = path.join(distDir, `${page.route}.html`)
        fs.mkdirSync(path.dirname(outPath), { recursive: true })
        fs.writeFileSync(outPath, html)
      }

      // Home (index.html) también tiene versión en inglés (/en): se escribe
      // aparte porque index.html es el propio template base, no una entrada
      // de staticPages. Se hace al final para no afectar al resto de páginas,
      // que ya capturaron baseHtml/baseHtmlNoFaq como strings independientes.
      fs.writeFileSync(
        path.join(distDir, 'index.html'),
        injectHreflang(baseHtml, { es: '', en: 'en' })
      )

      // Service pages
      for (const service of [...serviceRoutes, ...zonaRoutes]) {
        const serviceUrl = `${SITE}/${service.slug}`
        const fullTitle = conMarca(service.title)

        const serviceLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: service.name,
          name: service.name,
          description: service.description,
          provider: { '@id': `${SITE}/#business` },
          areaServed: service.areaServed
            ? { '@type': 'City', name: service.areaServed }
            : { '@type': 'State', name: 'Comunidad de Madrid' },
          url: serviceUrl,
        })

        const breadcrumbLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': `${SITE}/` },
            { '@type': 'ListItem', 'position': 2, 'name': service.breadcrumbLabel, 'item': serviceUrl },
          ],
        })

        const faqLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          'mainEntity': service.faqs.map((f) => ({
            '@type': 'Question',
            'name': f.q,
            'acceptedAnswer': { '@type': 'Answer', 'text': f.a },
          })),
        })

        const extraSchemas = `<script type="application/ld+json" data-dynamic-schema="true">${serviceLd}</script>\n<script type="application/ld+json" data-dynamic-schema="true">${breadcrumbLd}</script>\n<script type="application/ld+json" data-dynamic-schema="true">${faqLd}</script>\n`

        let html = patchHtml(baseHtmlNoFaq, {
          fullTitle,
          description: service.description,
          keywords: service.keywords,
          url: serviceUrl,
          image: service.image,
        })
        html = html.replace('</head>', `${extraSchemas}</head>`)
        fs.writeFileSync(path.join(distDir, `${service.slug}.html`), html)
      }

      // /blog listing
      const blogHtml = patchHtml(baseHtmlNoFaq, {
        fullTitle: 'Blog de limpieza de cristales | Royall Clean Madrid',
        description: 'Consejos y guías profesionales para mantener tus cristales limpios. Blog de Royall Clean, limpiacristales en Madrid.',
        url: `${SITE}/blog`,
      })
      const blogDir = path.join(distDir, 'blog')
      fs.mkdirSync(blogDir, { recursive: true })
      fs.writeFileSync(path.join(distDir, 'blog.html'), blogHtml)

      // Each article
      for (const article of blogRoutes) {
        const articleUrl = `${SITE}/blog/${article.slug}`
        const fullTitle = conMarca(article.title)

        const blogPostingLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'headline': article.title,
          'description': article.description,
          'keywords': article.keywords,
          'datePublished': article.date,
          'dateModified': article.date,
          'url': articleUrl,
          'mainEntityOfPage': { '@type': 'WebPage', '@id': articleUrl },
          'inLanguage': 'es-ES',
          'image': {
            '@type': 'ImageObject',
            'url': `${SITE}/og-image.webp`,
            'width': 1200,
            'height': 630,
          },
          'author': {
            '@type': 'Person',
            'name': 'Roys Abreu',
            'url': `${SITE}/sobre-mi`,
          },
          'publisher': {
            '@type': 'Organization',
            'name': 'Royall Clean',
            'logo': {
              '@type': 'ImageObject',
              'url': `${SITE}/logo-royall-clean.png`,
              'width': 400,
              'height': 244,
            },
          },
          'isPartOf': {
            '@type': 'Blog',
            'name': 'Blog de limpieza de cristales | Royall Clean',
            'url': `${SITE}/blog`,
          },
        })

        const breadcrumbLd = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Inicio', 'item': `${SITE}/` },
            { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE}/blog` },
            { '@type': 'ListItem', 'position': 3, 'name': article.title, 'item': articleUrl },
          ],
        })

        const extraSchemas = `<script type="application/ld+json" data-dynamic-schema="true">${blogPostingLd}</script>\n<script type="application/ld+json" data-dynamic-schema="true">${breadcrumbLd}</script>\n`

        let html = patchHtml(baseHtmlNoFaq, {
          fullTitle,
          description: article.description,
          keywords: article.keywords,
          url: articleUrl,
        })
        html = html.replace('</head>', `${extraSchemas}</head>`)
        fs.writeFileSync(path.join(blogDir, `${article.slug}.html`), html)
      }

      console.log(`[inject-blog-html] Generated static HTML for ${staticPages.length} static pages + ${serviceRoutes.length} service pages + blog + ${blogRoutes.length} articles`)
    },
  }
}

function debugImporterChainPlugin() {
  return {
    name: 'debug-importer-chain',
    buildEnd() {
      const targets = ['/jspdf/dist/jspdf.es.min.js', '/mapbox-gl/dist/mapbox-gl.js', '/mapbox-gl-geocoder', '/mapbox-sdk'];
      const moduleIds = this.getModuleIds ? [...this.getModuleIds()] : [];
      for (const id of moduleIds) {
        if (targets.some((t) => id.includes(t))) {
          const info = this.getModuleInfo(id);
          console.log('\n[DEBUG] target module:', id);
          console.log('[DEBUG] importers:', info.importers);
          console.log('[DEBUG] dynamicImporters:', info.dynamicImporters);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [
    vue(),
    injectBlogHtmlPlugin(),
  ],
  build: {
    modulePreload: {
      // Aunque "mapbox" y "pdf" solo se llegan a importar de forma dinámica
      // desde vistas de administración (MisClientes, Register, LimpiezasMensuales),
      // Vite los incluye por defecto en el <link rel="modulepreload"> de TODAS
      // las páginas. Eso fuerza ~1.6 MB de JS de admin en cada visita pública.
      // Los filtramos aquí para que solo se precarguen donde realmente hacen falta.
      resolveDependencies: (filename, deps) =>
        deps.filter((dep) => !dep.includes('/mapbox-') && !dep.includes('/pdf-')),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('firebase')) return 'firebase';
          if (id.includes('sweetalert') || id.includes('ant-design-vue') || id.includes('@syncfusion')) return 'ui-extra';
          if (id.includes('@fortawesome') || id.includes('bootstrap-icons')) return 'icons';
          // Deliberadamente NO forzamos un chunk con nombre para "mapbox" ni
          // "jspdf/html2canvas": ambos solo se usan dentro de vistas de admin
          // cargadas con import() dinámico (Mapa/Register, LimpiezasMensuales).
          // Forzar un nombre propio para ellas hacía que Rollup generase un
          // import estático de esas dependencias en el chunk de entrada (se
          // acababan descargando en cada visita pública). Sin esta regla,
          // Rollup las deja aisladas de forma automática dentro del chunk
          // async que realmente las usa.
          // Sin catch-all genérico de "vendor": así Rollup decide por sí mismo
          // qué dependencias de node_modules van en el chunk de entrada (las
          // que se usan de forma eager en páginas públicas) y cuáles quedan
          // aisladas dentro del chunk de la ruta que las usa de forma lazy.
        },
      },
    },
  },
})
