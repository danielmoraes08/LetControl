/* ── CHART.JS CANVAS ── */
.sparkline-wrap {
  position: relative;
  width: 100%;
}

.sparkline-wrap canvas,
.hourly-wrap canvas,
.big-chart-card canvas,
.chart-card canvas {
  display: block;
  width: 100% !important;
}

/* ── LetControl Dashboard v6 — Premium Refresh ── */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');

/* ── TOKENS LIGHT ── */
:root {
  --blue: #1AACF0;
  --blue-dark: #0090d0;
  --blue-deep: #007DC4;
  --cyan: #00E5FF;
  --green: #10b981;
  --yellow: #f59e0b;
  --orange: #f97316;
  --red: #ef4444;
  /* Equivalentes em "r, g, b" — usados em rgba(var(--x-rgb), alpha) pra
     fundos/bordas/sombras tingidas acompanharem a cor no modo daltônico
     (rgba() não aceita uma cor hex via var() direto como único argumento). */
  --green-rgb: 16, 185, 129;
  --yellow-rgb: 245, 158, 11;
  --orange-rgb: 249, 115, 22;
  --red-rgb: 239, 68, 68;

  --bg: #eef6ff;
  --white: #ffffff;
  --surface: #e4f0fc;
  --border: #cce0f5;
  --border-hi: rgba(26, 172, 240, .4);

  --text: #0a1929;
  --text-2: #4d6e88;
  --text-3: #8aadc4;

  --sb-from: #1E9FE3;
  --sb-to: #127DC4;
  --sb-text: rgba(255, 255, 255, .88);
  --sb-hover: rgba(255, 255, 255, .13);
  --sb-active: rgba(255, 255, 255, .22);
  --sb-label: rgba(255, 255, 255, .45);
  --sb-border: rgba(255, 255, 255, .12);

  --sidebar-w: 252px;
  --nav-h: 64px;
  --r-full: 100px;
  --r-lg: 18px;
  --r-md: 13px;
  --r-sm: 9px;

  --shadow: 0 1px 2px rgba(10, 60, 130, .04), 0 4px 20px rgba(10, 60, 130, .07);
  --shadow-md: 0 2px 8px rgba(10, 60, 130, .08), 0 12px 40px rgba(10, 60, 130, .11);
  --shadow-lg: 0 4px 16px rgba(10, 60, 130, .1), 0 20px 60px rgba(10, 60, 130, .15);
  --shadow-blue: 0 4px 20px rgba(26, 172, 240, .35);

  --nav-bg: rgba(255, 255, 255, .92);
  --card-bg: #ffffff;
  --input-bg: #eef5fb;

  --transition: all .22s cubic-bezier(.16, 1, .3, 1);
}

/* ── DARK THEME ── */
[data-theme="dark"] {
  --bg: #060f18;
  --white: #0b1c2d;
  --surface: #091625;
  --border: rgba(26, 172, 240, .11);
  --border-hi: rgba(26, 172, 240, .4);

  --text: #d8eeff;
  --text-2: #5e8aaa;
  --text-3: #38607a;

  --sb-from: #07111c;
  --sb-to: #050e17;
  --sb-text: rgba(180, 215, 240, .78);
  --sb-hover: rgba(26, 172, 240, .1);
  --sb-active: rgba(26, 172, 240, .2);
  --sb-label: rgba(100, 155, 190, .35);
  --sb-border: rgba(26, 172, 240, .1);

  --nav-bg: rgba(6, 15, 24, .95);
  --card-bg: #0b1c2d;
  --input-bg: #091625;
  --shadow: 0 1px 3px rgba(0, 0, 0, .55), 0 4px 20px rgba(0, 0, 0, .4);
  --shadow-md: 0 2px 8px rgba(0, 0, 0, .45), 0 12px 40px rgba(0, 0, 0, .35);
  --shadow-lg: 0 4px 16px rgba(0, 0, 0, .5), 0 20px 60px rgba(0, 0, 0, .4);
  --shadow-blue: 0 4px 20px rgba(26, 172, 240, .2);
}

/* ── MODO DALTÔNICO ── */
/* Troca as 4 cores de status pela paleta Okabe-Ito (Color Universal
 * Design) — criada e validada especificamente pra ficar distinguível
 * sob os tipos mais comuns de daltonismo (protanopia, deuteranopia,
 * tritanopia). Funciona em cima de qualquer tema (claro ou escuro),
 * porque só sobrescreve as 4 variáveis de cor — todo o resto do site
 * (eco score, válvula, alertas, metas) já lê a partir delas.
 */
[data-colorblind="true"] {
  --green: #009E73;
  /* verde-azulado (estado bom/ok) */
  --yellow: #F0E442;
  /* amarelo (atenção leve) */
  --orange: #E69F00;
  /* laranja (alerta) */
  --red: #D55E00;
  /* vermelhão (crítico) */
  /* Equivalentes em r,g,b das cores acima — todo fundo/borda/sombra
     tingida (rgba(var(--x-rgb), alpha)) passa a acompanhar a cor nova
     automaticamente, não só o texto/ícone que lia var(--x) direto. */
  --green-rgb: 0, 158, 115;
  --yellow-rgb: 240, 228, 66;
  --orange-rgb: 230, 159, 0;
  --red-rgb: 213, 94, 0;
}

#colorblind-toggle-btn.active {
  border-color: var(--blue);
  color: var(--blue);
  background: rgba(26, 172, 240, .1);
}

[data-theme="dark"] #colorblind-toggle-btn.active {
  border-color: var(--cyan);
  color: var(--cyan);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'DM Sans', sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
  transition: background .3s, color .3s;
}

/* Subtle grid texture on body */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(26, 172, 240, .025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(26, 172, 240, .025) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  z-index: 0;
}

[data-theme="dark"] body::before {
  display: none;
}

::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--text-3);
}

/* ── LOADING ── */
#auth-loading {
  position: fixed;
  inset: 0;
  background: linear-gradient(135deg, #1599D8 0%, #1AACF0 50%, #00CFE8 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
}

/* Animated water waves */
#auth-loading::before,
#auth-loading::after {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(ellipse 80% 50% at 50% 50%, rgba(255, 255, 255, .07) 0%, transparent 70%);
  animation: water-drift 6s ease-in-out infinite;
}

#auth-loading::after {
  animation-delay: -3s;
  animation-direction: reverse;
}

@keyframes water-drift {

  0%,
  100% {
    transform: translate(-10%, -10%) rotate(0deg);
  }

  50% {
    transform: translate(10%, 10%) rotate(3deg);
  }
}

.loading-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  position: relative;
  z-index: 1;
}

/* Water drop animation */
.loading-drop {
  position: relative;
  width: 52px;
  height: 52px;
}

.loading-drop::before {
  content: '💧';
  font-size: 2.4rem;
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: drop-bounce 1.8s ease-in-out infinite;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, .2));
}

@keyframes drop-bounce {

  0%,
  100% {
    transform: translateY(0) scale(1);
  }

  50% {
    transform: translateY(-8px) scale(1.05);
  }
}

.loading-ring {
  width: 44px;
  height: 44px;
  border: 2.5px solid rgba(255, 255, 255, .2);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin .85s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-brand {
  font-family: 'Outfit', sans-serif;
  font-size: 1.2rem;
  font-weight: 900;
  color: #fff;
  letter-spacing: -.03em;
}

/* ── TOP NAV ── */
.dash-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  height: var(--nav-h);
  background: var(--nav-bg);
  backdrop-filter: blur(32px) saturate(200%);
  -webkit-backdrop-filter: blur(32px) saturate(200%);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 0 var(--border), 0 4px 32px rgba(10, 60, 130, .05);
  transition: background .3s, border-color .3s;
}

.dash-nav-inner {
  height: 100%;
  padding: 0 2.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.dash-logo {
  font-family: 'Outfit', sans-serif;
  font-size: 1.15rem;
  font-weight: 900;
  color: var(--blue);
  letter-spacing: -.04em;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: .5rem;
  flex-shrink: 0;
}

.dash-logo-img {
  height: 32px;
  width: auto;
  object-fit: contain;
}

/* ── HAMBURGER ── */
.hamburger-btn {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  place-items: center;
  cursor: pointer;
  transition: var(--transition);
  flex-shrink: 0;
}

.hamburger-btn:hover {
  border-color: var(--blue);
  color: var(--blue);
  background: rgba(26, 172, 240, .06);
}

/* ── SEARCH SHORTCUT HINT ── */
.search-shortcut {
  font-family: 'JetBrains Mono', monospace;
  font-size: .6rem;
  font-weight: 600;
  padding: .15rem .4rem;
  border-radius: 4px;
  background: var(--border);
  color: var(--text-3);
  border: 1px solid var(--border);
  line-height: 1;
  white-space: nowrap;
  pointer-events: none;
}

/* ── SIDEBAR OVERLAY ── */
.sidebar-overlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 99;
  background: rgba(4, 12, 22, .5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  opacity: 0;
  transition: opacity .3s;
}

.sidebar-overlay.active {
  display: block;
  opacity: 1;
}

.dash-logo-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 14px var(--cyan), 0 0 5px var(--cyan);
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {

  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }

  50% {
    opacity: .4;
    transform: scale(.8);
  }
}

.dash-nav-right {
  display: flex;
  align-items: center;
  gap: .75rem;
}

.theme-toggle {
  width: 36px;
  height: 36px;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: var(--transition);
}

