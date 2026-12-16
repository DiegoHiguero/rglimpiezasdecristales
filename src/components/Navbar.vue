<template>
  <nav class="navbar navbar-expand-lg" :class="{ scrolled: isScrolled }" id="scrollspyHeading1">
    <div class="nav-inner">

      <router-link class="navbar-brand" to="/">
        <!-- Logo a color en modo claro y blanco en modo oscuro -->
        <img class="logo logo--claro" src="../assets/img/ROYAL_CLEAN_2025_COLOR.png" alt="Royall Clean logo" />
        <img class="logo logo--oscuro" src="../assets/img/ROYAL_CLEAN_2025_BLANCO.png" alt="" aria-hidden="true" />
      </router-link>

      <!-- Solo en móvil: idioma y modo oscuro a mano, al lado de la hamburguesa -->
      <div class="nav-movil">
        <button class="icon-btn theme-toggle nav-movil-btn" @click="toggleTheme"
          :title="isDark ? 'Modo claro' : 'Modo oscuro'" :aria-label="isDark ? 'Modo claro' : 'Modo oscuro'">
          <font-awesome-icon :icon="['fas', isDark ? 'sun' : 'moon']" />
        </button>
        <router-link to="/en" class="icon-btn nav-movil-btn" title="English">EN</router-link>
      </div>

      <button class="toggler" :class="{ open: menuOpen }" type="button"
        data-bs-toggle="collapse" data-bs-target="#navMenu"
        aria-controls="navMenu" :aria-expanded="menuOpen" aria-label="Abrir menú"
        @click="menuOpen = !menuOpen">
        <span class="bar bar-1"></span>
        <span class="bar bar-2"></span>
        <span class="bar bar-3"></span>
      </button>

      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav mx-auto">
          <li class="nav-item"><a class="nl" href="#" @click.prevent="scrollToSection('servicios')">Servicios</a></li>
          <li class="nav-item"><a class="nl" href="#" @click.prevent="scrollToSection('trabajos-realizados')">Trabajos realizados</a></li>
          <li class="nav-item"><a class="nl" href="#" @click.prevent="scrollToSection('texto-principal')">Sobre mí</a></li>
          <li class="nav-item"><a class="nl" href="#" @click.prevent="scrollToSection('precios')">Precios</a></li>
          <li class="nav-item"><router-link class="nl" to="/blog" @click="closeNavbar">Blog</router-link></li>
          <li class="nav-item"><router-link class="nl" to="/contacto" @click="closeNavbar">Contacto</router-link></li>
        </ul>

        <div class="nav-right">
          <button class="icon-btn theme-toggle solo-escritorio" @click="toggleTheme" :title="isDark ? 'Modo claro' : 'Modo oscuro'">
            <font-awesome-icon :icon="['fas', isDark ? 'sun' : 'moon']" />
          </button>

          <template v-if="userStore.userData?.email">
            <router-link v-if="isAdmin(userStore.userData.email)"
              to="/Register" class="icon-btn" title="Registro" @click="closeNavbar">
              <font-awesome-icon :icon="['fas', 'address-card']" />
            </router-link>
            <router-link v-if="isAdmin(userStore.userData.email)"
              to="/misClientes" class="icon-btn" title="Mis Clientes" @click="closeNavbar">
              <font-awesome-icon :icon="['fas', 'rectangle-list']" />
            </router-link>
            <router-link to="/admin/mensajes" class="icon-btn msg-btn" title="Mensajes" @click="closeNavbar">
              <font-awesome-icon :icon="['fas', 'file-invoice']" />
              <span v-if="userStore.unreadMessagesCount > 0" class="msg-dot">
                {{ userStore.unreadMessagesCount }}
              </span>
            </router-link>
            <button class="icon-btn" title="Cerrar sesión" @click="userStore.logOutUser">
              <font-awesome-icon :icon="['fas', 'right-from-bracket']" />
            </button>
          </template>

          <span class="nav-divider"></span>

          <router-link to="/en" class="icon-btn solo-escritorio" title="English" @click="closeNavbar">
            EN
          </router-link>

          <router-link to="/contacto" class="cta-btn" @click="closeNavbar">
            Presupuesto gratis
          </router-link>
        </div>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useUserStore } from '../stores/user';

const userStore = useUserStore();
const router = useRouter();
const route = useRoute();
const isScrolled = ref(false);
const menuOpen = ref(false);

const isDark = ref(false);

const applyTheme = (dark) => {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  localStorage.setItem('rc-theme', dark ? 'dark' : 'light');
};

const toggleTheme = () => {
  isDark.value = !isDark.value;
  applyTheme(isDark.value);
};

const isAdmin = (email) =>
  email === 'roys.abreu@gmail.com';

const closeNavbar = () => {
  const menu = document.getElementById('navMenu');
  if (menu?.classList.contains('show')) {
    menuOpen.value = false;
    document.querySelector('.toggler')?.click();
  }
};

const scrollToSection = (id) => {
  closeNavbar();
  if (route.path === '/') {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  } else {
    router.push(`/#${id}`);
  }
};

