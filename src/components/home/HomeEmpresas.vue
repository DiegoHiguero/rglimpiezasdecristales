<template>
  <!-- Banda oscura para clientes de empresa: foto real a un lado, y al otro
       los tipos de cliente (cada uno lleva a su página) y las garantías -->
  <section class="emp-wrap">
    <div class="emp-video">
      <img
        :src="fotoFachada"
        :alt="t.videoAlt"
        width="1500" height="2000"
        loading="lazy" decoding="async"
      />
      <span class="emp-video-tag">
        <font-awesome-icon :icon="['fas', 'camera']" class="me-1" />{{ t.videoTag }}
      </span>
    </div>

    <div class="emp-cuerpo">
      <span class="emp-label">
        <font-awesome-icon :icon="['fas', 'building']" class="me-1" />{{ t.label }}
      </span>
      <h2 class="emp-title">{{ t.title }} <span class="emp-accent">{{ t.accent }}</span></h2>
      <p class="emp-sub">{{ t.sub }}</p>

      <div class="emp-tipos">
        <router-link v-for="c in t.tipos" :key="c.to" :to="c.to" class="emp-tipo">
          <span class="emp-tipo-icono"><font-awesome-icon :icon="c.icon" /></span>
          <span class="emp-tipo-texto">
            <strong>{{ c.titulo }}</strong>
            <small>{{ c.texto }}</small>
          </span>
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="emp-tipo-flecha" />
        </router-link>
      </div>

      <ul class="emp-garantias">
        <li v-for="g in t.garantias" :key="g.texto">
          <font-awesome-icon :icon="g.icon" class="emp-garantia-icono" />{{ g.texto }}
        </li>
      </ul>

      <div class="emp-ctas">
        <a :href="t.wa" target="_blank" rel="noopener noreferrer" class="emp-btn emp-btn--wa">
          <font-awesome-icon :icon="['fab', 'whatsapp']" class="me-2" />{{ t.cta }}
        </a>
        <a href="tel:+34625950506" class="emp-btn emp-btn--tel">
          <font-awesome-icon :icon="['fas', 'phone']" class="me-2" />625 950 506
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import fotoFachada from '../../assets/img/20261006-pertiga-fachada.webp';

const props = defineProps({ lang: { type: String, default: 'es' } });

const TEXTOS = {
  es: {
    label: 'Para empresas',
    title: 'Cristales impecables',
    accent: 'para tu empresa',
    sub: 'Naves, oficinas, residencias y comunidades del sur de Madrid y de toda la Comunidad, con un calendario fijo y sin parar tu actividad.',
    tipos: [
      { to: '/limpieza-cristales-naves-industriales', icon: ['fas', 'warehouse'], titulo: 'Naves industriales', texto: 'Polígonos de Getafe, Leganés, Fuenlabrada…' },
      { to: '/limpieza-cristales-oficinas', icon: ['fas', 'building'], titulo: 'Oficinas y edificios', texto: 'Cristaleras, mamparas y fachadas' },
      { to: '/limpieza-cristales-residencias', icon: ['fas', 'house-medical'], titulo: 'Residencias y centros de día', texto: 'Sin alterar la rutina del centro' },
      { to: '/limpieza-cristales-comunidades', icon: ['fas', 'building-columns'], titulo: 'Comunidades de vecinos', texto: 'Factura a la comunidad' },
    ],
    garantias: [
      { icon: ['fas', 'calendar-days'], texto: 'Contrato de mantenimiento' },
      { icon: ['fas', 'file-invoice'], texto: 'Factura a nombre de la empresa' },
      { icon: ['fas', 'shield-halved'], texto: 'Seguro de responsabilidad civil' },
      { icon: ['fas', 'clock'], texto: 'El día y la hora que acordemos' },
    ],
    cta: 'Presupuesto para empresa',
    wa: 'https://wa.me/34625950506?text=Hola%2C%20quiero%20un%20presupuesto%20de%20limpieza%20de%20cristales%20para%20mi%20empresa',
    videoTag: 'Trabajo real · Oct 2026',
    videoAlt: 'Limpieza con pértiga de la fachada de cristal de un edificio',
  },
  en: {
    label: 'For businesses',
    title: 'Spotless glass',
    accent: 'for your business',
    sub: 'Industrial units, offices, care homes and residential communities in southern Madrid and across the region, on a fixed schedule and without stopping your work.',
    tipos: [
      { to: '/limpieza-cristales-naves-industriales', icon: ['fas', 'warehouse'], titulo: 'Industrial units', texto: 'Industrial estates in Getafe, Leganés, Fuenlabrada…' },
      { to: '/limpieza-cristales-oficinas', icon: ['fas', 'building'], titulo: 'Offices and buildings', texto: 'Glass walls, partitions and façades' },
      { to: '/limpieza-cristales-residencias', icon: ['fas', 'house-medical'], titulo: 'Care homes and day centres', texto: 'Without disrupting the residents' },
      { to: '/limpieza-cristales-comunidades', icon: ['fas', 'building-columns'], titulo: 'Residential communities', texto: 'Invoiced to the community' },
    ],
    garantias: [
      { icon: ['fas', 'calendar-days'], texto: 'Maintenance contract' },
      { icon: ['fas', 'file-invoice'], texto: 'Invoice in your company’s name' },
      { icon: ['fas', 'shield-halved'], texto: 'Liability insurance' },
      { icon: ['fas', 'clock'], texto: 'The day and time we agree' },
    ],
    cta: 'Business quote',
    wa: 'https://wa.me/34625950506?text=Hi%2C%20I%20would%20like%20a%20window%20cleaning%20quote%20for%20my%20business',
    videoTag: 'Real job · Oct 2026',
    videoAlt: 'Cleaning a building’s glass façade with a water-fed pole',
  },
};
const t = computed(() => TEXTOS[props.lang] || TEXTOS.es);
</script>