.theme-toggle svg {
  width: 16px;
  height: 16px;
  transition: transform .4s cubic-bezier(.16, 1, .3, 1), opacity .2s;
}

.theme-toggle:hover {
  border-color: var(--blue);
  color: var(--blue);
  transform: scale(1.06);
  background: rgba(26, 172, 240, .06);
}

[data-theme="dark"] .theme-toggle:hover {
  color: var(--cyan);
  border-color: var(--cyan);
}

/* Botão "Atualizar" — gira o ícone enquanto o refresh forçado roda */
#refresh-data-btn.spinning svg {
  animation: refresh-spin .7s linear infinite;
}

#refresh-data-btn:disabled {
  opacity: .6;
  cursor: default;
}

@keyframes refresh-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.nav-search {
  display: flex;
  align-items: center;
  gap: .5rem;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: var(--r-full);
  padding: .38rem 1rem;
  transition: var(--transition);
}

.nav-search:focus-within {
  border-color: var(--blue);
  background: var(--white);
  box-shadow: 0 0 0 3px rgba(26, 172, 240, .1);
}

.nav-search input {
  border: none;
  background: transparent;
  outline: none;
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  color: var(--text);
  width: 180px;
  transition: width .25s ease;
}

.nav-search:focus-within input {
  width: 240px;
}

.nav-search input::placeholder {
  color: var(--text-3);
}

.nav-search svg {
  color: var(--text-3);
  flex-shrink: 0;
}

.realtime-badge {
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: .7rem;
  font-weight: 700;
  letter-spacing: .03em;
  color: var(--green);
  background: rgba(var(--green-rgb), .08);
  border: 1px solid rgba(var(--green-rgb), .22);
  border-radius: var(--r-full);
  padding: .3rem .9rem;
}

.rt-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green);
  animation: pulse-dot 1.5s ease-in-out infinite;
  box-shadow: 0 0 6px var(--green);
}

.dash-user {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .2rem .3rem;
  border-radius: var(--r-sm);
}

.user-avatar {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--blue), var(--cyan));
  display: grid;
  place-items: center;
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: .85rem;
  color: #fff;
  box-shadow: 0 2px 10px rgba(26, 172, 240, .35);
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: .82rem;
  font-weight: 600;
  color: var(--text);
  line-height: 1.2;
}

.user-email {
  font-size: .7rem;
  color: var(--text-3);
}

.btn-logout {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  padding: .32rem .85rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .75rem;
  font-weight: 600;
  color: var(--text-2);
  cursor: pointer;
  transition: var(--transition);
}

.btn-logout:hover {
  border-color: var(--red);
  color: var(--red);
  background: rgba(var(--red-rgb), .05);
}

/* ── LAYOUT ── */
#app {
  display: flex;
  min-height: 100vh;
  padding-top: var(--nav-h);
  position: relative;
  z-index: 1;
}

/* ── SIDEBAR ── */
.dash-sidebar {
  width: var(--sidebar-w);
  flex-shrink: 0;
  position: fixed;
  top: var(--nav-h);
  left: 0;
  bottom: 0;
  background: linear-gradient(170deg, var(--sb-from) 0%, var(--sb-to) 100%);
  border-right: 1px solid var(--sb-border);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  padding: 1.6rem 0 2rem;
  z-index: 100;
  transition: background .3s;
  box-shadow: 2px 0 24px rgba(10, 60, 130, .08);
}

/* Dot grid pattern removed */
.dash-sidebar::before {
  display: none;
}

/* Large glow orb top-right */
.dash-sidebar::after {
  content: '';
  position: absolute;
  top: -80px;
  right: -80px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, .08) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

.sidebar-section {
  margin-bottom: 1.8rem;
  position: relative;
  z-index: 1;
}

.sidebar-label {
  font-size: .6rem;
  font-weight: 700;
  letter-spacing: .13em;
  text-transform: uppercase;
  color: var(--sb-label);
  padding: 0 1.4rem;
  margin-bottom: .6rem;
  display: block;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .68rem 1.25rem;
  margin: 0 .7rem .06rem;
  border-radius: var(--r-md);
  font-size: .875rem;
  font-weight: 500;
  color: var(--sb-text);
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
  border: none;
  background: none;
  width: calc(100% - 1.4rem);
  text-align: left;
  position: relative;
}

.sidebar-link:hover {
  background: var(--sb-hover);
  color: #fff;
  transform: translateX(3px);
}

.sidebar-link.active {
  background: var(--sb-active);
  color: #fff;
  font-weight: 600;
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, .14),
    0 2px 12px rgba(0, 0, 0, .14),
    0 0 0 1px rgba(255, 255, 255, .04);
}

/* Active indicator pill */
.sidebar-link.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 65%;
  background: rgba(255, 255, 255, .75);
  border-radius: 0 3px 3px 0;
  box-shadow: 0 0 8px rgba(255, 255, 255, .4);
}

.sl-icon {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  opacity: .6;
  transition: opacity .2s, transform .2s;
}

.sidebar-link:hover .sl-icon,
.sidebar-link.active .sl-icon {
  opacity: 1;
  transform: scale(1.1);
}

.sl-badge {
  margin-left: auto;
  font-size: .62rem;
  font-weight: 700;
  background: var(--red);
  color: #fff;
  border-radius: 100px;
  padding: .1rem .45rem;
  min-width: 18px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(var(--red-rgb), .45);
}

/* ── SIDEBAR ADD BUTTON ── */
.sidebar-add-btn {
  display: flex;
  align-items: center;
  gap: .6rem;
  margin: .35rem .7rem;
  padding: .6rem 1.1rem;
  border-radius: var(--r-md);
  border: 1.5px dashed rgba(255, 255, 255, .22);
  background: rgba(255, 255, 255, .05);
  color: var(--sb-text);
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  width: calc(100% - 1.4rem);
  text-align: left;
}

.sidebar-add-btn:hover {
  background: rgba(255, 255, 255, .12);
  border-color: rgba(255, 255, 255, .35);
  color: #fff;
  transform: translateX(3px);
}

.sidebar-add-btn svg {
  opacity: .7;
  transition: opacity .2s, transform .2s;
}

.sidebar-add-btn:hover svg {
  opacity: 1;
  transform: scale(1.15) rotate(90deg);
}

.sidebar-device {
  margin: .2rem .7rem 1.4rem;
  background: rgba(0, 0, 0, .2);
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: var(--r-md);
  padding: 1rem 1.1rem;
  color: #fff;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(4px);
}

.sidebar-device::before {
  display: none;
}

.sd-label {
  font-size: .58rem;
  font-weight: 700;
  letter-spacing: .1em;
  text-transform: uppercase;
  opacity: .5;
  margin-bottom: .35rem;
}

.sd-name {
  font-family: 'Outfit', sans-serif;
  font-size: .92rem;
  font-weight: 700;
}

.sd-status {
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: .68rem;
  margin-top: .45rem;
  opacity: .8;
}

.sd-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cyan);
  animation: pulse-dot 1.5s ease-in-out infinite;
  box-shadow: 0 0 8px var(--cyan);
}

.sidebar-bottom {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, .08);
  position: relative;
  z-index: 1;
}

/* ── MAIN CONTENT ── */
.dash-content {
  flex: 1;
  margin-left: var(--sidebar-w);
  padding: 2.2rem 2.4rem;
  max-width: calc(100% - var(--sidebar-w));
}

.page {
  display: none;
}

.page.active {
  display: block;
  animation: fadeUp .32s cubic-bezier(.16, 1, .3, 1);
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(14px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.page-header {
  margin-bottom: 2rem;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-greeting {
  font-size: .78rem;
  font-weight: 600;
  color: var(--blue);
  margin-bottom: .25rem;
  letter-spacing: .02em;
  display: flex;
  align-items: center;
  gap: .4rem;
}

.page-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.85rem;
  font-weight: 900;
  letter-spacing: -.055em;
  color: var(--text);
  line-height: 1.1;
}

.page-sub {
  font-size: .85rem;
  color: var(--text-3);
  margin-top: .4rem;
  font-weight: 400;
}

.date-badge {
  font-size: .78rem;
  color: var(--text-3);
  font-weight: 600;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-full);
  padding: .3rem .9rem;
  display: flex;
  align-items: center;
  gap: .4rem;
  transition: var(--transition);
}

.date-badge:hover {
  border-color: var(--blue);
  color: var(--blue);
}

/* ── DEVICE BAR ── */
.device-bar {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1rem 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  box-shadow: var(--shadow);
  transition: background .3s, border-color .22s;
  position: relative;
  overflow: hidden;
}

.device-bar::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--blue), var(--cyan));
  border-radius: 0 2px 2px 0;
}

/* Subtle shimmer on device bar */
.device-bar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(26, 172, 240, .025) 50%, transparent 100%);
  pointer-events: none;
}

.device-info .device-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: .92rem;
  color: var(--text);
}

.device-info .device-id {
  font-family: 'JetBrains Mono', monospace;
  font-size: .65rem;
  color: var(--text-3);
  margin-top: .1rem;
}

.device-status {
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: .7rem;
  font-weight: 700;
  padding: .32rem .9rem;
  border-radius: var(--r-full);
}

.device-status.online {
  background: rgba(var(--green-rgb), .09);
  border: 1px solid rgba(var(--green-rgb), .22);
  color: var(--green);
}

