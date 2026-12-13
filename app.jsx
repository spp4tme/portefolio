const { useState, useEffect, useRef, createContext, useContext } = React;

// React available globally via CDN

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// THEME PALETTES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const DARK = {
  bg:          "#090c12",
  surface:     "#0f1320",
  surfaceHigh: "#141929",
  border:      "#1a1f30",
  borderHigh:  "#252c42",
  text:        "#d8dced",
  textStrong:  "#ffffff",
  textMuted:   "#8f9bb8",
  textDim:     "#6b7694",
  accent:      "#4b8eff",
  accentSoft:  "#7eb3ff",
  accentGlow:  "#4b8eff22",
  success:     "#2dd97e",
  warn:        "#ffd166",
  dotGrid:     "#ffffff07",
  topGlow:     "#4b8eff12",
};

const LIGHT = {
  bg:          "#f2f4fb",
  surface:     "#e6eaf6",
  surfaceHigh: "#dae0f0",
  border:      "#c6cde2",
  borderHigh:  "#aab4d0",
  text:        "#1c2238",
  textStrong:  "#080c18",
  textMuted:   "#56607a",
  textDim:     "#76819b",
  accent:      "#2356d8",
  accentSoft:  "#4b8eff",
  accentGlow:  "#2356d814",
  success:     "#1aaa63",
  warn:        "#b8860b",
  dotGrid:     "#00000009",
  topGlow:     "#2356d80d",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STATIC TOKENS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const T = {
  font: {
    display: "'Syne', sans-serif",
    mono:    "'JetBrains Mono', monospace",
    body:    "'DM Sans', sans-serif",
  },
  radius: { sm:"3px", md:"6px", lg:"10px" },
  shadow: { card:"0 4px 32px rgba(0,0,0,.3)", glow:"0 0 24px rgba(75,142,255,.25)" },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CONTEXT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const ThemeCtx = createContext({ C: DARK, isDark: true, toggle: () => {} });
const useTheme = () => useContext(ThemeCtx);

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DYNAMIC CSS (regenerated on theme change)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const makeCSS = (C, isDark) => `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:56px}
body{
  background:${C.bg};color:${C.text};
  font-family:${T.font.body};font-size:15px;line-height:1.7;overflow-x:hidden;
  transition:background-color .55s cubic-bezier(.4,0,.2,1),color .55s cubic-bezier(.4,0,.2,1);
}
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:${C.bg}}
::-webkit-scrollbar-thumb{background:${C.borderHigh};border-radius:3px}
::-webkit-scrollbar-thumb:hover{background:${C.accent}}
body::before{content:'';position:fixed;inset:0;background-image:radial-gradient(circle,${C.dotGrid} 1px,transparent 1px);background-size:26px 26px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;top:0;left:0;right:0;height:600px;background:radial-gradient(ellipse 55% 45% at 50% -5%,${C.topGlow} 0%,transparent 70%);pointer-events:none;z-index:0}

#scroll-progress{position:fixed;top:0;left:0;right:0;height:2px;z-index:200;background:linear-gradient(90deg,${C.accent},${C.accentSoft});transform-origin:left}

/* reveals */
.reveal{opacity:0;transform:translateY(28px);transition:opacity .65s cubic-bezier(.22,.68,0,1.2),transform .65s cubic-bezier(.22,.68,0,1.2)}
.reveal.visible{opacity:1;transform:translateY(0)}
.reveal-left{opacity:0;transform:translateX(-32px);transition:opacity .65s .1s cubic-bezier(.22,.68,0,1.2),transform .65s .1s cubic-bezier(.22,.68,0,1.2)}
.reveal-left.visible{opacity:1;transform:translateX(0)}
.reveal-right{opacity:0;transform:translateX(32px);transition:opacity .65s .1s cubic-bezier(.22,.68,0,1.2),transform .65s .1s cubic-bezier(.22,.68,0,1.2)}
.reveal-right.visible{opacity:1;transform:translateX(0)}
.stagger>*{opacity:0;transform:translateY(20px);transition:opacity .5s cubic-bezier(.22,.68,0,1.2),transform .5s cubic-bezier(.22,.68,0,1.2)}
.stagger.visible>*:nth-child(1){opacity:1;transform:translateY(0);transition-delay:.05s}
.stagger.visible>*:nth-child(2){opacity:1;transform:translateY(0);transition-delay:.12s}
.stagger.visible>*:nth-child(3){opacity:1;transform:translateY(0);transition-delay:.19s}
.stagger.visible>*:nth-child(4){opacity:1;transform:translateY(0);transition-delay:.26s}
.stagger.visible>*:nth-child(5){opacity:1;transform:translateY(0);transition-delay:.33s}
.stagger.visible>*:nth-child(6){opacity:1;transform:translateY(0);transition-delay:.40s}

/* misc */
.bar-fill{width:0;transition:width 1s cubic-bezier(.22,.68,0,1.2)}
.card-hover{transition:transform .25s cubic-bezier(.22,.68,0,1.2),box-shadow .25s ease,border-color .25s ease}
.card-hover:hover{transform:translateY(-4px);box-shadow:${isDark?'0 4px 32px rgba(0,0,0,.45)':'0 4px 24px rgba(0,0,0,.12)'};border-color:${C.borderHigh}!important}
.tag{transition:color .2s,border-color .2s,background .2s}
#cursor-glow{position:fixed;pointer-events:none;z-index:9999;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,${C.accentGlow} 0%,transparent 70%);transform:translate(-50%,-50%);opacity:${isDark?1:0};transition:opacity .4s ease}

/* hamburger (mobile) */
.loader{display:flex;align-items:center;gap:0;transition:transform .4s cubic-bezier(.22,.68,0,1.2)}
.loader:hover{transform:rotate(90deg)}
.bar{display:inline-block;width:3px;height:16px;background-color:${C.textMuted};border-radius:10px;animation:scale-up4 1s linear infinite}
.bar:nth-child(2){height:26px;margin:0 4px;animation-delay:.25s}
.bar:nth-child(3){animation-delay:.5s}
@keyframes scale-up4{20%{background-color:${C.accentSoft};transform:scaleY(1.5)}40%{transform:scaleY(1)}}

/* drawer (mobile) */
.drawer-overlay{position:fixed;inset:0;z-index:149;background:rgba(4,6,10,.6);backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .4s ease}
.drawer-overlay.open{opacity:1;pointer-events:all}
.drawer-panel{position:fixed;top:0;right:0;bottom:0;width:min(320px,88vw);z-index:150;background:${C.surface};border-left:1px solid ${C.border};transform:translateX(100%);transition:transform .44s cubic-bezier(.22,.68,0,1.2),background-color .55s,border-color .55s;display:flex;flex-direction:column;overflow:hidden}
.drawer-panel.open{transform:translateX(0)}
.drawer-item{opacity:0;transform:translateX(20px);transition:opacity .35s cubic-bezier(.22,.68,0,1.2),transform .35s cubic-bezier(.22,.68,0,1.2)}
.drawer-panel.open .drawer-item:nth-child(1){opacity:1;transform:translateX(0);transition-delay:.06s}
.drawer-panel.open .drawer-item:nth-child(2){opacity:1;transform:translateX(0);transition-delay:.11s}
.drawer-panel.open .drawer-item:nth-child(3){opacity:1;transform:translateX(0);transition-delay:.16s}
.drawer-panel.open .drawer-item:nth-child(4){opacity:1;transform:translateX(0);transition-delay:.21s}
.drawer-panel.open .drawer-item:nth-child(5){opacity:1;transform:translateX(0);transition-delay:.26s}
.drawer-panel.open .drawer-item:nth-child(6){opacity:1;transform:translateX(0);transition-delay:.31s}
.drawer-panel.open .drawer-item:nth-child(7){opacity:1;transform:translateX(0);transition-delay:.36s}
.drawer-panel.open .drawer-item:nth-child(8){opacity:1;transform:translateX(0);transition-delay:.41s}
.submenu{overflow:hidden;max-height:0;transition:max-height .38s cubic-bezier(.22,.68,0,1.2),opacity .3s ease;opacity:0}
.submenu.open{max-height:200px;opacity:1}
.sub-item{transition:color .2s,background .2s,padding-left .2s}
.sub-item:hover{color:${C.accentSoft}!important;background:${C.accentGlow}!important;padding-left:28px!important}

/* ── TOP NAV BAR ── */
.nav-bar{
  position:fixed;top:0;left:0;right:0;z-index:100;height:56px;
  display:flex;align-items:center;justify-content:space-between;
  padding:0 clamp(18px,4vw,52px);
  background:${C.bg}e0;
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
  border-bottom:1px solid ${C.border};
  transition:background .55s,border-color .55s;
}
.nav-links{display:flex;align-items:center;gap:2px}
@media(max-width:800px){.nav-links{display:none}}
.nav-link{
  display:flex;align-items:center;gap:5px;
  padding:5px 10px;border-radius:6px;
  background:none;border:none;cursor:pointer;
  font-family:${T.font.mono};font-size:11px;letter-spacing:.05em;
  color:${C.textMuted};text-transform:uppercase;white-space:nowrap;
  transition:color .18s,background .18s;
}
.nav-link:hover{color:${C.text};background:${C.surface}}
.nav-link.active{color:${C.accent};background:${C.accentGlow}}
.nav-num{font-size:10px;opacity:.7;letter-spacing:.08em;color:inherit;line-height:1}
.nav-mobile-btn{display:none;align-items:center;justify-content:center;
  background:${C.surface};border:1px solid ${C.border};
  border-radius:6px;cursor:pointer;padding:0 12px;height:32px;
  transition:border-color .2s,box-shadow .2s}
.nav-mobile-btn:hover{border-color:${C.accent};box-shadow:0 0 0 1px ${C.accent}44}
@media(max-width:800px){.nav-mobile-btn{display:flex}}

/* keyframes */
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
.cursor-blink{animation:blink 1.1s step-end infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 ${C.success}44}50%{box-shadow:0 0 0 5px transparent}}
.pulse{animation:pulse 2s ease infinite}


/* toggle switch */
.toggle-switch{position:relative;width:56px;height:28px;--light:#d8dbe0;--dark:#28292c;flex-shrink:0}
.switch-label{position:absolute;width:100%;height:28px;background-color:var(--dark);border-radius:14px;cursor:pointer;border:2px solid var(--dark);transition:border-color .3s}
.checkbox{position:absolute;display:none}
.slider{position:absolute;width:100%;height:100%;border-radius:14px;transition:0.3s}
.checkbox:checked ~ .slider{background-color:var(--light)}
.slider::before{content:"";position:absolute;top:5px;left:5px;width:14px;height:14px;border-radius:50%;box-shadow:inset 7px -2px 0px 0px var(--light);background-color:var(--dark);transition:0.3s}
.checkbox:checked ~ .slider::before{transform:translateX(28px);background-color:var(--dark);box-shadow:none}

/* ripple */
.theme-ripple{position:fixed;border-radius:50%;pointer-events:none;z-index:9998;transform:scale(0);opacity:.1;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .7s ease}
.theme-ripple.go{transform:scale(1);opacity:0}

/* ── CRT intro ── */
@keyframes crt-flicker{
  0%{opacity:0}2%{opacity:.9}4%{opacity:.1}6%{opacity:1}8%{opacity:.2}
  10%{opacity:1}13%{opacity:.5}16%{opacity:1}
  100%{opacity:1}
}
/* Vraie ligne CRT : flash blanc vif au centre puis expansion */
@keyframes crt-line-expand{
  0%  {transform:scaleY(0);    opacity:0;  filter:brightness(1)}
  5%  {transform:scaleY(.004); opacity:1;  filter:brightness(8)}
  15% {transform:scaleY(.004); opacity:1;  filter:brightness(4)}
  45% {transform:scaleY(1);    opacity:1;  filter:brightness(1.4)}
  100%{transform:scaleY(1);    opacity:1;  filter:brightness(1)}
}
@keyframes crt-content-in{
  0%  {opacity:0;  filter:brightness(6) blur(8px) saturate(0)}
  25% {opacity:1;  filter:brightness(2) blur(2px) saturate(.5)}
  100%{opacity:1;  filter:brightness(1) blur(0)   saturate(1)}
}
/* Monitor entry — fade in with slight downward drift */
@keyframes monitor-enter{
  0%  {opacity:0; transform:translateY(12px) perspective(1200px) rotateX(1.5deg)}
  100%{opacity:1; transform:translateY(0)   perspective(1200px) rotateX(1.5deg)}
}
/* White flash before zoom resolves */
@keyframes crt-flash{
  0%  {opacity:0}
  30% {opacity:.7}
  100%{opacity:0}
}
/* FLIP: screen expands from its rect to fullscreen */
@keyframes crt-flip-expand{
  0%  { inset: var(--s-top) auto auto var(--s-left); width:var(--s-w); height:var(--s-h); border-radius:6px; }
  100%{ left:0; top:0; width:100vw; height:100vh; border-radius:0; }
}
@keyframes scanline-move{
  0%{transform:translateY(-100%)}
  100%{transform:translateY(100vh)}
}
@keyframes crt-flash{
  0%  {opacity:0}
  20% {opacity:.8}
  100%{opacity:0}
}
.crt-scanlines{
  position:absolute;inset:0;pointer-events:none;z-index:4;
  background:repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0,0,0,.18) 2px,
    rgba(0,0,0,.18) 4px
  );
}
.crt-sweep{
  position:absolute;left:0;right:0;height:40%;
  background:linear-gradient(180deg,transparent,rgba(75,142,255,.04),transparent);
  animation:scanline-move 3s linear infinite;
  pointer-events:none;z-index:5;
}
.crt-vignette{
  position:absolute;inset:0;pointer-events:none;z-index:3;
  background:radial-gradient(ellipse 80% 80% at 50% 50%,transparent 55%,rgba(0,0,0,.7) 100%);
}
.crt-glow{
  position:absolute;inset:-2px;pointer-events:none;z-index:6;
  border-radius:inherit;
  box-shadow:
    inset 0 0 30px rgba(75,142,255,.08),
    0 0 40px rgba(75,142,255,.12),
    0 0 80px rgba(75,142,255,.06);
}

/* glitch on name hover */
@keyframes glitch-1{0%,100%{clip-path:inset(0 0 98% 0);transform:translate(-2px,0)}20%{clip-path:inset(30% 0 50% 0);transform:translate(2px,0)}40%{clip-path:inset(60% 0 20% 0);transform:translate(-1px,0)}60%{clip-path:inset(80% 0 5% 0);transform:translate(1px,0)}80%{clip-path:inset(10% 0 80% 0);transform:translate(-2px,0)}}
@keyframes glitch-2{0%,100%{clip-path:inset(50% 0 30% 0);transform:translate(2px,0)}25%{clip-path:inset(10% 0 85% 0);transform:translate(-2px,0)}50%{clip-path:inset(70% 0 10% 0);transform:translate(1px,0)}75%{clip-path:inset(20% 0 65% 0);transform:translate(-1px,0)}}
.glitch-wrap{position:relative;display:inline-block}
.glitch-wrap:hover .glitch-a{animation:glitch-1 .4s steps(1) forwards}
.glitch-wrap:hover .glitch-b{animation:glitch-2 .4s steps(1) forwards}
.glitch-a,.glitch-b{position:absolute;top:0;left:0;width:100%;pointer-events:none;opacity:0}
.glitch-wrap:hover .glitch-a{opacity:1;color:${C.accentSoft};mix-blend-mode:screen}
.glitch-wrap:hover .glitch-b{opacity:1;color:${C.accentSoft};mix-blend-mode:screen}

/* hero scan line — fires once on load */
@keyframes scan{0%{top:-2px;opacity:.6}100%{top:100%;opacity:0}}
.hero-scan{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,${C.accent},transparent);animation:scan 1.4s .3s cubic-bezier(.4,0,.2,1) forwards;pointer-events:none;z-index:2}

/* hero meta strip */
.hero-meta{
  display:flex;align-items:center;gap:0;
  font-family:${T.font.mono};font-size:11px;
  color:${C.textMuted};letter-spacing:.06em;
  border-top:1px solid ${C.border};
  padding-top:20px;margin-top:8px;
}
.hero-meta-item{padding-right:24px;margin-right:24px;border-right:1px solid ${C.border}}
.hero-meta-item:last-child{border-right:none;padding-right:0;margin-right:0}

/* terminal card refined */
.term-card{
  background:${C.surface};
  border:1px solid ${C.border};
  border-radius:${T.radius.lg};
  overflow:hidden;position:relative;
}
.term-card-accent{
  position:absolute;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,${C.accent},${C.accentSoft},transparent);
}

/* ── SKILL TREE ── */
.skill-tree-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 72px}
@media(max-width:720px){.skill-tree-grid{grid-template-columns:1fr}}
.skill-tree-col{position:relative;padding-left:30px}
.skill-tree-col::before{
  content:'';position:absolute;left:5px;top:6px;bottom:6px;width:1px;
  background:linear-gradient(180deg,transparent,${C.accent}44 15%,${C.accent}44 85%,transparent);
}
.skill-node{position:relative;margin-bottom:34px}
.skill-node:last-child{margin-bottom:0}
.skill-node::before{
  content:'';position:absolute;left:-24px;top:8px;width:18px;height:1px;
  background:${C.borderHigh};transition:background .2s;
}
.skill-node:hover::before{background:rgb(var(--sac))}
.skill-node-dot{
  position:absolute;left:-31px;top:3px;width:11px;height:11px;
  border-radius:50%;background:rgb(var(--sac));border:2px solid ${C.surface};
  box-shadow:0 0 4px rgba(var(--sac),.25);transition:box-shadow .25s;z-index:1;
}
.skill-node:hover .skill-node-dot{box-shadow:0 0 10px rgba(var(--sac),.5)}
.skill-node-label{
  font-family:'Syne',sans-serif;font-size:15px;font-weight:700;letter-spacing:-.01em;
  color:${C.textStrong};margin-bottom:10px;transition:color .2s;
}
.skill-node:hover .skill-node-label{color:${isDark?C.accentSoft:C.accent}}
.skill-node-tags{display:flex;flex-wrap:wrap;gap:6px}
.skill-tag-item{
  font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.02em;
  padding:4px 10px;border-radius:3px;cursor:default;
  background:rgba(var(--sac),${isDark?.06:.07});color:${C.text};border:1px solid rgba(var(--sac),${isDark?.22:.3});
  transition:background .15s,color .15s,border-color .15s;
}

/* ── PROJECT GRID ── */
.proj-grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
  gap:18px;
}
.proj-card{
  border:1px solid ${C.border};border-radius:12px;
  background:${C.surface};overflow:hidden;cursor:pointer;
  position:relative;
  transition:transform .25s cubic-bezier(.22,.68,0,1.2),
             box-shadow .25s ease,border-color .25s ease;
}
.proj-card:hover{
  transform:translateY(-5px);
  box-shadow:0 12px 40px rgba(0,0,0,.35),0 0 0 1px rgba(75,142,255,.18);
  border-color:${C.borderHigh};
}
.proj-card-bar{
  height:2px;width:100%;
  opacity:0;transition:opacity .25s ease;
}
.proj-card:hover .proj-card-bar{opacity:1}
.proj-card-body{padding:22px 24px 20px}
.proj-card-header{
  display:flex;justify-content:space-between;align-items:center;
  margin-bottom:14px;
}
.proj-card-num{
  font-family:'JetBrains Mono',monospace;font-size:11px;
  letter-spacing:.16em;text-transform:uppercase;opacity:.9;
}
.proj-card-badge{
  font-family:'JetBrains Mono',monospace;font-size:11px;
  letter-spacing:.07em;text-transform:uppercase;
  padding:3px 9px;border-radius:4px;
}
.proj-card-title{
  font-family:'Syne',sans-serif;font-weight:700;font-size:15.5px;
  line-height:1.3;margin-bottom:10px;letter-spacing:-.01em;
}
.proj-card-desc{
  font-size:12.5px;line-height:1.7;margin-bottom:18px;
  color:${C.textMuted};
}
.proj-card-footer{
  display:flex;justify-content:space-between;
  align-items:flex-end;gap:8px;
}
.proj-card-arrow{
  font-family:'JetBrains Mono',monospace;font-size:13px;
  flex-shrink:0;opacity:.5;transition:opacity .2s,transform .2s;
}
.proj-card:hover .proj-card-arrow{opacity:1;transform:translateX(3px)}

/* modal */
.proj-modal-bg{
  position:fixed;inset:0;z-index:5000;
  background:rgba(4,6,10,.92);backdrop-filter:blur(16px);
  display:flex;align-items:center;justify-content:center;padding:24px;
  animation:modal-fade-in .2s ease forwards;
}
@keyframes modal-fade-in{from{opacity:0}to{opacity:1}}
.proj-modal{
  background:${C.surface};border:1px solid ${C.borderHigh};border-radius:14px;
  max-width:540px;width:100%;padding:36px;position:relative;
  box-shadow:0 32px 80px rgba(0,0,0,.7),0 0 0 1px rgba(75,142,255,.08);
  animation:modal-up .28s cubic-bezier(.22,.68,0,1.2) forwards;
  max-height:88vh;overflow-y:auto;
}
@keyframes modal-up{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes live-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
.live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:rgb(40,200,120);animation:live-pulse 2s ease-in-out infinite}
@keyframes shimmer{0%{background-position:-400px 0}100%{background-position:400px 0}}
.skeleton{background:${isDark?'linear-gradient(90deg,rgba(255,255,255,.04) 25%,rgba(255,255,255,.08) 50%,rgba(255,255,255,.04) 75%)':'linear-gradient(90deg,rgba(0,0,0,.04) 25%,rgba(0,0,0,.08) 50%,rgba(0,0,0,.04) 75%)'};background-size:400px 100%;animation:shimmer 1.4s ease-in-out infinite}
`;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// HOOKS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function useInView(ref, options = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15, ...options }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      const s  = el.scrollTop || document.body.scrollTop;
      const t  = el.scrollHeight - el.clientHeight;
      setP(t ? s / t : 0);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return p;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DATA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SKILL_DOMAINS = [
  {
    id:"networks", label:"Réseaux & Protocoles", accent:"196,150,92",
    items:["TCP/IP","Modèle OSI","DNS / DHCP","HTTP / HTTPS","ARP","ICMP","mDNS","VPN","Wi-Fi (WPA2/3)","Routage inter-VLAN","NAT / PAT","Analyse de trafic","Wireshark","DMZ / segmentation","pfSense","Filtrage au moindre privilège","ACL Tailscale"],
  },
  {
    id:"linux", label:"Systèmes Linux", accent:"96,160,146",
    items:["Debian / Ubuntu","Administration Linux","iptables","SSH","Systemd","Gestion des droits","Logs & Monitoring","Pare-feu","Apache / Nginx","Samba / NFS","Cron","Audit de sécurité","UFW","SSH par clé uniquement","Durcissement (hardening)","Sandbox systemd","PostgreSQL","Sauvegardes restic","Raspberry Pi","Services Linux (systemd units)","Mises à jour de sécurité"],
  },
  {
    id:"windows", label:"Windows & Active Directory", accent:"92,148,184",
    items:["Windows Server 2019/2022","Active Directory","GPO","DHCP / DNS Windows","Remote Desktop","PowerShell","Gestion des utilisateurs","NTFS / partages","Hyper-V","VirtualBox","VMware","Microsoft 365","Azure","Entra ID","Microsoft Defender","LAPS","Support utilisateur","Modèle AGDLP","Délégation de contrôle","Politique de mots de passe (PSO)","GLPI","Windows Admin Center","RSAT","Recettes de tests automatisées"],
  },
  {
    id:"dev", label:"Développement", accent:"102,164,128",
    items:["Python 3.10+","Bash 5+","HTML / CSS","JavaScript","PHP","Git / GitHub","API REST","Raw Sockets","WebGL 3D","Scripts système","Terminal UI","FastAPI","Tests pytest / Pester","Node.js","Rust","PWA","JSON / TOML","Intégration continue"],
  },
  {
    id:"infra", label:"Infrastructure & DevOps", accent:"110,140,200",
    items:["Docker","Docker Compose","Traefik","CI/CD GitHub Actions","GitOps","WSL2","GPU Passthrough","Nginx","Reverse Proxy","Monitoring réseau","Grafana","Prometheus","Authentik SSO","Tailscale","n8n","Proxmox VE","Caddy","CA interne / HTTPS","Snapshots & sauvegardes","Images Docker multi-architecture","Releases & SemVer","Bastion SSH"],
  },
  {
    id:"offensive", label:"Sécurité offensive", accent:"190,110,110",
    items:["Nmap / NSE","Wireshark","Reconnaissance réseau","Port scan TCP SYN","OS Fingerprinting","Banner Grabbing","CVE Enrichissement","ARP Discovery","SSL / TLS","fail2ban","IDS / IPS","2FA / TOTP","Détection de connexions suspectes","En-têtes HSTS / COOP","Moindre privilège","Passkeys / WebAuthn","Journal d'audit","Audit de posture","Détection de ransomware","Analyse de code (CodeQL)","Scan de vulnérabilités (Trivy)","Dependabot / OpenSSF Scorecard"],
  },
  {
    id:"ai", label:"IA & LLM", accent:"142,120,190",
    items:["LLM Self-Hosted","Ollama","CrewAI","LoRA Fine-tuning","Vision Multimodale","RAG","Mémoire long terme","Agents autonomes"],
  },
];

const PROJECTS = [
  { num:"01", status:"wip", title:"Corvus — bastion SSH de poche",
    desc:"Bastion SSH auto-hébergé, utilisable depuis le navigateur du téléphone via Tailscale : terminal, fichiers, git, supervision et défense. Sans cloud, sans télémétrie, sans IA.",
    detail:"Application web (PWA) Node.js pensée d'abord pour le téléphone : terminal, fichiers, git, supervision et Docker sur ses machines en SSH. Comptes avec TOTP obligatoire, passkeys, rôles, droits par hôte et journal d'audit infalsifiable. Agent facultatif en Rust (3 Mo, aucun port ouvert sur l'hôte) : retour arrière sur les fichiers, aperçu des commandes risquées, radiographie des processus, blocage de ransomware. Audit de posture par hôte avec corrections guidées, playbooks désactivés par défaut, notifications configurables, comparaison de configurations entre hôtes. Livré en archive Linux et image Docker (amd64, arm64), avec CI, CodeQL et OpenSSF Scorecard. Écoute uniquement en local, exposé par tailscale serve.",
    tags:["Node.js","Rust","SSH","Tailscale","Docker","Sécurité"], github:"https://github.com/spp4tme/Corvus-" },
  { num:"02", status:"wip", title:"Fire-UX",
    desc:"Script Bash interactif pour administrer le pare-feu Linux via iptables depuis un terminal coloré et structuré — sans connaître la syntaxe iptables par cœur.",
    detail:"Interface CLI entièrement en Bash pur. Gestion des règles iptables (INPUT, OUTPUT, FORWARD), persistance des règles, mode interactif avec menus colorés. Compatible Linux, Bash 5+, licence MIT.",
    tags:["Bash","iptables","Linux"], github:"https://github.com/spp4tme/fire-ux" },
  { num:"03", status:"wip", title:"NETMAP",
    desc:"Scanner réseau offensif en Python pur — zéro dépendance externe. Découverte ARP + mDNS, port scan TCP SYN, banner grabbing, fingerprinting OS, enrichissement CVE.",
    detail:"Scanner réseau écrit en Python 3.10+ sans aucune dépendance externe. Découverte d'hôtes via ARP + mDNS/Bonjour, mesure de latence ICMP, port scan TCP SYN, banner grabbing, fingerprinting OS, enrichissement CVE automatique, rapport WebGL 3D interactif. Licence MIT.",
    tags:["Python","Réseau","Sécurité"], github:"https://github.com/spp4tme/NETMAP" },
  { num:"04", status:"wip", title:"Jarvis — Self-Hosted AI Stack",
    desc:"16 services Docker orchestrés localement — LLM self-hosted, agents IA, mémoire long terme, vision, sandbox, fine-tuning, contrôle PC par gestes. Zéro cloud obligatoire.",
    detail:"Stack complète : Ollama (6 modèles dont deepseek-r1:14b, qwen2.5-coder, llava), LiteLLM proxy, Open WebUI, 5 agents CrewAI spécialisés (research/code/rag/devops/security), IA constitutionnelle, vote multi-modèles, mémoire Mem0+Qdrant, vision LLaVA+Moondream, sandbox Docker isolée, fine-tuning LoRA Unsloth, CLI assistant (9 outils), contrôle PC par gestes MediaPipe, code reviewer webhook GitHub, infrastructure auto-réparatrice, CI/CD GitHub Actions + scan Trivy quotidien, GitOps webhook, reverse proxy Traefik TLS, accès distant Tailscale. 27 tests pytest.",
    tags:["Docker","WSL2","LLM","CrewAI"], github:null, restricted:true },
  { num:"05", status:"wip", title:"vazy",
    desc:"Outil PowerShell qui monte une salle de TP virtualisée à la commande — une ligne, une VM prête en quelques secondes. Zéro dépendance : rien de plus que ce que Windows livre.",
    detail:"Provisionnement de machines virtuelles par clones liés VMware : création, remise à zéro par instantané, VM éphémères, labos multi-machines décrits en JSON, réserve de VM chaudes, personnalisation de l'invité par guestinfo (nom d'hôte, adressage statique, clé SSH), écran distant VNC, rapport HTML, sortie JSON. Architecture en trois couches — interface, logique, pilote d'hyperviseur — dont le contrat est vérifié par analyse syntaxique : un second pilote VirtualBox prouve mécaniquement la portabilité. 246 tests Pester qui tournent sans hyperviseur grâce à un faux pilote, intégration continue GitHub Actions (tests, PSScriptAnalyzer, syntaxe, encodage). PowerShell 5.1, aucune dépendance externe.",
    tags:["PowerShell","VMware","Automatisation","Tests"], github:"https://github.com/spp4tme/VAZY" },
  { num:"06", status:"wip", title:"Bourse — alertes marché auto-hébergées",
    desc:"Application web d'alertes boursières et crypto hébergée sur un Raspberry Pi : HTTPS, double authentification, notifications push, compte démo de type courtier. Aucun service cloud payant.",
    detail:"Application FastAPI + PostgreSQL avec worker planifié, sources de données gratuites, signaux coupés automatiquement quand leur fiabilité n'est pas prouvée statistiquement. Sécurité : double authentification TOTP avec codes de secours, journal des connexions et alerte push sur nouvelle adresse, déconnexion des autres appareils, sessions à durée limitée, mots de passe hachés (bcrypt), en-têtes HSTS/COOP, protection contre l'injection de formules CSV, audit complet suivi de correctifs. Exploitation : services systemd cloisonnés (sandbox), Caddy en reverse proxy HTTPS avec autorité de certification locale, pare-feu limité au réseau local et à Tailscale, sauvegardes automatiques surveillées, page de santé. 517 tests automatisés.",
    tags:["Python","FastAPI","PostgreSQL","Sécurité","2FA"], github:null, restricted:true },
  { num:"07", status:"wip", title:"Serveur Raspberry Pi 5 sécurisé",
    desc:"Raspberry Pi 5 transformé en serveur d'hébergement durci : accès SSH par clé uniquement, pare-feu UFW, comptes cloisonnés, accès distant par Tailscale.",
    detail:"Ubuntu 24.04 sur SSD USB. Séparation des rôles par comptes dédiés (administration, application, services) avec dossiers personnels fermés aux autres comptes ; SSH par clé uniquement, connexion root interdite ; UFW : règles limitées au réseau local et à l'interface Tailscale, nettoyage des règles devenues inutiles lors d'un audit ; reverse proxy Caddy avec HTTPS interne ; services systemd avec protections (ProtectHome, bac à sable) ; sauvegardes restic puis sauvegarde applicative surveillée ; supervision Prometheus / Grafana ; mises à jour de sécurité et redémarrage noyau planifiés ; accès distant via Tailscale sans exposition sur Internet.",
    tags:["Linux","UFW","SSH","Tailscale","Hardening"], github:null, restricted:true },
  { num:"08", status:"done", title:"Ateliers Proxmox M2L — DMZ, Active Directory, GLPI",
    desc:"Trois ateliers sur un nœud Proxmox VE : architecture réseau WAN / LAN / DMZ derrière pfSense, domaine Active Directory complet, et GLPI pour le parc et les tickets. Accès distant isolé par Tailscale.",
    detail:"DMZ : pare-feu pfSense à trois interfaces, client Windows en LAN, serveurs Nginx en DMZ (HTTP puis HTTPS auto-signé), filtrage au moindre privilège, NAT, fiche de recette avec tests des flux autorisés et bloqués. Active Directory : domaine m2l.lan, unités d'organisation, comptes, groupes (modèle AGDLP), partages et droits NTFS, quatre GPO, politique de mots de passe différenciée, délégation de réinitialisation de mots de passe, administration à distance (RSAT), recette automatisée de 52 tests, scripts PowerShell rejouables. GLPI : VM Debian (Apache / PHP / MariaDB), inventaire du parc avec agent GLPI, profils et droits, gestion des tickets, sauvegarde. Sécurisation de l'accès au nœud : seconde instance Tailscale isolée, ACL avec tests intégrés interdisant tout flux du serveur vers le poste.",
    tags:["Proxmox","pfSense","Active Directory","GLPI","Tailscale"], github:null, restricted:true },
];


const NAV_MENU = [
  { id:"hero",     label:"Accueil",        icon:"◎", num:"00", subs:[] },
  { id:"about",    label:"À propos",       icon:"◈", num:"01", subs:[] },
  { id:"timeline", label:"Parcours",       icon:"◌", num:"02", subs:[] },
  { id:"skills",   label:"Compétences",    icon:"◉", num:"03", subs:[] },
  { id:"e5",       label:"Tableau E5",     icon:"◐", num:"04", subs:[] },
  { id:"certs",    label:"Certifications", icon:"◑", num:"05", subs:[] },
  { id:"projects", label:"Projets",        icon:"◇", num:"06", subs:[] },
  { id:"lab",      label:"Lab",            icon:"◈", num:"07", subs:[] },
  { id:"veille",   label:"Veille",         icon:"◍",  num:"08", subs:[] },
  { id:"contact",  label:"Contact",        icon:"◻", num:"09", subs:[] },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// THEME TOGGLE — custom moon/sun switch
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  const [ripple, setRipple] = useState(null);
  const ref = useRef();

  const handleChange = () => {
    if (ref.current) {
      const r  = ref.current.getBoundingClientRect();
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const d  = Math.hypot(window.innerWidth, window.innerHeight) * 2.2;
      setRipple({ cx, cy, d, color: isDark ? LIGHT.accent : DARK.accent });
      setTimeout(() => setRipple(null), 750);
    }
    toggle();
  };

  return (
    <>
      {ripple && (
        <div className="theme-ripple go" style={{
          left: ripple.cx - ripple.d / 2, top: ripple.cy - ripple.d / 2,
          width: ripple.d, height: ripple.d, background: ripple.color,
        }} />
      )}
      <div ref={ref} className="toggle-switch">
        <label className="switch-label">
          <input type="checkbox" className="checkbox" checked={!isDark} onChange={handleChange} />
          <span className="slider" />
        </label>
      </div>
    </>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ATOMIC COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function SectionLabel({ children }) {
  const { C } = useTheme();
  return (
    <div style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".18em",
      textTransform:"uppercase", color:C.accent, marginBottom:16,
      display:"flex", alignItems:"center", gap:12 }}>
      <span style={{ display:"inline-block", width:24, height:1, background:C.accent }} />
      {children}
    </div>
  );
}

function Tag({ children, accent }) {
  const { C } = useTheme();
  return (
    <span className="tag" style={{
      fontFamily:T.font.mono, fontSize:11, letterSpacing:".06em",
      textTransform:"uppercase", padding:"4px 10px", borderRadius:T.radius.sm,
      border:`1px solid ${accent ? C.accent+"44" : C.borderHigh}`,
      color:accent ? C.accentSoft : C.textMuted,
      background:accent ? C.accentGlow : "transparent",
      cursor:"default",
    }}>
      {children}
    </span>
  );
}

function Divider() {
  const { C } = useTheme();
  return <div style={{ height:1, background:`linear-gradient(90deg,transparent,${C.borderHigh},transparent)`, margin:"0 clamp(24px,10vw,180px)" }} />;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SKILL TREE NODE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function SkillNode({ domain }) {
  return (
    <div className="skill-node" style={{ "--sac": domain.accent }}>
      <div className="skill-node-dot" />
      <div className="skill-node-label">{domain.label}</div>
      <div className="skill-node-tags">
        {domain.items.map(item => (
          <span key={item} className="skill-tag-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

// project card with accordion
// colour palette per project index — cybersecurity blues/greens
const PROJ_COLORS = [
  "75,142,255",   // accent
  "100,160,255",
  "55,120,240",
  "90,150,255",
  "65,130,255",
  "110,170,255",
];

function ProjectModal({ project, onClose, C }) {
  const idx   = PROJECTS.findIndex(p => p.num === project.num);
  const color = PROJ_COLORS[idx % PROJ_COLORS.length];
  const done  = project.status === "done";

  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return ReactDOM.createPortal(
    <div className="proj-modal-bg" onClick={onClose}>
      <div className="proj-modal" onClick={e => e.stopPropagation()}
        style={{ "--mc": color }}>

        {/* colored header strip */}
        <div style={{
          margin:"-36px -36px 28px",
          padding:"24px 28px 20px",
          background:`linear-gradient(135deg, rgba(${color},.12) 0%, rgba(${color},.04) 100%)`,
          borderBottom:`1px solid rgba(${color},.2)`,
          borderRadius:"14px 14px 0 0",
          position:"relative", overflow:"hidden",
        }}>
          {/* accent line top */}
          <div style={{
            position:"absolute", top:0, left:0, right:0, height:2,
            background:`linear-gradient(90deg, rgba(${color},1), rgba(${color},.3), transparent)`,
          }} />

          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <div style={{ fontFamily:T.font.mono, fontSize:11, color:`rgba(${color},1)`,
                letterSpacing:".14em", textTransform:"uppercase", marginBottom:10, opacity:.75 }}>
                // {project.num}
              </div>
              <h3 style={{ fontFamily:T.font.display, fontSize:"clamp(18px,2.2vw,26px)",
                fontWeight:800, color:C.textStrong, letterSpacing:"-.02em", lineHeight:1.15 }}>
                {project.title}
              </h3>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:10 }}>
              <button onClick={onClose} style={{
                width:28, height:28, borderRadius:T.radius.sm,
                background:"none", border:`1px solid ${C.border}`,
                color:C.textMuted, cursor:"pointer", fontSize:13,
                display:"flex", alignItems:"center", justifyContent:"center",
                transition:"color .2s, border-color .2s, background .2s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.color=C.textStrong;e.currentTarget.style.borderColor=C.borderHigh;e.currentTarget.style.background=C.surfaceHigh}}
              onMouseLeave={e=>{e.currentTarget.style.color=C.textMuted;e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background="none"}}>
                ✕
              </button>
              <span style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".08em",
                textTransform:"uppercase", padding:"3px 9px", borderRadius:T.radius.sm,
                color:done?C.success:C.warn,
                border:`1px solid ${done?C.success+"44":C.warn+"44"}`,
                background:done?C.success+"08":C.warn+"08" }}>
                {done ? "Terminé" : "En cours"}
              </span>
            </div>
          </div>
        </div>

        {/* body */}
        <p style={{ fontSize:13.5, color:C.textMuted, lineHeight:1.85, marginBottom:22 }}>
          {project.desc}
        </p>

        <div style={{ padding:"18px 20px", borderRadius:T.radius.md,
          background:C.bg, border:`1px solid ${C.border}`, marginBottom:22 }}>
          <div style={{ fontFamily:T.font.mono, fontSize:11, color:`rgba(${color},.8)`,
            letterSpacing:".14em", textTransform:"uppercase", marginBottom:10 }}>
            Détails techniques
          </div>
          <p style={{ fontSize:13, color:C.textMuted, lineHeight:1.85 }}>
            {project.detail}
          </p>
        </div>

        <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
          {project.tags.map((t,i) => <Tag key={t} accent={i===0}>{t}</Tag>)}
        </div>

        {project.restricted && (
          <div style={{ marginTop:18, padding:"14px 18px", borderRadius:T.radius.sm,
            border:`1px solid ${C.warn}55`, background:`${C.warn}0a`,
            display:"flex", alignItems:"flex-start", gap:12 }}>
            <span style={{ fontSize:16, flexShrink:0, marginTop:1 }}>⚠</span>
            <div>
              <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.warn,
                letterSpacing:".14em", textTransform:"uppercase", marginBottom:8, fontWeight:700 }}>
                Dépôt privé
              </div>
              <p style={{ fontFamily:T.font.mono, fontSize:11.5, color:C.textMuted, lineHeight:1.75 }}>
                Pour des raisons de sécurité, de confidentialité, de propriété intellectuelle,
                de stabilité de l'infrastructure, de protection des données traitées localement,
                et parce que certains composants sont liés à un usage professionnel en entreprise,
                ce dépôt n'est pas accessible publiquement. Tout accès complet au code source est soumis à un accord commercial préalable.
              </p>
            </div>
          </div>
        )}

        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer"
            style={{ marginTop:18, display:"inline-flex", alignItems:"center", gap:7,
              fontFamily:T.font.mono, fontSize:11, letterSpacing:".08em",
              textTransform:"uppercase", color:`rgba(${color},1)`, textDecoration:"none",
              border:`1px solid rgba(${color},.35)`, padding:"8px 16px",
              borderRadius:T.radius.sm, transition:"background .2s" }}
            onMouseEnter={e=>e.currentTarget.style.background=`rgba(${color},.08)`}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/>
            </svg>
            Voir sur GitHub
          </a>
        )}
      </div>
    </div>,
  document.body
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CHEVRON
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Chevron({ open }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"
      style={{ transition:"transform .32s cubic-bezier(.22,.68,0,1.2)", transform:open?"rotate(90deg)":"rotate(0deg)", flexShrink:0 }}>
      <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NAVBAR — top bar + mobile drawer
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Navbar() {
  const { C } = useTheme();
  const [open, setOpen]  = useState(false);
  const [sub,  setSub]   = useState(null);
  const [active, setAct] = useState("hero");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => { es.forEach(e => { if (e.isIntersecting) setAct(e.target.id); }); },
      { threshold: 0.35 }
    );
    NAV_MENU.forEach(n => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setOpen(false); };

  return (
    <>
      {/* ── Top nav bar ── */}
      <div className="nav-bar">
        {/* Logo */}
        <button onClick={() => go("hero")} style={{
          fontFamily:T.font.mono, fontSize:13, color:C.accent,
          background:"none", border:"none", cursor:"pointer", padding:0,
          letterSpacing:".05em", flexShrink:0,
        }}>
          <span style={{ color:C.textMuted }}>root@anthony</span>
          <span style={{ color:C.textDim }}>:</span>
          <span style={{ color:C.textMuted }}>~</span>
          <span style={{ color:C.accent }}>#</span>
        </button>

        {/* Links — desktop */}
        <nav className="nav-links">
          {NAV_MENU.map(item => (
            <button key={item.id}
              className={`nav-link${active === item.id ? " active" : ""}`}
              onClick={() => go(item.id)}>
              <span className="nav-num">{item.num}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: theme toggle + mobile hamburger */}
        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          <ThemeToggle />
          <button className="nav-mobile-btn" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <div className="loader">
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </div>
          </button>
        </div>
      </div>

      <div className={`drawer-overlay ${open?"open":""}`} onClick={() => setOpen(false)} />

      <div className={`drawer-panel ${open?"open":""}`}>
        {/* Header */}
        <div style={{ padding:"20px 28px 18px", borderBottom:`1px solid ${C.border}`,
          display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div>
            <div style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".16em",
              textTransform:"uppercase", color:C.accent, marginBottom:4 }}>Navigation</div>
            <div style={{ fontFamily:T.font.mono, fontSize:13,
              color:C.text, letterSpacing:".04em" }}>
              <span style={{color:C.textMuted}}>root@anthony:</span><span style={{color:C.textMuted}}>~</span><span style={{color:C.accent}}>#</span>
            </div>
          </div>
          <button onClick={() => setOpen(false)}
            style={{ width:34, height:34, borderRadius:T.radius.md, background:"none",
              border:`1px solid ${C.border}`, color:C.textMuted, cursor:"pointer",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:16, transition:"color .2s,border-color .2s,background .2s" }}
            onMouseEnter={e => { e.currentTarget.style.color=C.accent; e.currentTarget.style.borderColor=C.accent; e.currentTarget.style.background=C.accentGlow; }}
            onMouseLeave={e => { e.currentTarget.style.color=C.textMuted; e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background="none"; }}
          >✕</button>
        </div>

        {/* Accent line */}
        <div style={{ position:"absolute", top:0, left:0, bottom:0, width:2,
          background:`linear-gradient(180deg,transparent,${C.accent},${C.accentSoft},transparent)`,
          opacity:.35, pointerEvents:"none" }} />

        {/* Items */}
        <nav style={{ flex:1, overflowY:"auto", padding:"12px 0" }}>
          {NAV_MENU.map((item, i) => {
            const isAct  = active === item.id;
            const subOp  = sub === i;
            const hasSub = item.subs.length > 0;
            return (
              <div key={item.id} className="drawer-item">
                <button onClick={() => hasSub ? setSub(p => p===i?null:i) : go(item.id)}
                  style={{ width:"100%", display:"flex", alignItems:"center", gap:14,
                    padding:"13px 28px",
                    background:isAct?C.accentGlow:"none",
                    border:"none", borderLeft:`2px solid ${isAct?C.accent:"transparent"}`,
                    cursor:"pointer", textAlign:"left", transition:"background .2s,border-color .2s" }}
                  onMouseEnter={e => { if (!isAct) e.currentTarget.style.background="#00000006"; }}
                  onMouseLeave={e => { if (!isAct) e.currentTarget.style.background="none"; }}>
                  <span style={{ fontFamily:T.font.mono, fontSize:11,
                    color:isAct?C.accent:C.textDim, letterSpacing:".06em", flexShrink:0 }}>{item.num}</span>
                  <span style={{ fontSize:12, color:isAct?C.accent:C.textMuted, flexShrink:0 }}>{item.icon}</span>
                  <span style={{ fontFamily:T.font.display, fontSize:16, fontWeight:600,
                    color:isAct?C.textStrong:C.text, flex:1, letterSpacing:"-.01em" }}>{item.label}</span>
                  {hasSub && <span style={{ color:subOp?C.accent:C.textDim }}><Chevron open={subOp} /></span>}
                </button>

                {hasSub && (
                  <div className={`submenu ${subOp?"open":""}`}>
                    {item.subs.map(s => (
                      <button key={s.label} className="sub-item"
                        onClick={() => { window.open(s.href,"_blank"); setOpen(false); }}
                        style={{ width:"100%", display:"flex", alignItems:"center", gap:10,
                          padding:"10px 24px 10px 64px", background:"none", border:"none",
                          cursor:"pointer", textAlign:"left" }}>
                        <span style={{ width:4, height:4, borderRadius:"50%", background:C.textDim, flexShrink:0 }} />
                        <span style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".06em",
                          color:C.textMuted, textTransform:"uppercase" }}>{s.label}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div style={{ height:1, background:C.border, margin:"0 28px", opacity:.5 }} />
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding:"16px 28px", borderTop:`1px solid ${C.border}`, flexShrink:0,
          display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim,
            letterSpacing:".08em" }}>anthony@portfolio</span>
          <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim,
            letterSpacing:".06em" }}>v2025</span>
        </div>
      </div>
    </>
  );
}


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TYPEWRITER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Typewriter({ text, style }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(""); setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(interval); setDone(true); }
    }, 55);
    return () => clearInterval(interval);
  }, [text]);
  return (
    <span style={style}>
      {displayed}
      {!done && <span className="cursor-blink" style={{ opacity:.7 }}>|</span>}
    </span>
  );
}

// hero components
function GlitchName({ children, style }) {
  return (
    <span className="glitch-wrap" style={style}>
      {children}
      <span className="glitch-a" aria-hidden="true">{children}</span>
      <span className="glitch-b" aria-hidden="true">{children}</span>
    </span>
  );
}

// ASCII art — 5-line banner





function Hero() {
  const { C } = useTheme();
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  const tr = (d, extra = {}) => ({
    opacity:   loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(22px)",
    transition:`opacity .8s ${d}s cubic-bezier(.22,.68,0,1.2),transform .8s ${d}s cubic-bezier(.22,.68,0,1.2)`,
    ...extra,
  });

  const META = [
    { label:"IPSSI, Paris" },
    { label:"BTS SIO · SISR" },
    { label:"En alternance" },
  ];

  return (
    <section id="hero" style={{ height:"100vh", display:"flex", flexDirection:"column",
      justifyContent:"center", padding:"0 clamp(24px,8vw,140px)",
      position:"relative", zIndex:1, overflow:"hidden" }}>

      {/* one-time scan line on load */}
      {loaded && <div className="hero-scan" />}

      {/* large ghost monogram — decorative */}
      <div aria-hidden style={{
        position:"absolute", right:"-5%", top:"50%",
        transform:"translateY(-50%)",
        fontFamily:T.font.display, fontWeight:800,
        fontSize:"clamp(280px,30vw,480px)",
        letterSpacing:"-.06em", lineHeight:1,
        color:C.textStrong, opacity: .025,
        userSelect:"none", pointerEvents:"none",
        zIndex:0,
      }}>AC</div>

      <div style={{ maxWidth:680, position:"relative", zIndex:1 }}>

          {/* eyebrow */}
          <div style={{ ...tr(.05), display:"flex", alignItems:"center", gap:12, marginBottom:36 }}>
            <span style={{ width:32, height:1, background:C.accent, flexShrink:0 }} />
            <span style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".2em",
              textTransform:"uppercase", color:C.accent, opacity:.9 }}>
              Systèmes, Réseaux & Cybersécurité
            </span>
          </div>

          {/* name */}
          <h1 style={{ ...tr(.12), fontFamily:T.font.display, fontWeight:800,
            fontSize:"clamp(52px,7.5vw,96px)", letterSpacing:"-.03em", lineHeight:1,
            color:C.textStrong, marginBottom:24 }}>
            Anthony<br />
            <GlitchName style={{ color:C.accent }}>Cernon</GlitchName>
            <span className="cursor-blink" style={{
              color:C.accent, fontWeight:300, fontSize:".7em", verticalAlign:"middle",
              marginLeft:4, transition:"color .5s" }}>█</span>
          </h1>

          {/* single clean line — replaces paragraph */}
          <p style={{ ...tr(.22), fontSize:15, color:C.textMuted, lineHeight:1.8,
            marginBottom:52, maxWidth:520 }}>
            Étudiant en BTS SIO SISR et alternant chez AMJ Groupe, je développe mes compétences
            en administration des systèmes, réseaux et sécurité informatique.
            <br />
            Mon objectif : poursuivre en alternance jusqu'au bac+5 et me spécialiser en cybersécurité offensive.
          </p>

          {/* 2 CTAs only — clean, no third button cluttering */}
          <div style={{ ...tr(.3), display:"flex", gap:14, flexWrap:"wrap", alignItems:"center",
            marginBottom:52 }}>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})}
              style={{ fontFamily:T.font.mono, fontSize:11.5, letterSpacing:".1em",
                textTransform:"uppercase", padding:"14px 32px", borderRadius:T.radius.sm,
                background:C.accent, color:"#fff", border:"none", cursor:"pointer",
                transition:"background .2s, box-shadow .2s" }}
              onMouseEnter={e => { e.target.style.background=C.accentSoft; e.target.style.boxShadow=T.shadow.glow; }}
              onMouseLeave={e => { e.target.style.background=C.accent; e.target.style.boxShadow="none"; }}>
              Voir mes projets
            </button>
            <a href="assets/cv-anthony-cernon.pdf" download="CV-Anthony-Cernon.pdf"
              style={{ display:"inline-flex", alignItems:"center", gap:8,
                fontFamily:T.font.mono, fontSize:11, letterSpacing:".1em",
                textTransform:"uppercase", color:C.text, textDecoration:"none",
                cursor:"pointer", padding:"13px 24px", borderRadius:T.radius.sm,
                border:`1px solid ${C.borderHigh}`, background:"transparent",
                transition:"color .2s, border-color .2s, background .2s, box-shadow .2s" }}
              onMouseEnter={e => { const s=e.currentTarget.style; s.color=C.accent; s.borderColor=C.accent; s.background=C.accentGlow; s.boxShadow=T.shadow.glow; }}
              onMouseLeave={e => { const s=e.currentTarget.style; s.color=C.text; s.borderColor=C.borderHigh; s.background="transparent"; s.boxShadow="none"; }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Télécharger le CV
            </a>
            <a href="https://github.com/spp4tme" target="_blank" rel="noopener noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:8,
                fontFamily:T.font.mono, fontSize:11, letterSpacing:".1em",
                textTransform:"uppercase", color:C.text, textDecoration:"none",
                cursor:"pointer", padding:"13px 24px", borderRadius:T.radius.sm,
                border:`1px solid ${C.borderHigh}`, background:"transparent",
                transition:"color .2s, border-color .2s, background .2s, box-shadow .2s" }}
              onMouseEnter={e => { const s=e.currentTarget.style; s.color=C.accent; s.borderColor=C.accent; s.background=C.accentGlow; s.boxShadow=T.shadow.glow; }}
              onMouseLeave={e => { const s=e.currentTarget.style; s.color=C.text; s.borderColor=C.borderHigh; s.background="transparent"; s.boxShadow="none"; }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
              GitHub
            </a>
          </div>

          {/* meta strip — minimal, separated by thin lines */}
          <div style={{ ...tr(.38) }}>
            <div className="hero-meta">
              {META.map((m, i) => (
                <span key={i} className={`hero-meta-item${i===META.length-1?" hero-meta-last":""}`}>
                  {m.label}
                </span>
              ))}
            </div>
          </div>
      </div>

      <style>{`
        @media(max-width:960px){
          #hero > div:nth-of-type(2){grid-template-columns:1fr!important;gap:56px!important}
        }
        .hero-meta-last{border-right:none!important;padding-right:0!important;margin-right:0!important}
      `}</style>
    </section>
  );
}

