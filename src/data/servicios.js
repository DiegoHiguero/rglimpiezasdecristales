import imgHogares  from '../assets/img/casamadera.webp';
import imgComunidades from '../assets/img/comunidad-pertiga-fachada-h.webp';
import imgLocales  from '../assets/img/restaurant.webp';
import imgOficinas from '../assets/img/20260528_141113.webp';
import imgPresion  from '../assets/img/presion.webp';
import imgAguaPura from '../assets/img/20261006-pertiga-fachada.webp';
import imgPlacas   from '../assets/img/limpieza-panel-thumb.webp';
import imgObras    from '../assets/img/20260323_184851.webp';
import imgNaves    from '../assets/img/20261006-fachada-acristalada.webp';
import imgObrasFregadora from '../assets/img/fin-de-obra-fregadora.webp';
import videoObras  from '../assets/img/video-fin-de-obra-web.mp4';
import posterObras from '../assets/img/video-fin-de-obra-poster.webp';
import imgGrafitis from '../assets/img/grafitis.webp';
import imgVinilos  from '../assets/img/vinilo.webp';
import imgPremiumCristalera from '../assets/img/cristalera-terraza.webp';
import imgPremiumTecho from '../assets/img/techo-cristal-terraza-las-rozas.webp';
import imgGrinonEntrada  from '../assets/img/20260528_140712.webp';
import imgGrinonMamparas from '../assets/img/20260528_140011.webp';
import imgGrinonVentanal from '../assets/img/20260528_140444.webp';