<style scoped>
.emp-wrap {
  margin: 12px 20px;
  padding: 40px;
  border-radius: var(--r-lg);
  background:
    radial-gradient(circle at 100% 0%, rgba(37,99,235,0.35), transparent 45%),
    linear-gradient(135deg, #0f1729 0%, #1a2744 100%);
  color: #fff;
  display: grid;
  grid-template-columns: minmax(220px, 300px) 1fr;
  gap: 40px;
  align-items: center;
}

.emp-video {
  position: relative;
  aspect-ratio: 9 / 16;
  border-radius: 20px;
  overflow: hidden;
  background: #000;
  box-shadow: 0 20px 50px rgba(0,0,0,0.45);
  border: 3px solid rgba(255,255,255,0.12);
}
.emp-video img { width: 100%; height: 100%; object-fit: cover; display: block; }
.emp-video-tag {
  position: absolute;
  left: 12px; bottom: 12px;
  font-family: 'Raleway', sans-serif;
  font-size: 0.75rem;
  font-weight: 700;
  color: #fff;
  background: rgba(15,23,41,0.7);
  backdrop-filter: blur(6px);
  padding: 5px 10px;
  border-radius: 20px;
}

.emp-label {
  display: inline-flex;
  align-items: center;
  font-family: 'Raleway', sans-serif;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #93c5fd;
  background: rgba(96,165,250,0.15);
  padding: 5px 14px;
  border-radius: 20px;
  margin-bottom: 14px;
}
.emp-title {
  font-family: 'Anton', sans-serif;
  font-size: 2.4rem;
  line-height: 1.1;
  color: #fff;
  margin: 0 0 10px;
}
.emp-accent { color: #60a5fa; }
.emp-sub {
  font-family: 'Raleway', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: rgba(255,255,255,0.75);
  margin: 0 0 24px;
  max-width: 620px;
}

.emp-tipos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 22px;
}
.emp-tipo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  text-decoration: none;
  transition: background var(--t), border-color var(--t), transform var(--t);
}
.emp-tipo:hover { background: rgba(255,255,255,0.11); border-color: rgba(96,165,250,0.5); transform: translateY(-2px); color: #fff; }
.emp-tipo-icono {
  width: 42px; height: 42px;
  flex-shrink: 0;
  border-radius: 12px;
  background: #2563eb;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.05rem;
}
.emp-tipo-texto { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.emp-tipo-texto strong { font-family: 'Raleway', sans-serif; font-size: 0.92rem; font-weight: 800; }
.emp-tipo-texto small { font-family: 'Raleway', sans-serif; font-size: 0.78rem; color: rgba(255,255,255,0.65); }
.emp-tipo-flecha { color: #60a5fa; font-size: 0.8rem; flex-shrink: 0; }

.emp-garantias {
  list-style: none;
  padding: 0;
  margin: 0 0 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
}
.emp-garantias li {
  font-family: 'Raleway', sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(255,255,255,0.85);
  display: flex;
  align-items: center;
}
.emp-garantia-icono { color: #60a5fa; margin-right: 8px; }

.emp-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
.emp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Raleway', sans-serif;
  font-weight: 800;
  font-size: 0.92rem;
  padding: 12px 22px;
  border-radius: 12px;
  text-decoration: none;
  transition: transform var(--t), box-shadow var(--t), background var(--t);
}
.emp-btn--wa { background: #25D366; color: #fff; }
.emp-btn--wa:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 8px 22px rgba(37,211,102,0.4); }
.emp-btn--tel { background: #fff; color: #1d4ed8; }
.emp-btn--tel:hover { color: #1e40af; transform: translateY(-2px); box-shadow: 0 8px 22px rgba(0,0,0,0.25); }

@media (max-width: 991.98px) {
  .emp-wrap { grid-template-columns: minmax(180px, 240px) 1fr; gap: 28px; padding: 32px; }
  .emp-tipos { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .emp-wrap { margin: 10px 10px; padding: 32px 16px 24px; grid-template-columns: 1fr; gap: 24px; }
  /* En el móvil el texto va primero y el vídeo debajo, más pequeño */
  .emp-video { order: 2; width: min(62vw, 260px); margin: 0 auto; }
  .emp-cuerpo { text-align: center; }
  .emp-title { font-size: 1.9rem; }
  .emp-sub { margin-left: auto; margin-right: auto; }
  .emp-tipo { text-align: left; }
  .emp-garantias { justify-content: center; gap: 8px 16px; }
  .emp-ctas { justify-content: center; }
  .emp-btn { flex: 1 1 100%; }
}
</style>