.device-status.offline {
  background: rgba(var(--red-rgb), .08);
  border: 1px solid rgba(var(--red-rgb), .2);
  color: var(--red);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.device-status.online .status-dot {
  animation: pulse-dot 2s ease-in-out infinite;
  box-shadow: 0 0 6px currentColor;
}

.device-meta {
  margin-left: auto;
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
  font-size: .78rem;
  color: var(--text-3);
}

.dmeta-item {
  display: flex;
  align-items: center;
  gap: .35rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-full);
  padding: .25rem .7rem;
  font-size: .74rem;
  transition: var(--transition);
}

.dmeta-item:hover {
  border-color: var(--blue);
  color: var(--blue);
}

.dmeta-item svg {
  flex-shrink: 0;
  opacity: .65;
}

.dmeta-item:hover svg {
  opacity: 1;
}

.device-meta strong {
  color: var(--text);
  font-weight: 600;
}

/* ── METRIC CARDS ── */
.metrics-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.1rem;
  margin-bottom: 1.5rem;
}

.metric-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.65rem;
  box-shadow: var(--shadow);
  position: relative;
  overflow: hidden;
  transition: var(--transition);
}

.metric-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
  border-color: var(--border-hi);
}

/* Top gradient bar */
.metric-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  transition: height .2s ease;
}

.metric-card:hover::before {
  height: 4px;
}

/* Ambient glow circle */
.metric-card::after {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  opacity: .07;
  pointer-events: none;
  transition: opacity .22s, transform .22s;
}

.metric-card:hover::after {
  opacity: .12;
  transform: scale(1.1);
}

.metric-card.blue::before {
  background: linear-gradient(90deg, var(--blue), var(--cyan));
}

.metric-card.blue::after {
  background: var(--blue);
}

.metric-card.green::before {
  background: linear-gradient(90deg, var(--green), #34d399);
}

.metric-card.green::after {
  background: var(--green);
}

.metric-card.cyan::before {
  background: linear-gradient(90deg, #0ea5e9, var(--cyan));
}

.metric-card.cyan::after {
  background: var(--cyan);
}

.mc-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  margin-bottom: 1.1rem;
  flex-shrink: 0;
  transition: transform .22s;
}

.metric-card:hover .mc-icon {
  transform: scale(1.08) rotate(-2deg);
}

.metric-card.blue .mc-icon {
  background: rgba(26, 172, 240, .11);
  color: var(--blue);
  box-shadow: inset 0 0 0 1px rgba(26, 172, 240, .18);
}

.metric-card.green .mc-icon {
  background: rgba(var(--green-rgb), .11);
  color: var(--green);
  box-shadow: inset 0 0 0 1px rgba(var(--green-rgb), .18);
}

.metric-card.cyan .mc-icon {
  background: rgba(0, 229, 255, .09);
  color: #0ea5e9;
  box-shadow: inset 0 0 0 1px rgba(0, 229, 255, .16);
}

.mc-label {
  font-size: .67rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .09em;
  color: var(--text-3);
  margin-bottom: .5rem;
}

.mc-value {
  font-family: 'Outfit', sans-serif;
  font-size: 2.3rem;
  font-weight: 900;
  letter-spacing: -.05em;
  color: var(--text);
  line-height: 1;
  transition: transform .22s;
}

.metric-card:hover .mc-value {
  transform: scale(1.02);
}

.mc-unit {
  font-size: .7rem;
  color: var(--text-3);
  margin-top: .35rem;
  font-weight: 500;
}

.mc-change {
  font-size: .74rem;
  font-weight: 600;
  margin-top: .6rem;
  display: flex;
  align-items: center;
  gap: .25rem;
}

.mc-change.up {
  color: var(--green);
}

.mc-change.down {
  color: var(--red);
}

.mc-change.muted {
  color: var(--text-3);
}

/* ── GOAL CARD ── */
.goal-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.4rem 1.6rem;
  box-shadow: var(--shadow);
  margin-bottom: 1.5rem;
  transition: background .3s, box-shadow .22s;
  position: relative;
  overflow: hidden;
}

.goal-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--blue), var(--cyan));
  border-radius: var(--r-lg) var(--r-lg) 0 0;
}

.goal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.goal-title {
  font-size: .82rem;
  font-weight: 700;
  color: var(--text-2);
  text-transform: uppercase;
  letter-spacing: .05em;
}

.goal-numbers {
  font-size: .9rem;
  font-weight: 700;
  color: var(--text);
}

.goal-numbers span {
  color: var(--blue);
}

.goal-bar-bg {
  height: 13px;
  background: var(--surface);
  border-radius: 100px;
  overflow: hidden;
  border: 1px solid var(--border);
  position: relative;
}

.goal-bar-fill {
  height: 100%;
  border-radius: 100px;
  background: linear-gradient(90deg, var(--blue), var(--cyan));
  transition: width 1.3s cubic-bezier(.16, 1, .3, 1);
  box-shadow: 0 0 14px rgba(26, 172, 240, .35);
  position: relative;
  overflow: hidden;
}

/* Animated shimmer on bar */
.goal-bar-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .3), transparent);
  animation: bar-shimmer 2.5s ease-in-out infinite;
}

@keyframes bar-shimmer {
  0% {
    left: -60%;
  }

  100% {
    left: 120%;
  }
}

.goal-bar-fill.over {
  background: linear-gradient(90deg, var(--yellow), var(--red));
  box-shadow: 0 0 14px rgba(var(--red-rgb), .35);
}

.goal-footer {
  display: flex;
  justify-content: space-between;
  font-size: .75rem;
  color: var(--text-3);
  margin-top: .65rem;
}

/* ── CARD COMPARAÇÃO ANO A ANO ── */
.yoy-card {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 1.25rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}
.yoy-card[style*="flex"] { display: flex !important; }
.yoy-col {
  flex: 1 1 130px;
  min-width: 110px;
}
.yoy-col + .yoy-col { border-left: 1px solid var(--border); padding-left: 1.25rem; }
.yoy-label {
  font-size: .68rem;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: .05em;
  font-weight: 600;
  margin-bottom: .25rem;
}
.yoy-value {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-1);
  line-height: 1.1;
}
.yoy-value .yoy-unit {
  font-size: .82rem;
  font-weight: 500;
  color: var(--text-3);
  margin-left: 2px;
}
.yoy-col.delta { text-align: right; flex: 0 0 auto; }
@media (max-width: 600px) {
  .yoy-card { gap: .8rem; padding: .8rem 1rem; }
  .yoy-col + .yoy-col { padding-left: .8rem; }
  .yoy-col.delta { text-align: left; flex: 1 1 100%; border-left: none; padding-left: 0; padding-top: .4rem; border-top: 1px solid var(--border); }
  .yoy-value { font-size: 1.2rem; }
}

/* ── TOGGLE MODO "CASA TODA" ── */
/* Vive dentro do .sidebar-device (fundo escuro), então usa
   tons claros pra contrastar. */
.view-mode-toggle {
  display: flex;
  margin-top: .85rem;
  background: rgba(255, 255, 255, .06);
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
  width: 100%;
}
.vm-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .35rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  padding: .42rem .35rem;
  font-size: .72rem;
  font-weight: 600;
  color: rgba(255, 255, 255, .58);
  cursor: pointer;
  transition: background .18s, color .18s;
  white-space: nowrap;
  font-family: inherit;
  min-width: 0;
}
.vm-btn svg { flex-shrink: 0; opacity: .85; }
.vm-btn span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.vm-btn em {
  font-style: normal;
  opacity: .55;
  font-size: .68rem;
  font-weight: 700;
  margin-left: 1px;
}
.vm-btn:hover { color: rgba(255, 255, 255, .85); }
.vm-btn.active {
  background: linear-gradient(135deg, rgba(26, 172, 240, .25), rgba(26, 172, 240, .12));
  color: #fff;
  box-shadow: 0 1px 0 rgba(255, 255, 255, .08) inset, 0 2px 8px rgba(26, 172, 240, .18);
}
.vm-btn.active svg { opacity: 1; }