// école & entreprise
const ORGS = [
  {
    icon:"🎓",
    title:"IPSSI — Campus de Paris",
    org:"École d'informatique · Paris 12e",
    year:"Depuis sept. 2026",
    desc:"École supérieure privée d'informatique, tournée vers les métiers du numérique et de la cybersécurité, du Bac+2 au Bac+5, avec une formation en alternance. Le campus de Paris se trouve dans le 12e arrondissement, près de Nation. J'y suis ma 2ème année de BTS SIO option SISR.",
    tags:["BTS SIO SISR","Alternance","Cybersécurité","Paris 12e"],
  },
  {
    icon:"🏢",
    title:"AMJ Groupe",
    org:"Entreprise numérique responsable · Paris",
    year:"Depuis nov. 2025",
    desc:"Entreprise de services numériques née en 1986, basée à Paris (15e). Elle conçoit des applications métier sur mesure, assure la tierce maintenance applicative et propose des solutions SIG aux secteurs privé et public, avec une démarche d'écoconception et de numérique responsable. J'y suis en alternance, au support utilisateur et à l'administration système.",
    tags:["Applications sur mesure","TMA","SIG","Écoconception"],
  },
];

function OrgCard({ org }) {
  const { C } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <div
      className="card-hover"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ border:`1px solid ${hov?C.borderHigh:C.border}`, borderRadius:T.radius.lg,
        background:C.surface, overflow:"hidden", position:"relative" }}
    >
      <div style={{ height:2, background:`linear-gradient(90deg,${C.accent},${C.accentSoft})`,
        opacity:hov?1:0, transition:"opacity .3s" }} />
      <div style={{ padding:"24px 26px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, gap:12 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:40, height:40, borderRadius:8, background:C.bg,
              border:`1px solid ${C.borderHigh}`, display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:18, flexShrink:0 }}>{org.icon}</div>
            <div>
              <div style={{ fontFamily:T.font.display, fontSize:15, fontWeight:600,
                color:hov?C.textStrong:C.text, transition:"color .2s" }}>{org.title}</div>
              <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent,
                letterSpacing:".08em", textTransform:"uppercase", marginTop:2 }}>{org.org}</div>
            </div>
          </div>
          <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim,
            border:`1px solid ${C.border}`, padding:"3px 8px", borderRadius:T.radius.sm,
            flexShrink:0 }}>{org.year}</span>
        </div>
        <p style={{ fontSize:13, color:C.textMuted, lineHeight:1.7, marginBottom:16 }}>{org.desc}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {org.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>
      </div>
    </div>
  );
}

