<template>
  <!-- Proceso en 3 pasos: qué pasa desde que el cliente escribe hasta que tiene los cristales limpios -->
  <section class="ct-wrap">
    <span class="sec-label">
      <font-awesome-icon :icon="['fas', 'route']" class="me-1" />{{ t.label }}
    </span>
    <div class="sec-head">
      <h2 class="sec-title">{{ t.title }} <span class="sec-accent">{{ t.accent }}</span></h2>
      <p class="sec-sub">{{ t.sub }}</p>
    </div>

    <ol class="ct-pasos">
      <li v-for="(p, i) in t.pasos" :key="p.titulo" class="ct-paso">
        <div class="ct-icono">
          <font-awesome-icon :icon="p.icon" />
          <span class="ct-num">{{ i + 1 }}</span>
        </div>
        <h3 class="ct-titulo">{{ p.titulo }}</h3>
        <p class="ct-texto">{{ p.texto }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({ lang: { type: String, default: 'es' } });

const TEXTOS = {
  es: {
    label: 'Cómo trabajo',
    title: 'Así de fácil,',
    accent: 'en 3 pasos',
    sub: 'Sin complicaciones: me cuentas qué necesitas y yo me encargo del resto.',
    pasos: [
      { icon: ['fas', 'comments'], titulo: 'Me cuentas qué necesitas', texto: 'Por WhatsApp, por teléfono o con el formulario. Si me mandas unas fotos de los cristales, mejor.' },
      { icon: ['fas', 'calendar-days'], titulo: 'Presupuesto y día acordado', texto: 'Te paso un presupuesto cerrado y gratis en menos de 24 h, y fijamos el día y la hora que te vengan bien.' },
      { icon: ['fas', 'hand-sparkles'], titulo: 'Cristales impecables', texto: 'Con seguro y factura. Si quieres, los mantenemos cada 15 días, cada mes o cuando lo necesites.' },
    ],
  },
  en: {
    label: 'How I work',
    title: 'As easy as',
    accent: '3 steps',
    sub: 'No hassle: tell me what you need and I take care of the rest.',
    pasos: [
      { icon: ['fas', 'comments'], titulo: 'Tell me what you need', texto: 'By WhatsApp, phone or the form. A few photos of the windows help a lot.' },
      { icon: ['fas', 'calendar-days'], titulo: 'Quote and an agreed day', texto: 'You get a fixed, free quote within 24 h, and we agree on the day and time that suit you.' },
      { icon: ['fas', 'hand-sparkles'], titulo: 'Spotless windows', texto: 'Insured and invoiced. If you like, we keep them clean every 15 days, every month or whenever you need.' },
    ],
  },
};
const t = computed(() => TEXTOS[props.lang] || TEXTOS.es);
</script>

<style scoped>
.ct-wrap {
  background: var(--white);
  margin: 12px 20px;
  padding: 40px 28px 36px;
  border-radius: var(--r-lg);
}
.ct-pasos {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  position: relative;
}
/* Línea que une los tres pasos por detrás de los iconos */
.ct-pasos::before {
  content: '';
  position: absolute;
  top: 36px;
  left: calc(100% / 6);
  right: calc(100% / 6);
  border-top: 2px dashed var(--blue-pale);
}
.ct-paso { text-align: center; position: relative; padding: 0 8px; }
.ct-icono {
  position: relative;
  width: 72px; height: 72px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #fff;
  font-size: 1.6rem;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 10px 24px rgba(37,99,235,0.3);
}
.ct-num {
  position: absolute;
  top: -4px; right: -4px;
  width: 26px; height: 26px;
  border-radius: 50%;
  background: #f97316;
  color: #fff;
  font-family: 'Anton', sans-serif;
  font-size: 0.9rem;
  display: flex; align-items: center; justify-content: center;
  border: 2px solid var(--white);
}
.ct-titulo {
  font-family: 'Raleway', sans-serif;
  font-weight: 800;
  font-size: 1.05rem;
  color: var(--text);
  margin: 0 0 8px;
}
.ct-texto {
  font-family: 'Raleway', sans-serif;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-muted);
  margin: 0 auto;
  max-width: 300px;
}

@media (max-width: 768px) {
  .ct-wrap { margin: 10px 10px; padding: 32px 16px 28px; }
  /* En vertical: icono a la izquierda y texto al lado, con la línea bajando */
  .ct-pasos { grid-template-columns: 1fr; gap: 20px; }
  .ct-pasos::before { top: 30px; bottom: 30px; left: 30px; right: auto; border-top: none; border-left: 2px dashed var(--blue-pale); }
  .ct-paso {
    text-align: left;
    display: grid;
    grid-template-columns: 60px 1fr;
    column-gap: 16px;
    padding: 0;
  }
  .ct-icono { width: 60px; height: 60px; font-size: 1.3rem; margin: 0; grid-row: span 2; }
  .ct-titulo { margin: 6px 0 4px; }
  .ct-texto { margin: 0; max-width: none; }
}
</style>