export const servicios = [
  {
    slug: 'agua-pura-altura',
    breadcrumbLabel: 'Limpieza en altura',
    title: 'Limpieza de cristales en altura: pértiga y agua pura',
    excerpt: 'Ventanas y fachadas en altura sin andamios: con pértiga telescópica hasta 4 plantas y con nuestro sistema exclusivo de agua pura Unger HydroPower hasta 10 metros.',
    metaTitle: 'Limpieza de Cristales en Altura en Madrid',
    metaDescription: 'Limpieza de cristales y fachadas en altura en Madrid: pértiga hasta 4 plantas y agua pura hasta 10 m, sin andamios. Presupuesto gratis en 24 h.',
    keywords: 'limpieza cristales en altura madrid, limpieza fachadas acristaladas, limpieza ventanas altura sin andamios, pertiga telescopica limpieza cristales, limpieza cristales agua pura madrid, sistema unger hydropower',
    icon: ['fas', 'droplet'],
    image: imgAguaPura,
    color: '#0d9488',
    colorPale: '#f0fdfa',
    tag: 'Altura',
    content: `
      <h2>Limpieza en altura sin andamios</h2>
      <p>Las fachadas acristaladas, los ventanales de plantas altas o los miradores de difícil acceso necesitan un equipo y una técnica distintos a la limpieza de cristales convencional. En <strong>Royall Clean</strong> los limpiamos siempre <strong>desde el suelo</strong>, sin montar andamios, sin trabajos verticales con cuerdas y sin pedir permisos especiales, con dos sistemas según la altura del edificio.</p>

      <h2>Dos sistemas según la altura</h2>
      <ul>
        <li><strong>Pértiga telescópica, hasta 4 plantas.</strong> La opción ideal para alturas medias: ventanas, miradores y cristaleras de pisos, comunidades y locales.</li>
        <li><strong>Agua pura Unger HydroPower, hasta 10 metros.</strong> Nuestro servicio exclusivo: el agua se purifica con resinas desionizadoras, eliminando los minerales que forman la cal, y se seca sola al aire sin marcas ni repaso manual.</li>
      </ul>

      <h2>¿Cuándo se necesita limpieza en altura?</h2>
      <ul>
        <li>Ventanales y miradores de pisos altos sin terraza desde donde acceder.</li>
        <li>Fachadas acristaladas de oficinas, locales o edificios de varias plantas.</li>
        <li>Comunidades de vecinos con cristaleras exteriores que no se pueden limpiar desde dentro.</li>
        <li>Chalets con ventanales de doble altura y naves con cerramientos acristalados.</li>
      </ul>

      <h2>Ventajas frente al andamio o la cuerda</h2>
      <ul>
        <li><strong>Sin permisos de ocupación de vía pública</strong>, que sí suele exigir un andamio en la calle.</li>
        <li><strong>Sin interrumpir el paso</strong> de peatones ni el acceso al edificio.</li>
        <li><strong>Montaje inmediato:</strong> empezamos a trabajar el mismo día, sin tiempos de instalación.</li>
        <li><strong>Acabado sin marcas</strong>, especialmente con agua pura.</li>
      </ul>

      <h2>Zonas que cubrimos</h2>
      <p>Ofrecemos limpieza en altura en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas, Majadahonda, Boadilla del Monte, Torrejón de Ardoz y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza en altura</h2>
      <h3>¿Hasta qué altura podéis limpiar sin andamio?</h3>
      <p>Con pértiga telescópica llegamos hasta 4 plantas, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para edificios más altos estudiamos cada caso.</p>
      <h3>¿Qué significa "agua pura" y por qué no deja marcas en el cristal?</h3>
      <p>El sistema purifica el agua mediante resinas desionizadoras, eliminando los minerales que forman la cal. Al secarse de forma natural al aire, el cristal queda transparente, sin repasar con gamuza ni producto.</p>
      <h3>¿Necesito pedir algún permiso para este tipo de limpieza?</h3>
      <p>Normalmente no: al trabajar desde el suelo, sin andamios ni ocupación de la vía pública, no suele hacer falta ningún permiso municipal.</p>
      <h3>¿Por qué decís que es un servicio exclusivo?</h3>
      <p>Porque disponemos del sistema profesional Unger HydroPower, un equipo que no todas las empresas de limpieza de la zona tienen.</p>
    `,
    faqs: [
      { q: '¿Hasta qué altura podéis limpiar sin andamio?', a: 'Con pértiga telescópica llegamos hasta 4 plantas, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para edificios más altos estudiamos cada caso.' },
      { q: '¿Qué significa "agua pura" y por qué no deja marcas en el cristal?', a: 'El sistema purifica el agua mediante resinas desionizadoras, eliminando los minerales que forman la cal. Al secarse de forma natural al aire, el cristal queda transparente, sin repasar con gamuza ni producto.' },
      { q: '¿Necesito pedir algún permiso para este tipo de limpieza?', a: 'Normalmente no: al trabajar desde el suelo, sin andamios ni ocupación de la vía pública, no suele hacer falta ningún permiso municipal.' },
      { q: '¿Por qué decís que es un servicio exclusivo?', a: 'Porque disponemos del sistema profesional Unger HydroPower, un equipo que no todas las empresas de limpieza de la zona tienen.' },
    ],
  },
  {
    slug: 'limpieza-cristales-hogares',
    breadcrumbLabel: 'Hogares',
    title: 'Limpieza de cristales para hogares en Madrid',
    excerpt: 'Cristales, marcos, persianas y balcones impecables en tu casa o piso, con productos ecológicos y sin que tengas que preocuparte de nada.',
    metaTitle: 'Limpieza de Cristales para Hogares en Madrid',
    metaDescription: 'Limpieza profesional de cristales para casas y pisos en Madrid. Interior y exterior, marcos y balcones. Presupuesto gratis en 24 h. ☎ 625 950 506',
    keywords: 'limpieza cristales hogar madrid, limpieza ventanas piso, limpiacristales domicilio madrid, limpieza cristales casa particular',
    icon: ['fas', 'house'],
    image: imgHogares,
    color: '#15803d',
    colorPale: '#f0fdf4',
    tag: 'Hogares',
    content: `
      <h2>Limpieza de cristales para casas y pisos en Madrid</h2>
      <p>Unos cristales limpios cambian por completo la luz y la sensación de orden en cualquier hogar. En <strong>Royall Clean</strong> llevamos más de 13 años limpiando ventanas, balcones y terrazas en viviendas particulares de Madrid capital y de toda la Comunidad de Madrid, dejando un acabado profesional que es muy difícil de conseguir con la mopa y el limpiacristales de la cocina.</p>
      <p>Trabajamos tanto en pisos de comunidad como en chalets y casas unifamiliares, adaptando el servicio al tipo de vivienda, a la altura de las ventanas y a las necesidades concretas de cada cliente. Para chalets y áticos con grandes cristaleras, consulta nuestra <a href="/limpieza-cristales-viviendas-premium">limpieza de cristales en viviendas premium</a>.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Cristales por ambas caras:</strong> interior y exterior, incluidas las hojas correderas y los cristales fijos.</li>
        <li><strong>Marcos, juntas y raíles:</strong> donde se acumula la suciedad que no se ve a primera vista pero que afecta al cierre de la ventana.</li>
        <li><strong>Persianas y mosquiteras:</strong> limpieza de lamas y rejillas si lo necesitas.</li>
        <li><strong>Barandillas de balcón y terraza:</strong> cristal y metal, dejando ambos materiales sin marcas.</li>
        <li><strong>Mamparas de ducha</strong> en caso de necesitar también este servicio dentro de la vivienda.</li>
      </ul>

      <h2>Productos seguros para tu casa y tu familia</h2>
      <p>Usamos productos de limpieza profesionales de baja toxicidad, sin amoniaco agresivo, seguros para niños y mascotas una vez secos. En ventanas de difícil acceso (plantas altas sin terraza practicable) trabajamos con pértiga telescópica y agua osmotizada, lo que permite un acabado sin marcas sin necesidad de entrar en la vivienda del vecino ni usar andamios.</p>

      <h2>¿Cada cuánto se recomienda limpiar los cristales de una vivienda?</h2>
      <p>Depende de la ubicación y exposición de la vivienda, pero como referencia general:</p>
      <ul>
        <li><strong>Pisos en avenidas con tráfico o cerca de obras:</strong> limpieza mensual.</li>
        <li><strong>Viviendas en zonas residenciales tranquilas:</strong> cada 2 meses suele ser suficiente.</li>
        <li><strong>Chalets con jardín o cerca de zonas verdes:</strong> revisar tras la primavera, por el polen, y antes del invierno.</li>
      </ul>
      <p>Muchos clientes optan por contratar una <strong>limpieza periódica</strong> (mensual o bimensual) para no tener que acordarse de pedir cita cada vez: nosotros nos encargamos de avisarte y coordinar la visita.</p>

      <h2>¿Por qué contratar un profesional en lugar de hacerlo tú mismo?</h2>
      <p>Limpiar cristales de una vivienda parece sencillo hasta que hay que hacerlo bien: sin churretes, sin marcas en los marcos, sin mojar el suelo ni el mobiliario, y con seguridad en ventanas altas o de difícil acceso. Un profesional hace en 1-2 horas un trabajo que en casa puede llevar toda una tarde y no quedar igual, además de evitar el riesgo de subirse a sillas o ventanas para llegar a zonas altas.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Damos servicio a domicilio en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Parla, Pinto, Alcobendas, Pozuelo de Alarcón, Majadahonda, Las Rozas, Boadilla del Monte, Torrejón de Ardoz y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza de cristales en hogares</h2>
      <h3>¿Tengo que estar en casa durante la limpieza?</h3>
      <p>Lo recomendable es que sí, al menos para abrir la puerta y mostrarnos las ventanas, pero si no puedes estar presente podemos coordinar el acceso con un familiar, vecino o portero.</p>
      <h3>¿Limpiáis también el cristal de la mampara de la ducha?</h3>
      <p>Sí, es un servicio adicional habitual dentro de la limpieza de hogares, sobre todo para eliminar la cal acumulada.</p>
      <h3>¿Cuánto cuesta limpiar los cristales de un piso?</h3>
      <p>El precio depende del número de ventanas, si tienen mosquitera o persiana, y la altura del inmueble. Te damos un presupuesto cerrado y gratuito en menos de 24 horas, sin compromiso.</p>
    `,
    faqs: [
      {
        q: '¿Tengo que estar en casa durante la limpieza?',
        a: 'Lo recomendable es que sí, al menos para abrir la puerta y mostrarnos las ventanas, pero si no puedes estar presente podemos coordinar el acceso con un familiar, vecino o portero.',
      },
      {
        q: '¿Limpiáis también el cristal de la mampara de la ducha?',
        a: 'Sí, es un servicio adicional habitual dentro de la limpieza de hogares, sobre todo para eliminar la cal acumulada.',
      },
      {
        q: '¿Cuánto cuesta limpiar los cristales de un piso?',
        a: 'El precio depende del número de ventanas, si tienen mosquitera o persiana, y la altura del inmueble. Te damos un presupuesto cerrado y gratuito en menos de 24 horas, sin compromiso.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-viviendas-premium',
    breadcrumbLabel: 'Viviendas premium',
    title: 'Limpieza de cristales en chalets y viviendas de lujo en Madrid',
    excerpt: 'Ventanales de suelo a techo, salones de doble altura, barandillas y techos de cristal de chalets, áticos y viviendas premium, con el cuidado y la discreción que merece tu casa.',
    metaTitle: 'Limpieza de Cristales en Chalets de Lujo en Madrid',
    metaDescription: 'Limpieza de cristales en chalets, áticos y viviendas de lujo en Pozuelo, La Moraleja, Las Rozas y Majadahonda: ventanales, barandillas y techos de cristal.',
    keywords: 'limpieza cristales chalets madrid, limpieza cristales viviendas de lujo, limpieza ventanales chalet, limpieza cristales la moraleja, limpieza cristales somosaguas, limpieza cristales aticos madrid, limpieza barandillas cristal, limpieza cristales casas premium, limpieza ventanales gran formato, limpieza lucernarios y claraboyas, limpieza cristales agua pura chalet, mantenimiento cristales vivienda de lujo',
    icon: ['fas', 'gem'],
    image: imgHogares,
    galeria: [
      { tipo: 'img', src: imgPremiumCristalera, pie: 'Cristalera de terraza de un chalet en Madrid' },
      { tipo: 'img', src: imgPremiumTecho, pie: 'Techo de cristal de terraza en Las Rozas' },
    ],
    color: '#b45309',
    colorPale: '#fffbeb',
    tag: 'Viviendas premium',
    content: `
      <h2>Una casa con mucho cristal merece un cuidado a su altura</h2>
      <p>En un chalet o un ático de alto nivel, el cristal es parte del diseño: ventanales de suelo a techo, salones de doble altura, barandillas de vidrio, techos de cristal y cerramientos que abren la casa al jardín. Cualquier marca de lluvia, huella o resto de cal se nota mucho más. En <strong>Royall Clean</strong> limpiamos los cristales de viviendas premium de Madrid por dentro y por fuera, con el cuidado y la discreción que merece tu casa.</p>

      <h2>Qué limpiamos</h2>
      <ul>
        <li><strong>Ventanales de gran formato y de suelo a techo</strong>, y puertas correderas al jardín o a la terraza, con marcos, guías y juntas.</li>
        <li><strong>Fachadas y salones de doble altura</strong>: con pértiga hasta 4 plantas y con agua pura Unger HydroPower hasta 10 metros, desde el suelo y sin andamios. Consulta la <a href="/agua-pura-altura">limpieza en altura</a>.</li>
        <li><strong>Barandillas de cristal</strong> de escaleras, terrazas y piscinas.</li>
        <li><strong>Techos de cristal, pérgolas, porches, lucernarios y claraboyas</strong>.</li>
        <li><strong>Cerramientos de piscina, jardines de invierno y áticos acristalados</strong>.</li>
        <li><strong>Mamparas y espejos grandes</strong> de baños y vestidores.</li>
        <li><strong>Placas solares del tejado</strong>: consulta nuestra <a href="/limpieza-placas-solares">limpieza de placas solares</a>.</li>
      </ul>

      <h2>Agua pura y cuidado de los materiales</h2>
      <p>En los cristales altos y exteriores usamos <strong>agua pura</strong> con el sistema Unger HydroPower: no lleva cal ni jabón, así que el cristal se seca sin cercos ni restos y se mantiene limpio más tiempo. Limpiamos también los marcos, sean de aluminio, PVC, madera o acero, con cuidado de no manchar la piedra, el mármol, la tarima o el mobiliario que haya alrededor.</p>

      <h2>Discreción y cuidado en cada visita</h2>
      <p>Trabajamos con cuidado de suelos, alfombras y mobiliario, y dejamos todo recogido al terminar. Si no vas a estar en casa, coordinamos la visita con el personal de servicio, el conserje o la persona que nos indiques. Trabajamos con seguro de responsabilidad civil y emitimos factura en cada servicio.</p>

      <h2>Mantenimiento periódico</h2>
      <p>Para que la casa esté siempre impecable, lo más cómodo es fijar un calendario: cada 15 días, cada mes o más espaciado, según la casa, el jardín y la época del año. Acordamos contigo el día y la hora de cada visita y no tienes que estar pendiente.</p>

      <h2>Zonas donde trabajamos</h2>
      <p>Limpiamos chalets y viviendas premium en <a href="/limpieza-cristales-pozuelo-de-alarcon">Pozuelo de Alarcón</a> (Somosaguas, La Finca, Montealina), Aravaca, La Moraleja y El Soto, <a href="/limpieza-cristales-las-rozas">Las Rozas</a>, <a href="/limpieza-cristales-majadahonda">Majadahonda</a>, Boadilla del Monte, Villaviciosa de Odón y Torrelodones, y en Madrid capital en El Viso, Puerta de Hierro, Mirasierra, Conde de Orgaz y el <a href="/limpieza-cristales-barrio-salamanca">barrio de Salamanca</a>.</p>

      <h2>Preguntas frecuentes sobre limpieza de cristales en chalets</h2>
      <h3>¿Tengo que estar en casa durante la limpieza?</h3>
      <p>No es necesario: si no vas a estar, coordinamos la visita con el personal de servicio, el conserje o la persona que nos indiques.</p>
      <h3>¿Llegáis a los ventanales de doble altura sin andamio?</h3>
      <p>Sí: con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre desde el suelo. El cristal se seca sin dejar marcas.</p>
      <h3>¿Limpiáis barandillas y techos de cristal?</h3>
      <p>Sí: barandillas de escaleras, terrazas y piscinas, techos de cristal de porches y pérgolas, lucernarios y claraboyas.</p>
      <h3>¿Cada cuánto conviene limpiar los cristales de un chalet?</h3>
      <p>Lo más habitual es cada 15 días o una vez al mes para mantenerlos siempre impecables, o más espaciado si la casa está protegida del polvo y la lluvia. Lo ajustamos a cada casa.</p>
    `,
    faqs: [
      {
        q: '¿Tengo que estar en casa durante la limpieza?',
        a: 'No es necesario: si no vas a estar, coordinamos la visita con el personal de servicio, el conserje o la persona que nos indiques.',
      },
      {
        q: '¿Llegáis a los ventanales de doble altura sin andamio?',
        a: 'Sí: con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre desde el suelo. El cristal se seca sin dejar marcas.',
      },
      {
        q: '¿Limpiáis barandillas y techos de cristal?',
        a: 'Sí: barandillas de escaleras, terrazas y piscinas, techos de cristal de porches y pérgolas, lucernarios y claraboyas.',
      },
      {
        q: '¿Cada cuánto conviene limpiar los cristales de un chalet?',
        a: 'Lo más habitual es cada 15 días o una vez al mes para mantenerlos siempre impecables, o más espaciado si la casa está protegida del polvo y la lluvia. Lo ajustamos a cada casa.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-comunidades',
    breadcrumbLabel: 'Comunidades',
    title: 'Limpieza de cristales para comunidades de vecinos en Madrid',
    excerpt: 'Portales, cristaleras de escalera y zonas comunes siempre presentables, con mantenimiento periódico y factura para la comunidad.',
    metaTitle: 'Limpieza de Cristales para Comunidades de Vecinos en Madrid',
    metaDescription: 'Mantenimiento de cristales en portales y zonas comunes de comunidades de vecinos en Madrid. Presupuesto para administradores de fincas en 24 h.',
    keywords: 'limpieza cristales comunidad de vecinos, limpieza cristaleras portal madrid, mantenimiento cristales comunidad, limpieza zonas comunes edificio',
    icon: ['fas', 'building-columns'],
    image: imgComunidades,
    color: '#6d28d9',
    colorPale: '#f5f3ff',
    tag: 'Comunidades',
    content: `
      <h2>Mantenimiento de cristales para comunidades de vecinos</h2>
      <p>El portal y las zonas comunes son la primera imagen que reciben vecinos y visitas de todo el edificio. Cristaleras de entrada con marcas de huellas, ventanas de escalera con polvo acumulado o mamparas de ascensor sucias dan una sensación de abandono que afecta al valor percibido de toda la comunidad.</p>
      <p>En <strong>Royall Clean</strong> trabajamos con comunidades de vecinos y administradores de fincas de Madrid ofreciendo un servicio de mantenimiento periódico, con factura y presupuesto cerrado, para que la comunidad sepa exactamente qué paga y con qué frecuencia.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Cristaleras y puertas de entrada</strong> al portal, por ambas caras.</li>
        <li><strong>Ventanas de escalera y rellanos</strong> en todas las plantas del edificio.</li>
        <li><strong>Mamparas de cristal de ascensor</strong>, si las hubiera.</li>
        <li><strong>Marquesinas y techos de garaje</strong> cuando son acristalados.</li>
        <li><strong>Cristales de la fachada exterior</strong> en plantas bajas y zonas accesibles, con pértiga telescópica para alturas superiores sin necesidad de andamio.</li>
      </ul>

      <h2>Frecuencia recomendada</h2>
      <p>Para comunidades de vecinos solemos recomendar una <strong>limpieza mensual</strong> de las zonas comunes interiores (portal, escalera) y una revisión de cristales exteriores con frecuencia trimestral o según la exposición del edificio. Adaptamos el calendario a lo que decida la junta de propietarios o el administrador.</p>

      <h2>Cómo trabajamos con administradores de fincas</h2>
      <p>Sabemos que en una comunidad las decisiones pasan por la junta de propietarios o por el administrador de fincas. Por eso facilitamos:</p>
      <ul>
        <li>Presupuesto detallado y por escrito, válido para presentar en junta.</li>
        <li>Factura a nombre de la comunidad para la contabilidad del administrador.</li>
        <li>Contrato de mantenimiento con frecuencia fija, sin necesidad de pedir cita cada vez.</li>
        <li>Flexibilidad horaria para no coincidir con las horas de mayor tránsito de vecinos.</li>
      </ul>

      <h2>Limpieza de fachadas en edificios de varias alturas</h2>
      <p>Muchos edificios de Madrid tienen cristaleras en plantas altas a las que no se puede acceder desde dentro de las viviendas. Para estos casos contamos con <strong>pértigas telescópicas de hasta 4 plantas</strong>, que permiten limpiar sin necesidad de montar andamios ni contratar trabajos verticales, reduciendo tanto el coste como el tiempo de la obra.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Trabajamos con comunidades de vecinos en Madrid capital, Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas, Majadahonda y el resto de municipios de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes para comunidades de vecinos</h2>
      <h3>¿Podéis facturar directamente a la comunidad?</h3>
      <p>Sí, emitimos factura a nombre de la comunidad de propietarios para que el administrador pueda incluirla en la contabilidad habitual.</p>
      <h3>¿Hace falta convocar una junta para contratar el servicio?</h3>
      <p>No es necesario para empezar: podemos dar un presupuesto orientativo que el administrador o el presidente puede presentar en la siguiente junta antes de firmar el contrato definitivo.</p>
      <h3>¿Limpiáis también las plantas altas sin andamio?</h3>
      <p>Sí, con pértiga telescópica llegamos hasta 4 plantas de altura sin necesidad de andamios ni permisos especiales, lo que reduce considerablemente el coste frente a otros métodos.</p>
    `,
    faqs: [
      {
        q: '¿Podéis facturar directamente a la comunidad?',
        a: 'Sí, emitimos factura a nombre de la comunidad de propietarios para que el administrador pueda incluirla en la contabilidad habitual.',
      },
      {
        q: '¿Hace falta convocar una junta para contratar el servicio?',
        a: 'No es necesario para empezar: podemos dar un presupuesto orientativo que el administrador o el presidente puede presentar en la siguiente junta antes de firmar el contrato definitivo.',
      },
      {
        q: '¿Limpiáis también las plantas altas sin andamio?',
        a: 'Sí, con pértiga telescópica llegamos hasta 4 plantas de altura sin necesidad de andamios ni permisos especiales, lo que reduce considerablemente el coste frente a otros métodos.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-locales-comerciales',
    breadcrumbLabel: 'Locales comerciales',
    title: 'Limpieza de cristales para locales comerciales y escaparates en Madrid',
    excerpt: 'Escaparates impecables sin cerrar el negocio: limpieza profesional para tiendas, bares, cafeterías y locales a pie de calle en Madrid.',
    metaTitle: 'Limpieza de Cristales para Locales Comerciales en Madrid',
    metaDescription: 'Limpieza de escaparates y cristales para negocios en Madrid, el día y la hora que acordemos. Factura para empresas. Presupuesto gratis en 24 h.',
    keywords: 'limpieza cristales locales comerciales madrid, limpieza escaparates madrid, limpiacristales negocios madrid, limpieza lunas tiendas',
    icon: ['fas', 'store'],
    image: imgLocales,
    color: '#1d4ed8',
    colorPale: '#eff6ff',
    tag: 'Negocios',
    content: `
      <h2>El escaparate es el primer vendedor de tu negocio</h2>
      <p>Antes de que un cliente entre por la puerta, ya ha juzgado tu negocio por el estado del escaparate. Un cristal sucio, con marcas de lluvia o polvo acumulado, transmite descuido incluso cuando el interior está perfecto. En <strong>Royall Clean</strong> ofrecemos limpieza profesional de cristales para tiendas, cafeterías, oficinas y locales comerciales de Madrid, con un acabado sin churretes que se nota desde la calle.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Escaparates y lunas de gran formato</strong>, por dentro y por fuera.</li>
        <li><strong>Puertas de cristal y mamparas de entrada</strong>, eliminando huellas y marcas de manos.</li>
        <li><strong>Vitrinas y expositores acristalados</strong> en el interior del local.</li>
        <li><strong>Marcos y perfiles de aluminio</strong> de puertas y escaparates.</li>
        <li><strong>Retirada de vinilos y restos de pegamento</strong> cuando cambias la decoración o campaña de temporada.</li>
      </ul>

      <h2>Trabajamos sin interrumpir tu actividad</h2>
      <p>Sabemos que cada hora de apertura cuenta. Por eso acordamos contigo el día y la hora de cada visita, en la franja que mejor te venga. El objetivo es que tu negocio esté impecable cuando llegan los primeros clientes, sin que la limpieza interfiera en tu jornada.</p>

      <h2>Frecuencia recomendada</h2>
      <p>Para escaparates y locales comerciales en Madrid recomendamos una <strong>limpieza quincenal</strong>, especialmente en calles con mucho tráfico peatonal o rodado, donde el polvo y la contaminación se acumulan más rápido. En zonas más tranquilas, una limpieza mensual puede ser suficiente. También ofrecemos servicios puntuales para antes de una inauguración, campaña comercial o cambio de escaparate.</p>

      <h2>Facturación para empresas</h2>
      <p>Emitimos factura a nombre de la empresa o autónomo, lo que te permite deducir el gasto como parte del mantenimiento del local. Si tienes varios locales o una cadena de tiendas en Madrid, podemos plantear un contrato de mantenimiento centralizado con un único punto de contacto.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Damos servicio a comercios, oficinas y locales en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas, Torrejón de Ardoz, Coslada y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza de locales comerciales</h2>
      <h3>¿Podéis limpiar sin afectar a mi negocio?</h3>
      <p>Sí: acordamos contigo el día y la hora de la visita para no afectar a tu actividad ni a tus clientes.</p>
      <h3>¿Hacéis contratos de mantenimiento para varios locales?</h3>
      <p>Sí, si gestionas varias tiendas u oficinas en Madrid podemos coordinar un calendario único con condiciones especiales por volumen.</p>
      <h3>¿Retiráis vinilos antiguos del escaparate?</h3>
      <p>Sí, retiramos vinilos y restos de adhesivo sin rayar el cristal, dejando la superficie lista para una nueva decoración o totalmente limpia.</p>
    `,
    faqs: [
      {
        q: '¿Podéis limpiar sin afectar a mi negocio?',
        a: 'Sí: acordamos contigo el día y la hora de la visita para no afectar a tu actividad ni a tus clientes.',
      },
      {
        q: '¿Hacéis contratos de mantenimiento para varios locales?',
        a: 'Sí, si gestionas varias tiendas u oficinas en Madrid podemos coordinar un calendario único con condiciones especiales por volumen.',
      },
      {
        q: '¿Retiráis vinilos antiguos del escaparate?',
        a: 'Sí, retiramos vinilos y restos de adhesivo sin rayar el cristal, dejando la superficie lista para una nueva decoración o totalmente limpia.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-oficinas',
    breadcrumbLabel: 'Oficinas y edificios',
    title: 'Limpieza de cristales para oficinas y edificios en Madrid',
    excerpt: 'Cristaleras, mamparas y fachadas acristaladas de oficinas, edificios y naves, con contrato de mantenimiento y horarios adaptados a tu empresa.',
    metaTitle: 'Limpieza de Cristales para Oficinas en Madrid',
    metaDescription: 'Limpieza de cristales en oficinas, edificios y naves de Madrid: mamparas, cristaleras y fachadas. Contrato de mantenimiento y factura. Presupuesto en 24 h.',
    keywords: 'limpieza cristales oficinas madrid, limpieza mamparas oficina, limpieza cristales edificios empresas, limpieza fachadas acristaladas madrid, limpieza cristales naves industriales',
    icon: ['fas', 'building'],
    image: imgOficinas,
    galeria: [
      { tipo: 'img', src: imgGrinonEntrada, pie: 'Entrada acristalada de oficinas en Griñón' },
      { tipo: 'img', src: imgGrinonVentanal, pie: 'Ventanales de oficina con vistas al polígono' },
    ],
    color: '#7c3aed',
    colorPale: '#f5f3ff',
    tag: 'Empresas',
    content: `
      <h2>Cristales limpios, imagen de empresa</h2>
      <p>Clientes, proveedores y candidatos se forman una idea de tu empresa en cuanto llegan a la entrada. Unas cristaleras con polvo, marcas de lluvia o huellas en las mamparas restan profesionalidad a cualquier oficina. En <strong>Royall Clean</strong> nos encargamos de los cristales de oficinas, edificios corporativos y naves en Madrid, por dentro y por fuera, para que tu espacio de trabajo dé la imagen que corresponde.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Ventanales y cristaleras exteriores</strong> de oficinas y despachos.</li>
        <li><strong>Mamparas y divisiones de cristal</strong> de salas de reuniones y espacios abiertos.</li>
        <li><strong>Puertas de acceso, vestíbulos y recepciones</strong>, donde más se notan las huellas.</li>
        <li><strong>Fachadas acristaladas</strong>: con pértiga hasta 4 plantas y con agua pura Unger HydroPower hasta 10 metros, sin andamios.</li>
        <li><strong>Lucernarios, claraboyas y ventanales de naves</strong> industriales y logísticas: consulta la <a href="/limpieza-cristales-naves-industriales">limpieza de naves industriales</a>.</li>
      </ul>

      <h2>Horarios que no interrumpen el trabajo</h2>
      <p>Planificamos cada visita con tu empresa: acordamos el día y la hora que menos molesten a tu equipo y a tus visitas. Si el edificio tiene control de acceso o normas de seguridad propias, nos adaptamos a ellas.</p>

      <h2>Contrato de mantenimiento con calendario fijo</h2>
      <p>Lo más cómodo para una empresa es olvidarse de los cristales. Con un contrato de mantenimiento fijamos un calendario de visitas (mensual, bimestral o trimestral según la zona y el tipo de edificio) y un único interlocutor. Emitimos <strong>factura a nombre de la empresa</strong> en cada servicio, y trabajamos con seguro de responsabilidad civil.</p>

      <h2>¿Tienes un local a pie de calle?</h2>
      <p>Si lo que necesitas es mantener impecable el escaparate de una tienda, un bar o una cafetería, consulta nuestro servicio de <a href="/limpieza-cristales-locales-comerciales">limpieza de cristales para locales comerciales</a>, pensado para negocios con atención al público.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Damos servicio a oficinas y edificios de empresa en Madrid capital y en toda la Comunidad. En el sur trabajamos en <a href="/limpieza-cristales-getafe">Getafe</a>, <a href="/limpieza-cristales-leganes">Leganés</a>, <a href="/limpieza-cristales-fuenlabrada">Fuenlabrada</a>, <a href="/limpieza-cristales-alcorcon">Alcorcón</a>, <a href="/limpieza-cristales-mostoles">Móstoles</a>, Pinto y Parla, y en el norte y el oeste en Alcobendas, San Sebastián de los Reyes, Tres Cantos, Las Rozas y Pozuelo de Alarcón, además de Coslada y Torrejón de Ardoz.</p>

      <h2>¿Tienes una nave o gestionas una residencia?</h2>
      <p>Para naves en polígonos industriales tenemos un servicio específico de <a href="/limpieza-cristales-naves-industriales">limpieza de cristales en naves industriales</a>, y para residencias de mayores y centros de día, uno de <a href="/limpieza-cristales-residencias">limpieza de cristales en residencias</a>.</p>

      <h2>Preguntas frecuentes sobre limpieza de cristales en oficinas</h2>
      <h3>¿Limpiáis también las mamparas y divisiones interiores?</h3>
      <p>Sí: además de las ventanas exteriores limpiamos mamparas, puertas de cristal y divisiones de salas de reuniones, eliminando huellas y marcas por ambas caras.</p>
      <h3>¿Cada cuánto conviene limpiar los cristales de una oficina?</h3>
      <p>Para la mayoría de oficinas recomendamos una limpieza mensual de las zonas de paso y mamparas, y trimestral de los ventanales exteriores. Lo ajustamos según la ubicación del edificio y el tráfico de la zona.</p>
      <h3>¿Podéis limpiar la fachada acristalada de todo el edificio?</h3>
      <p>Sí. Con pértiga telescópica llegamos hasta 4 plantas sin andamios, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros de altura, con un acabado sin marcas.</p>
    `,
    faqs: [
      {
        q: '¿Limpiáis también las mamparas y divisiones interiores?',
        a: 'Sí: además de las ventanas exteriores limpiamos mamparas, puertas de cristal y divisiones de salas de reuniones, eliminando huellas y marcas por ambas caras.',
      },
      {
        q: '¿Cada cuánto conviene limpiar los cristales de una oficina?',
        a: 'Para la mayoría de oficinas recomendamos una limpieza mensual de las zonas de paso y mamparas, y trimestral de los ventanales exteriores. Lo ajustamos según la ubicación del edificio y el tráfico de la zona.',
      },
      {
        q: '¿Podéis limpiar la fachada acristalada de todo el edificio?',
        a: 'Sí. Con pértiga telescópica llegamos hasta 4 plantas sin andamios, y con nuestro sistema de agua pura Unger HydroPower hasta 10 metros de altura, con un acabado sin marcas.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-naves-industriales',
    breadcrumbLabel: 'Naves industriales',
    title: 'Limpieza de cristales en naves industriales del sur de Madrid',
    excerpt: 'Fachadas acristaladas, oficinas de nave, lucernarios y ventanales en los polígonos de Getafe, Leganés, Fuenlabrada, Alcorcón, Móstoles, Pinto y Parla, con contrato de mantenimiento y factura.',
    metaTitle: 'Limpieza de Cristales en Naves Industriales, Madrid Sur',
    metaDescription: 'Cristales de naves y oficinas en polígonos de Getafe, Leganés, Fuenlabrada, Alcorcón, Pinto y Parla: fachadas y lucernarios. Factura y presupuesto en 24 h.',
    keywords: 'limpieza naves industriales madrid sur, limpieza cristales naves industriales, limpieza cristales poligono industrial getafe, limpieza naves leganes, limpieza naves fuenlabrada, limpieza lucernarios naves, limpieza fachada nave industrial',
    icon: ['fas', 'warehouse'],
    image: imgNaves,
    galeria: [
      { tipo: 'img', src: imgGrinonMamparas, pie: 'Mamparas de las oficinas de una nave en Griñón' },
      { tipo: 'img', src: imgOficinas, pie: 'Edificio acristalado de empresa en Griñón' },
    ],
    color: '#475569',
    colorPale: '#f1f5f9',
    tag: 'Naves industriales',
    content: `
      <h2>La nave también es la imagen de tu empresa</h2>
      <p>En un polígono, la primera impresión de un cliente o un proveedor es la fachada de la nave y la entrada a las oficinas. El polvo de la actividad, el tráfico de camiones y la lluvia ensucian rápido los cristales, y una fachada acristalada con marcas o unos lucernarios opacos dan sensación de abandono y quitan luz al almacén. En <strong>Royall Clean</strong> limpiamos los cristales de naves industriales y logísticas del sur de Madrid, por dentro y por fuera, sin que tengas que parar la actividad.</p>

      <h2>Qué limpiamos en una nave</h2>
      <ul>
        <li><strong>Fachadas acristaladas</strong> de la zona de oficinas: con pértiga hasta 4 plantas y con agua pura Unger HydroPower hasta 10 metros, desde el suelo y sin andamios.</li>
        <li><strong>Oficinas, recepción y despachos</strong>: ventanas, mamparas y puertas de cristal.</li>
        <li><strong>Lucernarios, claraboyas y ventanales</strong> que dan luz natural al almacén o al taller.</li>
        <li><strong>Escaparates y exposiciones</strong> de naves con zona de venta o showroom.</li>
        <li><strong>Placas solares en cubierta</strong>: consulta nuestra <a href="/limpieza-placas-solares">limpieza de placas solares</a>.</li>
        <li><strong>Naves recién terminadas o reformadas</strong>: consulta nuestra <a href="/limpieza-fin-de-obra">limpieza de fin de obra</a>.</li>
      </ul>

      <h2>Polígonos del sur de Madrid</h2>
      <p>Trabajamos en los polígonos industriales y parques empresariales del sur de la Comunidad de Madrid: Los Ángeles, San Marcos y El Lomo en <a href="/limpieza-cristales-getafe">Getafe</a>; Polvoranca y Leganés Tecnológico en <a href="/limpieza-cristales-leganes">Leganés</a>; Cobo Calleja en <a href="/limpieza-cristales-fuenlabrada">Fuenlabrada</a>; Urtinsa en <a href="/limpieza-cristales-alcorcon">Alcorcón</a>; los polígonos de <a href="/limpieza-cristales-mostoles">Móstoles</a>, Pinto, Parla, Valdemoro y Humanes, y el resto de la región.</p>

      <h2>Contrato de mantenimiento y factura para la empresa</h2>
      <p>Lo más cómodo es fijar un calendario: cada mes, cada dos meses o cada trimestre, según el polvo de la zona y la imagen que quieras dar. Acordamos contigo el día y la hora de cada visita para no interferir con la carga y descarga ni con el trabajo del almacén. Emitimos <strong>factura a nombre de la empresa</strong> en cada servicio, trabajamos con seguro de responsabilidad civil y nos adaptamos a las normas de acceso y seguridad de cada nave.</p>

      <h2>¿Tienes también oficinas en otro edificio?</h2>
      <p>Si tu empresa tiene oficinas fuera del polígono, consulta nuestra <a href="/limpieza-cristales-oficinas">limpieza de cristales para oficinas y edificios</a>: podemos coordinar todas tus sedes en un mismo calendario.</p>

      <h2>Preguntas frecuentes sobre limpieza de cristales en naves</h2>
      <h3>¿Trabajáis en los polígonos del sur de Madrid?</h3>
      <p>Sí: Getafe, Leganés, Fuenlabrada, Alcorcón, Móstoles, Pinto, Parla, Valdemoro y Humanes, además del resto de la Comunidad de Madrid.</p>
      <h3>¿Hasta qué altura llegáis sin andamio ni plataforma?</h3>
      <p>Con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para alturas mayores estudiamos cada caso.</p>
      <h3>¿Cada cuánto conviene limpiar los cristales de una nave?</h3>
      <p>Para la mayoría de naves recomendamos una limpieza cada mes o cada dos meses de la entrada y las oficinas, y cada trimestre de la fachada y los lucernarios. Lo ajustamos al polvo de la actividad y de la zona.</p>
      <h3>¿Hacéis contrato y factura a nombre de la empresa?</h3>
      <p>Sí: fijamos un calendario de visitas y emitimos factura a nombre de la empresa en cada servicio.</p>
    `,
    faqs: [
      {
        q: '¿Trabajáis en los polígonos del sur de Madrid?',
        a: 'Sí: Getafe, Leganés, Fuenlabrada, Alcorcón, Móstoles, Pinto, Parla, Valdemoro y Humanes, además del resto de la Comunidad de Madrid.',
      },
      {
        q: '¿Hasta qué altura llegáis sin andamio ni plataforma?',
        a: 'Con pértiga telescópica hasta 4 plantas, y con agua pura Unger HydroPower hasta 10 metros, siempre trabajando desde el suelo. Para alturas mayores estudiamos cada caso.',
      },
      {
        q: '¿Cada cuánto conviene limpiar los cristales de una nave?',
        a: 'Para la mayoría de naves recomendamos una limpieza cada mes o cada dos meses de la entrada y las oficinas, y cada trimestre de la fachada y los lucernarios. Lo ajustamos al polvo de la actividad y de la zona.',
      },
      {
        q: '¿Hacéis contrato y factura a nombre de la empresa?',
        a: 'Sí: fijamos un calendario de visitas y emitimos factura a nombre de la empresa en cada servicio.',
      },
    ],
  },
  {
    slug: 'limpieza-cristales-residencias',
    breadcrumbLabel: 'Residencias y centros de día',
    title: 'Limpieza de cristales en residencias de mayores y centros de día',
    excerpt: 'Ventanas de habitaciones, salas comunes, comedores y galerías acristaladas de residencias y centros de día en Madrid, sin alterar la rutina de los residentes.',
    metaTitle: 'Limpieza de Cristales en Residencias y Centros de Día',
    metaDescription: 'Limpieza de cristales en residencias de mayores y centros de día de Madrid: ventanas, galerías y comedores, sin molestar a los residentes. Con factura.',
    keywords: 'limpieza cristales residencias de mayores, limpieza cristales residencia ancianos madrid, limpieza cristales centro de dia, limpieza ventanas residencia tercera edad, limpieza cristales residencias getafe leganes',
    icon: ['fas', 'house-medical'],
    color: '#0f766e',
    colorPale: '#f0fdfa',
    tag: 'Residencias',
    content: `
      <h2>Luz natural y cristales limpios para los residentes</h2>
      <p>En una residencia o un centro de día, las personas mayores pasan muchas horas junto a las ventanas, en las salas comunes y en las galerías. Unos cristales limpios dejan pasar más luz natural, hacen los espacios más agradables y transmiten a las familias el cuidado del centro. En <strong>Royall Clean</strong> limpiamos los cristales de residencias de mayores y centros de día de Madrid, por dentro y por fuera, adaptándonos al funcionamiento de cada centro.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Ventanas de habitaciones</strong>, por dentro y por fuera.</li>
        <li><strong>Salas comunes, comedores y salas de actividades</strong>.</li>
        <li><strong>Galerías, cerramientos y patios acristalados</strong>, donde los residentes pasan más tiempo.</li>
        <li><strong>Puertas de cristal de la entrada y la recepción</strong>, donde más se notan las huellas.</li>
        <li><strong>Fachadas y ventanas altas</strong>: con pértiga hasta 4 plantas y con agua pura Unger HydroPower hasta 10 metros, desde el suelo y sin andamios. Consulta la <a href="/agua-pura-altura">limpieza en altura</a>.</li>
      </ul>

      <h2>Sin alterar la rutina del centro</h2>
      <p>Acordamos con la dirección el día y la hora de cada visita para respetar el descanso, las comidas, las actividades y las visitas de las familias, y limpiamos las habitaciones cuando el personal nos lo indica. En el exterior trabajamos con agua pura, sin detergentes, así que no quedan olores ni restos de producto.</p>

      <h2>Contrato de mantenimiento y factura para el centro</h2>
      <p>Fijamos un calendario de visitas, cada mes, cada dos meses o cada trimestre según el tamaño del centro, con un único interlocutor. Emitimos <strong>factura a nombre de la residencia o de la entidad que la gestiona</strong> en cada servicio, y trabajamos con seguro de responsabilidad civil.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Damos servicio a residencias y centros de día en Madrid capital y en toda la Comunidad, también en el sur: <a href="/limpieza-cristales-getafe">Getafe</a>, <a href="/limpieza-cristales-leganes">Leganés</a>, <a href="/limpieza-cristales-fuenlabrada">Fuenlabrada</a>, <a href="/limpieza-cristales-alcorcon">Alcorcón</a>, <a href="/limpieza-cristales-mostoles">Móstoles</a>, Pinto, Parla y Valdemoro.</p>

      <h2>Preguntas frecuentes sobre limpieza de cristales en residencias</h2>
      <h3>¿La limpieza molesta a los residentes?</h3>
      <p>No: acordamos con la dirección el día y la hora de cada visita para respetar el descanso, las comidas y las actividades, y entramos en las habitaciones solo cuando el personal nos lo indica.</p>
      <h3>¿Qué productos utilizáis?</h3>
      <p>En el exterior trabajamos con agua pura, sin detergentes, que no deja olores ni restos. En el interior usamos productos profesionales de limpieza de cristales, y seguimos las indicaciones que tenga el centro.</p>
      <h3>¿Hacéis contrato y factura a nombre del centro?</h3>
      <p>Sí: fijamos un calendario de visitas y emitimos factura a nombre de la residencia o de la entidad que la gestiona en cada servicio.</p>
    `,
    faqs: [
      {
        q: '¿La limpieza molesta a los residentes?',
        a: 'No: acordamos con la dirección el día y la hora de cada visita para respetar el descanso, las comidas y las actividades, y entramos en las habitaciones solo cuando el personal nos lo indica.',
      },
      {
        q: '¿Qué productos utilizáis?',
        a: 'En el exterior trabajamos con agua pura, sin detergentes, que no deja olores ni restos. En el interior usamos productos profesionales de limpieza de cristales, y seguimos las indicaciones que tenga el centro.',
      },
      {
        q: '¿Hacéis contrato y factura a nombre del centro?',
        a: 'Sí: fijamos un calendario de visitas y emitimos factura a nombre de la residencia o de la entidad que la gestiona en cada servicio.',
      },
    ],
  },
  {
    slug: 'limpieza-agua-a-presion',
    breadcrumbLabel: 'Agua a presión',
    title: 'Limpieza con agua a presión en Madrid: patios, fachadas y toldos',
    excerpt: 'Patios, terrazas, fachadas, toldos y suelos exteriores como nuevos: limpieza con agua a presión, con la presión justa para cada superficie.',
    metaTitle: 'Limpieza con Agua a Presión en Madrid',
    metaDescription: 'Limpieza con agua a presión en Madrid: patios, terrazas, fachadas, toldos y suelos, con la presión justa para cada superficie. Presupuesto en 24 h.',
    keywords: 'limpieza agua a presion madrid, hidrolimpieza patios madrid, limpieza fachadas agua a presion, limpieza toldos madrid, limpieza terrazas agua a presion',
    icon: ['fas', 'shower'],
    image: imgPresion,
    color: '#c2410c',
    colorPale: '#fff7ed',
    tag: 'Agua a presión',
    content: `
      <h2>Limpieza con agua a presión para exteriores</h2>
      <p>Además de cristales, en <strong>Royall Clean</strong> limpiamos con agua a presión las superficies exteriores que acumulan suciedad, verdín y manchas con el paso del tiempo: patios, terrazas, fachadas, toldos y suelos exteriores. Con una hidrolimpiadora profesional y la presión adecuada para cada material, recuperamos su aspecto sin dañarlos.</p>

      <h2>Qué limpiamos</h2>
      <ul>
        <li><strong>Patios y terrazas</strong>: suelos de baldosa, piedra o cemento con verdín, manchas y suciedad incrustada.</li>
        <li><strong>Fachadas y muros</strong>: polvo, contaminación y manchas de humedad.</li>
        <li><strong>Toldos y lonas</strong>: polvo, hojas, excrementos de pájaros y moho, con presión baja.</li>
        <li><strong>Suelos exteriores y accesos</strong>: entradas, rampas, portales y zonas comunes.</li>
      </ul>

      <h2>La presión justa para cada superficie</h2>
      <p>No todo se limpia igual: una baldosa de exterior aguanta mucha más presión que un toldo o una junta de fachada. Ajustamos la presión y la boquilla a cada material para limpiar a fondo sin levantar juntas, rayar ni romper tejidos.</p>

      <h2>Para viviendas, comunidades y negocios</h2>
      <p>Trabajamos en chalets y viviendas con patio o terraza, en zonas comunes de comunidades de vecinos y en terrazas de bares y locales. Si además necesitas los cristales, podemos hacerlo todo en la misma visita.</p>

      <h2>Preguntas frecuentes sobre limpieza con agua a presión</h2>
      <h3>¿La presión puede dañar los toldos o la fachada?</h3>
      <p>No. Ajustamos la presión y la boquilla a cada superficie: los toldos y las lonas se limpian con presión baja, y las juntas y materiales delicados con cuidado para no levantarlos ni rayarlos.</p>
      <h3>¿Podéis limpiar también los cristales en la misma visita?</h3>
      <p>Sí. Si además necesitas limpiar ventanas, cerramientos o barandillas de cristal, podemos hacerlo todo en la misma visita.</p>
      <h3>¿Cuánto cuesta una limpieza con agua a presión?</h3>
      <p>Depende de la superficie y de lo sucia que esté. Mándanos unas fotos por WhatsApp y te damos presupuesto gratis en menos de 24 horas.</p>
    `,
    faqs: [
      { q: '¿La presión puede dañar los toldos o la fachada?', a: 'No. Ajustamos la presión y la boquilla a cada superficie: los toldos y las lonas se limpian con presión baja, y las juntas y materiales delicados con cuidado para no levantarlos ni rayarlos.' },
      { q: '¿Podéis limpiar también los cristales en la misma visita?', a: 'Sí. Si además necesitas limpiar ventanas, cerramientos o barandillas de cristal, podemos hacerlo todo en la misma visita.' },
      { q: '¿Cuánto cuesta una limpieza con agua a presión?', a: 'Depende de la superficie y de lo sucia que esté. Mándanos unas fotos por WhatsApp y te damos presupuesto gratis en menos de 24 horas.' },
    ],
  },
  {
    slug: 'limpieza-placas-solares',
    breadcrumbLabel: 'Placas solares',
    title: 'Limpieza de placas solares en Madrid',
    excerpt: 'La suciedad acumulada puede reducir hasta un 25% el rendimiento de tus paneles. Limpieza con agua desmineralizada, sin rayar ni dañar las células.',
    metaTitle: 'Limpieza de Placas Solares en Madrid',
    metaDescription: 'Limpieza profesional de placas solares en Madrid con agua desmineralizada. Recupera hasta un 25% de rendimiento. Presupuesto gratis en 24 h.',
    keywords: 'limpieza placas solares madrid, limpieza paneles fotovoltaicos, mantenimiento placas solares, limpieza paneles solares precio',
    icon: ['fas', 'solar-panel'],
    image: imgPlacas,
    color: '#854d0e',
    colorPale: '#fefce8',
    tag: 'Placas solares',
    content: `
      <h2>Por qué limpiar las placas solares</h2>
      <p>El polvo, el polen, los excrementos de aves y la contaminación se depositan sobre los paneles fotovoltaicos igual que sobre cualquier otra superficie expuesta a la intemperie. La diferencia es que, en este caso, esa suciedad no es solo estética: <strong>puede reducir hasta un 25% el rendimiento energético</strong> de la instalación, alargando el tiempo de amortización y reduciendo el ahorro que se espera de las placas.</p>
      <p>En <strong>Royall Clean</strong> ofrecemos limpieza profesional de placas solares en viviendas, comunidades de vecinos y naves industriales de Madrid, con la técnica y los productos adecuados para no dañar las células fotovoltaicas.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Limpieza con agua desmineralizada</strong>, que se seca sin dejar restos de cal ni marcas sobre el cristal del panel.</li>
        <li><strong>Sin productos químicos agresivos</strong> que puedan deteriorar el sellado o el marco de aluminio.</li>
        <li><strong>Cepillos de cerdas suaves</strong> específicos para superficies fotovoltaicas, que no rayan el vidrio templado.</li>
        <li><strong>Revisión visual</strong> del estado general de los paneles durante la limpieza.</li>
      </ul>

      <h2>¿Por qué no limpiarlas con una manguera normal?</h2>
      <p>El agua del grifo contiene cal y minerales que, al secarse, dejan un velo blanco sobre el panel que reduce de nuevo la captación solar, además de manchas difíciles de quitar con el tiempo. El agua desmineralizada que usamos se evapora sin dejar residuo, consiguiendo un acabado realmente transparente. Además, subir a un tejado sin el equipo y la formación adecuados conlleva riesgos de seguridad y de rotura de paneles que conviene dejar en manos de profesionales.</p>

      <h2>Frecuencia recomendada</h2>
      <p>Para instalaciones en Madrid recomendamos una limpieza entre <strong>2 y 4 veces al año</strong>, dependiendo de la ubicación: las placas cercanas a zonas con polen, arbolado o tráfico rodado necesitan más mantenimiento que las situadas en cubiertas despejadas. Tras el polen de primavera y antes del invierno suelen ser los momentos más recomendables.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Limpiamos instalaciones solares en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas, Majadahonda y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza de placas solares</h2>
      <h3>¿La limpieza puede dañar la garantía de los paneles?</h3>
      <p>No, usamos métodos no abrasivos (agua desmineralizada y cepillos suaves) que no afectan a la garantía del fabricante. Evitamos cualquier producto o herramienta que pueda rayar el cristal del panel.</p>
      <h3>¿Cuánto se recupera de rendimiento con la limpieza?</h3>
      <p>Depende del nivel de suciedad acumulada, pero en instalaciones muy sucias hemos visto recuperaciones de rendimiento de hasta un 20-25%, especialmente tras meses sin lluvia.</p>
      <h3>¿Trabajáis en cubiertas de difícil acceso?</h3>
      <p>Sí, contamos con equipo y formación para trabajar en cubiertas inclinadas y de difícil acceso con las medidas de seguridad necesarias.</p>
    `,
    faqs: [
      { q: '¿La limpieza puede dañar la garantía de los paneles?', a: 'No, usamos métodos no abrasivos (agua desmineralizada y cepillos suaves) que no afectan a la garantía del fabricante. Evitamos cualquier producto o herramienta que pueda rayar el cristal del panel.' },
      { q: '¿Cuánto se recupera de rendimiento con la limpieza?', a: 'Depende del nivel de suciedad acumulada, pero en instalaciones muy sucias hemos visto recuperaciones de rendimiento de hasta un 20-25%, especialmente tras meses sin lluvia.' },
      { q: '¿Trabajáis en cubiertas de difícil acceso?', a: 'Sí, contamos con equipo y formación para trabajar en cubiertas inclinadas y de difícil acceso con las medidas de seguridad necesarias.' },
    ],
  },
  {
    slug: 'limpieza-fin-de-obra',
    breadcrumbLabel: 'Fin de obra',
    title: 'Limpieza de obras y fin de obra en Madrid',
    excerpt: 'Tras una reforma dejamos el espacio listo para estrenar: polvo de escayola, restos de pintura y adhesivos fuera de cristales, suelos y azulejos.',
    metaTitle: 'Limpieza de Obras y Fin de Obra en Madrid',
    metaDescription: 'Limpieza profesional de obras y fin de obra en Madrid. Cristales, suelos y azulejos listos para estrenar. Presupuesto gratis en 24 h.',
    keywords: 'limpieza fin de obra madrid, limpieza tras reforma, limpieza de obras precio, limpieza post obra cristales',
    icon: ['fas', 'broom'],
    image: imgObras,
    galeria: [
      { tipo: 'img', src: imgObrasFregadora, pie: 'Fregadora en el fin de obra de una tienda nueva' },
      { tipo: 'video', src: videoObras, poster: posterObras, pie: 'La misma tienda, lista para abrir' },
    ],
    color: '#0e7490',
    colorPale: '#ecfeff',
    tag: 'Fin de obra',
    content: `
      <h2>El último paso de cualquier reforma</h2>
      <p>Una reforma o una obra nueva no se da por terminada hasta que se elimina todo el polvo, los restos de pintura y los residuos de material de construcción que quedan en cristales, suelos y azulejos. Es un trabajo distinto a una limpieza doméstica habitual: requiere herramientas y productos específicos para no dañar superficies recién instaladas. En <strong>Royall Clean</strong> realizamos limpiezas de fin de obra en viviendas, locales y oficinas de Madrid, dejando el espacio listo para entregar las llaves o abrir el negocio.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Cristales y ventanas:</strong> eliminación de polvo de escayola, salpicaduras de pintura y restos de cinta de carrocero o film protector.</li>
        <li><strong>Suelos:</strong> retirada de polvo de obra, restos de cemento o adhesivo de baldosa, según el tipo de pavimento.</li>
        <li><strong>Azulejos y sanitarios:</strong> limpieza de restos de silicona, cal de obra y polvo acumulado en juntas.</li>
        <li><strong>Marcos, puertas y mobiliario:</strong> retirada de polvo fino que se deposita en todas las superficies durante la obra.</li>
      </ul>

      <h2>Por qué contratar un profesional para esta limpieza</h2>
      <p>El polvo de obra es mucho más fino y adherente que la suciedad doméstica habitual, y algunos restos (pintura, silicona, cemento) requieren productos y técnicas específicas para no dañar superficies recién instaladas como suelos laminados, cristales con tratamiento o sanitarios nuevos. Un equipo con experiencia en fin de obra sabe qué producto usar en cada superficie y evita errores que podrían estropear un acabado recién pagado.</p>

      <h2>Cuándo conviene programarla</h2>
      <p>El mejor momento es justo después de que finalicen los trabajos de pintura y antes de la entrega de llaves o la mudanza, cuando todavía no hay muebles ni menaje que estorben la limpieza a fondo. Para locales comerciales, recomendamos programarla justo antes de la apertura, para que el espacio esté impecable desde el primer día.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Realizamos limpiezas de fin de obra en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas, Majadahonda y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza de fin de obra</h2>
      <h3>¿Cuánto tiempo después de la obra se puede hacer la limpieza?</h3>
      <p>Lo ideal es justo al terminar los trabajos de pintura y antes de meter mobiliario, pero podemos adaptarnos a cualquier fase posterior de la obra.</p>
      <h3>¿Quitáis los restos de pintura y silicona de los cristales?</h3>
      <p>Sí, eliminamos salpicaduras de pintura, restos de silicona y cinta de carrocero de los cristales sin rayar el vidrio.</p>
      <h3>¿Trabajáis en locales comerciales antes de la apertura?</h3>
      <p>Sí, es uno de los servicios más solicitados: dejamos el local listo para abrir, con cristales, suelos y mobiliario limpios de polvo de obra.</p>
    `,
    faqs: [
      { q: '¿Cuánto tiempo después de la obra se puede hacer la limpieza?', a: 'Lo ideal es justo al terminar los trabajos de pintura y antes de meter mobiliario, pero podemos adaptarnos a cualquier fase posterior de la obra.' },
      { q: '¿Quitáis los restos de pintura y silicona de los cristales?', a: 'Sí, eliminamos salpicaduras de pintura, restos de silicona y cinta de carrocero de los cristales sin rayar el vidrio.' },
      { q: '¿Trabajáis en locales comerciales antes de la apertura?', a: 'Sí, es uno de los servicios más solicitados: dejamos el local listo para abrir, con cristales, suelos y mobiliario limpios de polvo de obra.' },
    ],
  },
  {
    slug: 'limpieza-grafitis',
    breadcrumbLabel: 'Grafitis',
    title: 'Limpieza y eliminación de grafitis en Madrid',
    excerpt: 'Eliminamos grafitis de fachadas, muros, portales y mobiliario urbano sin dañar la superficie original, con productos específicos para cada material.',
    metaTitle: 'Limpieza de Grafitis en Madrid',
    metaDescription: 'Eliminación profesional de grafitis en fachadas, muros y portales en Madrid. Sin dañar la superficie. Presupuesto gratis en 24 h.',
    keywords: 'limpieza de grafitis madrid, eliminar grafitis fachada, quitar grafiti pared, limpieza antigrafiti madrid',
    icon: ['fas', 'spray-can'],
    image: imgGrafitis,
    color: '#be123c',
    colorPale: '#fff1f2',
    tag: 'Grafitis',
    content: `
      <h2>Grafitis en fachadas, muros y portales</h2>
      <p>Un grafiti no autorizado en la fachada de un negocio, en el portal de una comunidad de vecinos o en cualquier muro urbano transmite una imagen de deterioro y abandono, y cuanto más tiempo permanece, más difícil resulta eliminarlo por completo. En <strong>Royall Clean</strong> ofrecemos un servicio especializado de <strong>eliminación de grafitis</strong> en Madrid, adaptando el método de limpieza al tipo de superficie para no dañarla durante el proceso.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Fachadas y muros</strong> de piedra, ladrillo, hormigón o revestimiento pintado.</li>
        <li><strong>Portales y zonas comunes</strong> de comunidades de vecinos.</li>
        <li><strong>Persianas, puertas metálicas y mobiliario urbano</strong> como bancos, papeleras o vallados.</li>
        <li><strong>Cristaleras y escaparates</strong> con pintadas o pegatinas no deseadas.</li>
      </ul>

      <h2>Cómo eliminamos el grafiti sin dañar la superficie</h2>
      <p>Cada superficie reacciona de forma distinta a los disolventes y productos antigrafiti: lo que funciona en hormigón puede dañar una piedra porosa o decolorar una pintura plástica. Por eso, antes de actuar valoramos el tipo de material y aplicamos el producto y la técnica adecuados (disolventes específicos, agua a presión controlada o combinación de ambos) para eliminar la pintura sin dejar marcas, decoloración ni deterioro del soporte original.</p>

      <h2>Prevención: qué hacer después de eliminar un grafiti</h2>
      <p>En fachadas que sufren grafitis de forma recurrente, recomendamos valorar la aplicación de un <strong>recubrimiento antigrafiti</strong>, que facilita muchísimo la limpieza de futuras pintadas y reduce el coste de mantenimiento a largo plazo. Te asesoramos sobre esta opción si tu fachada es un objetivo habitual.</p>

      <h2>Zonas que cubrimos</h2>
      <p>Atendemos avisos de eliminación de grafitis en Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre limpieza de grafitis</h2>
      <h3>¿Podéis eliminar cualquier tipo de grafiti?</h3>
      <p>La gran mayoría se elimina sin problema. En pinturas muy antiguas o superficies muy porosas, el resultado puede no ser al 100%, pero siempre conseguimos una mejora muy notable.</p>
      <h3>¿Cuánto tarda en eliminarse un grafiti?</h3>
      <p>Depende del tamaño y la superficie, pero la mayoría de los trabajos se resuelven en una sola visita de unas pocas horas.</p>
      <h3>¿Recomendáis algo para evitar que vuelva a pasar?</h3>
      <p>Sí, en fachadas con grafitis recurrentes recomendamos un recubrimiento antigrafiti que facilita mucho la limpieza futura.</p>
    `,
    faqs: [
      { q: '¿Podéis eliminar cualquier tipo de grafiti?', a: 'La gran mayoría se elimina sin problema. En pinturas muy antiguas o superficies muy porosas, el resultado puede no ser al 100%, pero siempre conseguimos una mejora muy notable.' },
      { q: '¿Cuánto tarda en eliminarse un grafiti?', a: 'Depende del tamaño y la superficie, pero la mayoría de los trabajos se resuelven en una sola visita de unas pocas horas.' },
      { q: '¿Recomendáis algo para evitar que vuelva a pasar?', a: 'Sí, en fachadas con grafitis recurrentes recomendamos un recubrimiento antigrafiti que facilita mucho la limpieza futura.' },
    ],
  },
  {
    slug: 'retirada-de-vinilos',
    breadcrumbLabel: 'Vinilos',
    title: 'Retirada de vinilos en escaparates y cristales en Madrid',
    excerpt: 'Retiramos vinilos publicitarios y de rotulación de escaparates, lunas y cristaleras sin rayar el cristal ni dejar restos de adhesivo.',
    metaTitle: 'Retirada de Vinilos en Escaparates y Cristales en Madrid',
    metaDescription: 'Retirada profesional de vinilos en escaparates y cristales en Madrid, sin rayar ni dejar adhesivo. Presupuesto gratis en 24 h.',
    keywords: 'retirada de vinilos madrid, quitar vinilo escaparate, eliminar rotulacion cristal, quitar adhesivo escaparate madrid',
    icon: ['fas', 'scissors'],
    image: imgVinilos,
    color: '#a21caf',
    colorPale: '#fdf4ff',
    tag: 'Vinilos',
    content: `
      <h2>Cuando toca cambiar la imagen del escaparate</h2>
      <p>Cambiar de campaña publicitaria, renovar la imagen de marca o simplemente cerrar un negocio implica, casi siempre, retirar el vinilo o la rotulación que cubre el escaparate. Hacerlo sin la técnica adecuada deja arañazos en el cristal o restos de adhesivo que son aún más difíciles de eliminar que el propio vinilo. En <strong>Royall Clean</strong> retiramos vinilos publicitarios y de rotulación en comercios, oficinas y locales de Madrid de forma profesional.</p>

      <h2>Qué incluye el servicio</h2>
      <ul>
        <li><strong>Vinilos publicitarios y de rotulación</strong> en escaparates y lunas de locales comerciales.</li>
        <li><strong>Vinilos decorativos y de privacidad</strong> en oficinas y cristaleras interiores.</li>
        <li><strong>Eliminación de restos de adhesivo</strong> tras retirar el vinilo, dejando el cristal completamente limpio.</li>
        <li><strong>Limpieza final del escaparate</strong> para dejarlo listo para una nueva decoración o totalmente transparente.</li>
      </ul>

      <h2>Por qué no conviene retirarlo uno mismo</h2>
      <p>Tirar del vinilo directamente o usar herramientas inadecuadas (cuchillas sin ángulo correcto, estropajos abrasivos) suele dejar arañazos visibles en el cristal y un residuo de pegamento que se queda pegajoso o amarillea con el tiempo. Con la técnica adecuada —calor controlado y rascador de vitrocerámica— el vinilo se desprende limpiamente y el adhesivo se retira sin dañar la superficie, igual que en la retirada de pegamento o cinta adhesiva.</p>

      <h2>Cuándo se necesita este servicio</h2>
      <ul>
        <li>Cambio de campaña publicitaria o promoción de temporada.</li>
        <li>Renovación de la imagen de marca de un negocio.</li>
        <li>Cierre o traspaso de un local comercial.</li>
        <li>Vinilos antiguos decolorados o deteriorados que conviene retirar antes de poner unos nuevos.</li>
      </ul>

      <h2>Zonas que cubrimos</h2>
      <p>Ofrecemos retirada de vinilos en comercios y oficinas de Madrid capital y en Getafe, Leganés, Alcorcón, Fuenlabrada, Móstoles, Alcobendas, Pozuelo de Alarcón, Las Rozas y el resto de la Comunidad de Madrid.</p>

      <h2>Preguntas frecuentes sobre retirada de vinilos</h2>
      <h3>¿Puede quedar el cristal rayado al retirar el vinilo?</h3>
      <p>No, con la técnica de calor y rascador de vitrocerámica que usamos, el vinilo se desprende sin rayar el cristal.</p>
      <h3>¿También retiráis vinilos muy antiguos o resecos?</h3>
      <p>Sí, aunque los vinilos muy antiguos y resecos pueden requerir algo más de tiempo, los retiramos igualmente sin dañar la superficie.</p>
      <h3>¿Podéis colocar también el vinilo nuevo?</h3>
      <p>Nuestro servicio se centra en la retirada y limpieza del cristal; dejamos la superficie perfectamente lista para que tu rotulista coloque la nueva decoración.</p>
    `,
    faqs: [
      { q: '¿Puede quedar el cristal rayado al retirar el vinilo?', a: 'No, con la técnica de calor y rascador de vitrocerámica que usamos, el vinilo se desprende sin rayar el cristal.' },
      { q: '¿También retiráis vinilos muy antiguos o resecos?', a: 'Sí, aunque los vinilos muy antiguos y resecos pueden requerir algo más de tiempo, los retiramos igualmente sin dañar la superficie.' },
      { q: '¿Podéis colocar también el vinilo nuevo?', a: 'Nuestro servicio se centra en la retirada y limpieza del cristal; dejamos la superficie perfectamente lista para que tu rotulista coloque la nueva decoración.' },
    ],
  },
];

export function getServicioBySlug(slug) {
  return servicios.find((s) => s.slug === slug);
}