function Environment() {
  const { C } = useTheme();
  const tR = useRef(), gR = useRef();
  const iT = useInView(tR), iG = useInView(gR);
  return (
    <section id="environment" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>
      <div ref={tR} className={`reveal ${iT?"visible":""}`}>
        <SectionLabel>École &amp; entreprise</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:52, letterSpacing:"-.02em", fontWeight:700 }}>
          Où j'étudie,<br />où je travaille.
        </h2>
      </div>
      <div ref={gR} className={`stagger ${iG?"visible":""}`} style={{
        display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:18 }}>
        {ORGS.map(o => <OrgCard key={o.title} org={o} />)}
      </div>
    </section>
  );
}

// timeline section
const TIMELINE = [
  {
    year:"Juin 2025",
    label:"Baccalauréat",
    sub:"Maths · Physique-Chimie",
    detail:"Bac obtenu, spécialités Maths et Physique-Chimie.",
    done:true, now:false,
  },
  {
    year:"Sept. 2025",
    label:"BTS SIO — 1ère année",
    sub:"Option SISR · Nexa Digital School, Paris",
    detail:"Fondamentaux réseaux TCP/IP, administration Linux et Windows Server, virtualisation avec VirtualBox, premiers projets de sécurité.",
    done:true, now:false,
  },
  {
    year:"Nov. 2025",
    label:"Alternance — AMJ Groupe",
    sub:"Cybersécurité & Réseaux",
    detail:"Support utilisateur et administration système chez AMJ Groupe — résolution des incidents utilisateurs, maintenance et dépannage des serveurs, administration Microsoft 365, Azure, Entra ID, Defender et LAPS. Veille quotidienne pour identifier et mettre en place des améliorations en matière de sécurité et d'efficacité opérationnelle.",
    done:true, now:true,
  },
  {
    year:"Sept. 2026",
    label:"2ème année BTS SIO",
    sub:"Option SISR · IPSSI, Paris",
    detail:"Poursuite du BTS à l'IPSSI, campus de Paris, en alternance chez AMJ Groupe. Sécurité offensive, audits d'infrastructure, épreuves E4 et E5.",
    done:true, now:true,
  },
  {
    year:"2027",
    label:"Diplôme BTS SIO",
    sub:"Et la suite",
    detail:"Diplôme obtenu. Suite : Bachelor cybersécurité ou poursuite en alternance.",
    done:false, now:false,
  },
];