const handleScroll = () => { isScrolled.value = window.scrollY > 10; };

const handleOutsideClick = (e) => {
  if (!menuOpen.value) return;
  const nav = document.getElementById('scrollspyHeading1');
  if (nav && !nav.contains(e.target)) {
    closeNavbar();
  }
};

onMounted(() => {
  const saved = localStorage.getItem('rc-theme');
  isDark.value = saved === 'dark';
  applyTheme(isDark.value);

  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('click', handleOutsideClick);
  if (userStore.userData && isAdmin(userStore.userData.email)) {
    userStore.startUnreadMessagesListener();
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  document.removeEventListener('click', handleOutsideClick);
  userStore.stopUnreadMessagesListener();
});
</script>

<style scoped>
/* ── BASE ── */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  background:
    radial-gradient(ellipse 60% 100% at 20% 0%, rgba(96, 165, 250, 0.16) 0%, transparent 65%),
    linear-gradient(180deg, rgba(17, 25, 44, 0.94) 0%, rgba(13, 19, 34, 0.88) 100%);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.04) inset;
  transition: border-color 0.3s, box-shadow 0.3s, background 0.3s;
  padding: 0;
}
.navbar.scrolled {
  border-bottom-color: rgba(255, 255, 255, 0.09);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.05) inset, 0 12px 32px -8px rgba(0, 0, 0, 0.5);
}

/* ── INNER ── */
/* Mismo ancho que .padre (el contenedor del contenido de la home), para
   que el logo y el CTA queden alineados con el borde del contenido. */
.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 16px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  gap: 24px;
}

/* ── LOGO ── */
.navbar-brand { margin-right: 24px; }
.logo {
  height: 60px;
  width: auto;
  display: block;
  transition: transform 0.25s;
}
.logo:hover { transform: scale(1.04); }

/* ── HAMBURGER ── */
.toggler {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  background: transparent;
  border: 1.5px solid transparent;
  padding: 8px;
  margin-left: auto;
  cursor: pointer;
  border-radius: 8px;
  transition: background 0.2s, border-color 0.2s, transform 0.15s;
}
.toggler:hover {
  background: rgba(96, 165, 250, 0.1);
  border-color: rgba(96, 165, 250, 0.3);
}
.toggler:active { transform: scale(0.92); }
.toggler:focus { outline: none; box-shadow: none; }

.bar {
  display: block;
  width: 22px;
  height: 2px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 2px;
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              opacity 0.3s ease,
              background 0.2s;
}
.toggler:hover .bar { background: #60a5fa; }

/* Estado abierto → X */
.toggler.open .bar-1 { transform: translateY(7px) rotate(45deg); }
.toggler.open .bar-2 { opacity: 0; transform: scaleX(0); }
.toggler.open .bar-3 { transform: translateY(-7px) rotate(-45deg); }
.toggler.open { border-color: rgba(96, 165, 250, 0.4); background: rgba(96, 165, 250, 0.08); }
.toggler.open .bar { background: #60a5fa; }

/* ── NAV LINKS ── */
ul.navbar-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nl {
  position: relative;
  display: block;
  color: rgba(255, 255, 255, 0.65);
  font-family: 'Raleway', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.01em;
  padding: 9px 16px;
  border-radius: 8px;
  text-decoration: none;
  transition: color 0.2s, background 0.2s;
  white-space: nowrap;
}
.nl::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 0;
  height: 2px;
  border-radius: 2px;
  /* Puntas que se desvanecen, como el .nav-divider */
  background: linear-gradient(90deg, transparent 0%, #60a5fa 25%, #93c5fd 50%, #60a5fa 75%, transparent 100%);
  transform: translateX(-50%);
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.nl:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.07);
}
.nl:hover::after { width: calc(100% - 24px); }
.nl.router-link-exact-active {
  color: #fff;
}
.nl.router-link-exact-active::after { width: calc(100% - 24px); }

/* ── RIGHT ACTIONS ── */
.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

@media (min-width: 992px) {
  .nav-right { margin-left: auto; }
}

/* Rango bajo de escritorio: los enlaces + CTA no caben con el mismo
   aire que en pantallas grandes, así que se aprieta un poco. */
@media (min-width: 992px) and (max-width: 1260px) {
  .nav-inner { padding: 0 20px; }
  ul.navbar-nav { gap: 0; }
  .nl { padding: 9px 11px; }
}

.nav-divider {
  width: 1px;
  height: 24px;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.22), transparent);
  margin: 0 4px;
}

.cta-btn {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--blue) 0%, var(--blue-hover) 100%);
  color: #fff;
  font-family: 'Raleway', sans-serif;
  font-weight: 700;
  font-size: 0.8rem;
  padding: 7px 16px;
  border-radius: 20px;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(37, 99, 235, 0.3);
  transition: transform 0.2s, box-shadow 0.2s;
}
.cta-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, transparent 30%, rgba(255, 255, 255, 0.35) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}
.cta-btn:hover {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(37, 99, 235, 0.45);
}
.cta-btn:hover::before { transform: translateX(100%); }