/* ── RESERVATÓRIO ANIMADO ── */
.reservoir-grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
@media (max-width: 1100px) {
  .reservoir-grid { grid-template-columns: 1fr 260px; }
}
@media (max-width: 900px) {
  .reservoir-grid { grid-template-columns: 1fr; }
}
.reservoir-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg, 16px);
  padding: 1.1rem 1.2rem 1rem;
  position: relative;
  overflow: hidden;
}
.reservoir-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: .8rem;
}
.reservoir-title {
  font-size: .82rem;
  font-weight: 700;
  color: var(--text-2);
  text-transform: uppercase;
  letter-spacing: .04em;
}
.reservoir-badge {
  font-size: .72rem;
  font-weight: 700;
  background: rgba(26, 172, 240, .12);
  color: var(--blue);
  border: 1px solid rgba(26, 172, 240, .25);
  border-radius: var(--r-full, 100px);
  padding: .25rem .65rem;
}
.reservoir-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding-top: .25rem;
  flex-wrap: wrap;
}
.reservoir-svg {
  width: 110px;
  height: 152px;
  color: var(--text-3);
  flex-shrink: 0;
}
@media (min-width: 901px) {
  .reservoir-svg { width: 120px; height: 168px; }
}
@media (max-width: 480px) {
  .reservoir-svg { width: 96px; height: 132px; }
  .reservoir-num { font-size: 2rem; }
}
.reservoir-svg .reservoir-outline {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, .08));
}
.reservoir-svg .reservoir-ticks text {
  font: 600 8px/1 system-ui, sans-serif;
  fill: var(--text-3);
}
.reservoir-svg .reservoir-ticks line {
  stroke: var(--text-3);
  stroke-width: 1;
  opacity: .5;
}
#reservoir-water {
  transition: transform 1.2s cubic-bezier(.16, 1, .3, 1);
}
#reservoir-wave-1 {
  animation: wave-shift-1 4s linear infinite;
}
#reservoir-wave-2 {
  animation: wave-shift-2 5.5s linear infinite;
}
@keyframes wave-shift-1 {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-180px); }
}
@keyframes wave-shift-2 {
  0%   { transform: translateX(0); }
  100% { transform: translateX(180px); }
}
.reservoir-readout {
  text-align: center;
}
.reservoir-num {
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--text-1);
  letter-spacing: -.02em;
  line-height: 1;
}
.reservoir-pct-unit {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-3);
  margin-left: 2px;
}
.reservoir-sub {
  font-size: .78rem;
  color: var(--text-3);
  margin-top: .4rem;
  font-weight: 500;
}
.reservoir-card.warn .reservoir-badge {
  background: rgba(var(--yellow-rgb), .12);
  color: var(--yellow, #f59e0b);
  border-color: rgba(var(--yellow-rgb), .25);
}
.reservoir-card.warn #reservoir-water rect,
.reservoir-card.warn #reservoir-wave-1 {
  fill: var(--yellow) !important;
}
.reservoir-card.over .reservoir-badge {
  background: rgba(var(--red-rgb), .12);
  color: var(--red, #ef4444);
  border-color: rgba(var(--red-rgb), .25);
}
.reservoir-card.over #reservoir-water rect,
.reservoir-card.over #reservoir-wave-1 {
  fill: var(--red) !important;
}

/* ── QUICK ACTIONS ── */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.qa-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.1rem 1.3rem;
  cursor: pointer;
  transition: var(--transition);
  text-align: left;
  box-shadow: var(--shadow);
}

.qa-btn:hover {
  border-color: var(--blue);
  box-shadow: var(--shadow-md);
  transform: translateY(-3px);
  background: var(--white);
}

.qa-ic {
  width: 42px;
  height: 42px;
  border-radius: var(--r-sm);
  background: rgba(26, 172, 240, .08);
  color: var(--blue);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 1.1rem;
  border: 1px solid rgba(26, 172, 240, .14);
  transition: transform .22s;
}

.qa-btn:hover .qa-ic {
  transform: scale(1.1) rotate(-3deg);
  background: rgba(26, 172, 240, .13);
}

.qa-txt {
  display: flex;
  flex-direction: column;
  gap: .18rem;
  min-width: 0;
}

.qa-title {
  font-size: .85rem;
  font-weight: 700;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.qa-sub {
  font-size: .72rem;
  color: var(--text-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── CHARTS ROW ── */
.charts-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.1rem;
  margin-bottom: 1.5rem;
}

.chart-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.55rem;
  box-shadow: var(--shadow);
  transition: background .3s, border-color .22s, box-shadow .22s;
}

.chart-card:hover {
  border-color: var(--border-hi);
  box-shadow: var(--shadow-md);
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.2rem;
}

.chart-title {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: .95rem;
  letter-spacing: -.025em;
  color: var(--text);
}

.chart-badge {
  font-size: .68rem;
  font-weight: 700;
  padding: .24rem .75rem;
  border-radius: var(--r-full);
  letter-spacing: .04em;
  background: rgba(26, 172, 240, .08);
  color: var(--blue);
  border: 1px solid rgba(26, 172, 240, .18);
  white-space: nowrap;
}

.sparkline-wrap {
  height: 90px;
  overflow: hidden;
  border-radius: var(--r-sm);
  background: linear-gradient(180deg, rgba(26, 172, 240, .04) 0%, transparent 100%);
}

.sparkline-wrap svg {
  width: 100%;
  height: 100%;
}

.sparkline-stats {
  display: flex;
  gap: 1.5rem;
  margin-top: 1rem;
  padding-top: .8rem;
  border-top: 1px solid var(--border);
}

.sp-label {
  font-size: .65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .07em;
  color: var(--text-3);
  margin-bottom: .25rem;
}

.sp-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: .85rem;
  font-weight: 500;
  color: var(--text);
}

/* ── ALERTS CARD ── */
.alerts-card {
  display: flex;
  flex-direction: column;
}

.alerts-list {
  display: flex;
  flex-direction: column;
  gap: .4rem;
  margin-top: .2rem;
  overflow-y: auto;
  max-height: 290px;
}

.alert-item {
  display: flex;
  align-items: flex-start;
  gap: .7rem;
  padding: .75rem .9rem;
  border-radius: var(--r-sm);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: var(--transition);
  background: var(--surface);
}

.alert-item:hover {
  background: var(--card-bg);
  border-color: var(--blue);
  box-shadow: 0 2px 12px rgba(26, 172, 240, .1);
  transform: translateX(2px);
}

.alert-item.read {
  opacity: .42;
}

.alert-type-indicator {
  width: 3px;
  min-height: 38px;
  border-radius: 2px;
  flex-shrink: 0;
  margin-top: 1px;
}

.alert-type-indicator.high {
  background: var(--red);
}

.alert-type-indicator.medium {
  background: var(--yellow);
}

.alert-type-indicator.low {
  background: var(--green);
}

.alert-body {
  flex: 1;
  min-width: 0;
}

.alert-type-label {
  font-size: .6rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--text-3);
  margin-bottom: .18rem;
}

.alert-msg {
  font-size: .8rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--text);
}

.alert-time {
  font-size: .65rem;
  color: var(--text-3);
  margin-top: .18rem;
}

.alert-unread-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue);
  box-shadow: 0 0 8px rgba(26, 172, 240, .55);
  flex-shrink: 0;
  margin-top: 6px;
}

.empty-state {
  text-align: center;
  padding: 2.5rem 1rem;
  color: var(--text-3);
  font-size: .84rem;
  line-height: 1.7;
}

.empty-state svg {
  opacity: .3;
  margin-bottom: .5rem;
}

/* ── HOURLY BARS ── */
.hourly-wrap {
  display: flex;
  flex-direction: column;
  gap: .6rem;
}

.mini-bars {
  display: flex;
  align-items: flex-end;
  gap: 3px;
  height: 80px;
}

.mini-bar-col {
  flex: 1;
  display: flex;
  align-items: flex-end;
  height: 100%;
}

.mini-bar {
  width: 100%;
  border-radius: 4px 4px 0 0;
  background: rgba(26, 172, 240, .1);
  transition: height .5s cubic-bezier(.16, 1, .3, 1), background .3s;
  min-height: 3px;
  cursor: default;
}

.mini-bar:hover {
  background: rgba(26, 172, 240, .25);
}

.mini-bar.active {
  background: linear-gradient(180deg, var(--blue), var(--cyan));
  box-shadow: 0 0 10px rgba(26, 172, 240, .3);
}

.hourly-labels {
  display: flex;
  justify-content: space-between;
  font-size: .62rem;
  color: var(--text-3);
  padding: 0 1px;
}

/* ── CONSUMO PAGE ── */
.period-tabs {
  display: flex;
  gap: .35rem;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-full);
  padding: .3rem;
  width: fit-content;
  margin-bottom: 1.6rem;
  box-shadow: var(--shadow);
}

.period-tab {
  padding: .45rem 1.2rem;
  border-radius: var(--r-full);
  border: none;
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  background: transparent;
  color: var(--text-2);
}

.period-tab.active {
  background: var(--blue);
  color: #fff;
  box-shadow: var(--shadow-blue);
}

.period-tab:not(.active):hover {
  background: var(--surface);
  color: var(--text);
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

#consumo-stat-grid {
  grid-template-columns: repeat(5, 1fr);
}

.stat-box {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.4rem 1.6rem;
  box-shadow: var(--shadow);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.stat-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--blue), var(--cyan));
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  opacity: 0;
  transition: opacity .22s;
}

.stat-box:hover::before {
  opacity: 1;
}

.stat-box:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
  border-color: var(--border-hi);
}

.stat-box-label {
  font-size: .65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .09em;
  color: var(--text-3);
  margin-bottom: .55rem;
}

.stat-box-value {
  font-family: 'Outfit', sans-serif;
  font-size: 1.95rem;
  font-weight: 900;
  letter-spacing: -.05em;
  color: var(--text);
  line-height: 1;
}

.stat-box-sub {
  font-size: .72rem;
  color: var(--text-3);
  margin-top: .35rem;
  font-weight: 400;
}

.big-chart-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.6rem;
  box-shadow: var(--shadow);
  margin-bottom: 1.2rem;
  transition: background .3s, border-color .22s;
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 5px;
  height: 160px;
  padding-bottom: 2rem;
  position: relative;
}

.bar-chart::after {
  content: '';
  position: absolute;
  bottom: 1.8rem;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--border);
}

.bar-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: .35rem;
  height: 100%;
  justify-content: flex-end;
}

.bar-fill {
  width: 100%;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, var(--blue) 0%, rgba(26, 172, 240, .45) 100%);
  min-height: 4px;
  transition: height .6s cubic-bezier(.16, 1, .3, 1);
  position: relative;
  cursor: default;
}