function Timeline() {
  const { C } = useTheme();
  const ref    = useRef();
  const inView = useInView(ref, { threshold:0.05 });

  return (
    <section id="timeline" style={{
      padding:"clamp(60px,8vw,100px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1,
    }}>

      <div ref={ref} className={`reveal ${inView?"visible":""}`} style={{ marginBottom:56 }}>
        <SectionLabel>Parcours</SectionLabel>
        <h2 style={{
          fontFamily:T.font.display, fontSize:"clamp(28px,3.5vw,44px)",
          color:C.textStrong, letterSpacing:"-.02em", fontWeight:700, lineHeight:1.1,
        }}>
          Le chemin parcouru,<br/>et ce qui vient.
        </h2>
      </div>

      {/* Alternating timeline */}
      <div style={{ position:"relative", maxWidth:900, margin:"0 auto" }}>

        {/* Centre vertical line */}
        <div style={{
          position:"absolute", left:"50%", top:0, bottom:0,
          width:1, transform:"translateX(-50%)",
          background:`linear-gradient(180deg, ${C.accent}88, ${C.accent}44, ${C.border})`,
        }} />

        {TIMELINE.map((item, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div key={i} style={{
              display:"grid",
              gridTemplateColumns:"1fr 40px 1fr",
              alignItems:"center",
              marginBottom: i < TIMELINE.length-1 ? 0 : 0,
              minHeight:120,
              opacity:    inView ? 1 : 0,
              transform:  inView ? "translateY(0)" : "translateY(20px)",
              transition: `opacity .55s ${i*.1}s cubic-bezier(.22,.68,0,1.2),
                           transform .55s ${i*.1}s cubic-bezier(.22,.68,0,1.2)`,
            }}>

              {/* Left slot */}
              <div style={{
                paddingRight:36, paddingBottom:40,
                textAlign: isLeft ? "right" : "left",
                visibility: isLeft ? "visible" : "hidden",
              }}>
                {isLeft && <TimelineCard item={item} align="right" C={C} />}
              </div>

              {/* Centre dot */}
              <div style={{ display:"flex", justifyContent:"center", alignItems:"center", zIndex:1 }}>
                <div
                  className={item.now ? "pulse" : ""}
                  style={{
                    width: item.now ? 14 : 12,
                    height: item.now ? 14 : 12,
                    borderRadius:"50%", flexShrink:0,
                    background: item.done ? C.accent : C.bg,
                    border:`2px solid ${item.done ? C.accent : C.border}`,
                    boxShadow: item.now
                      ? `0 0 0 4px ${C.accentGlow}, 0 0 16px ${C.accent}88`
                      : item.done
                        ? `0 0 0 3px ${C.accentGlow}`
                        : "none",
                    transition:"all .3s",
                  }}
                />
              </div>

              {/* Right slot */}
              <div style={{
                paddingLeft:36, paddingBottom:40,
                visibility: !isLeft ? "visible" : "hidden",
              }}>
                {!isLeft && <TimelineCard item={item} align="left" C={C} />}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`@media(max-width:650px){
        #timeline .tl-grid{grid-template-columns:1fr!important}
        #timeline .tl-left{text-align:left!important;padding-right:0!important;padding-left:24px!important}
      }`}</style>
    </section>
  );
}

function TimelineCard({ item, align, C }) {
  const [hov, setHov] = useState(false);
  const isRight = align === "right";

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display:"inline-block", textAlign: isRight ? "right" : "left",
        cursor:"default",
      }}>

      {/* Year */}
      <div style={{
        fontFamily:T.font.mono, fontSize:11, letterSpacing:".12em",
        textTransform:"uppercase",
        color: item.done ? C.accent : C.textDim,
        marginBottom:6, opacity:.8,
      }}>{item.year}</div>

      {/* Title */}
      <div style={{
        fontFamily:T.font.display, fontSize:17, fontWeight:700,
        color: hov ? C.textStrong : (item.done ? C.text : C.textMuted),
        letterSpacing:"-.01em", marginBottom:6,
        transition:"color .2s",
      }}>{item.label}</div>

      {/* Sub */}
      <div style={{
        fontFamily:T.font.mono, fontSize:11, letterSpacing:".07em",
        textTransform:"uppercase",
        color: item.done ? C.accentSoft : C.textDim,
        marginBottom:10, opacity:.8,
      }}>{item.sub}</div>

      {/* Detail */}
      <p style={{
        fontSize:13, color:C.textMuted, lineHeight:1.75,
        maxWidth:300,
        opacity: hov ? 1 : .7,
        transition:"opacity .2s",
        marginLeft: isRight ? "auto" : 0,
      }}>{item.detail}</p>


    </div>
  );
}