.icon-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.55);
  background: transparent;
  border: none;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.88rem;
  transition: color 0.2s, background 0.2s, transform 0.2s;
  position: relative;
  padding: 0;
}
.icon-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-1px);
}

.theme-toggle { color: rgba(255,255,255,0.65); font-size: 0.9rem; }
.theme-toggle:hover { color: #fbbf24; background: rgba(251,191,36,0.1); }
/* Idioma y tema: en móvil van en la barra, en ordenador dentro del menú */
.nav-movil { display: none; }
@media (max-width: 991.98px) {
  .nav-movil { display: flex; align-items: center; gap: 2px; margin-left: auto; }
  .nav-movil-btn { width: 40px; height: 40px; font-size: 1rem; font-weight: 700; }
  .nav-movil + .toggler { margin-left: 0; }
  .nav-inner { gap: 6px; }
  .solo-escritorio { display: none; }
}



.msg-btn { position: relative; }
.msg-dot {
  position: absolute;
  top: 1px;
  right: 1px;
  background: #ef4444;
  color: #fff;
  font-size: 0.58rem;
  font-weight: 700;
  min-width: 15px;
  height: 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 3px;
  line-height: 1;
}

/* ── MOBILE ── */
@media (max-width: 991.98px) {
  .toggler { display: flex; }

  .navbar-collapse {
    position: absolute;
    top: 78px;
    right: 12px;
    left: auto;
    width: auto;
    min-width: 230px;
    background: rgba(10, 17, 34, 0.98);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 14px;
    box-shadow: 0 16px 48px rgba(0,0,0,0.55);
    padding: 10px 10px 12px;
  }

  ul.navbar-nav {
    flex-direction: column;
    align-items: stretch;
    gap: 1px;
    margin-bottom: 8px;
  }

  .nl {
    padding: 10px 14px;
    font-size: 0.9rem;
    border-radius: 8px;
    white-space: nowrap;
  }

  .nav-right {
    flex-wrap: wrap;
    gap: 6px;
    padding-top: 10px;
    border-top: 1px solid rgba(255, 255, 255, 0.07);
    margin-left: 0;
  }

  .nav-divider { display: none; }

  .cta-btn {
    flex: 1;
    text-align: center;
    padding: 9px 14px;
    font-size: 0.85rem;
    border-radius: 9px;
  }

  .icon-btn { width: 36px; height: 36px; font-size: 0.95rem; border-radius: 8px; }

  .nav-inner { padding: 0 16px; }
  .logo { height: 56px; }
}

@media (max-width: 400px) {
  .navbar-collapse {
    right: 8px;
    left: 8px;
    min-width: 0;
    width: auto;
  }
}

/* ── MODO CLARO: barra blanca translúcida con el mismo brillo azul ── */
.logo--oscuro { display: none; }
:root[data-theme="dark"] .logo--claro { display: none; }
:root[data-theme="dark"] .logo--oscuro { display: block; }

:root:not([data-theme="dark"]) .navbar {
  background:
    radial-gradient(ellipse 60% 100% at 20% 0%, rgba(37, 99, 235, 0.07) 0%, transparent 65%),
    rgba(255, 255, 255, 0.86);
  border-bottom-color: #e2e8f0;
  box-shadow: none;
}
:root:not([data-theme="dark"]) .navbar.scrolled {
  border-bottom-color: #dbe3ef;
  box-shadow: 0 10px 30px -12px rgba(15, 23, 41, 0.18);
}
:root:not([data-theme="dark"]) .nl { color: #475569; }
:root:not([data-theme="dark"]) .nl:hover { color: #1e293b; background: rgba(15, 23, 41, 0.05); }
:root:not([data-theme="dark"]) .nl.router-link-exact-active { color: #1e293b; }
:root:not([data-theme="dark"]) .nl::after {
  background: linear-gradient(90deg, transparent 0%, #2563eb 25%, #3b82f6 50%, #2563eb 75%, transparent 100%);
}
:root:not([data-theme="dark"]) .bar { background: #1e293b; }
:root:not([data-theme="dark"]) .toggler:hover .bar,
:root:not([data-theme="dark"]) .toggler.open .bar { background: #2563eb; }
:root:not([data-theme="dark"]) .nav-divider { background: linear-gradient(180deg, transparent, rgba(15, 23, 41, 0.18), transparent); }
:root:not([data-theme="dark"]) .icon-btn { color: #64748b; }
:root:not([data-theme="dark"]) .icon-btn:hover { color: #1e293b; background: rgba(15, 23, 41, 0.06); }
:root:not([data-theme="dark"]) .theme-toggle { color: #475569; }
:root:not([data-theme="dark"]) .theme-toggle:hover { color: #2563eb; background: rgba(37, 99, 235, 0.08); }

@media (max-width: 991.98px) {
  :root:not([data-theme="dark"]) .navbar-collapse {
    background: rgba(255, 255, 255, 0.98);
    border-color: #e2e8f0;
    box-shadow: 0 16px 40px rgba(15, 23, 41, 0.14);
  }
  :root:not([data-theme="dark"]) .nav-right { border-top-color: #e2e8f0; }
}
</style>