.bar-fill:hover::after {
  content: attr(data-val);
  position: absolute;
  top: -2rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--text);
  color: var(--white);
  font-size: .62rem;
  font-weight: 700;
  padding: .22rem .55rem;
  border-radius: 6px;
  white-space: nowrap;
  z-index: 2;
}

.bar-fill:hover {
  filter: brightness(1.15);
}

.bar-fill.today {
  background: linear-gradient(180deg, var(--cyan), #00d4ff66);
}

.bar-label {
  font-size: .62rem;
  color: var(--text-3);
  font-weight: 500;
  position: absolute;
  bottom: .3rem;
}

/* ── METAS ── */
.goals-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
}

.goal-detail-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.6rem;
  box-shadow: var(--shadow);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.goal-detail-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
  border-color: var(--border-hi);
}

.gdc-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.4rem;
}

.gdc-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--r-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  transition: transform .22s;
}

.goal-detail-card:hover .gdc-icon {
  transform: scale(1.08) rotate(-3deg);
}

.gdc-icon.blue {
  background: rgba(26, 172, 240, .1);
  color: var(--blue);
  border: 1px solid rgba(26, 172, 240, .18);
  box-shadow: 0 2px 10px rgba(26, 172, 240, .14);
}

.gdc-icon.green {
  background: rgba(var(--green-rgb), .1);
  color: var(--green);
  border: 1px solid rgba(var(--green-rgb), .18);
  box-shadow: 0 2px 10px rgba(var(--green-rgb), .14);
}

.gdc-icon.cyan {
  background: rgba(0, 200, 216, .1);
  color: #00a8b8;
  border: 1px solid rgba(0, 200, 216, .18);
  box-shadow: 0 2px 10px rgba(0, 200, 216, .1);
}

.gdc-icon.yellow {
  background: rgba(var(--yellow-rgb), .1);
  color: var(--yellow);
  border: 1px solid rgba(var(--yellow-rgb), .18);
  box-shadow: 0 2px 10px rgba(var(--yellow-rgb), .1);
}

.gdc-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: .95rem;
  color: var(--text);
}

.gdc-period {
  font-size: .72rem;
  color: var(--text-3);
  margin-top: .15rem;
}

.gdc-bar-wrap {
  margin: 1rem 0 .6rem;
}

.gdc-bar-bg {
  height: 10px;
  background: var(--surface);
  border-radius: 100px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.gdc-bar-fill {
  height: 100%;
  border-radius: 100px;
  background: linear-gradient(90deg, var(--blue), var(--cyan));
  box-shadow: 0 0 12px rgba(26, 172, 240, .28);
  transition: width 1.3s cubic-bezier(.16, 1, .3, 1);
  overflow: hidden;
  position: relative;
}

.gdc-bar-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, .25), transparent);
  animation: bar-shimmer 3s ease-in-out infinite;
}

.gdc-bar-fill.warn {
  background: linear-gradient(90deg, var(--yellow), #fde68a);
  box-shadow: 0 0 10px rgba(var(--yellow-rgb), .22);
}

.gdc-bar-fill.over {
  background: linear-gradient(90deg, var(--yellow), var(--red));
  box-shadow: 0 0 10px rgba(var(--red-rgb), .22);
}

.gdc-nums {
  display: flex;
  justify-content: space-between;
  font-size: .75rem;
  color: var(--text-2);
  margin-top: .5rem;
}

.gdc-nums strong {
  color: var(--text);
  font-weight: 700;
}

.edit-goal-btn {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  background: none;
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  padding: .42rem 1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .78rem;
  font-weight: 600;
  color: var(--text-2);
  cursor: pointer;
  transition: var(--transition);
  margin-top: 1.2rem;
}

.edit-goal-btn:hover {
  border-color: var(--blue);
  color: var(--blue);
  background: rgba(26, 172, 240, .05);
}

/* ── DATA ALVO (meta mensal) ── */
.gdc-date-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: .5rem;
  margin-top: .7rem;
  padding-top: .7rem;
  border-top: 1px dashed var(--border);
}

.gdc-date-row label {
  font-size: .7rem;
  font-weight: 700;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: .05em;
}

.gdc-date-input {
  border: 1.5px solid var(--border);
  border-radius: 8px;
  padding: .32rem .6rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .78rem;
  color: var(--text);
  background: var(--input-bg);
  outline: none;
  transition: var(--transition);
}

.gdc-date-input:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 3px rgba(26, 172, 240, .1);
}

.gdc-date-info {
  font-size: .72rem;
  color: var(--blue);
  font-weight: 600;
}

/* ── METAS PERSONALIZADAS ── */
.custom-goals-header {
  margin: 2.2rem 0 1.2rem;
  padding-top: 1.6rem;
  border-top: 1px solid var(--border);
}

.custom-goals-empty {
  display: none;
  text-align: center;
  padding: 2rem 1rem;
  border: 1.5px dashed var(--border);
  border-radius: var(--r-lg);
  color: var(--text-3);
  font-size: .85rem;
}

.custom-goals-empty.show {
  display: block;
}

.gdc-delete-btn {
  position: absolute;
  top: 1.1rem;
  right: 1.1rem;
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  background: none;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-3);
  cursor: pointer;
  transition: var(--transition);
}

.gdc-delete-btn:hover {
  border-color: var(--red);
  color: var(--red);
  background: rgba(var(--red-rgb), .08);
}

.gdc-custom-badge {
  display: inline-block;
  margin-top: .15rem;
  font-size: .68rem;
  font-weight: 700;
  color: var(--blue);
  background: rgba(26, 172, 240, .1);
  border-radius: 100px;
  padding: .1rem .55rem;
}

/* ── DISPOSITIVOS ── */
.device-card-big {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.8rem;
  box-shadow: var(--shadow);
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.4rem;
  align-items: start;
  transition: background .3s;
}

.dcb-icon {
  width: 58px;
  height: 58px;
  border-radius: 17px;
  background: linear-gradient(135deg, var(--blue), var(--cyan));
  display: grid;
  place-items: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: var(--shadow-blue);
}

.dcb-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: -.025em;
  margin-bottom: .25rem;
  color: var(--text);
}

.dcb-meta {
  font-size: .78rem;
  color: var(--text-2);
  display: flex;
  flex-wrap: wrap;
  gap: .5rem 1.5rem;
  margin-top: .6rem;
}

.dcb-meta span {
  display: flex;
  align-items: center;
  gap: .3rem;
}

.dcb-meta strong {
  color: var(--text);
  font-weight: 600;
}

.dcb-actions {
  display: flex;
  flex-direction: column;
  gap: .5rem;
}

.dcb-btn {
  display: flex;
  align-items: center;
  gap: .4rem;
  padding: .5rem 1rem;
  border-radius: var(--r-sm);
  font-family: 'DM Sans', sans-serif;
  font-size: .8rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.dcb-btn.primary {
  background: var(--blue);
  color: #fff;
  box-shadow: var(--shadow-blue);
}

.dcb-btn.primary:hover {
  background: var(--blue-dark);
  transform: translateY(-1px);
}

.dcb-btn.ghost {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-2);
}

.dcb-btn.ghost:hover {
  border-color: var(--blue);
  color: var(--blue);
}

.spec-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.2rem;
}

.spec-item {
  background: var(--surface);
  border-radius: var(--r-md);
  padding: 1rem 1.1rem;
  border: 1px solid var(--border);
  transition: var(--transition);
}

.spec-item:hover {
  border-color: var(--blue);
  background: var(--card-bg);
}

.spec-label {
  font-size: .64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--text-3);
  margin-bottom: .35rem;
}

.spec-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: .88rem;
  font-weight: 500;
  color: var(--text);
}

/* ── SETTINGS ── */
.settings-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
}

.settings-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.6rem;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.settings-card:hover {
  border-color: var(--border-hi);
  box-shadow: var(--shadow-md);
}

.sc-title {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: .97rem;
  letter-spacing: -.025em;
  margin-bottom: 1.3rem;
  color: var(--text);
  padding-bottom: .9rem;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
}

.sc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: .9rem 0;
  border-bottom: 1px solid var(--border);
  gap: 1rem;
}

.sc-row:last-of-type {
  border-bottom: none;
}

.sc-row-label {
  font-size: .875rem;
  font-weight: 600;
  color: var(--text);
}

.sc-row-sub {
  font-size: .72rem;
  color: var(--text-3);
  margin-top: .18rem;
}

.toggle-switch {
  position: relative;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  inset: 0;
  background: var(--border);
  border-radius: 100px;
  cursor: pointer;
  transition: background .25s;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  width: 18px;
  height: 18px;
  left: 3px;
  top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform .25s cubic-bezier(.16, 1, .3, 1);
  box-shadow: 0 1px 5px rgba(0, 0, 0, .18);
}

.toggle-switch input:checked+.toggle-slider {
  background: var(--blue);
  box-shadow: 0 0 12px rgba(26, 172, 240, .3);
}

.toggle-switch input:checked+.toggle-slider::before {
  transform: translateX(20px);
}

.sc-input {
  width: 100%;
  border: 1.5px solid var(--border);
  border-radius: var(--r-sm);
  padding: .58rem .9rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .875rem;
  color: var(--text);
  background: var(--input-bg);
  outline: none;
  transition: var(--transition);
}

.sc-input:focus {
  border-color: var(--blue);
  background: var(--white);
  box-shadow: 0 0 0 3px rgba(26, 172, 240, .1);
}