function EditorialStats() {
  const { C } = useTheme();
  const ref = useRef();
  const inView = useInView(ref);

  const LINES = [
    { n:"01", text:"2ème année de BTS SIO option SISR — IPSSI Paris" },
    { n:"02", text:"8 projets et ateliers : développement, sécurité, réseau" },
    { n:"03", text:"Certification SecNumAcadémie — ANSSI" },
    { n:"04", text:"En alternance chez AMJ Groupe depuis novembre 2025" },
  ];

  return (
    <div ref={ref} style={{ position:"relative", paddingLeft:24 }}>

      {/* animated vertical bar */}
      <div style={{
        position:"absolute", left:0, top:0, bottom:0, width:1,
        background:C.border, overflow:"hidden",
      }}>
        <div style={{
          position:"absolute", top:0, left:0, right:0,
          height: inView ? "100%" : "0%",
          background:`linear-gradient(180deg,${C.accent},${C.accentSoft})`,
          transition:"height 1.1s cubic-bezier(.22,.68,0,1.2)",
        }} />
      </div>

      {/* lines */}
      <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
        {LINES.map((l, i) => (
          <div key={i} style={{
            display:"flex", alignItems:"baseline", gap:20,
            padding:"18px 0",
            borderBottom: i < LINES.length-1 ? `1px solid ${C.border}22` : "none",
            opacity: inView ? 1 : 0,
            transform: inView ? "translateX(0)" : "translateX(-12px)",
            transition:`opacity .55s ${i*.12}s cubic-bezier(.22,.68,0,1.2),
                        transform .55s ${i*.12}s cubic-bezier(.22,.68,0,1.2)`,
          }}>
            <span style={{
              fontFamily:T.font.mono, fontSize:11, color:C.accent,
              letterSpacing:".1em", flexShrink:0, opacity:.6,
            }}>{l.n}</span>
            <span style={{
              fontFamily:T.font.body, fontSize:15, color:C.text,
              lineHeight:1.5, letterSpacing:"-.01em",
            }}>{l.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


function About() {
  const { C } = useTheme();
  const ref = useRef();
  const inView = useInView(ref);

  return (
    <section id="about" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>

      {/* text */}
      <div ref={ref} className={`reveal ${inView?"visible":""}`}
        style={{ maxWidth:620, marginBottom:64 }}>
        <SectionLabel>À propos</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,48px)",
          color:C.textStrong, marginBottom:28, letterSpacing:"-.02em", fontWeight:700,
          lineHeight:1.1 }}>
          BTS SIO SISR,<br />IPSSI Paris.
        </h2>
        <p style={{ color:C.textMuted, marginBottom:16, fontSize:14.5, lineHeight:1.85 }}>
          Je suis en deuxième année de BTS SIO SISR à l'IPSSI Paris et en alternance chez AMJ Groupe depuis novembre 2025.
        </p>
        <p style={{ color:C.textMuted, marginBottom:16, fontSize:14.5, lineHeight:1.85 }}>
          J'aime comprendre comment fonctionnent les systèmes et les réseaux, mais aussi chercher comment les sécuriser.
          En parallèle de mes cours et de mon alternance, je développe mes propres projets : un scanner réseau en Python,
          un gestionnaire de pare-feu en Bash, une infrastructure IA auto-hébergée ou encore un outil d'automatisation
          de machines virtuelles en PowerShell.
        </p>
        <p style={{ color:C.textMuted, marginBottom:16, fontSize:14.5, lineHeight:1.85 }}>
          Mon projet le plus abouti est Corvus : un bastion SSH auto-hébergé, accessible depuis le navigateur du téléphone
          via Tailscale. Il réunit terminal, fichiers, supervision et défense (comptes avec TOTP et passkeys, journal d'audit,
          agent en Rust, audit de posture), sans cloud, sans télémétrie et sans IA.
        </p>
        <p style={{ color:C.textMuted, marginBottom:16, fontSize:14.5, lineHeight:1.85 }}>
          Ces projets me permettent d'expérimenter, de rencontrer des problèmes concrets et surtout d'apprendre à les résoudre.
          Mon objectif est de poursuivre mes études en cybersécurité, avec une spécialisation en sécurité offensive.
        </p>
      </div>

      {/* editorial stat lines */}
      <div className={`reveal ${inView?"visible":""}`} style={{ marginTop:56 }}>
        <EditorialStats />
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SKILLS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Skills() {
  const { C } = useTheme();
  const tR = useRef(), gR = useRef();
  const iT = useInView(tR), iG = useInView(gR);

  return (
    <section id="skills" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      background:C.surface, position:"relative", zIndex:1, transition:"background .55s" }}>
      <div ref={tR} className={`reveal ${iT?"visible":""}`}>
        <SectionLabel>Compétences</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:52, letterSpacing:"-.02em", fontWeight:700 }}>
          Stack technique
        </h2>
      </div>
      <div ref={gR} className={`skill-tree-grid reveal ${iG?"visible":""}`}>
        <div className="skill-tree-col">
          {SKILL_DOMAINS.slice(0,4).map(d => <SkillNode key={d.id} domain={d} />)}
        </div>
        <div className="skill-tree-col">
          {SKILL_DOMAINS.slice(4).map(d => <SkillNode key={d.id} domain={d} />)}
        </div>

      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TABLEAU E5
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Tableau de synthèse officiel — Annexe VI-1, Circulaire nationale BTS SIO 2026
const E5_PDF = "assets/tableau-synthese-e5-2026.pdf";

function TableauE5() {
  const { C } = useTheme();
  const tR = useRef();
  const iT = useInView(tR);

  const btnBase = {
    display:"inline-flex", alignItems:"center", gap:10,
    padding:"14px 24px", borderRadius:T.radius.md,
    fontFamily:T.font.mono, fontSize:12, letterSpacing:".08em",
    textTransform:"uppercase", fontWeight:600,
    border:`1px solid ${C.accent}`, cursor:"pointer",
    textDecoration:"none", transition:"all .2s",
  };

  return (
    <section id="e5" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>
      <div ref={tR} className={`reveal ${iT?"visible":""}`}>
        <SectionLabel>Épreuve E5</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:8, letterSpacing:"-.02em", fontWeight:700 }}>
          Tableau de synthèse.
        </h2>
        <p style={{ fontFamily:T.font.mono, fontSize:12, color:C.textMuted,
          marginBottom:48, letterSpacing:".05em" }}>
          BTS SIO — Option SISR — Annexe VI-1, Circulaire nationale session 2026
        </p>
      </div>

      <div style={{ border:`1px solid ${C.borderHigh}`, borderRadius:T.radius.lg,
        background:C.surface, boxShadow:"0 8px 32px rgba(0,0,0,.3)", overflow:"hidden" }}>
        <iframe
          src={E5_PDF}
          title="Tableau de synthèse E5 — BTS SIO SISR 2026"
          style={{ width:"100%", height:"clamp(520px,80vh,900px)",
            border:"none", display:"block", background:"#fff" }}
        />
      </div>

      <div style={{ display:"flex", flexWrap:"wrap", gap:14, marginTop:32, justifyContent:"center" }}>
        <a
          href={E5_PDF}
          download="Tableau-synthese-E5-BTS-SIO-SISR-2026.pdf"
          style={{ ...btnBase, background:C.accent, color:"#fff" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = `0 8px 24px ${C.accent}55`; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none"; }}
        >
          <span style={{ fontSize:16 }}>↓</span> Télécharger le PDF
        </a>
        <a
          href={E5_PDF}
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...btnBase, background:"transparent", color:C.accent }}
          onMouseEnter={e => e.currentTarget.style.background = `${C.accent}14`}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <span style={{ fontSize:14 }}>↗</span> Ouvrir dans un nouvel onglet
        </a>
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CERTIFICATIONS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const CERTS = [
  {
    icon:"🎓",
    title:"SecNumAcadémie",
    org:"ANSSI",
    desc:"Formation aux fondamentaux de la cybersécurité dispensée par l'Agence Nationale de la Sécurité des Systèmes d'Information.",
    tags:["ANSSI","Cyber","Fondamentaux"],
    year:"2025",
  },
];

function CertCard({ cert }) {
  const { C } = useTheme();
  const [hov, setHov] = useState(false);
  return (
    <div
      className="card-hover"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ border:`1px solid ${hov?C.borderHigh:C.border}`, borderRadius:T.radius.lg,
        background:C.surface, overflow:"hidden", position:"relative" }}
    >
      <div style={{ height:2, background:`linear-gradient(90deg,${C.accent},${C.accentSoft})`,
        opacity:hov?1:0, transition:"opacity .3s" }} />
      <div style={{ padding:"24px 26px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:40, height:40, borderRadius:8, background:C.bg,
              border:`1px solid ${C.borderHigh}`, display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:18, flexShrink:0 }}>{cert.icon}</div>
            <div>
              <div style={{ fontFamily:T.font.display, fontSize:15, fontWeight:600,
                color:hov?C.textStrong:C.text, transition:"color .2s" }}>{cert.title}</div>
              <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent,
                letterSpacing:".08em", textTransform:"uppercase", marginTop:2 }}>{cert.org}</div>
            </div>
          </div>
          <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim,
            border:`1px solid ${C.border}`, padding:"3px 8px", borderRadius:T.radius.sm,
            flexShrink:0 }}>{cert.year}</span>
        </div>
        <p style={{ fontSize:13, color:C.textMuted, lineHeight:1.7, marginBottom:16 }}>{cert.desc}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {cert.tags.map(t => <Tag key={t}>{t}</Tag>)}
        </div>
      </div>
    </div>
  );
}

