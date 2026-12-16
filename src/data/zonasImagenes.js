// Fotos reales de trabajos en cada zona. Van aparte de zonas.js porque ese
// archivo lo carga vite.config.js con Node, que no sabe importar imágenes.
import imgGetafe   from '../assets/img/20261006-fachada-acristalada.webp';
import imgGrinon   from '../assets/img/20260528_141113.webp';
import imgLasRozas from '../assets/img/techo-cristal-terraza-las-rozas.webp';
import imgMadrid   from '../assets/img/IMG-20230901-WA0000.webp';
import imgPozuelo  from '../assets/img/casamadera.webp';
import imgLeganes  from '../assets/img/leganes-cerramiento-terraza.webp';
import imgSalamanca from '../assets/img/barrio-salamanca-escaparate.webp';

export const imagenesZona = {
  'limpieza-cristales-getafe': {
    src: imgGetafe,
    pie: 'Fachada acristalada que limpiamos en Getafe',
  },
  'limpieza-cristales-pozuelo-de-alarcon': {
    src: imgPozuelo,
    pie: 'Chalet con ventanales y barandilla de cristal que limpiamos en Pozuelo de Alarcón',
  },
  'limpieza-cristales-grinon': {
    src: imgGrinon,
    pie: 'Edificio acristalado que limpiamos en Griñón',
  },
  'limpieza-cristales-madrid-centro': {
    src: imgMadrid,
    pie: 'Ventana que limpiamos en Madrid, con las Cuatro Torres al fondo',
  },
  'limpieza-cristales-las-rozas': {
    src: imgLasRozas,
    pie: 'Techo de cristal de una terraza que limpiamos en Las Rozas',
  },
  'limpieza-cristales-leganes': {
    src: imgLeganes,
    pie: 'Techo de cristal de un cerramiento de terraza que limpiamos en Leganés',
  },
  'limpieza-cristales-barrio-salamanca': {
    src: imgSalamanca,
    pie: 'Escaparate de un local que limpiamos en el barrio de Salamanca',
  },
};