.btn-save {
  background: linear-gradient(135deg, var(--blue), var(--blue-deep));
  color: #fff;
  border: none;
  border-radius: var(--r-sm);
  padding: .65rem 1.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .85rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  margin-top: 1rem;
  box-shadow: 0 4px 16px rgba(26, 172, 240, .32);
}

.btn-save:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(26, 172, 240, .45);
  filter: brightness(1.05);
}

.btn-save-ghost {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-2);
  border-radius: var(--r-sm);
  padding: .65rem 1.4rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .85rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  margin-top: 1rem;
  margin-left: .5rem;
}

.btn-save-ghost:hover {
  border-color: var(--red);
  color: var(--red);
  background: rgba(var(--red-rgb), .05);
}

/* ── NO DEVICE ── */
.no-device-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  gap: 2rem;
}

.no-device-icon {
  width: 92px;
  height: 92px;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(26, 172, 240, .09), rgba(0, 229, 255, .05));
  border: 1.5px solid rgba(26, 172, 240, .18);
  display: grid;
  place-items: center;
  color: var(--blue);
  animation: float 4s ease-in-out infinite;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-8px);
  }
}

.no-device-icon svg {
  opacity: .65;
}

.no-device-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -.03em;
  color: var(--text);
  margin-bottom: .4rem;
}

.no-device-sub {
  font-size: .9rem;
  color: var(--text-2);
  line-height: 1.7;
  max-width: 380px;
}

.btn-add-device {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  background: linear-gradient(135deg, var(--blue), var(--blue-deep));
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: .95rem;
  padding: .9rem 2rem;
  border-radius: var(--r-full);
  border: none;
  cursor: pointer;
  box-shadow: var(--shadow-blue);
  transition: var(--transition);
}

.btn-add-device:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(26, 172, 240, .5);
  filter: brightness(1.05);
}

/* ── MODAL ── */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgba(4, 12, 22, .75);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  animation: fadeIn .2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.modal-overlay.hidden {
  display: none;
}

.modal-box {
  background: var(--card-bg);
  border-radius: 22px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 24px 80px rgba(10, 60, 140, .25), 0 4px 16px rgba(0, 0, 0, .1);
  overflow: hidden;
  animation: scaleIn .28s cubic-bezier(.16, 1, .3, 1);
  border: 1px solid var(--border);
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(.93) translateY(8px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

.modal-header {
  padding: 1.6rem 1.8rem 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.modal-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -.03em;
  color: var(--text);
}

.modal-sub {
  font-size: .82rem;
  color: var(--text-2);
  margin-top: .25rem;
}

.modal-close {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: none;
  background: var(--surface);
  color: var(--text-2);
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 1rem;
  flex-shrink: 0;
  transition: var(--transition);
}

.modal-close:hover {
  background: var(--border);
  color: var(--text);
  transform: scale(1.1);
}

.modal-body {
  padding: 1.4rem 1.8rem 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.modal-steps {
  display: flex;
  align-items: center;
  gap: .5rem;
  margin-bottom: .4rem;
}

.step-item {
  display: flex;
  align-items: center;
  gap: .4rem;
  font-size: .75rem;
  font-weight: 600;
  color: var(--text-3);
}

.step-item.active {
  color: var(--blue);
}

.step-item.done {
  color: var(--green);
}

.step-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid currentColor;
  display: grid;
  place-items: center;
  font-size: .65rem;
  font-weight: 700;
  flex-shrink: 0;
}

.step-item.done .step-dot {
  background: var(--green);
  border-color: var(--green);
  color: #fff;
}

.step-item.active .step-dot {
  background: var(--blue);
  border-color: var(--blue);
  color: #fff;
}

.step-line {
  flex: 1;
  height: 1px;
  background: var(--border);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: .8rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: .38rem;
}

.form-field label {
  font-size: .68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .07em;
  color: var(--text-3);
}

.form-field input,
.form-field select {
  width: 100%;
  border: 1.5px solid var(--border);
  border-radius: 10px;
  padding: .72rem .95rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .9rem;
  color: var(--text);
  background: var(--input-bg);
  outline: none;
  transition: var(--transition);
  appearance: none;
}

.form-field input:focus,
.form-field select:focus {
  border-color: var(--blue);
  background: var(--white);
  box-shadow: 0 0 0 3px rgba(26, 172, 240, .1);
}

.form-field input::placeholder {
  color: var(--text-3);
}

.modal-info-box {
  background: rgba(26, 172, 240, .05);
  border: 1px solid rgba(26, 172, 240, .15);
  border-radius: 10px;
  padding: .9rem 1rem;
  display: flex;
  gap: .75rem;
  align-items: flex-start;
}

.modal-info-box svg {
  flex-shrink: 0;
  color: var(--blue);
  margin-top: 1px;
}

.modal-info-box p {
  font-size: .82rem;
  color: var(--text-2);
  line-height: 1.65;
}

.modal-info-box strong {
  color: var(--blue);
  font-weight: 700;
}

.modal-success {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem 0 1rem;
  text-align: center;
}

.success-ring {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(var(--green-rgb), .1);
  border: 2px solid rgba(var(--green-rgb), .3);
  display: grid;
  place-items: center;
  color: var(--green);
  animation: success-pop .4s cubic-bezier(.16, 1, .3, 1);
}

@keyframes success-pop {
  from {
    transform: scale(.5);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

.modal-success h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: -.02em;
  color: var(--text);
}

.modal-success p {
  font-size: .85rem;
  color: var(--text-2);
  max-width: 320px;
  line-height: 1.7;
}

.modal-footer {
  padding: 0 1.8rem 1.8rem;
  display: flex;
  justify-content: flex-end;
  gap: .7rem;
}

.btn-modal-secondary {
  padding: .65rem 1.4rem;
  border-radius: var(--r-full);
  border: 1px solid var(--border);
  font-family: 'DM Sans', sans-serif;
  font-size: .87rem;
  font-weight: 600;
  color: var(--text-2);
  background: transparent;
  cursor: pointer;
  transition: var(--transition);
}

.btn-modal-secondary:hover {
  border-color: var(--blue);
  color: var(--blue);
}

.btn-modal-primary {
  padding: .65rem 1.6rem;
  border-radius: var(--r-full);
  border: none;
  font-family: 'DM Sans', sans-serif;
  font-size: .87rem;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, var(--blue), var(--blue-deep));
  cursor: pointer;
  transition: var(--transition);
  box-shadow: var(--shadow-blue);
  display: flex;
  align-items: center;
  gap: .5rem;
}

.btn-modal-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(26, 172, 240, .5);
  filter: brightness(1.05);
}

.btn-modal-primary:disabled {
  opacity: .5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn-spin {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, .3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin .7s linear infinite;
  display: none;
}

/* ── ECO SCORE ── */
.eco-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: 1.4rem 1.6rem;
  box-shadow: var(--shadow);
}

.eco-score-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  gap: .9rem;
}

.eco-ring-container {
  position: relative;
  width: 140px;
  height: 140px;
}

.eco-ring-container svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.eco-ring-bg {
  fill: none;
  stroke: var(--surface);
  stroke-width: 12;
}

.eco-ring-fill {
  fill: none;
  stroke: var(--green);
  stroke-width: 12;
  stroke-linecap: round;
  transition: stroke-dashoffset 1.5s cubic-bezier(.16, 1, .3, 1);
}

.eco-ring-fill.warn {
  stroke: var(--orange);
}

.eco-ring-fill.over {
  stroke: var(--red);
}

.eco-ring-label {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.eco-score-num {
  font-family: 'Outfit', sans-serif;
  font-size: 2rem;
  font-weight: 900;
  color: var(--text);
  letter-spacing: -.04em;
  line-height: 1;
}

.eco-score-unit {
  font-size: .68rem;
  color: var(--text-3);
  font-weight: 600;
}

.eco-grade {
  font-family: 'Outfit', sans-serif;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--green);
}

.eco-grade.warn {
  color: var(--orange);
}

.eco-grade.over {
  color: var(--red);
}

.eco-desc {
  font-size: .78rem;
  color: var(--text-2);
  text-align: center;
  line-height: 1.6;
}

/* ── RELATÓRIO / DICAS ── */
.report-tips {
  display: flex;
  flex-direction: column;
  gap: .75rem;
}

.report-tip {
  display: flex;
  align-items: flex-start;
  gap: .9rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--r-md);
  padding: 1rem 1.1rem;
  transition: var(--transition);
}

.report-tip:hover {
  background: var(--card-bg);
  border-color: var(--border-hi);
  box-shadow: var(--shadow);
  transform: translateX(3px);
}

.tip-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--r-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  font-size: 1.1rem;
}

.tip-icon.save {
  background: rgba(var(--green-rgb), .12);
}

.tip-icon.warn {
  background: rgba(var(--yellow-rgb), .12);
}

.tip-icon.info {
  background: rgba(26, 172, 240, .1);
}

.tip-title {
  font-size: .85rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: .2rem;
}

.tip-body {
  font-size: .78rem;
  color: var(--text-2);
  line-height: 1.55;
}

/* ── HISTÓRICO TABLE ── */
.history-table-wrap {
  overflow-x: auto;
}

.history-table {
  width: 100%;
  border-collapse: collapse;
  font-size: .82rem;
}