function Certifications() {
  const { C } = useTheme();
  const tR = useRef(), gR = useRef();
  const iT = useInView(tR), iG = useInView(gR);
  return (
    <section id="certs" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      background:C.surface, position:"relative", zIndex:1, transition:"background .55s" }}>
      <div ref={tR} className={`reveal ${iT?"visible":""}`}>
        <SectionLabel>Certifications</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:52, letterSpacing:"-.02em", fontWeight:700 }}>
          Certifications
        </h2>
      </div>
      <div ref={gR} className={`stagger ${iG?"visible":""}`} style={{
        display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:18 }}>
        {CERTS.map(c => <CertCard key={c.title} cert={c} />)}
      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PROJECTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Projects() {
  const { C } = useTheme();
  const tR = useRef();
  const iT = useInView(tR);
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>

      <div ref={tR} className={`reveal ${iT?"visible":""}`} style={{ marginBottom:48 }}>
        <SectionLabel>Projets</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, letterSpacing:"-.02em", fontWeight:700 }}>
          Réalisations
        </h2>
      </div>

      <div className={`proj-grid stagger ${iT?"visible":""}`}>
        {PROJECTS.map((p, i) => {
          const color = PROJ_COLORS[i % PROJ_COLORS.length];
          const done  = p.status === "done";
          return (
            <div key={p.num} className="proj-card" onClick={() => setSelected(p)}>
              <div className="proj-card-bar"
                style={{ background:`linear-gradient(90deg,rgba(${color},1),rgba(${color},.4),transparent)` }} />
              <div className="proj-card-body">
                <div className="proj-card-header">
                  <span className="proj-card-num" style={{ color:`rgba(${color},1)` }}>// {p.num}</span>
                  <span className="proj-card-badge" style={{
                    background: done ? `${C.success}1a` : `${C.warn}1a`,
                    color:      done ? C.success : C.warn,
                    border:    `1px solid ${done ? C.success+"44" : C.warn+"44"}`,
                  }}>
                    {done ? "✓ terminé" : "⟳ en cours"}
                  </span>
                </div>
                <div className="proj-card-title" style={{ color:C.textStrong }}>{p.title}</div>
                <div className="proj-card-desc">{p.desc}</div>
                <div className="proj-card-footer">
                  <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                    {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                  <span className="proj-card-arrow" style={{ color:C.accent }}>→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} C={C} />
      )}
    </section>
  );
}


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// LAB
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Lab() {
  const { C } = useTheme();
  const tR = useRef(), cR = useRef();
  const iT = useInView(tR), iC = useInView(cR);

  const SPECS = [
    { label:"Machine",  value:"MSI Vector 16 HX" },
    { label:"CPU",      value:"Intel Core Ultra 7" },
    { label:"RAM",      value:"32 Go DDR5" },
    { label:"GPU",      value:"NVIDIA RTX 5070 Ti" },
    { label:"Stockage", value:"1 To NVMe SSD" },
    { label:"OS",       value:"Windows 11 Pro" },
  ];

  const STACK = ["WSL2 (Ubuntu)", "Docker Desktop", "VMware", "vazy", "GitHub Actions", "Traefik", "Git", "Proxmox VE", "pfSense", "Tailscale", "Caddy"];

  const VMS = [
    { name:"NETMAP + Fire-UX", desc:"VM partagée — développement et tests du scanner réseau et du gestionnaire pare-feu", color:"255,165,40" },
    { name:"Jarvis Stack",     desc:"16 services Docker — Ollama, LiteLLM, Open WebUI, 5 agents CrewAI, mémoire Mem0+Qdrant, vision LLaVA, sandbox isolée, fine-tuning LoRA, CLI assistant, contrôle PC par gestes, CI/CD + scan sécurité quotidien, GitOps webhook. GPU passthrough RTX 5070 Ti.", color:"160,100,255"},
    { name:"Raspberry Pi 5 — serveur Bourse", desc:"Ubuntu 24.04, SSH par clé, UFW, comptes cloisonnés, Caddy HTTPS, PostgreSQL, accès distant Tailscale, sauvegardes surveillées.", color:"60,185,155" },
    { name:"Proxmox M2L — ateliers", desc:"pfSense (WAN/LAN/DMZ), Windows Server 2022 Active Directory, poste Windows 10, serveurs Nginx en DMZ, GLPI sur Debian.", color:"255,100,100" },
  ];

  return (
    <section id="lab" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      background:C.surface, position:"relative", zIndex:1, transition:"background .55s" }}>

      <div ref={tR} className={`reveal ${iT?"visible":""}`} style={{ marginBottom:52 }}>
        <SectionLabel>Lab</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, letterSpacing:"-.02em", fontWeight:700 }}>
          Infrastructure perso.
        </h2>
        <p style={{ color:C.textMuted, marginTop:16, maxWidth:480, fontSize:14.5, lineHeight:1.85 }}>
          Setup maison — machine principale, VMs de développement, stack logicielle,
          et un serveur dédié H24 (Raspberry Pi 5).
        </p>
      </div>

      <div ref={cR} className={`reveal ${iC?"visible":""}`} style={{
        display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20 }}>

        {/* Machine principale */}
        <div className="card-hover term-card" style={{ padding:"22px 24px" }}>
          <div className="term-card-accent" />
          <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent,
            letterSpacing:".14em", textTransform:"uppercase", marginBottom:18 }}>// machine principale</div>
          {SPECS.map((s,i) => (
            <div key={s.label} style={{ display:"flex", justifyContent:"space-between",
              alignItems:"baseline", padding:"8px 0",
              borderBottom: i < SPECS.length-1 ? `1px solid ${C.border}` : "none" }}>
              <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textMuted,
                letterSpacing:".06em" }}>{s.label}</span>
              <span style={{ fontFamily:T.font.mono, fontSize:11.5, color:C.text,
                fontWeight:500 }}>{s.value}</span>
            </div>
          ))}
        </div>

        {/* VMs actives */}
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent,
            letterSpacing:".14em", textTransform:"uppercase", marginBottom:4 }}>// machines virtuelles</div>
          {VMS.map(vm => (
            <div key={vm.name} className="card-hover" style={{
              padding:"14px 18px", border:`1px solid ${C.border}`, borderRadius:T.radius.md,
              background:C.bg, position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", left:0, top:0, bottom:0, width:2,
                background:`rgb(${vm.color})`, borderRadius:"2px 0 0 2px" }} />
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7 }}>
                <span style={{ width:6, height:6, borderRadius:"50%",
                  background:`rgb(${vm.color})`, flexShrink:0,
                  boxShadow:`0 0 6px rgba(${vm.color},.5)` }} />
                <span style={{ fontFamily:T.font.mono, fontSize:12, color:C.textStrong,
                  fontWeight:600 }}>{vm.name}</span>
              </div>
              <p style={{ fontFamily:T.font.mono, fontSize:11, color:C.textMuted,
                lineHeight:1.65, paddingLeft:14 }}>{vm.desc}</p>
            </div>
          ))}
        </div>

        {/* Stack + Serveur */}
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div className="term-card" style={{ padding:"22px 24px" }}>
            <div className="term-card-accent" />
            <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent,
              letterSpacing:".14em", textTransform:"uppercase", marginBottom:16 }}>// stack logicielle</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
              {STACK.map(s => <Tag key={s}>{s}</Tag>)}
            </div>
          </div>

          <div style={{ padding:"18px 20px", border:`1px solid ${C.borderHigh}`,
            borderRadius:T.radius.md, background:C.bg }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
              <span style={{ fontFamily:T.font.display, fontSize:13, color:C.textMuted,
                fontWeight:600 }}>Serveur dédié H24 — Raspberry Pi 5</span>
              <span style={{ fontFamily:T.font.mono, fontSize:8.5, color:C.success,
                background:`${C.success}10`, padding:"2px 8px", borderRadius:3,
                letterSpacing:".1em", border:`1px solid ${C.success}33`,
                marginLeft:"auto" }}>EN LIGNE</span>
            </div>
            <p style={{ fontFamily:T.font.mono, fontSize:11, color:C.textMuted, lineHeight:1.7 }}>
              Raspberry Pi 5 (16 Go, SSD) allumé en permanence — application Bourse,
              PostgreSQL, reverse proxy Caddy en HTTPS, supervision Prometheus / Grafana,
              sauvegardes surveillées. Durci (SSH par clé, UFW, comptes cloisonnés) et
              joignable uniquement via Tailscale.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// VEILLE TECHNOLOGIQUE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function LiveDot() {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}>
      <span className="live-dot" />
      <span style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".1em",
        textTransform:"uppercase", color:"rgb(40,200,120)", opacity:.85 }}>live</span>
    </span>
  );
}

