<template>
  <div class="padre">

    <!-- â”€â”€ HERO â”€â”€ -->
    <div class="row d-flex justify-content-center ms-3 mx-3 bg-image principal mt-3 bg-body-tertiary rounded-4 align-items-md-stretch">

      <div class="col-lg-8 d-flex align-items-stretch py-4">
        <!-- Panel de cristal: titular, prueba social y botones a la izquierda;
             el vídeo en el móvil a la derecha, a toda la altura del bloque -->
        <div class="hero-panel w-100">
          <h1 class="hero-title">
            <span class="hero-eyebrow">Empresa de limpieza de cristales en Madrid </span>
            <span class="prof">Tan limpios que <br class="br-movil">parecen invisibles</span>
          </h1>
          <p class="textAnimation hero-sub">Oficinas, naves industriales, comercios y comunidades. También en altura, sin andamios.</p>

          <p class="hero-proof">
            <span class="hero-proof-item"><span class="hero-proof-stars">★★★★★</span><strong>5.0</strong> en Google</span> <span class="hero-proof-sep">·</span> <span class="hero-proof-item">Presupuesto gratis en 24 h</span>
          </p>

          <div class="hero-ctas" ref="heroCtasRef">
            <a href="tel:+34625950506" class="btn btn-light fw-bold px-4">
              <font-awesome-icon :icon="['fas', 'phone']" class="me-2" />625 950 506
            </a>
            <a href="https://wa.me/34625950506?text=Hola%2C%20quiero%20un%20presupuesto%20para%20limpieza%20de%20cristales" target="_blank" rel="noopener noreferrer" class="btn hero-wa fw-bold px-4">
              <font-awesome-icon :icon="['fab', 'whatsapp']" class="me-2" />WhatsApp
            </a>
          </div>


          <HomeIncluye class="hero-incluye" />

          <div class="phone-mockup" aria-hidden="true">
            <!-- Dos vídeos superpuestos que se turnan: mientras uno se ve, el otro
                 tiene cargado el clip siguiente para el fundido cruzado -->
            <video
              v-for="(clipIdx, i) in heroSlots"
              :key="i"
              :ref="(el) => (heroVideos[i] = el)"
              class="phone-mockup-video"
              :class="{ 'phone-mockup-video--on': heroActivo === i }"
              :src="HERO_CLIPS[clipIdx].src"
              muted loop playsinline preload="auto"
              @loadedmetadata="onHeroVideoLoaded(i, $event)"
              @timeupdate="onHeroVideoTimeUpdate(i, $event)"
            ></video>
            <img src="../assets/img/phone-mockup-azul.webp" alt="" class="phone-mockup-frame" />
          </div>

        </div>
      </div>

      <div class="col-lg-4 d-flex align-items-stretch justify-content-center py-4" style="z-index:2;">
        <div class="formulario w-100">

          <div class="fh">
            <h2 class="fh-title">¿Cuánto cuesta limpiar<br><span class="fh-accent">tus cristales?</span></h2>
          </div>

          <form @submit.prevent="enviarMensaje" novalidate>

            <div class="ff-row">
              <div class="ff" :class="{ 'ff--ok': prenom.length > 0 && !errors.prenom, 'ff--err': errors.prenom }">
                <div class="ff-icon"><font-awesome-icon :icon="['fas', 'user']" /></div>
                <div class="ff-body">
                  <label for="prenomInput">Nombre</label>
                  <input type="text" id="prenomInput" placeholder="¿Cómo te llamas?"
                    v-model="prenom" @blur="validatePrenom" @input="validatePrenom" autocomplete="name" />
                  <span class="ff-msg" v-if="errors.prenom">{{ errors.prenom }}</span>
                  <span class="ff-msg ff-msg--ok" v-else-if="prenom.length > 0 && !errors.prenom">¡Perfecto!</span>
                </div>
              </div>
              <div class="ff" :class="{ 'ff--ok': phone.length > 0 && !errors.phone, 'ff--err': errors.phone }">
                <div class="ff-icon"><font-awesome-icon :icon="['fas', 'phone']" /></div>
                <div class="ff-body">
                  <label for="phoneInput">Teléfono</label>
                  <input type="tel" id="phoneInput" placeholder="6XX XXX XXX"
                    v-model.trim="phone" @blur="validatePhone" @input="validatePhone" autocomplete="tel" />
                  <span class="ff-msg" v-if="errors.phone">{{ errors.phone }}</span>
                  <span class="ff-msg ff-msg--ok" v-else-if="phone.length > 0 && !errors.phone">¡Perfecto!</span>
                </div>
              </div>
            </div>

            <div class="ff" v-if="showEmail" :class="{ 'ff--ok': email.length > 0 && !errors.email, 'ff--err': errors.email }">
              <div class="ff-icon"><font-awesome-icon :icon="['fas', 'envelope']" /></div>
              <div class="ff-body">
                <label for="emailInput">Correo (opcional)</label>
                <input type="email" id="emailInput" placeholder="tu@email.com"
                  v-model.trim="email" @blur="validateEmail" @input="validateEmail" autocomplete="email" />
                <span class="ff-msg" v-if="errors.email">{{ errors.email }}</span>
                <span class="ff-msg ff-msg--ok" v-else-if="email.length > 0 && !errors.email">¡Perfecto!</span>
              </div>
            </div>
            <button type="button" class="ff-add-email" v-else @click="showEmail = true">
              <font-awesome-icon :icon="['fas', 'plus']" class="me-1" />Añadir email (opcional)
            </button>

            <div class="ff" :class="{ 'ff--ok': message.length > 0 && !errors.message, 'ff--err': errors.message }">
              <div class="ff-icon ff-icon--top"><font-awesome-icon :icon="['fas', 'comments']" /></div>
              <div class="ff-body">
                <label for="messageInput">¿Qué necesitas limpiar?</label>
                <textarea id="messageInput" rows="3"
                  placeholder="Ej: Cristales de una tienda en Madrid, 6 ventanas grandes..."
                  v-model="message" @blur="validateMessage" @input="validateMessage"></textarea>
                <span class="ff-msg" v-if="errors.message">{{ errors.message }}</span>
                <span class="ff-msg ff-msg--ok" v-else-if="message.length > 0 && !errors.message">¡Perfecto!</span>
              </div>
            </div>

            <div class="f-success" v-if="feedback.msg && feedback.ok">
              <font-awesome-icon :icon="['fas', 'check']" class="me-2" />{{ feedback.msg }}
            </div>
            <div class="ff-error" v-if="feedback.msg && !feedback.ok">
              <font-awesome-icon :icon="['fas', 'xmark']" class="me-2" />{{ feedback.msg }}
            </div>

            <button type="submit" class="f-submit" :disabled="sending">
              <span v-if="!sending">
                <font-awesome-icon :icon="['fas', 'paper-plane']" class="me-2" />Enviar consulta
              </span>
              <span v-else class="f-submit-loading">
                <span class="f-spinner"></span>Enviando...
              </span>
            </button>

            <div class="f-trust">
              <span><font-awesome-icon :icon="['fas', 'lock']" class="me-1" />Sin compromiso</span>
              <span><font-awesome-icon :icon="['fas', 'shield-halved']" class="me-1" />Datos protegidos</span>
            </div>

          </form>
        </div>
      </div>

      <!-- Cifras y garantías, dentro del fondo del hero, bajo texto y formulario -->
      <div class="col-12 hero-stats">
        <HomeStats />
      </div>
    </div>

    <!-- ── SECCIONES ── -->
    <!-- Orden alineado con el menú (Servicios · Trabajos realizados ·
         Nosotros · Precios) para que el scroll al hacer click en el
         nav siempre avance hacia abajo, nunca salte hacia atrás. -->
    <HomeServicios />
    <HomeEmpresas />
    <HomeComoTrabajo />
    <HomeGaleria />
    <HomeSobreMi />
    <HomeTestimonios />
    <HomePrecios :card-buttons="false" />
    <HomeZonas />
    <HomeFaq />
    <HomeBlog />
    <HomeCtaFinal />

    <!-- WhatsApp flotante -->
    <div class="wa-widget" :class="{ 'wa-widget--oculto': heroCtasVisibles && !isWaOpen }" ref="waWidgetRef">
      <transition name="wa-pop">
        <div class="wa-menu" v-if="isWaOpen">
          <span class="wa-menu-title">¿En qué podemos ayudarte?</span>
          <a href="https://wa.me/34625950506?text=Hola%2C%20quiero%20un%20presupuesto%20para%20limpieza%20de%20cristales%20en%20mi%20vivienda" target="_blank" rel="noopener noreferrer" class="wa-menu-item">
            <font-awesome-icon :icon="['fas', 'house']" />Presupuesto vivienda
          </a>
          <a href="https://wa.me/34625950506?text=Hola%2C%20quiero%20un%20presupuesto%20para%20limpieza%20de%20cristales%20en%20mi%20negocio%20o%20local" target="_blank" rel="noopener noreferrer" class="wa-menu-item">
            <font-awesome-icon :icon="['fas', 'shop']" />Presupuesto negocio o local
          </a>
          <a href="https://wa.me/34625950506?text=Hola%2C%20quiero%20un%20presupuesto%20para%20limpieza%20de%20cristales%20en%20mi%20comunidad%20de%20vecinos" target="_blank" rel="noopener noreferrer" class="wa-menu-item">
            <font-awesome-icon :icon="['fas', 'building']" />Presupuesto comunidad
          </a>
          <a href="https://wa.me/34625950506" target="_blank" rel="noopener noreferrer" class="wa-menu-item">
            <font-awesome-icon :icon="['fas', 'comment']" />Otra consulta
          </a>
        </div>
      </transition>
      <transition name="wa-hint-pop">
        <div class="wa-hint" v-if="showWaHint && !isWaOpen" @click="toggleWaMenu">
          ¿Te ayudamos con un presupuesto?
        </div>
      </transition>
      <button class="whatsapp-float" :class="{ 'wa-pulse': waPulse && !isWaOpen }" aria-label="Contactar por WhatsApp" @click="toggleWaMenu">
        <font-awesome-icon :icon="['fab', 'whatsapp']" v-if="!isWaOpen" />
        <font-awesome-icon :icon="['fas', 'xmark']" v-else />
      </button>
    </div>

  </div>