.history-table th {
  padding: .75rem 1rem;
  text-align: left;
  font-size: .64rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .08em;
  color: var(--text-3);
  border-bottom: 2px solid var(--border);
  white-space: nowrap;
  background: var(--surface);
}

.history-table th:first-child {
  border-radius: var(--r-sm) 0 0 0;
}

.history-table th:last-child {
  border-radius: 0 var(--r-sm) 0 0;
}

.history-table td {
  padding: .85rem 1rem;
  color: var(--text-2);
  border-bottom: 1px solid var(--border);
}

.history-table tr:last-child td {
  border-bottom: none;
}

.history-table tbody tr {
  transition: background .15s;
}

.history-table tbody tr:hover td {
  background: var(--surface);
}

.td-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: .82rem;
  color: var(--text) !important;
  font-weight: 500;
}

.badge-s {
  font-size: .65rem;
  font-weight: 700;
  padding: .2rem .65rem;
  border-radius: 100px;
}

.badge-s.ok {
  background: rgba(var(--green-rgb), .1);
  color: var(--green);
  border: 1px solid rgba(var(--green-rgb), .22);
}

.badge-s.warn {
  background: rgba(var(--yellow-rgb), .1);
  color: var(--yellow);
  border: 1px solid rgba(var(--yellow-rgb), .22);
}

.badge-s.over {
  background: rgba(var(--red-rgb), .1);
  color: var(--red);
  border: 1px solid rgba(var(--red-rgb), .22);
}

/* ── TOAST ── */
#toast-msg {
  border-radius: 14px !important;
  backdrop-filter: blur(12px) !important;
  box-shadow: 0 8px 32px rgba(0, 0, 0, .15) !important;
}

/* ── RESPONSIVE ── */
@media (max-width:1300px) {
  #consumo-stat-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width:1100px) {
  .stat-grid {
    grid-template-columns: 1fr 1fr;
  }

  #consumo-stat-grid {
    grid-template-columns: 1fr 1fr;
  }

  .settings-grid {
    grid-template-columns: 1fr;
  }

  .goals-grid {
    grid-template-columns: 1fr;
  }

  #report-top-grid {
    grid-template-columns: 1fr !important;
  }
}

@media (max-width:900px) {
  :root {
    --sidebar-w: 0px;
  }

  .hamburger-btn {
    display: grid;
  }

  .dash-sidebar {
    transform: translateX(-252px);
    width: 252px;
    transition: transform .3s cubic-bezier(.16, 1, .3, 1);
    box-shadow: none;
  }

  .dash-sidebar.open {
    transform: none;
    box-shadow: 6px 0 48px rgba(0, 0, 0, .25);
  }

  .dash-content {
    margin-left: 0;
    max-width: 100%;
  }

  .charts-row {
    grid-template-columns: 1fr;
  }

  .metrics-row {
    grid-template-columns: 1fr 1fr;
  }

  .quick-actions {
    grid-template-columns: 1fr;
  }

  .search-shortcut {
    display: none;
  }
}

@media (max-width:600px) {
  .dash-content {
    padding: 1rem .85rem;
  }

  .dash-nav-inner {
    padding: 0 1rem;
  }

  .metrics-row {
    grid-template-columns: 1fr 1fr;
  }

  .spec-grid {
    grid-template-columns: 1fr 1fr;
  }

  .stat-grid {
    grid-template-columns: 1fr 1fr;
  }

  .user-info,
  .realtime-badge,
  .nav-search {
    display: none;
  }

  .mc-value {
    font-size: 1.65rem;
  }

  .stat-box-value {
    font-size: 1.5rem;
  }

  .page-title {
    font-size: 1.4rem;
  }

  .device-card-big {
    grid-template-columns: 1fr;
  }

  .dcb-actions {
    flex-direction: row;
  }

  .device-bar {
    padding: .8rem 1rem;
    gap: .8rem;
  }

  .device-meta {
    gap: .6rem;
    margin-left: 0;
    width: 100%;
  }

  .page-greeting {
    font-size: .72rem;
  }
}

@media (max-width:400px) {
  .metrics-row {
    grid-template-columns: 1fr;
  }

  .stat-grid {
    grid-template-columns: 1fr;
  }

  #consumo-stat-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}

/* ── Polimento responsivo dos novos componentes ── */
@media (max-width:1100px) {
  /* Reservatório cabe melhor com menos padding em tablets */
  .reservoir-card { padding: 1rem; }
}
@media (max-width:600px) {
  /* Reservatório empilha SVG em cima do readout em telas estreitas */
  .reservoir-wrap { flex-direction: column; gap: .5rem; }
  .reservoir-readout { margin-top: -.5rem; }

  /* Tabs de período: rola horizontalmente se não couber */
  .period-tabs {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  .period-tab { white-space: nowrap; padding: .45rem .9rem; }

  /* Page-header: PDF + badge na mesma linha em pouco espaço */
  .page-header > div:last-child { flex-wrap: wrap; gap: .4rem !important; }

  /* Toggle casa toda: ícone-only quando muito apertado */
  .vm-btn span { font-size: .68rem; }
}

/* ── FOCUS / ACCESSIBILITY ── */
*:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}

.sidebar-link:focus-visible {
  outline-color: rgba(255, 255, 255, .7);
}

/* ── SCROLL TO TOP ── */
.scroll-top-btn {
  position: fixed;
  bottom: 6rem;
  right: 2rem;
  z-index: 800;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--card-bg);
  color: var(--text-2);
  display: none;
  place-items: center;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: var(--transition);
}

.scroll-top-btn.visible {
  display: grid;
}

.scroll-top-btn:hover {
  border-color: var(--blue);
  color: var(--blue);
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

/* ── EXTRAS ── */
.stat-box[style*="border-left"] {
  padding-left: 1.2rem;
}

.alerts-list::-webkit-scrollbar {
  width: 3px;
}

.alerts-list::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 4px;
}

button[onclick="markAllRead()"]:hover {
  background: rgba(26, 172, 240, .14) !important;
}

.goal-detail-card:hover .gdc-bar-fill {
  filter: brightness(1.08);
}

.metric-card.blue:hover {
  border-color: rgba(26, 172, 240, .32);
}

.metric-card.green:hover {
  border-color: rgba(var(--green-rgb), .32);
}

.metric-card.cyan:hover {
  border-color: rgba(0, 229, 255, .32);
}

.goal-bar-fill {
  position: relative;
}

#report-top-grid .stat-box {
  transition: var(--transition);
}

#report-top-grid .stat-box:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.sidebar-link {
  position: relative;
}

.dash-user {
  padding: .2rem .25rem;
  border-radius: var(--r-sm);
}

.form-field select option {
  background: var(--card-bg);
  color: var(--text);
}

.history-table td:first-child {
  font-weight: 500;
  color: var(--text);
}

#unread-count,
#unread-count-alertas {
  min-width: 60px;
  text-align: center;
}

@media (max-width: 500px) {
  #today-date {
    display: none;
  }

  .device-meta {
    display: none;
  }

  .goal-header {
    flex-direction: column;
    align-items: flex-start;
    gap: .3rem;
  }
}

/* ── CARD ENTRANCE ANIMATION ── */
.metric-card,
.chart-card,
.stat-box,
.goal-detail-card,
.settings-card,
.qa-btn {
  animation: card-appear .35s cubic-bezier(.16, 1, .3, 1) both;
}

.metric-card:nth-child(1),
.stat-box:nth-child(1),
.qa-btn:nth-child(1) {
  animation-delay: .05s;
}

.metric-card:nth-child(2),
.stat-box:nth-child(2),
.qa-btn:nth-child(2) {
  animation-delay: .1s;
}

.metric-card:nth-child(3),
.stat-box:nth-child(3),
.qa-btn:nth-child(3) {
  animation-delay: .15s;
}

.stat-box:nth-child(4) {
  animation-delay: .2s;
}

@keyframes card-appear {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

/* ── FOCUS RING ACCESSIBILITY ── */
:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
  border-radius: 4px;
}

/* ══════════════════════════════════════════════════════════
   LETCONTROL — REFINAMENTOS v6.1
   Melhorias de identidade visual sem quebrar o existente
   ══════════════════════════════════════════════════════════ */

/* ── Fundo: textura sutil de ruído sobre o grid ── */
:root {
  --noise: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");
}

body::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: var(--noise);
  pointer-events: none;
  z-index: 0;
  opacity: .5;
}

/* ── Nav: linha inferior com gradiente sutil ── */
.dash-nav {
  border-bottom-color: transparent;
  box-shadow:
    0 1px 0 var(--border),
    0 1px 0 rgba(26, 172, 240, .06),
    0 4px 40px rgba(10, 60, 130, .06);
}

/* ── Logo: letra com tracking levemente negativo ── */
.dash-logo {
  font-size: 1.15rem;
  letter-spacing: -.05em;
}

/* ── Avatar: borda branca fina para separar do fundo ── */
.user-avatar {
  border: 2px solid rgba(255, 255, 255, .15);
}

/* ── Search: placeholder com itálico leve ── */
.nav-search input::placeholder {
  font-style: italic;
  font-size: .79rem;
}

/* ── Metric cards: valor principal com clip diagonal sutil ── */
.mc-value {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
}