function CVEFeed() {
  const { C } = useTheme();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(false);
  const [lastUp, setLastUp] = useState(null);

  const load = async () => {
    setLoading(true); setErr(false);
    try {
      const r = await fetch("https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=5&cvssV3Severity=CRITICAL");
      if (!r.ok) throw new Error();
      const d = await r.json();
      setItems(d.vulnerabilities || []);
      setLastUp(new Date());
    } catch { setErr(true); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  const getCvss = (v) => {
    try {
      const m = v.cve.metrics;
      const s = m.cvssMetricV31 || m.cvssMetricV30 || m.cvssMetricV2 || [];
      return s.length ? s[0].cvssData.baseScore : null;
    } catch { return null; }
  };

  const scoreColor = (s) => s >= 9 ? "220,70,70" : s >= 7 ? "255,165,40" : "40,200,120";

  return (
    <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:T.radius.lg, overflow:"hidden" }}>
      <div style={{ padding:"18px 22px 14px", borderBottom:`1px solid ${C.border}`,
        display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <LiveDot />
          <span style={{ fontFamily:T.font.display, fontWeight:600, fontSize:14, color:C.textStrong }}>CVE Critiques — NVD</span>
        </div>
        <button onClick={load} style={{ background:"none", border:`1px solid ${C.border}`, borderRadius:6,
          padding:"4px 10px", color:C.textMuted, fontFamily:T.font.mono, fontSize:11, cursor:"pointer", letterSpacing:".08em" }}>
          ↻
        </button>
      </div>
      <div style={{ padding:"14px 22px 20px" }}>
        {loading && [1,2,3,4,5].map(i => (
          <div key={i} className="skeleton" style={{ height:52, borderRadius:8, marginBottom:10 }} />
        ))}
        {!loading && err && (
          <p style={{ color:C.textMuted, fontFamily:T.font.mono, fontSize:12, padding:"12px 0" }}>
            Impossible de charger les données NVD.
          </p>
        )}
        {!loading && !err && items.map((v, i) => {
          const score = getCvss(v);
          const id = v.cve.id;
          const desc = v.cve.descriptions?.find(d => d.lang === "en")?.value || "";
          return (
            <div key={id} style={{ borderBottom: i < items.length - 1 ? `1px solid ${C.border}` : "none",
              padding:"12px 0", display:"flex", gap:12, alignItems:"flex-start" }}>
              {score !== null && (
                <span style={{ flexShrink:0, fontFamily:T.font.mono, fontSize:11, fontWeight:700,
                  color:`rgb(${scoreColor(score)})`, background:`rgba(${scoreColor(score)},.12)`,
                  borderRadius:5, padding:"2px 7px", marginTop:1 }}>{score.toFixed(1)}</span>
              )}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontFamily:T.font.mono, fontSize:11, color:C.accent, marginBottom:4 }}>{id}</div>
                <div style={{ fontSize:12.5, color:C.textMuted, lineHeight:1.6,
                  overflow:"hidden", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical" }}>{desc}</div>
              </div>
            </div>
          );
        })}
        {lastUp && (
          <div style={{ marginTop:8, fontFamily:T.font.mono, fontSize:11, color:C.textMuted, opacity:.55 }}>
            Mis à jour : {lastUp.toLocaleTimeString("fr-FR")}
          </div>
        )}
      </div>
    </div>
  );
}

function CERTFeed() {
  const { C } = useTheme();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(false);
  const [lastUp, setLastUp] = useState(null);

  const load = async () => {
    setLoading(true); setErr(false);
    const CERT_URL = "https://www.cert.ssi.gouv.fr/feed/";
    const proxies = [
      async () => {
        const r = await fetch("https://corsproxy.io/?" + encodeURIComponent(CERT_URL));
        if (!r.ok) throw new Error();
        return await r.text();
      },
      async () => {
        const r = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent(CERT_URL));
        if (!r.ok) throw new Error();
        const d = await r.json();
        return d.contents;
      },
    ];
    try {
      let xmlText = null;
      for (const proxy of proxies) {
        try { xmlText = await proxy(); if (xmlText) break; } catch {}
      }
      if (!xmlText) throw new Error();
      const parser = new DOMParser();
      const xml = parser.parseFromString(xmlText, "text/xml");
      const entries = Array.from(xml.querySelectorAll("item")).slice(0, 6);
      setItems(entries.map(el => ({
        title:   el.querySelector("title")?.textContent   || "",
        link:    el.querySelector("link")?.textContent    || "",
        pubDate: el.querySelector("pubDate")?.textContent || "",
        guid:    el.querySelector("guid")?.textContent    || "",
      })));
      setLastUp(new Date());
    } catch { setErr(true); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  const getType = (title) => {
    const t = (title || "").toUpperCase();
    if (t.includes("ALERTE")) return { label:"ALERTE", color:"220,70,70" };
    if (t.includes("AVIS"))   return { label:"AVIS",   color:"255,165,40" };
    return { label:"INFO", color:"75,142,255" };
  };

  return (
    <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:T.radius.lg, overflow:"hidden" }}>
      <div style={{ padding:"18px 22px 14px", borderBottom:`1px solid ${C.border}`,
        display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <LiveDot />
          <span style={{ fontFamily:T.font.display, fontWeight:600, fontSize:14, color:C.textStrong }}>Alertes CERT-FR — ANSSI</span>
        </div>
        <button onClick={load} style={{ background:"none", border:`1px solid ${C.border}`, borderRadius:6,
          padding:"4px 10px", color:C.textMuted, fontFamily:T.font.mono, fontSize:11, cursor:"pointer", letterSpacing:".08em" }}>
          ↻
        </button>
      </div>
      <div style={{ padding:"14px 22px 20px" }}>
        {loading && [1,2,3,4,5,6].map(i => (
          <div key={i} className="skeleton" style={{ height:44, borderRadius:8, marginBottom:10 }} />
        ))}
        {!loading && err && (
          <p style={{ color:C.textMuted, fontFamily:T.font.mono, fontSize:12, padding:"12px 0" }}>
            Impossible de charger les alertes CERT-FR.
          </p>
        )}
        {!loading && !err && items.map((item, i) => {
          const type = getType(item.title);
          const date = item.pubDate ? new Date(item.pubDate).toLocaleDateString("fr-FR") : "";
          return (
            <div key={item.guid || i} style={{ borderBottom: i < items.length - 1 ? `1px solid ${C.border}` : "none",
              padding:"11px 0", display:"flex", gap:10, alignItems:"flex-start" }}>
              <span style={{ flexShrink:0, fontFamily:T.font.mono, fontSize:11, fontWeight:700,
                color:`rgb(${type.color})`, background:`rgba(${type.color},.12)`,
                borderRadius:4, padding:"2px 6px", marginTop:2, letterSpacing:".06em" }}>{type.label}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <a href={item.link} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize:12.5, color:C.text, textDecoration:"none", lineHeight:1.5,
                    display:"block", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}
                  onMouseEnter={e => e.target.style.color = C.accent}
                  onMouseLeave={e => e.target.style.color = C.text}>
                  {item.title}
                </a>
                {date && <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textMuted, opacity:.55 }}>{date}</span>}
              </div>
            </div>
          );
        })}
        {lastUp && (
          <div style={{ marginTop:8, fontFamily:T.font.mono, fontSize:11, color:C.textMuted, opacity:.55 }}>
            Mis à jour : {lastUp.toLocaleTimeString("fr-FR")}
          </div>
        )}
      </div>
    </div>
  );
}