</template>

<script setup lang="ts">
import { useUserStore } from "../stores/user";
import { onMounted, onUnmounted, ref } from "vue";
import { useContactForm } from '../composables/useContactForm';
import HomeStats      from '../components/home/HomeStats.vue';
import HomeServicios  from '../components/home/HomeServicios.vue';
import HomePrecios    from '../components/home/HomePrecios.vue';
import HomeGaleria    from '../components/home/HomeGaleria.vue';
import HomeTestimonios from '../components/home/HomeTestimonios.vue';
import HomeSobreMi    from '../components/home/HomeSobreMi.vue';
import HomeZonas      from '../components/home/HomeZonas.vue';
import HomeBlog       from '../components/home/HomeBlog.vue';
import HomeFaq        from '../components/home/HomeFaq.vue';
import HomeCtaFinal   from '../components/home/HomeCtaFinal.vue';
import HomeComoTrabajo from '../components/home/HomeComoTrabajo.vue';
import HomeEmpresas   from '../components/home/HomeEmpresas.vue';
import HomeIncluye    from '../components/home/HomeIncluye.vue';
import heroVideoA from '../assets/img/videoplayback.mp4';
import heroVideoB from '../assets/img/VID-20251022-WA0013.mp4';
import heroVideoC from '../assets/img/video-padel-web.mp4';
import heroVideoD from '../assets/img/video-cristalera-web.mp4';
import heroVideoE from '../assets/img/video-ventana-web.mp4';