/* ── Goal bar: shimmer mais suave e stripes ── */
.goal-bar-fill {
  background: linear-gradient(90deg, var(--blue) 0%, #0dd8f5 55%, var(--cyan) 100%);
}

/* Stripes animadas na barra de meta */
@keyframes bar-stripes {
  from {
    background-position: 0 0;
  }

  to {
    background-position: 40px 0;
  }
}

.goal-bar-fill::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(-55deg,
      transparent,
      transparent 8px,
      rgba(255, 255, 255, .06) 8px,
      rgba(255, 255, 255, .06) 16px);
  background-size: 40px 100%;
  animation: bar-stripes 1.2s linear infinite;
  border-radius: inherit;
}

/* ── Chart cards: cabeçalho com linha separadora delicada ── */
.chart-card {
  position: relative;
}

/* ── Stat boxes: hover com elevação e acento de cor ── */
.stat-box {
  position: relative;
  overflow: hidden;
  transition: var(--transition), box-shadow .2s;
}

.stat-box::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 1.2rem;
  right: 1.2rem;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-hi), transparent);
  opacity: 0;
  transition: opacity .22s;
}

.stat-box:hover::after {
  opacity: 1;
}

/* ── Sidebar: scrollbar quase invisível ── */
.dash-sidebar::-webkit-scrollbar {
  width: 3px;
}

.dash-sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.dash-sidebar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, .1);
  border-radius: 4px;
}

/* ── Sidebar link: ativo com glow mais pronunciado ── */
.sidebar-link.active {
  box-shadow:
    inset 0 0 0 1px rgba(255, 255, 255, .16),
    0 2px 16px rgba(0, 0, 0, .18),
    0 0 32px rgba(26, 172, 240, .1);
}

/* ── Page header: data em mono ── */
#today-date,
#today-date2 {
  font-family: 'JetBrains Mono', monospace;
  font-size: .75rem;
  letter-spacing: -.01em;
}

/* ── Alert items: borda esquerda colorida por severidade ── */
.alert-item {
  border-left: 3px solid transparent;
  transition: var(--transition);
}

.alert-item:has(.alert-type-indicator.high) {
  border-left-color: var(--red);
}

.alert-item:has(.alert-type-indicator.medium) {
  border-left-color: var(--yellow);
}

.alert-item:has(.alert-type-indicator.low) {
  border-left-color: var(--blue);
}

/* ── Inputs de configuração: focus mais limpo ── */
.sc-input:focus {
  outline: none;
  border-color: var(--blue);
  background: var(--white);
  box-shadow: 0 0 0 3px rgba(26, 172, 240, .1);
}

/* ── Toggle switch: cores mais vivas ── */
input:checked+.toggle-slider {
  background: linear-gradient(90deg, var(--blue), var(--cyan));
  box-shadow: 0 0 12px rgba(26, 172, 240, .35);
}

/* ── Quick action buttons: ícone com micro-animação ── */
.qa-btn:hover svg {
  transform: scale(1.15) rotate(-5deg);
  transition: transform .25s cubic-bezier(.16, 1, .3, 1);
}

.qa-btn svg {
  transition: transform .2s ease;
}

/* ── Eco score ring: gradiente no traço ── */
.eco-ring-bg {
  stroke: var(--surface);
}

/* ── Tooltips dos gráficos: customização base ── */
.chartjs-tooltip {
  font-family: 'DM Sans', sans-serif !important;
}

/* ── Page title: decoração discreta ── */
.page-title {
  position: relative;
  display: inline-block;
}

/* ── Loading: dot pulsante mais animado ── */
.loading-ring {
  border-width: 2px;
  border-color: rgba(255, 255, 255, .15);
  border-top-color: rgba(255, 255, 255, .9);
}

/* ── Dark mode: cards com borda mais azulada ── */
[data-theme="dark"] .metric-card:hover {
  border-color: rgba(26, 172, 240, .25);
}

[data-theme="dark"] .chart-card {
  background: linear-gradient(160deg, var(--card-bg) 0%, rgba(9, 22, 37, .7) 100%);
}

[data-theme="dark"] .metric-card {
  background: linear-gradient(145deg, var(--card-bg) 0%, rgba(7, 17, 28, .8) 100%);
}

/* Brilho no canto superior direito dos cards no dark mode */
[data-theme="dark"] .metric-card::after {
  opacity: .04;
}

[data-theme="dark"] .metric-card:hover::after {
  opacity: .09;
}

/* ── Gráficos: ticks com fonte mono ── */
.chartjs-axis-label {
  font-family: 'JetBrains Mono', monospace !important;
}

/* ── Barra de progresso das metas: animação entrada ── */
@keyframes bar-grow {
  from {
    transform: scaleX(0);
    transform-origin: left;
  }

  to {
    transform: scaleX(1);
    transform-origin: left;
  }
}

.gdc-bar-fill {
  animation: bar-grow .9s cubic-bezier(.16, 1, .3, 1) both;
}

/* ── Botão salvar: ícone com micro-spin no hover ── */
.btn-save:hover svg {
  animation: micro-spin .5s ease;
}

@keyframes micro-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(15deg);
  }
}

/* ── Report tip: ícone com bounce no hover ── */
.report-tip:hover .tip-icon {
  transform: scale(1.1) translateY(-1px);
  transition: transform .2s cubic-bezier(.16, 1, .3, 1);
}

.tip-icon {
  transition: transform .15s ease;
}

/* ── Realtime badge: pulse mais suave ── */
.realtime-badge {
  font-variant-numeric: tabular-nums;
  letter-spacing: .04em;
}

/* ── Separador visível entre cards na sidebar ── */
.sidebar-section+.sidebar-section {
  border-top: 1px solid var(--sb-border);
  padding-top: 1.2rem;
  margin-top: -.4rem;
}

/* ── FAB: sombra melhorada ── */
#fab-add-device {
  box-shadow: 0 4px 20px rgba(26, 172, 240, .45), 0 0 0 4px rgba(26, 172, 240, .08) !important;
}

/* ── Botão Adicionar Dispositivo: estilo aprimorado ── */
#btn-add-sidebar {
  display: flex;
  align-items: center;
  gap: .5rem;
  width: calc(100% - 1.4rem);
  margin: .5rem .7rem 0;
  padding: .65rem 1.1rem;
  font-family: 'DM Sans', sans-serif;
  font-size: .82rem;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  border-radius: var(--r-full);
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #1AACF0 0%, #00CFE8 100%);
  box-shadow: 0 4px 18px rgba(26, 172, 240, .45), 0 1px 3px rgba(0, 0, 0, .15);
  border: none;
  transition: all .22s cubic-bezier(.16, 1, .3, 1);
  letter-spacing: .01em;
}

#btn-add-sidebar::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, .18) 0%, rgba(255, 255, 255, 0) 60%);
  border-radius: inherit;
  pointer-events: none;
}

#btn-add-sidebar:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 8px 28px rgba(26, 172, 240, .55), 0 2px 6px rgba(0, 0, 0, .12);
  background: linear-gradient(135deg, #22b8f5 0%, #00ddf5 100%);
}

#btn-add-sidebar:active {
  transform: translateY(0px) scale(.99);
  box-shadow: 0 3px 12px rgba(26, 172, 240, .4);
}

#btn-add-sidebar svg {
  background: rgba(255, 255, 255, .2);
  border-radius: 50%;
  padding: 2px;
  box-sizing: content-box;
  flex-shrink: 0;
  transition: transform .22s cubic-bezier(.16, 1, .3, 1);
}

#btn-add-sidebar:hover svg {
  transform: rotate(90deg);
}

/* ── Logo: azul no claro, branca no escuro ── */
.dash-logo-img {
  margin-top: 0.5rem;
  height: 2.5rem;
  width: auto;
  display: block;
  object-fit: contain;
  filter: none;
  /* azul no modo claro (imagem original cyan/azul) */
  transition: filter .3s ease;
}

[data-theme="dark"] .dash-logo-img {
  filter: brightness(0) invert(1);
  /* branca no modo escuro */
}

.dash-logo-dot {
  display: none;
}

/* ── Modal: backdrop com desfoque mais intenso ── */
.modal-backdrop {
  backdrop-filter: blur(8px) !important;
}

/* ── Histórico: linha do hoje com destaque ── */
.history-table tbody tr:last-child td {
  color: var(--text) !important;
  font-weight: 500;
}

/* ── ACESSIBILIDADE: FOCO DE TECLADO SEMPRE VISÍVEL ──────────────────
 * Vários componentes (inputs, botões) zeravam o outline no :focus sem
 * colocar nada no lugar — ok pra quem usa mouse, mas deixa quem navega
 * só com teclado (ex.: deficiência motora) sem nenhuma pista de onde
 * está. :focus-visible só acende no teclado, nunca num clique de mouse.
 * !important é proposital: é a rede de segurança que garante que
 * nenhum componente consiga apagar esse indicador sem querer.
 */
:focus-visible {
  outline: 2.5px solid var(--blue, #1AACF0) !important;
  outline-offset: 2px !important;
  border-radius: 4px;
}

[data-theme="dark"] :focus-visible {
  outline-color: var(--cyan, #00E5FF) !important;
}

/* Link "Pular para o conteúdo" — some visualmente até receber foco. */
.skip-link {
  position: absolute;
  top: -48px;
  left: 1rem;
  z-index: 10000;
  background: var(--blue);
  color: #fff;
  padding: .7rem 1.2rem;
  border-radius: var(--r-sm);
  font-weight: 700;
  font-size: .85rem;
  text-decoration: none;
  transition: top .2s ease;
}

.skip-link:focus-visible {
  top: 1rem;
}
