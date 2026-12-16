<template>
  <!-- Versión compacta de "qué incluye mi limpieza", dentro de la portada bajo los botones -->
  <div class="inc">
    <p class="inc-label">{{ t.label }}</p>
    <ul class="inc-grid">
      <li v-for="p in t.puntos" :key="p.titulo" class="inc-item">
        <span class="inc-icono"><font-awesome-icon :icon="p.icon" /></span>
        <span class="inc-txt">
          <strong>{{ p.titulo }}</strong>
          <span>{{ p.texto }}</span>
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({ lang: { type: String, default: 'es' } });

const TEXTOS = {
  es: {
    label: 'Qué incluye mi limpieza',
    puntos: [
      { icon: ['fas', 'droplet'], titulo: 'Agua pura', texto: 'Sin marcas, hasta 10\u00a0m' },
      { icon: ['fas', 'arrow-up-from-water-pump'], titulo: 'Pértiga', texto: 'Hasta 4 plantas, sin andamios' },
      { icon: ['fas', 'table-cells'], titulo: 'Marcos y guías', texto: 'No solo el cristal' },
      { icon: ['fas', 'screwdriver-wrench'], titulo: 'Restos difíciles', texto: 'Obra, pintura y vinilos' },
      { icon: ['fas', 'house'], titulo: 'Con cuidado', texto: 'Todo recogido al terminar' },
      { icon: ['fas', 'shield-halved'], titulo: 'Seguro y factura', texto: 'Presupuesto cerrado' },
    ],
  },
  en: {
    label: 'What my cleaning includes',
    puntos: [
      { icon: ['fas', 'droplet'], titulo: 'Pure water', texto: 'No streaks, up to 10\u00a0m' },
      { icon: ['fas', 'arrow-up-from-water-pump'], titulo: 'Water-fed pole', texto: 'Up to 4 floors, no scaffolding' },
      { icon: ['fas', 'table-cells'], titulo: 'Frames and tracks', texto: 'Not just the glass' },
      { icon: ['fas', 'screwdriver-wrench'], titulo: 'Tough residue', texto: 'Building dust, paint, vinyl' },
      { icon: ['fas', 'house'], titulo: 'With care', texto: 'Everything tidy when I finish' },
      { icon: ['fas', 'shield-halved'], titulo: 'Insured and invoiced', texto: 'Fixed quote' },
    ],
  },
};
const t = computed(() => TEXTOS[props.lang] || TEXTOS.es);
</script>

<style scoped>
.inc {
  width: 100%;
  margin-top: 22px;
  padding-top: 18px;
  position: relative;
  text-align: left;
}
/* Línea separadora que se desvanece hacia las puntas */
.inc::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.22) 50%, transparent);
}
.inc-label {
  font-family: 'Raleway', sans-serif;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #93c5fd;
  margin: 0 0 10px;
}
.inc-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.inc-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  min-width: 0;
}
.inc-icono {
  flex: 0 0 30px;
  width: 30px; height: 30px;
  border-radius: 8px;
  /* Azul suave: acompaña sin quitar protagonismo a los botones */
  background: rgba(96, 165, 250, 0.16);
  color: #93c5fd;
  font-size: 0.8rem;
  display: flex; align-items: center; justify-content: center;
}
.inc-txt { display: flex; flex-direction: column; min-width: 0; font-family: 'Raleway', sans-serif; line-height: 1.25; }
.inc-txt strong { font-size: 0.82rem; font-weight: 800; color: #fff; }
.inc-txt span { font-size: 0.74rem; color: rgba(255, 255, 255, 0.7); }

/* Modo claro: panel blanco */
:root:not([data-theme="dark"]) .inc::before { background: linear-gradient(90deg, transparent, #cbd5e1 50%, transparent); }
:root:not([data-theme="dark"]) .inc-label { color: #2563eb; }
:root:not([data-theme="dark"]) .inc-item { background: #f5f8fd; border-color: #e2e8f0; }
:root:not([data-theme="dark"]) .inc-icono { background: #dbeafe; color: #2563eb; }
:root:not([data-theme="dark"]) .inc-txt strong { color: #1e293b; }
:root:not([data-theme="dark"]) .inc-txt span { color: #64748b; }

/* Portátil pequeño (panel estrecho junto al formulario) y móvil: 2 columnas */
@media (min-width: 992px) and (max-width: 1199.98px) {
  .inc-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .inc { margin-top: 18px; padding-top: 14px; }
  .inc-grid { grid-template-columns: repeat(2, 1fr); gap: 6px; }
  .inc-item { padding: 8px; gap: 8px; align-items: flex-start; }
  .inc-icono { flex-basis: 26px; width: 26px; height: 26px; font-size: 0.72rem; }
  .inc-txt strong { font-size: 0.78rem; }
  .inc-txt span { font-size: 0.7rem; }
}
@media (max-width: 575.98px) {
  .inc-label { text-align: center; }
}
</style>