const {
  prenom, email, phone, message,
  errors, sending, feedback,
  validatePrenom, validateEmail, validatePhone, validateMessage,
  enviarMensaje,
} = useContactForm('es', { emailOptional: true });
const showEmail = ref(false);

// Vídeo del hero: vídeos reales de trabajos, uno detrás del otro
// (cada uno con su tramo bueno), con un fundido cruzado al cambiar.
const HERO_CLIPS = [
  { src: heroVideoA, start: 1.5, end: 7 },
  { src: heroVideoB, start: 0.2, end: 3.4 },
  { src: heroVideoC, start: 0.3, end: 8.4 },
  { src: heroVideoD, start: 0, end: 7.9 },
  { src: heroVideoE, start: 0, end: 7.9 },
];
const HERO_FADE = 0.8;            // segundos que dura el fundido cruzado
const heroSlots = ref([0, 1]);     // clip cargado en cada uno de los dos <video>
const heroActivo = ref(0);         // qué <video> se ve
const heroVideos = [];
let heroCambiando = false;

const onHeroVideoLoaded = (slot, e) => {
  e.target.currentTime = HERO_CLIPS[heroSlots.value[slot]].start;
  if (slot === heroActivo.value) e.target.play().catch(() => {});
};
// Antes de que acabe el tramo, el clip siguiente arranca debajo y el actual se
// desvanece encima; al terminar, el vídeo que se ha ocultado carga el próximo.
const onHeroVideoTimeUpdate = (slot, e) => {
  if (slot !== heroActivo.value || heroCambiando) return;
  if (e.target.currentTime < HERO_CLIPS[heroSlots.value[slot]].end - HERO_FADE) return;
  heroCambiando = true;
  const otro = 1 - slot;
  heroVideos[otro]?.play().catch(() => {});
  heroActivo.value = otro;
  setTimeout(() => {
    heroVideos[slot]?.pause();
    heroSlots.value[slot] = (heroSlots.value[otro] + 1) % HERO_CLIPS.length;
    heroCambiando = false;
  }, HERO_FADE * 1000 + 100);
};

const userStore = useUserStore();

const isWaOpen    = ref(false);
const waWidgetRef = ref(null);
// El botón flotante se oculta mientras se ven los botones del hero (en el móvil
// quedaba encima del botón de WhatsApp) y aparece al bajar
const heroCtasRef = ref(null);
const heroCtasVisibles = ref(true);
let heroCtasObserver;
const showWaHint  = ref(false);
const waPulse     = ref(false);
let waHintShowTimeout, waHintHideTimeout, waPulseTimeout;

const dismissWaHint = () => {
  showWaHint.value = false;
  waPulse.value = false;
  sessionStorage.setItem('rc-wa-hint-shown', '1');
  clearTimeout(waHintShowTimeout);
  clearTimeout(waHintHideTimeout);
  clearTimeout(waPulseTimeout);
};

const toggleWaMenu = () => {
  isWaOpen.value = !isWaOpen.value;
  dismissWaHint();
};

const handleWaOutsideClick = (e) => {
  if (waWidgetRef.value && !waWidgetRef.value.contains(e.target)) {
    isWaOpen.value = false;
    dismissWaHint();
  }
};

onMounted(() => {
  document.addEventListener('click', handleWaOutsideClick);
  if (heroCtasRef.value) {
    heroCtasObserver = new IntersectionObserver(([e]) => { heroCtasVisibles.value = e.isIntersecting; });
    heroCtasObserver.observe(heroCtasRef.value);
  }

  if (!sessionStorage.getItem('rc-wa-hint-shown')) {
    waPulse.value = true;
    waHintShowTimeout = setTimeout(() => {
      showWaHint.value = true;
      waHintHideTimeout = setTimeout(() => { showWaHint.value = false; }, 7000);
    }, 3000);
    waPulseTimeout = setTimeout(() => { waPulse.value = false; }, 12000);
  }
});