function Veille() {
  const { C } = useTheme();
  const tR = useRef(), gR = useRef();
  const iT = useInView(tR), iG = useInView(gR);

  const sources = [
    { name:"ANSSI / CERT-FR", url:"https://www.cert.ssi.gouv.fr/", desc:"Alertes officielles" },
    { name:"NVD — NIST",      url:"https://nvd.nist.gov/",          desc:"Base CVE nationale" },
    { name:"The Hacker News", url:"https://thehackernews.com/",     desc:"Actu cybersécurité" },
    { name:"MITRE ATT&CK",   url:"https://attack.mitre.org/",      desc:"Référentiel TTPs" },
    { name:"HackTheBox",      url:"https://www.hackthebox.com/",    desc:"Labs offensifs" },
    { name:"CVE Details",     url:"https://www.cvedetails.com/",    desc:"Détails & stats CVE" },
  ];

  return (
    <section id="veille" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>
      <div ref={tR} className={`reveal ${iT?"visible":""}`}>
        <SectionLabel>Veille technologique</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:16, letterSpacing:"-.02em", fontWeight:700 }}>
          Infos en temps réel.
        </h2>
        <p style={{ color:C.textMuted, marginBottom:52, maxWidth:520, fontSize:14.5, lineHeight:1.85 }}>
          CVE critiques et alertes CERT-FR chargés en direct depuis les APIs officielles.
        </p>
      </div>
      <div ref={gR} className={`reveal ${iG?"visible":""}`} style={{
        display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:22, marginBottom:48 }}>
        <CVEFeed />
        <CERTFeed />
      </div>
      <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:32 }}>
        <div style={{ fontFamily:T.font.mono, fontSize:11, letterSpacing:".14em", textTransform:"uppercase",
          color:C.textMuted, marginBottom:18, opacity:.7 }}>Sources suivies</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
          {sources.map(s => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"
              style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 14px",
                border:`1px solid ${C.border}`, borderRadius:8, textDecoration:"none",
                background:C.surface, transition:"border-color .2s, background .2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.borderHigh; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; }}>
              <span style={{ fontFamily:T.font.display, fontSize:13, color:C.text, fontWeight:500 }}>{s.name}</span>
              <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textMuted }}>{s.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { C } = useTheme();
  const ref    = useRef();
  const inView = useInView(ref);
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [status, setStatus] = useState(null); // null | "sending" | "ok" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mlgvoybr", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "Accept":"application/json" },
        body: JSON.stringify({ name:form.name, email:form.email, message:form.message }),
      });
      setStatus(res.ok ? "ok" : "error");
      if (res.ok) setForm({ name:"", email:"", message:"" });
    } catch { setStatus("error"); }
  };

  const inputStyle = {
    width:"100%", padding:"12px 16px",
    background:C.bg, border:`1px solid ${C.border}`,
    borderRadius:T.radius.sm, color:C.text,
    fontFamily:T.font.body, fontSize:14,
    outline:"none", transition:"border-color .2s, box-shadow .2s",
  };

  return (
    <section id="contact" style={{ padding:"clamp(80px,12vw,140px) clamp(24px,10vw,180px)",
      position:"relative", zIndex:1 }}>
      <div ref={ref} className={`reveal ${inView?"visible":""}`}>
        <SectionLabel>Contact</SectionLabel>
        <h2 style={{ fontFamily:T.font.display, fontSize:"clamp(30px,4vw,50px)",
          color:C.textStrong, marginBottom:16, letterSpacing:"-.02em", fontWeight:700 }}>
          Contact
        </h2>
        <p style={{ color:C.textMuted, marginBottom:52, maxWidth:480 }}>
          Pour une alternance, un stage, ou juste pour parler d'un projet.
        </p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"start" }}>

        {/* Form */}
        <div className={`reveal-left ${inView?"visible":""}`}>
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {[
              { key:"name",    placeholder:"Votre nom",    type:"text"  },
              { key:"email",   placeholder:"Votre email",  type:"email" },
            ].map(f => (
              <input key={f.key} type={f.type} placeholder={f.placeholder}
                value={form[f.key]}
                onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}
                style={inputStyle}
                onFocus={e => { e.target.style.borderColor=C.accent; e.target.style.boxShadow=`0 0 0 1px ${C.accent}33`; }}
                onBlur={e  => { e.target.style.borderColor=C.border;  e.target.style.boxShadow="none"; }}
              />
            ))}
            <textarea placeholder="Votre message" rows={5}
              value={form.message}
              onChange={e => setForm(p => ({...p,message:e.target.value}))}
              style={{...inputStyle, resize:"vertical", minHeight:120}}
              onFocus={e => { e.target.style.borderColor=C.accent; e.target.style.boxShadow=`0 0 0 1px ${C.accent}33`; }}
              onBlur={e  => { e.target.style.borderColor=C.border;  e.target.style.boxShadow="none"; }}
            />

            <button onClick={handleSubmit} disabled={status==="sending"}
              style={{ fontFamily:T.font.mono, fontSize:11.5, letterSpacing:".08em",
                textTransform:"uppercase", padding:"13px 28px", borderRadius:T.radius.sm,
                background: status==="ok" ? C.success : C.accent,
                color:"#fff", border:"none", cursor:"pointer", alignSelf:"flex-start",
                transition:"background .2s, box-shadow .2s, opacity .2s",
                opacity: status==="sending" ? .6 : 1 }}
              onMouseEnter={e => { if(status!=="sending") e.currentTarget.style.boxShadow="0 0 24px rgba(75,142,255,.35)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow="none"; }}>
              {status==="sending" ? "Envoi..." : status==="ok" ? "✓ Message envoyé" : "Envoyer"}
            </button>
            {status==="error" && (
              <p style={{ fontFamily:T.font.mono, fontSize:11, color:C.warn }}>
                Erreur — réessayez ou contactez directement par mail.
              </p>
            )}
          </div>
        </div>

        {/* Links */}
        <div className={`reveal-right ${inView?"visible":""}`}
          style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[
            { icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>, label:"anthonycernon@gmail.com", href:"mailto:anthonycernon@gmail.com" },
            { icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>, label:"linkedin.com/in/anthony-cernon", href:"https://www.linkedin.com/in/anthony-cernon-178973367/" },
            { icon:<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>, label:"github.com/spp4tme", href:"https://github.com/spp4tme" },
          ].map(l => (
            <a key={l.label} href={l.href}
              style={{ display:"flex", alignItems:"center", gap:12,
                fontFamily:T.font.mono, fontSize:12, letterSpacing:".06em",
                color:C.textMuted, textDecoration:"none",
                border:`1px solid ${C.borderHigh}`, padding:"14px 20px",
                borderRadius:T.radius.sm, background:C.surface,
                transition:"color .2s,border-color .2s,box-shadow .2s" }}
              onMouseEnter={e => { e.currentTarget.style.color=C.accent; e.currentTarget.style.borderColor=C.accent; e.currentTarget.style.boxShadow=`0 0 14px ${C.accentGlow}`; }}
              onMouseLeave={e => { e.currentTarget.style.color=C.textMuted; e.currentTarget.style.borderColor=C.borderHigh; e.currentTarget.style.boxShadow="none"; }}>
              <span style={{ flexShrink:0, color:C.accent }}>{l.icon}</span>
              {l.label}
            </a>
          ))}

        </div>
      </div>
      <style>{`@media(max-width:850px){#contact>div:last-of-type{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FOOTER
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function Footer() {
  const { C } = useTheme();
  return (
    <footer style={{ borderTop:`1px solid ${C.border}`, padding:"26px clamp(24px,10vw,180px)",
      display:"flex", justifyContent:"space-between", alignItems:"center",
      position:"relative", zIndex:1, flexWrap:"wrap", gap:12, transition:"border-color .55s" }}>
      <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim, letterSpacing:".06em" }}>
        © 2026 · Anthony Cernon · BTS SIO SISR
      </span>
      <div style={{ display:"flex", alignItems:"center", gap:20 }}>
        <a href="mailto:anthonycernon@gmail.com"
          style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim, letterSpacing:".06em",
            textDecoration:"none", transition:"color .2s" }}
          onMouseEnter={e => e.currentTarget.style.color=C.accent}
          onMouseLeave={e => e.currentTarget.style.color=C.textDim}>
          anthonycernon@gmail.com
        </a>
        <span style={{ fontFamily:T.font.mono, fontSize:11, color:C.textDim, letterSpacing:".06em" }}>
          IPSSI, Paris
        </span>
      </div>
    </footer>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ROOT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FlipOverlay — FLIP technique: screen rect → fullscreen → white flash → done
function FlipOverlay({ rect, fading }) {
  const [expanded, setExpanded] = useState(false);
  const [flash,    setFlash   ] = useState(false);

  useEffect(() => {
    // Frame 1: paint at start position
    // Frame 2: trigger transition to fullscreen
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setExpanded(true);
        // After expansion completes, trigger flash
        setTimeout(() => setFlash(true), 520);
      });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{
      position:"fixed", zIndex:10001, overflow:"hidden",
      background:"#090c12", pointerEvents:"none",
      left:     expanded ? 0       : rect.left,
      top:      expanded ? 0       : rect.top,
      width:    expanded ? "100vw" : rect.width,
      height:   expanded ? "100vh" : rect.height,
      borderRadius: expanded ? 0 : 6,
      transition: expanded
        ? "left .48s cubic-bezier(.4,0,.2,1), top .48s cubic-bezier(.4,0,.2,1), width .48s cubic-bezier(.4,0,.2,1), height .48s cubic-bezier(.4,0,.2,1), border-radius .48s"
        : "none",
      opacity: fading ? 0 : 1,
    }}>
      <div className="crt-scanlines" style={{ opacity:.4 }} />

      {/* White phosphor flash at end of zoom */}
      {flash && (
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none",
          background:"#fff",
          animation:"crt-flash .35s ease forwards",
          zIndex:2,
        }} />
      )}
    </div>
  );
}

// ── CRT INTRO ──
function CRTIntro({ onDone }) {
  const [phase, setPhase]     = useState("off");    // off→poweron→content→zoom→done
  const [showContent, setContent] = useState(false);
  const [zooming, setZooming] = useState(false);
  const [fading,  setFading]  = useState(false);
  const [screenRect, setRect] = useState(null);     // measured position of screen div
  const screenRef  = useRef();
  const timers     = useRef([]);

  const clearTimers = () => timers.current.forEach(clearTimeout);

  // Measure screen position before zoom starts
  const startZoom = () => {
    if (screenRef.current) {
      setRect(screenRef.current.getBoundingClientRect());
    }
    setZooming(true);
  };

  const skip = () => {
    clearTimers();
    startZoom();
    const t1 = setTimeout(() => setFading(true), 500);
    const t2 = setTimeout(() => onDone(), 650);
    timers.current = [t1, t2];
  };

  useEffect(() => {
    const schedule = [
      [200,  () => setPhase("poweron")],
      [1100, () => { setPhase("content"); setContent(true); }],
      [2900, () => startZoom()],
      [3450, () => setFading(true)],
      [3600, () => onDone()],
    ];
    timers.current = schedule.map(([d, fn]) => setTimeout(fn, d));
    return clearTimers;
  }, []);

  const isPowerOn  = phase === "poweron";
  const hasContent = showContent;
  const monitorW   = "min(72vw, 940px)";

  return (
    <>
      {/* SVG filter for chromatic aberration */}
      <svg width="0" height="0" style={{ position:"absolute" }}>
        <defs>
          <filter id="crt-aberration" x="-5%" y="-5%" width="110%" height="110%">
            <feColorMatrix type="matrix" values="1 0 0 0 0.008  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              in="SourceGraphic" result="red"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              in="SourceGraphic" result="green"/>
            <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0.008  0 0 0 1 0"
              in="SourceGraphic" result="blue"/>
            <feOffset in="red"   dx="-1.5" dy="0" result="red-off"/>
            <feOffset in="blue"  dx="1.5"  dy="0" result="blue-off"/>
            <feBlend in="red-off"   in2="green"   mode="screen" result="rb"/>
            <feBlend in="rb"        in2="blue-off" mode="screen"/>
          </filter>
        </defs>
      </svg>

      {/* ── Full-screen backdrop ── */}
      <div style={{
        position:"fixed", inset:0, zIndex:10000,
        background:"#04060a",
        display:"flex", alignItems:"center", justifyContent:"center",
        pointerEvents: zooming ? "none" : "all",
        opacity: fading ? 0 : 1,
        transition: fading ? "opacity .12s linear" : "none",
      }}>

        {/* Room ambient glow */}
        <div style={{
          position:"absolute", inset:0,
          background:"radial-gradient(ellipse 55% 48% at 50% 54%, #0c1120 0%, #04060a 68%)",
          pointerEvents:"none",
        }} />

        {/* Monitor */}
        <div style={{
          position:"relative", zIndex:1,
          display:"flex", flexDirection:"column", alignItems:"center",
          animation:"monitor-enter .8s cubic-bezier(.22,.68,0,1.2) forwards",
          opacity: zooming ? 0 : 1,
          transition: zooming ? "opacity .15s ease" : "none",
          transformOrigin:"center bottom",
        }}>

          {/* Bezel */}
          <div style={{
            background:"linear-gradient(145deg,#1a1d24,#0f1117)",
            borderRadius:16, padding:"32px 32px 56px",
            width: monitorW,
            boxShadow:`0 0 0 1px #2a2d36,0 8px 32px rgba(0,0,0,.8),0 24px 64px rgba(0,0,0,.6),inset 0 1px 0 #2e3240`,
            position:"relative",
          }}>

            {/* Screen */}
            <div ref={screenRef} style={{
              background:"#000", borderRadius:6,
              position:"relative", overflow:"hidden",
              aspectRatio:"16/10",
              boxShadow:"inset 0 0 20px rgba(0,0,0,.9), 0 0 0 1px #111",
            }}>

              {/* power-on line */}
              {isPowerOn && !hasContent && (
                <div style={{
                  position:"absolute", inset:0, zIndex:10,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  <div style={{
                    width:"100%", height:"100%",
                    background:"linear-gradient(180deg,rgba(75,142,255,.02) 0%,rgba(75,142,255,.06) 50%,rgba(75,142,255,.02) 100%)",
                    animation:"crt-line-expand .9s cubic-bezier(.4,0,.2,1) forwards",
                    transformOrigin:"center center",
                  }} />
                </div>
              )}

              {/* phosphor flicker */}
              {isPowerOn && !hasContent && (
                <div style={{
                  position:"absolute", inset:0, zIndex:8,
                  background:"rgba(75,142,255,.04)",
                  animation:"crt-flicker .9s ease forwards",
                }} />
              )}

              {/* content with chromatic aberration */}
              {hasContent && (
                <div style={{
                  position:"absolute", inset:0,
                  animation:"crt-content-in .6s ease forwards",
                  filter:"url(#crt-aberration)",
                }}>
                  <div style={{
                    width:"100%", height:"100%", background:"#090c12",
                    display:"flex", flexDirection:"column", justifyContent:"center",
                    padding:"8% 10%", overflow:"hidden",
                  }}>
                    <div style={{ fontSize:"min(1.2vw,11px)", color:"#4b8eff",
                      letterSpacing:".15em", textTransform:"uppercase", marginBottom:"3%", opacity:.8 }}>
                      — Cybersécurité & Réseaux
                    </div>
                    <div style={{
                      fontFamily:"'Syne',sans-serif", fontWeight:800,
                      fontSize:"min(5vw,52px)", lineHeight:1.05,
                      letterSpacing:"-.025em", color:"#fff", marginBottom:"4%",
                    }}>
                      Anthony<br/>
                      <span style={{ color:"#4b8eff" }}>Cernon</span>
                      <span style={{ color:"#3a4258", fontWeight:300 }}>█</span>
                    </div>
                    <div style={{
                      fontFamily:"'DM Sans',sans-serif", fontSize:"min(1.4vw,13px)",
                      color:"#5e6a88", fontStyle:"italic", maxWidth:"55%", lineHeight:1.7, marginBottom:"6%",
                    }}>
                      "Comprendre comment les systèmes fonctionnent, et surtout comment les protéger."
                    </div>
                    <div style={{ display:"flex", gap:"2%", alignItems:"center" }}>
                      <div style={{
                        fontFamily:"'JetBrains Mono',monospace", fontSize:"min(1vw,9px)",
                        letterSpacing:".1em", textTransform:"uppercase",
                        background:"#4b8eff", color:"#fff", padding:"1% 2.5%", borderRadius:2,
                      }}>Mes projets</div>
                      <div style={{
                        fontFamily:"'JetBrains Mono',monospace", fontSize:"min(1vw,9px)",
                        letterSpacing:".1em", textTransform:"uppercase",
                        color:"#5e6a88", borderBottom:"1px solid #252c42", paddingBottom:2,
                      }}>Télécharger le CV</div>
                    </div>
                    <div style={{
                      position:"absolute", inset:0, pointerEvents:"none",
                      backgroundImage:"radial-gradient(circle,rgba(255,255,255,.04) 1px,transparent 1px)",
                      backgroundSize:"18px 18px",
                    }} />
                  </div>
                </div>
              )}

              {!phase.includes("off") && <div className="crt-scanlines" />}
              {!phase.includes("off") && <div className="crt-sweep"     />}
              {!phase.includes("off") && <div className="crt-vignette"  />}
              {hasContent              && <div className="crt-glow"      />}
            </div>

            {/* Bezel labels */}
            <div style={{
              position:"absolute", bottom:18, left:"50%", transform:"translateX(-50%)",
              fontFamily:"'JetBrains Mono',monospace", fontSize:11,
              letterSpacing:".2em", textTransform:"uppercase",
              color:"#2a2e3a", userSelect:"none",
            }}>CERNON · SYS-1</div>

            <div style={{
              position:"absolute", bottom:20, right:36,
              width:5, height:5, borderRadius:"50%",
              background: hasContent ? "#2dd97e" : "#1a1f2a",
              boxShadow: hasContent ? "0 0 6px #2dd97e" : "none",
              transition:"background .3s, box-shadow .5s",
            }} />
          </div>

          {/* Stand */}
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
            <div style={{ width:80, height:24, background:"linear-gradient(180deg,#141720,#0f1117)",
              borderRadius:"0 0 4px 4px", boxShadow:"0 4px 12px rgba(0,0,0,.5)" }} />
            <div style={{ width:140, height:8, background:"linear-gradient(180deg,#0f1117,#0b0d14)",
              borderRadius:"0 0 8px 8px", boxShadow:"0 4px 16px rgba(0,0,0,.5)" }} />
          </div>
        </div>

        {/* Skip */}
        {!zooming && (
          <button onClick={skip} style={{
            position:"absolute", bottom:32, right:40,
            fontFamily:"'JetBrains Mono',monospace", fontSize:11,
            letterSpacing:".12em", textTransform:"uppercase",
            color:"#3a4258", background:"none", border:"none", cursor:"pointer",
            transition:"color .2s", pointerEvents:"all",
          }}
          onMouseEnter={e => e.target.style.color="#4b8eff"}
          onMouseLeave={e => e.target.style.color="#3a4258"}>
            passer →
          </button>
        )}
      </div>

      {/* ── FLIP zoom overlay ── */}
      {zooming && screenRect && (
        <FlipOverlay rect={screenRect} fading={fading} />
      )}
    </>
  );
}

function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [intro, setIntro] = useState(true);
  const C        = isDark ? DARK : LIGHT;
  const toggle   = () => setIsDark(d => !d);
  const progress = useScrollProgress();

  useEffect(() => {
    document.title = "Anthony Cernon — Portfolio Cybersécurité";
    const metas = [
      { name:"description", content:"Portfolio d'Anthony Cernon, étudiant BTS SIO SISR à l'IPSSI, Paris, en alternance chez AMJ Groupe. Cybersécurité, réseaux, administration système." },
      { property:"og:title", content:"Anthony Cernon — Cybersécurité & Réseaux" },
      { property:"og:description", content:"BTS SIO SISR · IPSSI, Paris · En alternance chez AMJ Groupe" },
      { name:"author", content:"Anthony Cernon" },
    ];
    metas.forEach(m => {
      const key = m.property ? "property" : "name";
      let el = document.querySelector(`meta[${key}="${m[key]}"]`);
      if (!el) { el = document.createElement("meta"); document.head.appendChild(el); }
      el.setAttribute(key, m[key]);
      el.setAttribute("content", m.content);
    });
  }, []);

  useEffect(() => {
    const el = document.getElementById("cursor-glow");
    if (!el) return;
    const fn = (e) => { el.style.left = e.clientX+"px"; el.style.top = e.clientY+"px"; };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return (
    <ThemeCtx.Provider value={{ C, isDark, toggle }}>
      <style>{makeCSS(C, isDark)}</style>

      {intro && <CRTIntro key="crt" onDone={() => setIntro(false)} />}

      <div id="scroll-progress" style={{ transform:`scaleX(${progress})` }} />
      <div id="cursor-glow" />

      <Navbar />

      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Environment />
        <Divider />
        <Timeline />
        <Divider />
        <Skills />
        <Divider />
        <TableauE5 />
        <Divider />
        <Certifications />
        <Divider />
        <Projects />
        <Divider />
        <Lab />
        <Divider />
        <Veille />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </ThemeCtx.Provider>
  );
}


    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<Portfolio />);