onUnmounted(() => {
  document.removeEventListener('click', handleWaOutsideClick);
  heroCtasObserver?.disconnect();
  clearTimeout(waHintShowTimeout);
  clearTimeout(waHintHideTimeout);
  clearTimeout(waPulseTimeout);
});

onMounted(() => {
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  const scrollObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  animatedEls.forEach(el => scrollObserver.observe(el));
  checkCookie();
});

function checkCookie() {
  const check = getCookie("cookieConsent-ANALYTICS");
  if (check !== "") { userStore.cookie = true; }
  else if (check === "false") { document.cookie = "cookieConsent-ANALYTICS=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;"; }
  else { userStore.cookie = false; }
}

function getCookie(cname: string): string {
  const name = cname + "=";
  const ca = document.cookie.split(";");
  for (let i = 0; i < ca.length; i++) {
    const c = ca[i].trim();
    if (c.indexOf(name) === 0) return c.substring(name.length, c.length);
  }
  return "";
}
</script>

<style scoped>
/* ── WRAPPER ── */
.padre {
  max-width: 1200px;
  margin: 0 auto;
}

/* ── HERO ── */
.principal {
  /* Mismo fondo que la franja de reseñas: azul marino con brillos azules */
  background:
    radial-gradient(circle at 88% 0%, rgba(37,99,235,0.38), transparent 50%),
    radial-gradient(circle at 0% 100%, rgba(59,130,246,0.18), transparent 45%),
    linear-gradient(160deg, #0f1729 0%, #16213a 100%);
  position: relative;
  overflow: hidden;
  min-height: 500px;
  border-radius: var(--r-lg);
  margin-top: 12px;
}
.principal::before {
  content: '';
  position: absolute;
  inset: 0;
  background: none;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}
.principal > * { position: relative; z-index: 2; }
/* Mismo margen lateral que las dos columnas (gutter de Bootstrap): bordes alineados */
.hero-stats { padding: 0 calc(var(--bs-gutter-x, 1.5rem) * .5) 18px; }
.hero-stats :deep(.section3) { margin: 0; }
/* Sin sombra: el panel oscuro ya da el contraste (sobre la foto sí hacía falta) */
.prof { color: #fff; display: block; }
.hero-eyebrow {
  display: block;
  font-family: 'Raleway', sans-serif;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1.3;
  white-space: normal;
  color: #93c5fd;
  margin-bottom: 10px;
}
.hero-proof {
  color: rgba(255,255,255,0.9);
  font-family: 'Raleway', sans-serif;
  font-size: 0.95rem;
  margin: 0;
  text-shadow: 0 1px 8px rgba(0,0,0,0.6);
}
.hero-proof-stars { color: #fbbf24; letter-spacing: 1px; margin-right: 4px; }
.hero-panel {
  display: grid;
  grid-template-columns: 1fr auto;
  /* Título a todo el ancho; debajo, servicios, datos y botones junto al móvil */
  /* Escritorio: todo el texto agrupado y centrado en vertical a la izquierda;
     el móvil, grande, ocupa toda la altura a la derecha */
  grid-template-areas:
    ".     phone"
    "title phone"
    "sub   phone"
    "proof phone"
    "ctas  phone"
    ".     phone"
    "incl  incl";
  grid-template-rows: 1fr auto auto auto auto 1fr auto;
  column-gap: 40px;
  align-items: start;
  /* Estirado a la altura del formulario; el contenido, centrado en vertical */
  align-content: center;
  /* Mismo cristal que la franja de cifras: el hero queda en tres piezas a juego */
  background: rgba(10, 16, 30, 0.45);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--r-md);
  padding: 30px;
  transform: translateZ(0); /* capa propia: evita artefactos al repintar el vídeo */
}
/* Título siempre en 2 líneas equilibradas */
.br-movil { display: inline; }
.hero-panel .hero-title { grid-area: title; margin: 0 0 22px; font-size: 3rem; line-height: 1.05; }
.hero-panel .hero-sub { grid-area: sub; margin: 0; }
.hero-panel .hero-proof { grid-area: proof; margin: 18px 0 0; }
/* Valoración y presupuesto, cada uno en su línea (al lado del móvil no caben juntos) */
.hero-proof-item { display: block; }
.hero-proof-sep { display: none; }
.hero-panel .hero-ctas  { grid-area: ctas; margin-top: 22px; flex-wrap: nowrap; gap: 10px; }
/* Botones uno al lado del otro y del mismo ancho */
.hero-panel .hero-ctas .btn { flex: 1; max-width: 230px; display: inline-flex; align-items: center; justify-content: center; padding-top: 11px; padding-bottom: 11px; }
.hero-panel .hero-incluye { grid-area: incl; }
.hero-panel .phone-mockup { grid-area: phone; width: 215px; margin: 0; align-self: center; }
.phone-mockup {
  position: relative;
  width: 128px;
  aspect-ratio: 394 / 783;
  flex-shrink: 0;
}
/* Pantalla negra detrás del vídeo, por si el clip siguiente aún no ha cargado */
.phone-mockup::before {
  content: '';
  position: absolute;
  left: 7.1%;
  top: 3.1%;
  width: 86.3%;
  height: 94%;
  border-radius: 10.5% / 5%;
  background: #000;
}
.phone-mockup-video {
  position: absolute;
  left: 7.1%;
  top: 3.1%;
  width: 86.3%;
  height: 94%;
  object-fit: cover;
  border-radius: 10.5% / 5%;
  display: block;
  background: #000;
  opacity: 0;
  z-index: 2;
  transition: opacity 0.8s ease;
}
.phone-mockup-video--on { opacity: 1; z-index: 1; transition: none; }
.phone-mockup-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
  display: block;
  /* La sombra va en el marco (imagen fija) y no en todo el móvil: si envolvía
     también al vídeo, cada fundido la recalculaba y Chrome pintaba una línea
     oscura en el formulario (backdrop-filter) de al lado */
  filter: drop-shadow(0 12px 24px rgba(0,0,0,0.45));
}
.hero-title {
  font-family: 'Anton', sans-serif;
  font-weight: 400;
  font-size: 2.9rem;
  line-height: 1.1;
  margin: 0 0 14px;
}
.hero-sub {
  display: block;
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 1.1rem;
  line-height: 1.4;
  margin-top: 12px;
}
.hero-ctas { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.hero-wa { background: #25d366; color: #fff; border: none; }
.hero-wa:hover { background: #1ebe5b; color: #fff; }
.textAnimation {
  background: linear-gradient(90deg, #60a5fa 0%, #93c5fd 50%, #60a5fa 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* â”€â”€ FORMULARIO â”€â”€ */
.formulario {
  /* Misma altura que el panel de la izquierda; el contenido, centrado */
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: rgba(10, 16, 30, 0.62);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transform: translateZ(0); /* capa propia: evita artefactos al repintar el vídeo */
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: var(--r-md);
  padding: 28px 24px 20px;
}
.fh { text-align: center; margin-bottom: 22px; }
.fh-badge {
  display: inline-flex;
  align-items: center;
  background: rgba(37,99,235,0.18);
  border: 1px solid rgba(96,165,250,0.3);
  color: #93c5fd;
  font-family: 'Raleway', sans-serif;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 12px;
}
.fh-title { font-family: 'Anton', sans-serif; color: #fff; font-size: 1.5rem; line-height: 1.2; margin: 0 0 6px; }
.fh-accent { background: linear-gradient(90deg, #60a5fa, #93c5fd); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

.ff { display: flex; gap: 10px; margin-bottom: 13px; }
/* Formulario estrecho (1/3 del ancho): nombre y teléfono uno bajo otro */
.ff-row { display: grid; grid-template-columns: 1fr; gap: 0; }
.ff-icon {
  width: 34px; min-width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(37,99,235,0.12);
  border: 1px solid rgba(96,165,250,0.18);
  border-radius: 8px;
  color: #60a5fa;
  font-size: 0.8rem;
  margin-top: 20px;
  flex-shrink: 0;
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}
.ff-icon--top { align-self: flex-start; margin-top: 20px; }
.ff:focus-within .ff-icon { background: rgba(37,99,235,0.28); border-color: rgba(96,165,250,0.5); color: #93c5fd; }
.ff--ok .ff-icon { border-color: rgba(52,211,153,0.4); color: #34d399; background: rgba(52,211,153,0.08); }
.ff--err .ff-icon { border-color: rgba(239,68,68,0.4); color: #f87171; background: rgba(239,68,68,0.08); }

.ff-body { flex: 1; min-width: 0; }
.ff-body label {
  display: block; font-family: 'Raleway', sans-serif; font-weight: 700;
  font-size: 0.68rem; color: rgba(255,255,255,0.45);
  text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 5px;
}
.ff-body input, .ff-body textarea {
  width: 100%; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1); border-radius: 8px;
  padding: 8px 11px; color: #fff;
  font-family: 'Raleway', sans-serif; font-size: 0.86rem;
  outline: none; transition: border-color 0.2s, background 0.2s, box-shadow 0.2s; resize: none;
}
.ff-body input::placeholder, .ff-body textarea::placeholder { color: rgba(255,255,255,0.22); }
.ff-body input:focus, .ff-body textarea:focus {
  border-color: rgba(96,165,250,0.55); background: rgba(255,255,255,0.08);
  box-shadow: 0 0 0 3px rgba(37,99,235,0.15);
}
.ff--ok .ff-body input, .ff--ok .ff-body textarea { border-color: rgba(52,211,153,0.45); }
.ff--err .ff-body input, .ff--err .ff-body textarea { border-color: rgba(239,68,68,0.5); box-shadow: 0 0 0 3px rgba(239,68,68,0.1); }

.ff-msg { display: block; font-family: 'Raleway', sans-serif; font-size: 0.7rem; font-weight: 600; margin-top: 3px; color: #f87171; }
.ff-msg--ok { color: #34d399; }
.ff-add-email {
  display: block;
  background: none; border: none; padding: 0;
  margin: -4px 0 12px 44px;
  color: #93c5fd;
  font-family: 'Raleway', sans-serif; font-size: 0.75rem; font-weight: 600;
  cursor: pointer;
}
.ff-add-email:hover { text-decoration: underline; }

.f-success {
  background: rgba(52,211,153,0.1); border: 1px solid rgba(52,211,153,0.3);
  border-radius: 9px; color: #6ee7b7; font-family: 'Raleway', sans-serif;
  font-size: 0.82rem; font-weight: 600; padding: 10px 14px; margin-bottom: 12px; text-align: center;
}
.ff-error {
  background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.35);
  border-radius: 9px; color: #f87171; font-family: 'Raleway', sans-serif;
  font-size: 0.82rem; font-weight: 600; padding: 10px 14px; margin-bottom: 12px; text-align: center;
}
.f-submit {
  width: 100%; background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #fff; font-family: 'Raleway', sans-serif; font-weight: 700; font-size: 0.93rem;
  padding: 13px 20px; border: none; border-radius: 11px; cursor: pointer;
  position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  margin-bottom: 14px; transition: transform 0.2s, box-shadow 0.2s;
}
.f-submit:not(:disabled):hover { transform: translateY(-2px); box-shadow: 0 8px 26px rgba(37,99,235,0.45); }
.f-submit:disabled { opacity: 0.45; cursor: not-allowed; }
.f-submit::after {
  content: ''; position: absolute; top: -50%; left: -70%;
  width: 45%; height: 200%;
  background: rgba(255,255,255,0.15); transform: skewX(-20deg); transition: left 0.55s ease;
}
.f-submit:not(:disabled):hover::after { left: 130%; }
.f-submit-loading { display: flex; align-items: center; gap: 8px; }
.f-spinner {
  width: 14px; height: 14px; border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; display: inline-block;
}
.f-trust {
  display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;
  color: rgba(255,255,255,0.28); font-family: 'Raleway', sans-serif;
  font-size: 0.68rem; font-weight: 600;
}


/* â”€â”€ FORMULARIO MODO CLARO â”€â”€ */

/* ── PANEL DEL HERO MODO CLARO (a juego con el formulario) ── */
/* Modo claro: sin fondo, las tarjetas quedan sobre el fondo de la página
   (!important por bg-body-tertiary de Bootstrap) */
:root:not([data-theme="dark"]) .principal {
  background: transparent !important;
  border: none;
  /* Sin caja, las tarjetas se alinean con los bordes de las secciones
     (20px / 10px en móvil), descontando el gutter de las columnas */
  margin-left: calc(20px - var(--bs-gutter-x, 1.5rem) * .5) !important;
  margin-right: calc(20px - var(--bs-gutter-x, 1.5rem) * .5) !important;
}
/* Mismo hueco bajo las cifras que entre secciones */
:root:not([data-theme="dark"]) .hero-stats { padding-bottom: 12px; }
@media (max-width: 768px) {
  :root:not([data-theme="dark"]) .principal {
    margin-left: calc(10px - var(--bs-gutter-x, 1.5rem) * .5) !important;
    margin-right: calc(10px - var(--bs-gutter-x, 1.5rem) * .5) !important;
  }
}
/* Columnas apiladas (hasta 992px): 24px entre tarjetas, como en escritorio */
@media (max-width: 991.98px) {
  .principal > .py-4 + .py-4 { padding-top: 0 !important; }
}
:root:not([data-theme="dark"]) .hero-panel {
  background: rgba(255, 255, 255, 0.94);
  border-color: #dbe5f7;
  box-shadow: 0 10px 30px rgba(30,64,175,0.08);
}
:root:not([data-theme="dark"]) .prof { color: #1e293b; }
:root:not([data-theme="dark"]) .hero-eyebrow { color: #2563eb; }
/* Móvil: la línea pequeña cabe entera; si no, se reparte en dos líneas iguales */
.hero-eyebrow { text-wrap: balance; }
@media (max-width: 575.98px) {
  .hero-eyebrow { font-size: clamp(0.62rem, 3.05vw, 0.8rem); letter-spacing: 0.04em; }
}
:root:not([data-theme="dark"]) .hero-panel .textAnimation {
  background: linear-gradient(90deg, #2563eb 0%, #3b82f6 50%, #2563eb 100%);
  background-clip: text;
  -webkit-background-clip: text;
}
:root:not([data-theme="dark"]) .hero-proof { color: #475569; text-shadow: none; }
:root:not([data-theme="dark"]) .hero-proof strong { color: #1e293b; }
/* El botón blanco de llamar se perdería sobre el panel blanco */
:root:not([data-theme="dark"]) .hero-ctas .btn-light { background: #1e293b; border-color: #1e293b; color: #fff; }
:root:not([data-theme="dark"]) .hero-ctas .btn-light:hover { background: #0f172a; color: #fff; }
:root:not([data-theme="dark"]) .formulario {
  background: rgba(255, 255, 255, 0.94);
  border-color: #dbe5f7;
  box-shadow: 0 10px 30px rgba(30,64,175,0.08);
}
:root:not([data-theme="dark"]) .fh-title { color: #1e293b; }
:root:not([data-theme="dark"]) .fh-accent { background-image: linear-gradient(90deg, #2563eb, #3b82f6); }
:root:not([data-theme="dark"]) .ff-icon {
  background: rgba(37,99,235,0.08);
  border-color: rgba(37,99,235,0.2);
  color: #2563eb;
}
:root:not([data-theme="dark"]) .ff:focus-within .ff-icon {
  background: rgba(37,99,235,0.15);
  border-color: rgba(37,99,235,0.45);
  color: #1d4ed8;
}
:root:not([data-theme="dark"]) .ff-body label { color: rgba(0,0,0,0.45); }
:root:not([data-theme="dark"]) .ff-body input,
:root:not([data-theme="dark"]) .ff-body textarea {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #1e293b;
}
:root:not([data-theme="dark"]) .ff-body input::placeholder,
:root:not([data-theme="dark"]) .ff-body textarea::placeholder { color: #94a3b8; }
:root:not([data-theme="dark"]) .ff-body input:focus,
:root:not([data-theme="dark"]) .ff-body textarea:focus {
  border-color: rgba(37,99,235,0.5);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
}
:root:not([data-theme="dark"]) .ff--ok .ff-body input,
:root:not([data-theme="dark"]) .ff--ok .ff-body textarea { border-color: rgba(16,185,129,0.5); }
:root:not([data-theme="dark"]) .ff--err .ff-body input,
:root:not([data-theme="dark"]) .ff--err .ff-body textarea { border-color: rgba(239,68,68,0.5); }
:root:not([data-theme="dark"]) .f-trust { color: rgba(0,0,0,0.35); }

/* â”€â”€ WHATSAPP FLOAT â”€â”€ */
.wa-widget {
  position: fixed; bottom: 28px; right: 28px;
  z-index: 999;
  display: flex; flex-direction: column; align-items: flex-end; gap: 14px;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.wa-widget--oculto { opacity: 0; transform: translateY(16px); pointer-events: none; }
.whatsapp-float {
  position: relative;
  width: 56px; height: 56px; background: #25D366; color: var(--white);
  border: none; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 1.75rem; box-shadow: 0 4px 16px rgba(37,211,102,0.45);
  transition: transform var(--t), box-shadow var(--t); text-decoration: none; cursor: pointer;
  flex-shrink: 0;
}
.whatsapp-float:hover { transform: scale(1.12); box-shadow: 0 6px 24px rgba(37,211,102,0.6); color: var(--white); }
.whatsapp-float svg { pointer-events: none; }

.whatsapp-float.wa-pulse::before {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2px solid #25D366;
  animation: wa-pulse-ring 2s ease-out infinite;
}
@keyframes wa-pulse-ring {
  0%   { transform: scale(0.9); opacity: 0.8; }
  100% { transform: scale(1.6); opacity: 0; }
}

.wa-hint {
  position: relative;
  background: var(--white);
  color: var(--text);
  font-family: 'Raleway', sans-serif;
  font-size: 0.83rem;
  font-weight: 600;
  line-height: 1.4;
  padding: 12px 16px;
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.18);
  max-width: 200px;
  cursor: pointer;
}
.wa-hint::after {
  content: '';
  position: absolute;
  bottom: -6px; right: 22px;
  width: 12px; height: 12px;
  background: var(--white);
  transform: rotate(45deg);
}
.wa-hint-pop-enter-active, .wa-hint-pop-leave-active { transition: opacity 0.25s, transform 0.25s; }
.wa-hint-pop-enter-from, .wa-hint-pop-leave-to { opacity: 0; transform: translateY(10px); }

.wa-menu {
  background: var(--white);
  border-radius: 16px;
  box-shadow: 0 10px 36px rgba(0,0,0,0.18);
  padding: 14px;
  width: 250px;
  display: flex; flex-direction: column; gap: 6px;
}
.wa-menu-title {
  font-family: 'Raleway', sans-serif;
  font-size: 0.78rem; font-weight: 700; color: var(--text-muted);
  padding: 0 6px 8px; border-bottom: 1px solid var(--border); margin-bottom: 4px;
}
.wa-menu-item {
  display: flex; align-items: center; gap: 10px;
  font-family: 'Raleway', sans-serif; font-size: 0.85rem; font-weight: 600;
  color: var(--text); text-decoration: none;
  padding: 9px 8px; border-radius: 9px;
  transition: background 0.2s, color 0.2s;
}
.wa-menu-item svg { color: #25D366; font-size: 0.95rem; flex-shrink: 0; }
.wa-menu-item:hover { background: #f0fdf4; color: #166534; }

.wa-pop-enter-active, .wa-pop-leave-active { transition: opacity 0.18s, transform 0.18s; }
.wa-pop-enter-from, .wa-pop-leave-to { opacity: 0; transform: translateY(8px) scale(0.96); }

/* â”€â”€ KEYFRAMES â”€â”€ */
@keyframes spin { to { transform: rotate(360deg); } }

/* â”€â”€ RESPONSIVE â”€â”€ */
/* Tableta: el panel va a todo el ancho (formulario debajo), mismo diseño que
   escritorio con el móvil algo menor */
@media (min-width: 769px) and (max-width: 991.98px) {
  .hero-panel { column-gap: 32px; padding: 28px 32px; }
  .hero-panel .hero-title { font-size: 2.6rem; }
  .hero-panel .phone-mockup { width: 190px; }
}
/* Portátil pequeño: el panel comparte fila con el formulario; móvil menor y
   botones apilados para que el título quepa en 2 líneas y el teléfono no se parta */
@media (min-width: 992px) and (max-width: 1199.98px) {
  .hero-panel { column-gap: 24px; padding: 28px 24px; }
  .hero-panel .hero-title { font-size: 2.3rem; }
  .hero-panel .phone-mockup { width: 170px; }
  .hero-panel .hero-ctas { flex-direction: column; gap: 8px; }
  .hero-panel .hero-ctas .btn { max-width: none; width: 100%; }
}
@media (max-width: 768px) {
  .principal { min-height: 360px; border-radius: var(--r-md); }
  .hero-title { font-size: 2.1rem; padding-top: 14px; }
  /* Móvil: texto a la izquierda (todo el sitio que quede) y vídeo a la derecha
     con un ancho que se ajusta a la pantalla; botones debajo */
  .hero-panel {
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "title title"
      ".     phone"
      "sub   phone"
      "proof phone"
      "ctas  phone"
      ".     phone"
    "incl  incl";
    grid-template-rows: auto 1fr auto auto auto 1fr auto;
    column-gap: 16px;
    padding: 20px 16px;
  }
  /* Título en 2 líneas que ocupan el ancho del panel */
  .hero-panel .hero-title { font-size: 8.4vw; line-height: 1.05; padding-top: 0; margin-bottom: 14px; white-space: nowrap; }
  .br-movil { display: inline; }
  .hero-panel .hero-sub { font-size: 0.85rem; margin-top: 0; }
  .hero-panel .hero-proof { font-size: clamp(0.7rem, 3.3vw, 0.8rem); margin: 10px 0; }
  .hero-panel .hero-proof-item { white-space: nowrap; }
  .hero-panel .hero-proof-stars { letter-spacing: 0; }
  .hero-panel .phone-mockup { width: clamp(92px, 29vw, 150px); margin: 0; }
  /* Botones apilados en la columna del texto */
  .hero-panel .hero-ctas { flex-direction: column; gap: 8px; margin-top: 14px; }
  .hero-panel .hero-ctas .btn { flex: none; width: 100%; justify-content: center; display: inline-flex; align-items: center; white-space: nowrap; font-size: 0.9rem; padding: 9px 10px !important; }
}
/* Móvil grande y tableta pequeña: hay sitio para el diseño de escritorio a escala
   (título y texto a la izquierda, centrados en vertical, y el móvil a la derecha) */
@media (min-width: 576px) and (max-width: 768px) {
  .hero-panel {
    grid-template-areas:
      ".     phone"
      "title phone"
      "sub   phone"
      "proof phone"
      "ctas  phone"
      ".     phone"
    "incl  incl";
    grid-template-rows: 1fr auto auto auto auto 1fr auto;
    column-gap: 28px;
    padding: 28px;
  }
  .hero-panel .hero-title { font-size: clamp(2rem, 5.4vw, 2.6rem); white-space: normal; margin-bottom: 18px; }
  .hero-panel .hero-sub { font-size: 0.95rem; }
  .hero-panel .hero-proof { font-size: 0.85rem; margin: 14px 0 0; }
  .hero-panel .phone-mockup { width: clamp(150px, 26vw, 190px); }
  .hero-panel .hero-ctas { flex-direction: row; margin-top: 18px; }
  .hero-panel .hero-ctas .btn { flex: 1; width: auto; max-width: 230px; }
}
/* Móvil: el vídeo pasa a ser el protagonista, grande y centrado bajo el título,
   con el texto y los botones debajo; el bloque llena la primera pantalla */
@media (max-width: 575.98px) {
  .hero-panel {
    grid-template-columns: 1fr;
    grid-template-areas:
      "title"
      "phone"
      "sub"
      "proof"
      "ctas"
      "incl";
    grid-template-rows: auto auto auto auto auto auto;
    justify-items: center;
    text-align: center;
    padding: 20px 16px 22px;
  }
  .hero-panel .hero-title { margin-bottom: 16px; }
  /* Tan grande como quepa sin que los botones salgan de la primera pantalla */
  .hero-panel .phone-mockup { width: clamp(130px, min(52vw, calc((100svh - 430px) * 0.503)), 210px); margin: 0 auto 16px; justify-self: center; }
  .hero-panel .hero-sub { font-size: 0.9rem; text-align: justify; text-align-last: center; hyphens: auto; }
  .hero-panel .hero-proof { margin: 10px 0 0; }
  .hero-panel .hero-ctas { flex-direction: row; width: 100%; margin-top: 16px; }
  .hero-panel .hero-ctas .btn { flex: 1; width: auto; }
}
/* Columnas apiladas: las cifras van justo debajo del vídeo y el formulario después */
@media (max-width: 991.98px) {
  .principal > .hero-stats { order: 1; }
  .principal > .col-lg-4 { order: 2; padding-top: 12px !important; }
}
@media (max-width: 480px) {
  .ff-row { grid-template-columns: 1fr; }
  .formulario { padding: 22px 16px 16px; }
  .hero-ctas .btn {
    flex: 1;
    display: inline-flex; align-items: center; justify-content: center;
    white-space: nowrap;
    padding-left: 12px !important; padding-right: 12px !important;
  }
}
</style>
