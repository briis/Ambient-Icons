/*! Ambient Icons v2.10.0 | Animated, state-aware icons for Home Assistant. Original artwork. */
// Candle artwork. Original design.
// ID is replaced by a unique prefix per rendered icon so gradients never collide.
const CANDLE = {
  name: 'Candle',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  offAnim: 'cd-out',
  body: `<defs>
<linearGradient id="ID-wax" x1="0" x2="1"><stop offset="0" stop-color="#e4ddd0"/><stop offset=".28" stop-color="#fffdf8"/><stop offset=".62" stop-color="#f6f1e7"/><stop offset="1" stop-color="#d3cabb"/></linearGradient>
<linearGradient id="ID-waxlit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".55"/><stop offset=".45" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".12"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-pool" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#fff7e2"/><stop offset=".7" stop-color="#f1e8d6"/><stop offset="1" stop-color="#ddd3c1"/></radialGradient>
<radialGradient id="ID-poollit" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff6d6"/><stop offset=".55" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".75"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".25"/></radialGradient>
<linearGradient id="ID-dish" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".42" stop-color="#f3d79b"/><stop offset=".7" stop-color="#d1aa66"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<linearGradient id="ID-dishtop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7e2b0"/><stop offset="1" stop-color="#c69a52"/></linearGradient>
<linearGradient id="ID-flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a1e"/><stop offset=".35" style="stop-color:var(--mh-color,#ffb13b)"/><stop offset=".75" stop-color="#ffd76a"/><stop offset="1" stop-color="#ffb13b" stop-opacity=".85"/></linearGradient>
<radialGradient id="ID-core" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fff8d8"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-blue" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4f8dff" stop-opacity=".85"/><stop offset="1" stop-color="#4f8dff" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-halo"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".75"/><stop offset=".45" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".28"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="ID-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="ID-blur1" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".9"/></filter>
</defs>
<ellipse cx="64" cy="121" rx="38" ry="3.6" fill="url(#ID-shadow)"/>
<g class="cd-light"><ellipse class="cd-halo" cx="64" cy="44" rx="50" ry="40" fill="url(#ID-halo)"/></g>
<!-- brass dish -->
<path d="M26 109A38 8 0 0 0 102 109L98 115A34 6.5 0 0 1 30 115Z" fill="url(#ID-dish)" stroke="#8a632f" stroke-width=".7"/>
<ellipse cx="64" cy="109" rx="38" ry="8" fill="url(#ID-dishtop)" stroke="#8a632f" stroke-width=".7"/>
<ellipse cx="64" cy="109" rx="30" ry="5.6" fill="#b88c48" opacity=".45"/>
<path d="M34 111.5q8 3.2 20 3.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>
<!-- pillar candle -->
<path d="M44 52V106A20 4.6 0 0 0 84 106V52Z" fill="url(#ID-wax)" stroke="#c9bfae" stroke-width="1"/>
<path class="cd-waxlit" d="M44 52V106A20 4.6 0 0 0 84 106V52Z" fill="url(#ID-waxlit)"/>
<!-- wax drips over the rim -->
<path d="M47.5 53.5c0 5 .2 9 1.6 11.4c1.2 2 3.4 1.6 3.6-.8c.3-3.4-.2-7.2.4-10.2Z" fill="#fbf7ee" stroke="#d8cfbf" stroke-width=".7"/>
<path d="M73 54.6c0 3.2.2 5.8 1.3 7.2c1 1.2 2.6.8 2.7-.8c.2-2.2-.2-4.4.4-6.4Z" fill="#fbf7ee" stroke="#d8cfbf" stroke-width=".7"/>
<!-- highlight on the wax -->
<path d="M50 66v34" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
<path d="M79.5 60v40" stroke="#b9ae9b" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
<!-- top: rim and melted pool -->
<ellipse cx="64" cy="52" rx="20" ry="4.6" fill="#f3ede2" stroke="#c9bfae" stroke-width="1"/>
<ellipse cx="64" cy="52.6" rx="16.5" ry="3.4" fill="url(#ID-pool)"/>
<ellipse class="cd-pool" cx="64" cy="52.6" rx="16.5" ry="3.4" fill="url(#ID-poollit)"/>
<!-- wick -->
<path class="cd-wick" d="M64 53.2V45.5q0-1.2 1.2-2.4" fill="none" stroke="#2b2622" stroke-width="1.8" stroke-linecap="round"/>
<circle class="cd-ember" cx="65.2" cy="43.1" r="1.3" fill="#ff7a1a"/>
<!-- flame -->
<g class="cd-flame">
  <ellipse class="cd-fglow" cx="64" cy="34" rx="11" ry="17" fill="url(#ID-halo)" filter="url(#ID-soft)"/>
  <g class="cd-fbody">
    <path d="M64 11C66.5 19 74 26 74 35.5C74 42 69.6 46.5 64 46.5S54 42 54 35.5C54 26.5 61 21 64 11Z" fill="url(#ID-flame)"/>
    <path d="M64 22C65.6 27.5 69.4 31 69.4 36.6C69.4 41 67 44 64 44S58.6 41 58.6 36.6C58.6 31 62.4 27.5 64 22Z" fill="url(#ID-core)"/>
    <ellipse cx="64" cy="44" rx="3.6" ry="2.8" fill="url(#ID-blue)" filter="url(#ID-blur1)"/>
  </g>
</g>
<!-- smoke wisp when just put out -->
<path class="cd-smoke" d="M65.4 42c-2.4-3.4 2.6-5.8.4-9.6s2.6-6 .6-10" fill="none" stroke="#9aa3ad" stroke-width="1.6" stroke-linecap="round"/>`,
  css: `
svg .cd-flame,svg .cd-light,svg .cd-pool,svg .cd-waxlit{opacity:0;transition:opacity .5s ease}
svg.is-on .cd-flame,svg.is-on .cd-light,svg.is-on .cd-pool,svg.is-on .cd-waxlit{opacity:1}
svg .cd-ember{opacity:0}
svg.is-on .cd-wick{stroke:#3a2a1e}
svg .cd-fbody{transform-box:fill-box;transform-origin:50% 92%}
svg.is-on .cd-fbody{animation:cd-flicker 2.6s ease-in-out infinite}
svg.is-on .cd-fglow,svg.is-on .cd-halo{animation:cd-glow 2.6s ease-in-out infinite}
svg .cd-halo{transform-box:fill-box;transform-origin:50% 60%}
svg .cd-smoke{opacity:0;stroke-dasharray:40;stroke-dashoffset:40}
svg.cd-out .cd-smoke{animation:cd-smoke 3.2s ease-out 1 forwards}
svg.cd-out .cd-ember{animation:cd-ember 2.4s ease-out 1 forwards}
@keyframes cd-flicker{0%,100%{transform:scale(1,1) skewX(0)}12%{transform:scale(.97,1.04) skewX(-2deg)}24%{transform:scale(1.02,.96) skewX(1.5deg)}37%{transform:scale(.98,1.06) skewX(-1deg)}48%{transform:scale(1.03,.97) skewX(2.5deg)}60%{transform:scale(.99,1.02) skewX(-.5deg)}71%{transform:scale(1.01,.95) skewX(1deg)}84%{transform:scale(.97,1.05) skewX(-2deg)}}
@keyframes cd-glow{0%,100%{opacity:1;transform:scale(1)}24%{opacity:.82;transform:scale(.97)}48%{opacity:.95;transform:scale(1.03)}71%{opacity:.78;transform:scale(.98)}}
@keyframes cd-smoke{0%{opacity:0;stroke-dashoffset:40}15%{opacity:.7}100%{opacity:0;stroke-dashoffset:0;transform:translateY(-6px)}}
@keyframes cd-ember{0%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// Lux sensor (illuminance) artwork. Original design.
// Levels from the sensor value: dark < 10 lx, dim < 200 lx, light < 2000 lx, bright >= 2000 lx; five meter dots on a log scale.
const LUX = {
  name: 'Lux sensor',
  viewBox: '0 0 128 128',
  classes(st) {
    const v = st ? parseFloat(st.state) : NaN;
    if (!isFinite(v)) return [];
    const lvl = v < 10 ? 'lx-dark' : v < 200 ? 'lx-dim' : v < 2000 ? 'lx-light' : 'lx-bright';
    const dots = Math.max(0, Math.min(5, Math.round(Math.log10(Math.max(v, 0) + 1) * 1.25)));
    return [lvl, 'lv' + dots];
  },
  body: `<defs>
<linearGradient id="ID-case" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1f3f6"/><stop offset="1" stop-color="#d5dae0"/></linearGradient>
<linearGradient id="ID-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset="1" stop-color="#a9b1ba"/></linearGradient>
<radialGradient id="ID-bezel" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#e3e7ec"/><stop offset="1" stop-color="#c3cad2"/></radialGradient>
<radialGradient id="ID-lens" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#e8f0f8"/><stop offset=".8" stop-color="#b9c8d8"/><stop offset="1" stop-color="#8fa2b6"/></radialGradient>
<radialGradient id="ID-lenslit" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#fff8dc"/><stop offset=".6" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-lensdark" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#5b6f9a" stop-opacity=".55"/><stop offset="1" stop-color="#2c3a5a" stop-opacity=".75"/></radialGradient>
<radialGradient id="ID-sun" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)"/></radialGradient>
<radialGradient id="ID-halo"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".6"/><stop offset=".5" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".2"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></linearGradient>
<linearGradient id="ID-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2fb"/><stop offset="1" stop-color="#a9b6d3"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="ID-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter>
</defs>
<ellipse cx="64" cy="121" rx="38" ry="3.6" fill="url(#ID-shadow)"/>
<!-- sky: sun with rays, or moon and stars -->
<g class="lx-sky">
  <ellipse class="lx-halo" cx="64" cy="26" rx="34" ry="26" fill="url(#ID-halo)"/>
  <path class="lx-beams" d="M52 36L36 86H52L60 38ZM68 38L76 86H92L76 36Z" fill="url(#ID-beam)" filter="url(#ID-soft)"/>
  <g class="lx-sun">
    <g class="lx-rays" stroke="#ffc23d" stroke-width="3.2" stroke-linecap="round">
      <path d="M64 6v5M64 41v5M44 26h5M79 26h5M49.9 11.9l3.5 3.5M74.6 36.6l3.5 3.5M49.9 40.1l3.5-3.5M74.6 15.4l3.5-3.5"/>
    </g>
    <circle cx="64" cy="26" r="10.5" fill="url(#ID-sun)" stroke="#f0a92c" stroke-width=".8"/>
    <path d="M58.5 21.5q2.4-2.6 5.8-2.8" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g class="lx-night">
    <path d="M70.5 14.5A13 13 0 1 0 74.5 37A10.5 10.5 0 1 1 70.5 14.5Z" fill="url(#ID-moon)" stroke="#8a98b8" stroke-width=".8"/>
    <path class="lx-star s1" d="M84 13l1.2 2.8 2.8 1.2-2.8 1.2L84 21l-1.2-2.8L80 17l2.8-1.2Z" fill="#dfe6f7"/>
    <path class="lx-star s2" d="M46 30l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" fill="#dfe6f7"/>
  </g>
</g>
<!-- sensor housing -->
<rect x="29" y="56" width="70" height="62" rx="17" fill="url(#ID-side)"/>
<rect x="29" y="52" width="70" height="62" rx="17" fill="url(#ID-case)" stroke="#c3cad2" stroke-width="1"/>
<path d="M36 60q4-4 12-4.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
<!-- lens -->
<circle cx="64" cy="78" r="17" fill="url(#ID-bezel)" stroke="#c3cad2" stroke-width=".8"/>
<circle cx="64" cy="78" r="12.5" fill="url(#ID-lens)" stroke="#9fb0c2" stroke-width=".8"/>
<circle class="lx-lenslit" cx="64" cy="78" r="12.5" fill="url(#ID-lenslit)"/>
<circle class="lx-lensdark" cx="64" cy="78" r="12.5" fill="url(#ID-lensdark)"/>
<ellipse cx="60" cy="73.5" rx="4.6" ry="3" fill="#fff" opacity=".85" transform="rotate(-30 60 73.5)"/>
<!-- meter -->
<g class="lx-meter">
  <circle class="d1" cx="52" cy="104" r="2.2"/><circle class="d2" cx="58" cy="104" r="2.2"/><circle class="d3" cx="64" cy="104" r="2.2"/><circle class="d4" cx="70" cy="104" r="2.2"/><circle class="d5" cx="76" cy="104" r="2.2"/>
</g>`,
  css: `
svg .lx-meter circle{fill:#cfd5dc;transition:fill .4s}
svg.lv1 .lx-meter .d1,svg.lv2 .lx-meter :is(.d1,.d2),svg.lv3 .lx-meter :is(.d1,.d2,.d3),svg.lv4 .lx-meter :is(.d1,.d2,.d3,.d4),svg.lv5 .lx-meter circle{fill:var(--mh-color,#ffb13b)}
svg .lx-sun,svg .lx-night,svg .lx-halo,svg .lx-beams,svg .lx-lenslit,svg .lx-lensdark{opacity:0;transition:opacity .6s ease}
svg .lx-rays{transform-box:view-box;transform-origin:64px 26px}
svg .lx-halo{transform-box:fill-box;transform-origin:50% 50%}
svg.lx-dark .lx-night{opacity:1}
svg.lx-dark .lx-lensdark{opacity:1}
svg.lx-dark .lx-star{transform-box:fill-box;transform-origin:50% 50%;animation:lx-twinkle 3s ease-in-out infinite}
svg.lx-dark .lx-star.s2{animation-delay:-1.4s}
svg.lx-dim .lx-sun{opacity:.55}
svg.lx-dim .lx-rays{transform:scale(.8)}
svg.lx-dim .lx-halo{opacity:.35}
svg.lx-dim .lx-lensdark{opacity:.35}
svg.lx-light .lx-sun,svg.lx-bright .lx-sun{opacity:1}
svg.lx-light .lx-halo{opacity:.7;animation:lx-breathe 4s ease-in-out infinite}
svg.lx-light .lx-beams{opacity:.5}
svg.lx-light .lx-lenslit{opacity:.5}
svg.lx-light .lx-rays{animation:lx-spin 24s linear infinite}
svg.lx-bright .lx-halo{opacity:1;animation:lx-breathe 3s ease-in-out infinite}
svg.lx-bright .lx-beams{opacity:1;animation:lx-shine 3s ease-in-out infinite}
svg.lx-bright .lx-lenslit{opacity:1}
svg.lx-bright .lx-rays{animation:lx-spin 12s linear infinite,lx-pulse 3s ease-in-out infinite}
@keyframes lx-spin{to{rotate:360deg}}
@keyframes lx-pulse{0%,100%{scale:1}50%{scale:1.12}}
@keyframes lx-breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes lx-shine{0%,100%{opacity:1}50%{opacity:.65}}
@keyframes lx-twinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(.6)}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// Alarm clock: rings and shakes when on. Original design.
const ALARM = {
  name: 'Alarm clock',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs>
<radialGradient id="ID-case" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7d8896"/><stop offset=".5" stop-color="#4b5562"/><stop offset="1" stop-color="#262c34"/></radialGradient>
<radialGradient id="ID-face" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f3f5f8"/><stop offset="1" stop-color="#d9dee5"/></radialGradient>
<radialGradient id="ID-facelit" cx=".5" cy=".5" r=".6"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".0"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".28"/></radialGradient>
<radialGradient id="ID-bell" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fbe7b5"/><stop offset=".45" stop-color="#e0b563"/><stop offset="1" stop-color="#966a2c"/></radialGradient>
<linearGradient id="ID-brass" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".45" stop-color="#f3d79b"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="64" cy="121" rx="36" ry="3.6" fill="url(#ID-shadow)"/>
<g class="ak-rings" fill="none" stroke-linecap="round" style="stroke:var(--mh-color,#ffb13b)" stroke-width="3">
  <path class="r1" d="M20 30q-6 8-4 18"/><path class="r2" d="M12 24q-9 12-6 28"/>
  <path class="r1" d="M108 30q6 8 4 18"/><path class="r2" d="M116 24q9 12 6 28"/>
</g>
<g class="ak-body">
  <!-- legs -->
  <path d="M40 100l-9 15" stroke="#2f363f" stroke-width="5" stroke-linecap="round"/>
  <path d="M88 100l9 15" stroke="#2f363f" stroke-width="5" stroke-linecap="round"/>
  <!-- bells and hammer -->
  <g class="ak-bells">
    <path d="M23 46A20 20 0 0 1 50 19Z" fill="url(#ID-bell)" stroke="#8a632f" stroke-width=".8"/>
    <path d="M105 46A20 20 0 0 0 78 19Z" fill="url(#ID-bell)" stroke="#8a632f" stroke-width=".8"/>
    <path d="M28 36q4-8 12-11" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
  </g>
  <rect x="62" y="20" width="4" height="12" rx="2" fill="url(#ID-brass)"/>
  <g class="ak-hammer"><rect x="56" y="14" width="16" height="7" rx="3.5" fill="url(#ID-brass)" stroke="#8a632f" stroke-width=".7"/></g>
  <!-- case and face -->
  <circle cx="64" cy="72" r="38" fill="url(#ID-case)" stroke="#20262d" stroke-width="1"/>
  <circle cx="64" cy="72" r="31" fill="url(#ID-face)" stroke="#9aa3ad" stroke-width="1"/>
  <circle class="ak-facelit" cx="64" cy="72" r="31" fill="url(#ID-facelit)"/>
  <g stroke="#5a6470" stroke-linecap="round"><path d="M64 45v5M64 94v5M37 72h5M86 72h5" stroke-width="2.6"/>
  <path d="M77.5 48.6l-1.5 2.6M50.5 48.6l1.5 2.6M87.4 58.5l-2.6 1.5M40.6 58.5l2.6 1.5M87.4 85.5l-2.6-1.5M40.6 85.5l2.6-1.5M77.5 95.4l-1.5-2.6M50.5 95.4l1.5-2.6" stroke-width="1.6"/></g>
  <!-- hands at 06:00 -->
  <path d="M64 72V52" stroke="#2b3138" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M64 72V88" stroke="#2b3138" stroke-width="3.6" stroke-linecap="round"/>
  <path class="ak-alarm" d="M64 72L76 60" style="stroke:var(--mh-color,#ffb13b)" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="64" cy="72" r="3.2" fill="#2b3138"/><circle cx="64" cy="72" r="1.3" style="fill:var(--mh-color,#ffb13b)"/>
  <path d="M44 56q6-9 16-11" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>
</g>`,
  css: `
svg .ak-rings{opacity:0}
svg .ak-body{transform-box:view-box;transform-origin:64px 110px}
svg .ak-hammer{transform-box:view-box;transform-origin:64px 30px}
svg .ak-facelit{opacity:0;transition:opacity .5s}
svg.is-on .ak-facelit{opacity:1}
svg.is-on .ak-body{animation:ak-shake 2.4s ease-in-out infinite}
svg.is-on .ak-hammer{animation:ak-hammer 2.4s linear infinite}
svg.is-on .ak-rings{animation:ak-ring 2.4s ease-out infinite}
svg.is-on .ak-rings .r2{animation:ak-ring2 2.4s ease-out infinite}
@keyframes ak-shake{0%,45%,100%{transform:rotate(0)}5%{transform:rotate(-4deg)}10%{transform:rotate(4deg)}15%{transform:rotate(-4deg)}20%{transform:rotate(4deg)}25%{transform:rotate(-3deg)}30%{transform:rotate(3deg)}35%{transform:rotate(-1.5deg)}40%{transform:rotate(1deg)}}
@keyframes ak-hammer{0%,45%,100%{transform:rotate(0)}2.5%,7.5%,12.5%,17.5%,22.5%,27.5%,32.5%{transform:rotate(-16deg)}5%,10%,15%,20%,25%,30%,35%{transform:rotate(16deg)}}
@keyframes ak-ring{0%{opacity:0}5%{opacity:1}40%{opacity:1}55%,100%{opacity:0}}
@keyframes ak-ring2{0%,10%{opacity:0}15%{opacity:.7}40%{opacity:.7}55%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// Solopgang (sunrise): the sun rises and the sky warms while the wake-up script runs. Original design.
const SUNRISE = {
  name: 'Sunrise',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs>
<clipPath id="ID-clip"><circle cx="64" cy="62" r="46"/></clipPath>
<linearGradient id="ID-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4f78"/><stop offset=".7" stop-color="#7d8fb3"/><stop offset="1" stop-color="#b9c3d8"/></linearGradient>
<linearGradient id="ID-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb3ee"/><stop offset=".55" stop-color="#ffd59a"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)"/></linearGradient>
<radialGradient id="ID-sun" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)"/></radialGradient>
<radialGradient id="ID-halo"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".7"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7da26a"/><stop offset="1" stop-color="#4c7343"/></linearGradient>
<linearGradient id="ID-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9bbd83"/><stop offset="1" stop-color="#628a52"/></linearGradient>
<linearGradient id="ID-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="64" cy="119" rx="34" ry="3.6" fill="url(#ID-shadow)"/>
<circle cx="64" cy="63.5" r="51" fill="#b7bfc9"/>
<circle cx="64" cy="62" r="51" fill="url(#ID-rim)" stroke="#c3cad2" stroke-width="1"/>
<g clip-path="url(#ID-clip)">
  <rect x="10" y="10" width="108" height="100" fill="url(#ID-night)"/>
  <rect class="sr-dawn" x="10" y="10" width="108" height="100" fill="url(#ID-dawn)"/>
  <g class="sr-stars" fill="#eef2fb"><circle cx="40" cy="34" r="1.3"/><circle cx="84" cy="28" r="1.1"/><circle cx="62" cy="22" r=".9"/><circle cx="94" cy="46" r=".9"/></g>
  <g class="sr-sun">
    <circle class="sr-halo" cx="64" cy="74" r="30" fill="url(#ID-halo)"/>
    <g class="sr-rays" stroke="#ffc23d" stroke-width="3" stroke-linecap="round"><path d="M64 50v-6M80 57l4-4M48 57l-4-4M87 74h6M41 74h-6"/></g>
    <circle cx="64" cy="74" r="13" fill="url(#ID-sun)" stroke="#f0a92c" stroke-width=".8"/>
  </g>
  <path d="M10 86Q36 70 62 82T118 78V110H10Z" fill="url(#ID-hill2)"/>
  <path d="M10 96Q42 82 76 94T118 92V110H10Z" fill="url(#ID-hill1)"/>
  <path d="M30 22q10-8 24-10" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
</g>
<circle cx="64" cy="62" r="46" fill="none" stroke="#aab3bd" stroke-width="1.2"/>`,
  css: `
svg .sr-dawn,svg .sr-rays,svg .sr-halo{opacity:0;transition:opacity 1s}
svg .sr-stars{transition:opacity 1s}
svg .sr-sun{transform:translateY(16px);transition:transform 1.2s ease}
svg .sr-sun circle:last-child{filter:saturate(.55) brightness(.92)}
svg.is-on .sr-dawn,svg.is-on .sr-rays,svg.is-on .sr-halo{opacity:1}
svg.is-on .sr-stars{opacity:0}
svg.is-on .sr-sun{animation:sr-rise 7s ease-in-out infinite}
svg.is-on .sr-sun circle:last-child{filter:none}
svg.is-on .sr-dawn{animation:sr-warm 7s ease-in-out infinite}
svg .sr-rays{transform-box:view-box;transform-origin:64px 74px}
svg.is-on .sr-rays{animation:sr-rays 7s ease-in-out infinite}
@keyframes sr-rise{0%{transform:translateY(10px)}55%,85%{transform:translateY(-6px)}100%{transform:translateY(10px)}}
@keyframes sr-warm{0%{opacity:.55}55%,85%{opacity:1}100%{opacity:.55}}
@keyframes sr-rays{0%,20%{opacity:0;scale:.7}55%,85%{opacity:1;scale:1}100%{opacity:0;scale:.7}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}svg.is-on .sr-sun{transform:translateY(-6px)}}`,
};

// Morgenkaffe (coffee mug): steam rises while the morning routine runs. Original design.
const COFFEE = {
  name: 'Morning coffee',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs>
<linearGradient id="ID-mug" x1="0" x2="1"><stop offset="0" stop-color="#d9dde2"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef0f3"/><stop offset="1" stop-color="#c6ccd3"/></linearGradient>
<radialGradient id="ID-coffee" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#b07a4a"/><stop offset=".6" stop-color="#6e4225"/><stop offset="1" stop-color="#3f2413"/></radialGradient>
<linearGradient id="ID-saucer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5dc"/></linearGradient>
<linearGradient id="ID-band" x1="0" x2="1"><stop offset="0" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".75"/><stop offset=".35" style="stop-color:var(--mh-color,#ffb13b)"/><stop offset="1" style="stop-color:var(--mh-color,#ffb13b)" stop-opacity=".7"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="ID-soft" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="1.1"/></filter>
</defs>
<ellipse cx="62" cy="121" rx="42" ry="3.6" fill="url(#ID-shadow)"/>
<!-- steam -->
<g class="cf-steam" fill="none" stroke="#c4ccd6" stroke-width="3.4" stroke-linecap="round" filter="url(#ID-soft)">
  <path class="s1" d="M48 50c-5-7 5-11 0-18s4-11 1-16"/>
  <path class="s2" d="M62 48c-5-7 5-11 0-18s4-11 1-16"/>
  <path class="s3" d="M76 50c-5-7 5-11 0-18s4-11 1-16"/>
</g>
<!-- saucer -->
<ellipse cx="62" cy="113" rx="44" ry="7" fill="#b7bfc9"/>
<ellipse cx="62" cy="110.5" rx="44" ry="7" fill="url(#ID-saucer)" stroke="#c3cad2" stroke-width="1"/>
<ellipse cx="62" cy="110" rx="26" ry="3.6" fill="#e3e7ec"/>
<!-- handle -->
<path d="M88 66c14-2 20 6 18 15s-10 13-22 13" fill="none" stroke="#c6ccd3" stroke-width="9" stroke-linecap="round"/>
<path d="M88 66c14-2 20 6 18 15s-10 13-22 13" fill="none" stroke="#f6f7f9" stroke-width="5.5" stroke-linecap="round"/>
<!-- mug -->
<path d="M34 58V98C34 106 46 110 62 110S90 106 90 98V58Z" fill="url(#ID-mug)" stroke="#aeb6bf" stroke-width="1"/>
<path d="M34 76H90V86H34Z" fill="url(#ID-band)" opacity=".9"/>
<path d="M41 64v34" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="62" cy="58" rx="28" ry="6.5" fill="#e9ecf0" stroke="#aeb6bf" stroke-width="1"/>
<ellipse cx="62" cy="59" rx="24.5" ry="4.8" fill="url(#ID-coffee)"/>
<path d="M50 58.2q6-2.2 14-1.8" fill="none" stroke="#e2b98d" stroke-opacity=".7" stroke-width="1.4" stroke-linecap="round"/>`,
  css: `
svg .cf-steam path{opacity:0;stroke-dasharray:44;stroke-dashoffset:44}
svg.is-on .cf-steam path{animation:cf-steam 3.2s ease-in-out infinite}
svg.is-on .cf-steam .s2{animation-delay:-1.1s}
svg.is-on .cf-steam .s3{animation-delay:-2.1s}
@keyframes cf-steam{0%{opacity:0;stroke-dashoffset:44;transform:translateY(4px)}25%{opacity:.85}70%{opacity:.5}100%{opacity:0;stroke-dashoffset:0;transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}svg.is-on .cf-steam path{opacity:.6;stroke-dashoffset:0}}`,
};

// Elpris (electricity price) tags: Nu (bolt in the price's colour), Min (green arrow down), Maks (red arrow up). Original design.
// Price colour is relative to the day's own prices, read from the sensor's attributes (a list such as
// prices / today / raw_today, or min/max). Fixed thresholds can be set on ambient-icon-card. No list: neutral grey.
const PR_LISTS = ['prices', 'today', 'raw_today', 'today_prices', 'prices_today', 'forecast'];
const prNum = (x) => (typeof x === 'number' ? x : x && typeof x === 'object' ? parseFloat(x.price ?? x.value ?? x.total ?? x.price_vat ?? x.energy) : parseFloat(x));
const prToday = (list) => {
  const day = new Date().toDateString();
  const dated = list.filter((x) => x && typeof x === 'object' && (x.start || x.startsAt || x.hour));
  const pick = dated.length === list.length && dated.some((x) => new Date(x.start || x.startsAt || x.hour).toDateString() === day)
    ? list.filter((x) => new Date(x.start || x.startsAt || x.hour).toDateString() === day) : list;
  return pick.map(prNum).filter(isFinite);
};
const prBand = (r) => [r >= 0.9 ? 'pr-peak' : r >= 2 / 3 ? 'pr-high' : r >= 1 / 3 ? 'pr-mid' : 'pr-low'];
const priceLevel = (st, opts) => {
  const v = st ? parseFloat(st.state) : NaN;
  if (!isFinite(v)) return [];
  const t = opts && Array.isArray(opts.thresholds) ? opts.thresholds.map(Number).filter(isFinite) : [];
  if (t.length === 3) return [v >= t[2] ? 'pr-peak' : v >= t[1] ? 'pr-high' : v >= t[0] ? 'pr-mid' : 'pr-low'];
  const a = st.attributes || {};
  for (const k of PR_LISTS) {
    if (!Array.isArray(a[k])) continue;
    const p = prToday(a[k]);
    if (p.length >= 4) return prBand(p.filter((x) => x < v).length / p.length);
  }
  const lo = parseFloat(a.min_price ?? a.min), hi = parseFloat(a.max_price ?? a.max);
  if (isFinite(lo) && isFinite(hi) && hi > lo) return prBand(Math.min(Math.max((v - lo) / (hi - lo), 0), 1));
  return ['pr-none'];
};
const TAG_DEFS = `<linearGradient id="ID-tag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1f3f6"/><stop offset="1" stop-color="#d5dae0"/></linearGradient>
<linearGradient id="ID-tagside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset="1" stop-color="#a3abb5"/></linearGradient>
<linearGradient id="ID-brass" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".45" stop-color="#f3d79b"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<radialGradient id="ID-glow"><stop offset="0" style="stop-color:var(--pc)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--pc)" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-ink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--pc)"/><stop offset="1" style="stop-color:var(--pc)"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
// the tag: body with a cut corner, a brass eyelet and a string, tilted a little
const TAG_BODY = `<ellipse cx="64" cy="121" rx="36" ry="3.6" fill="url(#ID-shadow)"/>
<ellipse class="pt-glow" cx="66" cy="72" rx="44" ry="40" fill="url(#ID-glow)"/>
<path d="M30 14q-8 6-4 16t20 18" fill="none" stroke="#9aa3ad" stroke-width="2" stroke-linecap="round"/>
<g transform="rotate(-10 64 68)">
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tagside)" transform="translate(0 3)"/>
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tag)" stroke="#c3cad2" stroke-width="1"/>
  <circle cx="44" cy="50" r="6" fill="url(#ID-brass)" stroke="#8a632f" stroke-width=".7"/><circle cx="44" cy="50" r="2.8" fill="#9aa3ad"/>
  <path d="M34 108h62" stroke="#dde2e8" stroke-width="2" stroke-linecap="round"/>
  <path d="M56 38h34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  INNER
</g>`;
const PRICE_CSS = `
svg{--pc:#4a90e2}
svg.pr-none{--pc:#8a96a3}svg.pr-low{--pc:#2e9d4f}svg.pr-mid{--pc:#f2a516}svg.pr-high{--pc:#d83a2e}svg.pr-peak{--pc:#7b2cbf}
svg .pt-glow{opacity:.55}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`;
const mkTag = (name, inner, css, classes) => ({
  name, viewBox: '0 0 128 128', classes,
  body: `<defs>${TAG_DEFS}</defs>` + TAG_BODY.replace('INNER', inner),
  css: PRICE_CSS + css,
});
const PRICE_NOW = mkTag('Power price',
  `<g class="pn-bolt"><path d="M72 46L50 80H64L58 104L82 68H68L76 46Z" fill="url(#ID-ink)" stroke="rgba(0,0,0,.18)" stroke-width="1" stroke-linejoin="round"/>
   <path d="M70 50L56 74" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></g>`,
  `svg .pn-bolt{transform-box:fill-box;transform-origin:50% 50%;animation:pn-zap 3s ease-in-out infinite}
svg .pt-glow{animation:pn-glow 3s ease-in-out infinite}
@keyframes pn-zap{0%,70%,100%{transform:scale(1);filter:none}74%{transform:scale(1.08);filter:brightness(1.35)}78%{transform:scale(.98)}82%{transform:scale(1.05);filter:brightness(1.2)}}
@keyframes pn-glow{0%,70%,100%{opacity:.45}76%,84%{opacity:.9}}`,
  priceLevel);
const PRICE_MIN = mkTag('Power price min',
  `<g fill="#c5ccd5"><rect x="38" y="84" width="8" height="18" rx="2"/><rect x="50" y="90" width="8" height="12" rx="2"/><rect x="62" y="94" width="8" height="8" rx="2"/></g>
   <rect class="pm-best" x="74" y="97" width="8" height="5" rx="2" style="fill:var(--pc)"/>
   <g class="pm-arrow"><path d="M64 42h12v20h10L70 82L54 62h10Z" style="fill:var(--pc)" stroke="rgba(0,0,0,.15)" stroke-width="1" stroke-linejoin="round"/>
   <path d="M67 46v16" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></g>`,
  `svg{--pc:#2e9d4f}
svg .pm-arrow{animation:pm-bob 2.4s ease-in-out infinite}
@keyframes pm-bob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(4px)}}`,
  () => []);
const PRICE_MAX = mkTag('Power price max',
  `<g fill="#c5ccd5"><rect x="38" y="97" width="8" height="5" rx="2"/><rect x="50" y="94" width="8" height="8" rx="2"/><rect x="62" y="90" width="8" height="12" rx="2"/></g>
   <rect class="px-peak" x="74" y="84" width="8" height="18" rx="2" style="fill:var(--pc)"/>
   <g class="px-arrow"><path d="M64 78h12V58h10L70 38L54 58h10Z" style="fill:var(--pc)" stroke="rgba(0,0,0,.15)" stroke-width="1" stroke-linejoin="round"/>
   <path d="M67 74V58" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></g>`,
  `svg{--pc:#d83a2e}
svg .px-arrow{animation:px-bob 2.4s ease-in-out infinite}
@keyframes px-bob{0%,100%{transform:translateY(2px)}50%{transform:translateY(-4px)}}`,
  () => []);

// Sikkerhed (alarm panel): metal shield with a padlock; colour and lock follow the alarm state. Original design.
const SECURITY = {
  name: 'Security',
  viewBox: '0 0 128 128',
  classes(st) {
    const s = st ? st.state : '';
    if (s === 'triggered') return ['al-trig'];
    if (s === 'arming' || s === 'pending') return ['al-pend'];
    if (s === 'armed_away' || s === 'armed_vacation') return ['al-away'];
    if (s.startsWith('armed_')) return ['al-home'];
    return s ? ['al-off'] : [];
  },
  body: `<defs>
<linearGradient id="ID-metal" x1="0" x2="1"><stop offset="0" stop-color="#cfd5dc"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".7" stop-color="#e9edf1"/><stop offset="1" stop-color="#b5bdc6"/></linearGradient>
<linearGradient id="ID-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa3ad"/><stop offset="1" stop-color="#6b7480"/></linearGradient>
<radialGradient id="ID-disc" cx=".4" cy=".35" r=".75"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".35"/><stop offset=".55" style="stop-color:var(--ac)"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity=".85"/></radialGradient>
<radialGradient id="ID-halo"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-lock" x1="0" x2="1"><stop offset="0" stop-color="#dfe3e8"/><stop offset=".4" stop-color="#ffffff"/><stop offset="1" stop-color="#c4cbd3"/></linearGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="64" cy="121" rx="34" ry="3.6" fill="url(#ID-shadow)"/>
<ellipse class="al-halo" cx="64" cy="64" rx="56" ry="56" fill="url(#ID-halo)"/>
<path d="M64 10L104 24V58C104 86 86 106 64 116C42 106 24 86 24 58V24Z" fill="url(#ID-rim)" transform="translate(0 2.5)"/>
<path d="M64 10L104 24V58C104 86 86 106 64 116C42 106 24 86 24 58V24Z" fill="url(#ID-metal)" stroke="#8f98a3" stroke-width="1"/>
<path d="M64 17L97 28.5V58C97 81.5 82.5 98.5 64 107.5C45.5 98.5 31 81.5 31 58V28.5Z" fill="none" stroke="#c9d0d7" stroke-width="1.6"/>
<path d="M36 32l22-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<circle class="al-ring" cx="64" cy="62" r="26" fill="none" style="stroke:var(--ac)" stroke-width="3"/>
<circle cx="64" cy="62" r="22" fill="url(#ID-disc)" stroke="rgba(0,0,0,.12)" stroke-width="1"/>
<!-- padlock -->
<g class="al-shackle"><path d="M56 60V52a8 8 0 0 1 16 0v8" fill="none" stroke="#eef1f4" stroke-width="4.5" stroke-linecap="round"/></g>
<rect x="51" y="58" width="26" height="20" rx="4" fill="url(#ID-lock)" stroke="#9aa3ad" stroke-width=".8"/>
<circle cx="64" cy="66" r="2.6" fill="#5a6470"/><path d="M64 67v5" stroke="#5a6470" stroke-width="2.4" stroke-linecap="round"/>`,
  css: `
svg{--ac:#9aa3ad}
svg.al-off{--ac:#5fae6e}svg.al-home{--ac:#3d7fd9}svg.al-away{--ac:#d83a2e}svg.al-pend{--ac:#f2a516}svg.al-trig{--ac:#e0242c}
svg .al-halo,svg .al-ring{opacity:0}
svg .al-shackle{transform:translateY(0);transition:transform .4s}
svg.al-off .al-shackle,svg.al-pend .al-shackle{transform:translate(0,-5px)}
svg .al-ring{transform-box:fill-box;transform-origin:50% 50%}
svg.al-away .al-ring{animation:al-ping 3s ease-out infinite}
svg.al-home .al-halo{opacity:.4}
svg.al-pend .al-halo{animation:al-blink 1s ease-in-out infinite}
svg.al-trig .al-halo{animation:al-blink .5s steps(2,start) infinite}
svg.al-trig .al-ring{animation:al-ping 1s ease-out infinite}
@keyframes al-ping{0%{opacity:.9;transform:scale(.85)}100%{opacity:0;transform:scale(1.5)}}
@keyframes al-blink{0%,100%{opacity:.15}50%{opacity:.85}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// Attention: an enamel warning sign; wiggles in amber when the count is above zero. Original design.
const ATTENTION = {
  name: 'Attention',
  viewBox: '0 0 128 128',
  classes(st) {
    const v = st ? parseFloat(st.state) : NaN;
    if (!isFinite(v)) return [];
    return [v > 0 ? 'at-on' : 'at-ok'];
  },
  body: `<defs>
<linearGradient id="ID-plate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e8ed"/></linearGradient>
<linearGradient id="ID-edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--tc)"/><stop offset="1" style="stop-color:var(--tc2)"/></linearGradient>
<linearGradient id="ID-pole" x1="0" x2="1"><stop offset="0" stop-color="#8f98a3"/><stop offset=".45" stop-color="#e3e7ec"/><stop offset="1" stop-color="#7b8490"/></linearGradient>
<radialGradient id="ID-halo"><stop offset="0" stop-color="#ffb13b" stop-opacity=".55"/><stop offset="1" stop-color="#ffb13b" stop-opacity="0"/></radialGradient>
<radialGradient id="ID-dot" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ff8a80"/><stop offset="1" stop-color="#d32f2f"/></radialGradient>
<radialGradient id="ID-shadow"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="64" cy="121" rx="30" ry="3.4" fill="url(#ID-shadow)"/>
<ellipse class="at-halo" cx="64" cy="58" rx="54" ry="48" fill="url(#ID-halo)"/>
<rect x="60.5" y="80" width="7" height="40" rx="2" fill="url(#ID-pole)"/>
<ellipse cx="64" cy="119.5" rx="12" ry="3" fill="#9aa3ad"/>
<g class="at-sign">
  <path d="M64 12c3 0 5 1.6 6.6 4.3l41 70c3.2 5.6-.6 11.7-7 11.7H23.4c-6.4 0-10.2-6.1-7-11.7l41-70C59 13.6 61 12 64 12Z" fill="#9aa3ad" transform="translate(0 3)"/>
  <path d="M64 12c3 0 5 1.6 6.6 4.3l41 70c3.2 5.6-.6 11.7-7 11.7H23.4c-6.4 0-10.2-6.1-7-11.7l41-70C59 13.6 61 12 64 12Z" fill="url(#ID-edge)"/>
  <path d="M64 25l38.5 65.5H25.5Z" fill="url(#ID-plate)" stroke-linejoin="round" stroke="url(#ID-plate)" stroke-width="5"/>
  <path d="M60 47h8l-1.5 24h-5Z" fill="#2f363f"/>
  <circle cx="64" cy="80" r="4.2" fill="#2f363f"/>
  <path d="M58 21l-28 48" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>
  <g class="at-dot"><circle cx="100" cy="28" r="11" fill="url(#ID-dot)" stroke="#fff" stroke-width="2.5"/><circle cx="96.5" cy="24.5" r="3" fill="#fff" opacity=".6"/></g>
</g>`,
  css: `
svg{--tc:#c4cbd3;--tc2:#98a1ac}
svg.at-on{--tc:#ffc84a;--tc2:#f29a10}
svg .at-halo,svg .at-dot{opacity:0;transition:opacity .4s}
svg.at-on .at-dot{opacity:1}
svg.at-on .at-halo{animation:at-glow 3s ease-in-out infinite}
svg .at-sign{transform-box:view-box;transform-origin:64px 98px}
svg.at-on .at-sign{animation:at-wiggle 3s ease-in-out infinite}
svg .at-dot{transform-box:fill-box;transform-origin:50% 50%}
svg.at-on .at-dot{animation:at-pop 3s ease-in-out infinite}
@keyframes at-wiggle{0%,60%,100%{transform:rotate(0)}64%{transform:rotate(-5deg)}70%{transform:rotate(4deg)}76%{transform:rotate(-2.5deg)}82%{transform:rotate(1deg)}}
@keyframes at-glow{0%,55%,100%{opacity:.3}70%{opacity:.85}}
@keyframes at-pop{0%,60%,100%{transform:scale(1)}66%{transform:scale(1.2)}72%{transform:scale(.95)}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// ---- Energi-ikoner (Growatt and any W / A / V / kWh / Hz / % sensor). Original designs, shared parts below.
const E_DEFS = `<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-mt" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#b3bbc5"/></linearGradient>
<linearGradient id="ID-mtv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d3d9e0"/></linearGradient>
<linearGradient id="ID-br" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".45" stop-color="#f3d79b"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<radialGradient id="ID-gl"><stop offset="0" style="stop-color:var(--ec)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--ec)" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d9ee0"/><stop offset=".5" stop-color="#22539f"/><stop offset="1" stop-color="#173b75"/></linearGradient>
<radialGradient id="ID-sun" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff6cf"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" stop-color="#ffb13b"/></radialGradient>
<linearGradient id="ID-au" x1="0" x2="1"><stop offset="0" stop-color="#c9932f"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#b47f22"/></linearGradient>
<linearGradient id="ID-dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4350"/><stop offset="1" stop-color="#232930"/></linearGradient>`;
const eSh = (rx) => `<ellipse cx="64" cy="121" rx="${rx}" ry="3.6" fill="url(#ID-sh)"/>`;
const E_CSS = `svg{--ec:#f2a516}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`;
const eNum = (st) => { const v = st ? parseFloat(st.state) : NaN; return isFinite(v) ? v : null; };
const eUnit = (st) => (st && st.attributes && st.attributes.unit_of_measurement) || '';
const eWatt = (st) => { const v = eNum(st); if (v === null) return null; const u = eUnit(st); return u === 'kW' ? v * 1e3 : u === 'MW' ? v * 1e6 : v; };
// p0 idle, p1 low, p2 medium, p3 high; pos / neg for the direction of the flow
const eLevel = (v, t) => (v === null ? [] : [Math.abs(v) < t[0] ? 'p0' : Math.abs(v) < t[1] ? 'p1' : Math.abs(v) < t[2] ? 'p2' : 'p3']);
const eFlow = (v, t) => (v === null ? [] : eLevel(v, t).concat(Math.abs(v) < t[0] ? [] : [v < 0 ? 'neg' : 'pos']));
const W_T = [5, 300, 1500];
const A_T = [0.05, 1, 10];
const ePos = (st) => { const v = eNum(st); return v === null ? [] : [v > 0 ? 'is-on' : 'is-off']; };
// enamel badge, bottom right: arrow in (towards the art), arrow out, text, or turning arrows
const E_IN = '<path class="eb-a" d="M110 95.5v7h-9v6l-12-9.5 12-9.5v6z" fill="#fff"/>';
const E_OUT = '<path class="eb-a" d="M86 95.5v7h9v6l12-9.5-12-9.5v6z" fill="#fff"/>';
const eTxt = (t, s) => `<text x="98" y="${99 + s * 0.36}" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700" font-size="${s}" fill="#fff">${t}</text>`;
const E_CYC = '<g class="eb-r"><path d="M90 96a8.5 8.5 0 0 1 14.5-3.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M107.5 88.5l-.8 6.6-6.2-2.6z" fill="#fff"/><path d="M106 102a8.5 8.5 0 0 1-14.5 3.5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M88.5 109.5l.8-6.6 6.2 2.6z" fill="#fff"/></g>';
const eBadge = (inner, color) => `<g class="eb" style="--bc:${color}"><circle cx="98" cy="101" r="19" fill="#8f98a3"/><circle cx="98" cy="99" r="19" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/><circle cx="98" cy="99" r="15" style="fill:var(--bc)"/><path d="M87 92a13 13 0 0 1 16-6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>${inner}</g>`;
const E_BADGE_CSS = `
svg .eb-a{animation:eb-bob 2.4s ease-in-out infinite}
svg .eb-r{transform-box:view-box;transform-origin:98px 99px;animation:eb-spin 6s linear infinite}
@keyframes eb-bob{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--bx,-2.5px))}}
@keyframes eb-spin{to{transform:rotate(360deg)}}`;
const mkE = (name, art, css, classes, badge) => ({
  name, viewBox: '0 0 128 128', classes: classes || (() => []),
  body: `<defs>${E_DEFS}</defs>${art}${badge || ''}`,
  css: E_CSS + css + (badge ? E_BADGE_CSS : ''),
});

// solar panel on a stand, a sun behind it; a light sweep runs over the glass while it produces
const E_PANEL = (sun) => `${eSh(44)}
${sun ? `<g class="sp-sun"><circle class="sp-halo" cx="98" cy="26" r="26" fill="url(#ID-gl)"/>
<g class="sp-rays" stroke="#ffc23d" stroke-width="3.4" stroke-linecap="round"><path d="M98 4v6M98 42v6M76 26h6M114 26h6M82.4 10.4l4.2 4.2M109.4 37.4l4.2 4.2M82.4 41.6l4.2-4.2M109.4 14.6l4.2-4.2"/></g>
<circle cx="98" cy="26" r="11" fill="url(#ID-sun)"/></g>` : ''}
<path d="M40 92v26M96 80v34M40 106l56-12" stroke="#8f98a3" stroke-width="4" stroke-linecap="round" fill="none"/>
<g transform="matrix(.925,-.15,.23,.77,20,52)">
  <rect x="-3" y="1" width="86" height="58" rx="3" fill="#7d8792"/>
  <rect x="-3" y="-3" width="86" height="58" rx="3" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width=".8"/>
  <rect x="0" y="0" width="80" height="52" fill="url(#ID-pv)"/>
  <clipPath id="ID-pvc"><rect x="0" y="0" width="80" height="52"/></clipPath>
  <g clip-path="url(#ID-pvc)"><rect class="sp-sweep" x="-40" y="-10" width="16" height="72" fill="#fff" opacity="0" transform="skewX(-25)"/></g>
  <path d="M20 0v52M40 0v52M60 0v52M0 13h80M0 26h80M0 39h80" stroke="#c9daf5" stroke-opacity=".7" stroke-width=".9"/>
  <path d="M3 4l30 0" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
</g>`;
const E_PANEL_CSS = `
svg .sp-sun{transition:opacity .6s,filter .6s}
svg.p0 .sp-sun,svg.is-off .sp-sun{filter:grayscale(1);opacity:.45}
svg .sp-halo{opacity:0}
svg.p2 .sp-halo,svg.is-on .sp-halo{opacity:.5}
svg.p3 .sp-halo{animation:sp-glow 3s ease-in-out infinite}
svg .sp-rays{transform-box:view-box;transform-origin:98px 26px}
svg:is(.p1,.p2,.p3,.is-on) .sp-rays{animation:sp-turn 24s linear infinite}
svg.p3 .sp-rays{animation-duration:12s}
svg:is(.p1,.p2,.p3) .sp-sweep{animation:sp-sweep 6s ease-in-out infinite}
svg.p2 .sp-sweep{animation-duration:4s}svg.p3 .sp-sweep{animation-duration:2.6s}
@keyframes sp-turn{to{transform:rotate(360deg)}}
@keyframes sp-glow{0%,100%{opacity:.45}50%{opacity:.85}}
@keyframes sp-sweep{0%{transform:skewX(-25deg) translateX(0);opacity:0}15%{opacity:.35}60%{opacity:.25}75%,100%{transform:skewX(-25deg) translateX(170px);opacity:0}}`;
const SOL_EFFEKT = mkE('Solar power', E_PANEL(true), E_PANEL_CSS, (st) => eLevel(eWatt(st), [5, 500, 2000]));
const SOL_ENERGI = mkE('Solar energy', E_PANEL(true), E_PANEL_CSS, ePos, eBadge(eTxt('kWh', 9.5), '#f2a516'));

// round panel meter with a needle; the scale decides the needle's angle (9 steps)
const ePol = (r, a) => [64 + r * Math.sin(a * Math.PI / 180), 64 - r * Math.cos(a * Math.PI / 180)].map((n) => n.toFixed(1)).join(' ');
const eArc = (r, a0, a1, c) => `<path d="M${ePol(r, a0)}A${r} ${r} 0 0 1 ${ePol(r, a1)}" fill="none" stroke="${c}" stroke-width="5"/>`;
const E_TICKS = Array.from({ length: 13 }, (_, i) => -120 + i * 20).map((a, i) => `<path d="M${ePol(37, a)}L${ePol(i % 3 ? 33 : 30, a)}" stroke="#4b5560" stroke-width="${i % 3 ? 1.2 : 2}" stroke-linecap="round"/>`).join('');
const eGauge = (label, extra) => `${eSh(38)}
<circle class="g-halo" cx="64" cy="64" r="58" fill="url(#ID-gl)"/>
<path d="M44 104h40l6 14H38z" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width=".8"/>
<circle cx="64" cy="66.5" r="48" fill="#7d8792"/>
<circle cx="64" cy="64" r="48" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<circle cx="64" cy="64" r="41" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
${eArc(37, -120, -40, '#5fae6e')}${eArc(37, -40, 40, '#f2c14e')}${eArc(37, 40, 120, '#e0533f')}${E_TICKS}
${extra || ''}
<text x="64" y="92" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700" font-size="${label.length > 1 ? 13 : 15}" fill="#3a4350">${label}</text>
<g class="g-n"><g class="g-j"><path d="M64 26l3 38h-6z" fill="#d83a2e"/><path d="M64 26l1 38h-2z" fill="#ff8a7a"/></g></g>
<circle cx="64" cy="64" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
<path d="M30 44a40 40 0 0 1 26-21" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>`;
const E_GAUGE_CSS = `
svg .g-halo{opacity:0;transition:opacity .6s}
svg.act .g-halo{opacity:.35}
svg .g-n,svg .g-j{transform-box:view-box;transform-origin:64px 64px}
svg .g-n{transform:rotate(-120deg);transition:transform 1s cubic-bezier(.3,1.4,.6,1)}
svg.g1 .g-n{transform:rotate(-90deg)}svg.g2 .g-n{transform:rotate(-60deg)}svg.g3 .g-n{transform:rotate(-30deg)}svg.g4 .g-n{transform:rotate(0deg)}
svg.g5 .g-n{transform:rotate(30deg)}svg.g6 .g-n{transform:rotate(60deg)}svg.g7 .g-n{transform:rotate(90deg)}svg.g8 .g-n{transform:rotate(120deg)}
svg.act .g-j{animation:g-j 1.6s ease-in-out infinite}
@keyframes g-j{0%,100%{transform:rotate(-1.5deg)}50%{transform:rotate(1.5deg)}}`;
const eStep = (x) => 'g' + Math.max(0, Math.min(8, Math.round(x)));
const eLogCls = (v, top, idle) => (v === null ? [] : Math.abs(v) < idle ? ['g0'] : [eStep(Math.log10(Math.abs(v)) / top * 8), 'act']);
const E_BOLT = '<path d="M66 40l-9 13h6l-3 9 10-13h-6z" fill="#f2a516"/>';
const EFFEKT = mkE('Power', eGauge('W', E_BOLT), E_GAUGE_CSS, (st) => eLogCls(eWatt(st), 4, 5));
const SPAENDING = mkE('Voltage', eGauge('V', E_BOLT), E_GAUGE_CSS, (st) => { const v = eNum(st), u = eUnit(st); return eLogCls(v === null ? null : u === 'kV' ? v * 1e3 : u === 'mV' ? v / 1e3 : v, 3, 1); });
const BELASTNING = mkE('Load', eGauge('%'), E_GAUGE_CSS, (st) => { const v = eNum(st); return v === null ? [] : [eStep(v / 12.5)].concat(v > 0 ? ['act'] : []); });

// current (A): a stripped cable, charges run along the copper while current flows
const E_CABLE = 'M14 92C30 92 34 40 58 40S82 86 100 70 108 34 116 30';
const STROM = mkE('Current', `${eSh(46)}
<path d="${E_CABLE}" fill="none" stroke="#1d2228" stroke-width="20" stroke-linecap="round" transform="translate(0 3)" opacity=".35"/>
<path d="${E_CABLE}" fill="none" stroke="url(#ID-dk)" stroke-width="20" stroke-linecap="round"/>
<path d="${E_CABLE}" fill="none" stroke="#c8743a" stroke-width="8" stroke-linecap="round"/>
<path d="${E_CABLE}" fill="none" stroke="#f6c08a" stroke-width="3" stroke-linecap="round" transform="translate(-1 -1.5)"/>
<path class="cb-q" d="${E_CABLE}" fill="none" stroke="#fff6cf" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 16"/>
<path d="M22 82c6-8 10-26 22-36" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>`,
`svg .cb-q{opacity:0}
svg:is(.p1,.p2,.p3) .cb-q{opacity:1;animation:cb-run 2.4s linear infinite;filter:drop-shadow(0 0 2px #ffb13b)}
svg.p2 .cb-q{animation-duration:1.2s}svg.p3 .cb-q{animation-duration:.6s}
svg.neg .cb-q{animation-direction:reverse}
@keyframes cb-run{to{stroke-dashoffset:-32}}`,
(st) => eFlow(eNum(st), A_T), eBadge(eTxt('A', 15), '#c8743a'));

// frekvens (Hz): small oscilloscope with a running sine
const E_SINE = Array.from({ length: 2 }, (_, k) => `M${16 + k * 64} 56q8-16 16 0t16 0q8-16 16 0t16 0`).join('');
const FREKVENS = mkE('Frequency', `${eSh(46)}
<rect x="14" y="26" width="100" height="84" rx="10" fill="#7d8792"/>
<rect x="14" y="22" width="100" height="84" rx="10" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<rect x="22" y="30" width="66" height="52" rx="5" fill="url(#ID-dk)"/>
<clipPath id="ID-sc"><rect x="24" y="32" width="62" height="48" rx="4"/></clipPath>
<g clip-path="url(#ID-sc)"><path d="M24 44h62M24 56h62M24 68h62M40 32v48M56 32v48M72 32v48" stroke="#5fd18a" stroke-opacity=".18" stroke-width=".8"/>
<path class="fq-w" d="${E_SINE}" fill="none" stroke="#6dff9e" stroke-width="2.6" stroke-linecap="round" style="filter:drop-shadow(0 0 2px #3be27a)"/></g>
<circle cx="101" cy="42" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/><circle cx="101" cy="62" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
<circle class="fq-led" cx="101" cy="78" r="2.6" fill="#5fd18a"/>
<text x="55" y="99" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700" font-size="12" fill="#3a4350">Hz</text>
<path d="M26 34h30" stroke="#fff" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>`,
`svg .fq-w{animation:fq-run 1.6s linear infinite}
svg.is-off .fq-w{animation:none;opacity:.25}svg.is-off .fq-led{fill:#7d8792}
@keyframes fq-run{to{transform:translateX(-32px)}}`, ePos);

// elnet: lattice pylon with lines; pulses run in (import, amber) or out (export, green)
const E_WIRES = ['M2 46Q16 52 28 36', 'M100 36Q112 52 126 46', 'M2 64Q18 70 34 56', 'M94 56Q110 70 126 64'];
const E_PYLON = `${eSh(40)}
<circle class="el-halo" cx="64" cy="54" r="56" fill="url(#ID-gl)"/>
<g fill="none" stroke-linecap="round">${E_WIRES.map((d) => `<path d="${d}" stroke="#5a6470" stroke-width="1.6"/>`).join('')}
${E_WIRES.map((d, i) => `<path class="el-p" d="${d}" style="stroke:var(--ec)" stroke-width="3.4" stroke-dasharray="0 10" stroke-dashoffset="${i * 3}"/>`).join('')}</g>
<g fill="none" stroke="#8f98a3" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M58 12L42 118M70 12L86 118" stroke-width="5"/><path d="M58 12h12M28 36h72M34 56h60M54 36L70 56M74 36L58 56M50 56l30 26M78 56L48 82M47 82h34M46 82l38 36M82 82l-38 36M60 12L64 4l4 8"/>
</g>
<path d="M57 14L42 116" stroke="#fff" stroke-opacity=".6" stroke-width="1.4"/>
${[[28, 36], [100, 36], [34, 56], [94, 56]].map(([x, y]) => `<rect x="${x - 2.4}" y="${y}" width="4.8" height="7" rx="2" fill="url(#ID-br)"/>`).join('')}`;
const E_PYLON_CSS = `svg.neg{--ec:#3fb860}
svg .el-halo{opacity:0}svg.p3 .el-halo{opacity:.3}
svg .el-p{opacity:0}
svg:is(.p1,.p2,.p3) .el-p{opacity:1;animation:el-run 1.8s linear infinite}
svg.p2 .el-p{animation-duration:1.1s}svg.p3 .el-p{animation-duration:.6s}
svg.neg .el-p{animation-direction:reverse}
@keyframes el-run{to{stroke-dashoffset:-20}}`;
const ELNET = mkE('Grid', E_PYLON, E_PYLON_CSS, (st) => eFlow(eWatt(st), W_T));
const ELNET_IND = mkE('Grid import', E_PYLON, E_PYLON_CSS, () => [], eBadge(E_IN, '#f2a516'));
const ELNET_UD = mkE('Grid export', E_PYLON, E_PYLON_CSS + 'svg .eb{--bx:2.5px}', () => [], eBadge(E_OUT, '#3fb860'));

// forbrug: house whose windows light up with the load
const E_HOUSE = `${eSh(46)}
<circle class="hs-halo" cx="60" cy="76" r="54" fill="url(#ID-gl)"/>
<path d="M24 62h72v54H24z" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<path d="M18 64L60 26 102 64" fill="none" stroke="#7d8792" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" transform="translate(0 2)"/>
<path d="M18 64L60 26 102 64" fill="none" stroke="#5b6470" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M24 60L60 28" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
<rect x="78" y="30" width="10" height="22" fill="#5b6470"/>
<rect x="52" y="86" width="16" height="30" rx="2" fill="url(#ID-br)"/><circle cx="64" cy="102" r="1.4" fill="#6b4a1e"/>
${[[32, 72], [74, 72]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" rx="2" fill="#3a4350"/><rect class="hs-w" x="${x}" y="${y}" width="16" height="16" rx="2" style="fill:var(--ec)"/><path d="M${x + 8} ${y}v16M${x} ${y + 8}h16" stroke="#e9edf1" stroke-width="1.6"/>`).join('')}
<path class="hs-b" d="M63 40l-7 11h5l-2 8 8-11h-5z" fill="#ffd25a"/>`;
const E_HOUSE_CSS = `
svg .hs-w{opacity:0;transition:opacity .6s}
svg.p1 .hs-w{opacity:.45}svg.p2 .hs-w{opacity:.75}svg:is(.p3,.is-on) .hs-w{opacity:1}
svg .hs-halo{opacity:0}svg.p3 .hs-halo{opacity:.35}
svg .hs-b{opacity:.35}
svg:is(.p1,.p2,.p3) .hs-b{opacity:1;animation:hs-zap 3s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 50%}
svg.p3 .hs-b{animation-duration:1.4s}
@keyframes hs-zap{0%,70%,100%{transform:scale(1)}78%{transform:scale(1.25);filter:brightness(1.3)}}`;
const FORBRUG = mkE('Consumption', E_HOUSE, E_HOUSE_CSS, (st) => eLevel(eWatt(st), W_T));
const FORBRUG_ENERGI = mkE('Consumption energy', E_HOUSE, E_HOUSE_CSS, ePos, eBadge(eTxt('kWh', 9.5), '#f2a516'));

// batteri: home battery cabinet with an LED column; LEDs run up when charging, down when discharging
const E_BAT = `${eSh(34)}
<circle class="bt-halo" cx="58" cy="64" r="54" fill="url(#ID-gl)"/>
<rect x="30" y="18" width="56" height="98" rx="9" fill="#7d8792" transform="translate(3 2)"/>
<rect x="30" y="16" width="56" height="98" rx="9" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<rect x="38" y="24" width="40" height="8" rx="3" fill="#c9cfd6"/>
<path d="M61 36l-8 12h6l-2 9 9-13h-6z" fill="#3fb860" class="bt-bolt"/>
<rect x="48" y="62" width="20" height="44" rx="4" fill="url(#ID-dk)"/>
${[0, 1, 2, 3, 4].map((i) => `<rect class="bt-l l${i}" x="51" y="${98 - i * 8}" width="14" height="5" rx="1.6"/>`).join('')}
<path d="M34 24v84" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`;
const E_BAT_CSS = `svg{--ec:#3fb860}svg.neg{--ec:#f2a516}
svg .bt-l{fill:#5fd18a;opacity:.55}
svg.neg .bt-l{fill:#ffc23d}
svg .bt-halo{opacity:0}svg.p3 .bt-halo{opacity:.3}
svg:is(.p1,.p2,.p3) .bt-l{animation:bt-run 2s linear infinite;opacity:.2}
svg.p2 .bt-l{animation-duration:1.4s}svg.p3 .bt-l{animation-duration:.9s}
svg.pos .l1{animation-delay:.2s}svg.pos .l2{animation-delay:.4s}svg.pos .l3{animation-delay:.6s}svg.pos .l4{animation-delay:.8s}
svg.neg .l3{animation-delay:.2s}svg.neg .l2{animation-delay:.4s}svg.neg .l1{animation-delay:.6s}svg.neg .l0{animation-delay:.8s}
svg.p3 .l1,svg.p3.neg .l3{animation-delay:.1s}svg.p3 .l2,svg.p3.neg .l2{animation-delay:.2s}svg.p3 .l3,svg.p3.neg .l1{animation-delay:.3s}svg.p3 .l4,svg.p3.neg .l0{animation-delay:.4s}
svg.neg .bt-bolt{fill:#f2a516}
@keyframes bt-run{0%,100%{opacity:.2}20%{opacity:1}45%{opacity:.2}}`;
const BATTERI_EFFEKT = mkE('Battery power', E_BAT, E_BAT_CSS, (st) => eFlow(eWatt(st), W_T));
const BATTERI_IND = mkE('Battery charge', E_BAT, E_BAT_CSS, () => [], eBadge(E_IN, '#3fb860'));
const BATTERI_UD = mkE('Battery discharge', E_BAT, E_BAT_CSS + 'svg .eb{--bx:2.5px}', () => [], eBadge(E_OUT, '#f2a516'));
const BATTERI_CYKLUS = mkE('Battery cycles', E_BAT, E_BAT_CSS, () => [], eBadge(E_CYC, '#4a90e2'));
const BATTERI_KAPACITET = mkE('Battery capacity', E_BAT, E_BAT_CSS, () => [], eBadge(eTxt('Ah', 13), '#4a90e2'));

// kroner: stack of coins with a shine; badge says money in (earned) or out (spent)
const eCoin = (y) => `<ellipse cx="54" cy="${y + 4}" rx="30" ry="9" fill="#9b6d1c"/><rect x="24" y="${y - 4}" width="60" height="8" fill="url(#ID-au)"/><ellipse cx="54" cy="${y - 4}" rx="30" ry="9" fill="#ffe08a" stroke="#c9932f" stroke-width="1"/>`;
const E_COINS = `${eSh(44)}
${[108, 98, 88, 78].map(eCoin).join('')}
<g transform="rotate(-12 70 46)"><circle cx="70" cy="46" r="27" fill="#9b6d1c" transform="translate(3 2)"/><circle cx="70" cy="46" r="27" fill="url(#ID-au)" stroke="#b47f22" stroke-width="1"/><circle cx="70" cy="46" r="21" fill="none" stroke="#c9932f" stroke-width="1.6"/>
<text x="70" y="53" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#9b6d1c">kr</text>
<clipPath id="ID-cc"><circle cx="70" cy="46" r="27"/></clipPath><rect class="kr-s" clip-path="url(#ID-cc)" x="30" y="10" width="10" height="80" fill="#fff" opacity="0" transform="skewX(-20)"/></g>`;
const E_COINS_CSS = `
svg .kr-s{animation:kr-shine 4s ease-in-out infinite}
@keyframes kr-shine{0%,55%{opacity:0;transform:skewX(-20deg) translateX(0)}65%{opacity:.6}85%,100%{opacity:0;transform:skewX(-20deg) translateX(70px)}}`;
const KRONER_IND = mkE('Income', E_COINS, E_COINS_CSS, () => [], eBadge(E_IN, '#3fb860'));
const KRONER_UD = mkE('Cost', E_COINS, E_COINS_CSS + 'svg .eb{--bx:2.5px}', () => [], eBadge(E_OUT, '#d83a2e'));

// inverter: wall unit with cooling fins and a display; the LED strip shows the mode
const INVERTER = mkE('Inverter', `${eSh(42)}
<circle class="iv-halo" cx="64" cy="62" r="56" fill="url(#ID-gl)"/>
<rect x="22" y="14" width="84" height="100" rx="10" fill="#7d8792" transform="translate(3 2)"/>
<rect x="22" y="14" width="84" height="100" rx="10" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<path d="M32 98h64M32 104h64" stroke="#b9c1ca" stroke-width="2.4" stroke-linecap="round"/>
<rect x="36" y="28" width="56" height="34" rx="5" fill="url(#ID-dk)"/>
<clipPath id="ID-ivc"><rect x="38" y="30" width="52" height="30" rx="4"/></clipPath>
<g clip-path="url(#ID-ivc)"><path class="iv-w" d="M38 45q6.5-11 13 0t13 0q6.5-11 13 0t13 0q6.5-11 13 0t13 0" fill="none" style="stroke:var(--ec)" stroke-width="2.4" stroke-linecap="round"/></g>
<rect class="iv-led" x="44" y="72" width="40" height="5" rx="2.5" style="fill:var(--ec)"/>
<circle cx="56" cy="86" r="3" fill="#c9cfd6"/><circle cx="64" cy="86" r="3" fill="#c9cfd6"/><circle cx="72" cy="86" r="3" fill="#c9cfd6"/>
<path d="M28 22v84" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`,
`svg{--ec:#4a90e2}svg.m-bat{--ec:#3fb860}svg.m-load{--ec:#f2a516}svg.m-off{--ec:#8f98a3}
svg .iv-halo{opacity:.25}svg.m-off .iv-halo{opacity:0}
svg .iv-w{animation:iv-run 2s linear infinite}svg.m-off .iv-w{animation:none;opacity:.3}
svg .iv-led{animation:iv-pulse 3s ease-in-out infinite}svg.m-off .iv-led{animation:none;opacity:.4}
@keyframes iv-run{to{transform:translateX(-26px)}}
@keyframes iv-pulse{0%,100%{opacity:.6}50%{opacity:1}}`,
(st) => { const s = st ? String(st.state).toLowerCase() : ''; if (!s) return []; if (s === 'unavailable' || s === 'unknown' || s === 'off') return ['m-off']; return [s.includes('batt') ? 'm-bat' : s.includes('load') ? 'm-load' : 'm-on']; });

// cloud cover: sun and cloud; the cloud covers more of the sun as the cover grows
const SKYDAEKKE = mkE('Cloud cover', `${eSh(46)}
<g class="sk-sun"><circle class="sk-halo" cx="52" cy="46" r="34" fill="url(#ID-gl)"/>
<g stroke="#ffc23d" stroke-width="3.6" stroke-linecap="round"><path d="M52 12v7M52 73v7M18 46h7M79 46h7M28 22l5 5M71 65l5 5M28 70l5-5M71 27l5-5"/></g>
<circle cx="52" cy="46" r="17" fill="url(#ID-sun)"/></g>
<g class="sk-c"><path d="M38 108a17 17 0 0 1 0-34 24 24 0 0 1 45-6 19 19 0 0 1 21 40z" fill="#9aa3ad" transform="translate(2 3)" opacity=".5"/>
<path d="M38 108a17 17 0 0 1 0-34 24 24 0 0 1 45-6 19 19 0 0 1 21 40z" fill="url(#ID-mtv)" stroke="#c3cad2" stroke-width="1"/>
<path d="M30 82a12 12 0 0 1 10-6M52 66a20 20 0 0 1 26-1" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`,
`svg .sk-c{transition:transform 1s;animation:sk-drift 8s ease-in-out infinite}
svg .sk-halo{opacity:.5}
svg.c0 .sk-c{transform:translate(26px,10px) scale(.75)}svg.c1 .sk-c{transform:translate(14px,4px) scale(.88)}
svg.c2 .sk-c{transform:translate(4px,-6px)}svg.c3 .sk-c{transform:translate(-4px,-16px) scale(1.06)}
svg.c2 .sk-sun{opacity:.75}svg.c3 .sk-sun{opacity:.45}svg:is(.c2,.c3) .sk-halo{opacity:0}
@keyframes sk-drift{0%,100%{translate:0 0}50%{translate:-4px 0}}`,
(st) => { const v = eNum(st); if (v === null) return []; if (eUnit(st) !== '%') return [v <= 1 ? 'c0' : v === 2 ? 'c1' : v === 3 ? 'c3' : 'c3']; return [v < 20 ? 'c0' : v < 50 ? 'c1' : v < 80 ? 'c2' : 'c3']; });

// energi (kWh, generic): electricity meter with a counter and a turning disc
const ENERGI = mkE('Energy', `${eSh(38)}
<rect x="28" y="12" width="72" height="104" rx="10" fill="#7d8792" transform="translate(3 2)"/>
<rect x="28" y="12" width="72" height="104" rx="10" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<rect x="36" y="22" width="56" height="62" rx="6" fill="#e9eef3" stroke="#c3cad2" stroke-width="1"/>
<rect x="42" y="30" width="44" height="14" rx="2" fill="url(#ID-dk)"/>
${[0, 1, 2, 3, 4].map((i) => `<text class="${i === 4 ? 'en-d' : ''}" x="${46.5 + i * 8.6}" y="41" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-weight="700" font-size="10" fill="${i === 4 ? '#ff9e7a' : '#e9edf1'}">${[0, 4, 7, 2, 8][i]}</text>`).join('')}
<text x="64" y="55" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700" font-size="9" fill="#5b6470">kWh</text>
<rect x="40" y="62" width="48" height="10" rx="5" fill="#cfd6de"/>
<g class="en-disc"><rect x="42" y="64" width="44" height="6" rx="3" fill="url(#ID-mt)"/><rect class="en-m" x="46" y="64" width="6" height="6" fill="#d83a2e"/></g>
<rect x="44" y="92" width="40" height="14" rx="3" fill="#c9cfd6"/><circle cx="54" cy="99" r="2.4" fill="#8f98a3"/><circle cx="74" cy="99" r="2.4" fill="#8f98a3"/>
<path d="M32 20v88" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>`,
`svg .en-m{animation:en-spin 2.4s linear infinite}
svg .en-d{animation:en-roll 2.4s steps(1) infinite}
svg.is-off .en-m,svg.is-off .en-d{animation:none}
@keyframes en-spin{0%{transform:translateX(0);opacity:1}45%{transform:translateX(34px);opacity:1}50%,95%{transform:translateX(34px);opacity:0}100%{transform:translateX(0);opacity:0}}
@keyframes en-roll{0%{opacity:1}50%{opacity:.35}}`, ePos);

// ---- Security and upkeep: doorbell, CO alarm, alarm light, gateway, signal, restart, tamper. Original designs.
const eOn = (st) => (st ? [st.state === 'on' ? 'is-on' : 'is-off'] : []);
const E_LED = (x, y) => `<circle class="x-led" cx="${x}" cy="${y}" r="3.4"/>`;

// doorbell: button plate on the wall; when pressed the bell shakes and rings
const DOERKLOKKE = mkE('Doorbell', `${eSh(30)}
<circle class="x-halo" cx="64" cy="58" r="56" fill="url(#ID-gl)"/>
<rect x="40" y="14" width="48" height="102" rx="24" fill="#7d8792" transform="translate(2 2)"/>
<rect x="40" y="14" width="48" height="102" rx="24" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<circle cx="64" cy="40" r="13" fill="url(#ID-dk)"/><circle cx="64" cy="40" r="6" fill="#56606d"/><circle cx="61" cy="37" r="2" fill="#fff" opacity=".5"/>
<circle cx="64" cy="84" r="16" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<circle class="db-ring" cx="64" cy="84" r="16" fill="none" style="stroke:var(--ec)" stroke-width="3"/>
<g class="db-bell"><path d="M64 74c-5 0-8 4-8 9v5l-2.5 3h21L72 88v-5c0-5-3-9-8-9z" fill="url(#ID-br)"/><circle cx="64" cy="93.5" r="2.4" fill="#8f6630"/></g>
<g class="db-w" fill="none" style="stroke:var(--ec)" stroke-width="3" stroke-linecap="round"><path d="M96 70a18 18 0 0 1 0 28M104 64a28 28 0 0 1 0 40M32 70a18 18 0 0 0 0 28M24 64a28 28 0 0 0 0 40"/></g>
<path d="M44 28v74" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`,
`svg .x-halo,svg .db-w,svg .db-ring{opacity:0}
svg.is-on .x-halo{opacity:.45}svg.is-on .db-ring{opacity:1}
svg.is-on .db-w{animation:db-w 1s ease-out infinite}
svg .db-bell{transform-box:fill-box;transform-origin:50% 10%}
svg.is-on .db-bell{animation:db-ring .5s ease-in-out infinite}
@keyframes db-ring{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}
@keyframes db-w{0%{opacity:0}30%{opacity:1}100%{opacity:0}}`, eOn);

// CO-alarm: round detector; green LED when calm, red pulse and waves when CO is detected
const CO_ALARM = mkE('CO alarm', `${eSh(46)}
<circle class="x-halo" cx="64" cy="64" r="58" fill="url(#ID-gl)"/>
<ellipse cx="64" cy="70" rx="48" ry="44" fill="#7d8792"/>
<ellipse cx="64" cy="66" rx="48" ry="44" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<ellipse cx="64" cy="66" rx="34" ry="31" fill="none" stroke="#c9cfd6" stroke-width="2"/>
${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${42 + i * 9} 86v8" stroke="#aab2bc" stroke-width="3" stroke-linecap="round"/>`).join('')}
<text x="64" y="72" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="800" font-size="22" fill="#3a4350">CO</text>
${E_LED(64, 44)}
<g class="co-w" fill="none" style="stroke:var(--ec)" stroke-width="3" stroke-linecap="round"><path d="M10 48a40 40 0 0 0 0 36M118 48a40 40 0 0 1 0 36"/></g>
<path d="M28 50a40 36 0 0 1 30-24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
`svg{--ec:#e0242c}
svg .x-led{fill:#3fb860}
svg.is-on .x-led{fill:#e0242c;animation:co-b .6s steps(2,start) infinite}
svg .x-halo,svg .co-w{opacity:0}
svg.is-on .x-halo{animation:co-g 1.2s ease-in-out infinite}
svg.is-on .co-w{animation:co-g .9s ease-out infinite}
@keyframes co-b{50%{opacity:.25}}
@keyframes co-g{0%,100%{opacity:.15}50%{opacity:.8}}`, eOn);

// alarmlys: rotating beacon; spins and flashes when on
const ALARMLYS = mkE('Alarm light', `${eSh(40)}
<circle class="x-halo" cx="64" cy="60" r="58" fill="url(#ID-gl)"/>
<clipPath id="ID-bc"><path d="M34 96V60a30 30 0 0 1 60 0v36z"/></clipPath>
<path d="M34 96V60a30 30 0 0 1 60 0v36z" fill="#c22a24"/>
<g clip-path="url(#ID-bc)"><g class="al-beam"><path d="M64 66L20 40v52zM64 66l44-26v52z" fill="#ffd6c8" opacity=".85"/></g>
<path d="M34 96V60a30 30 0 0 1 60 0v36z" fill="none" stroke="#ff8a7a" stroke-width="2"/>
<path d="M44 58a20 20 0 0 1 14-20" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/></g>
<path d="M34 96V60a30 30 0 0 1 60 0v36z" fill="#e0242c" opacity=".35"/>
<rect x="26" y="94" width="76" height="16" rx="5" fill="#3a4350"/><rect x="26" y="94" width="76" height="6" rx="3" fill="#56606d"/>`,
`svg{--ec:#ff3b30}
svg .x-halo{opacity:0}
svg .al-beam{transform-box:view-box;transform-origin:64px 66px;opacity:0}
svg.is-on .al-beam{opacity:1;animation:al-spin 1.1s linear infinite}
svg.is-on .x-halo{animation:al-fl 1.1s ease-in-out infinite}
@keyframes al-spin{to{transform:scaleX(-1)}}
@keyframes al-fl{0%,100%{opacity:.2}50%{opacity:.85}}`, eOn);

// gateway: hub with antenna; radio waves while connected, red LED when offline
const GATEWAY = mkE('Gateway', `${eSh(44)}
<rect x="80" y="20" width="6" height="40" rx="3" fill="#56606d"/><circle cx="83" cy="20" r="4.5" fill="#3a4350"/>
<g class="gw-w" fill="none" style="stroke:var(--ec)" stroke-width="3.2" stroke-linecap="round"><path class="w1" d="M94 12a14 14 0 0 1 0 18"/><path class="w2" d="M101 6a24 24 0 0 1 0 30"/><path class="w1" d="M72 12a14 14 0 0 0 0 18"/><path class="w2" d="M65 6a24 24 0 0 0 0 30"/></g>
<rect x="18" y="60" width="92" height="50" rx="12" fill="#7d8792" transform="translate(2 3)"/>
<rect x="18" y="58" width="92" height="50" rx="12" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<path d="M30 96h44" stroke="#c9cfd6" stroke-width="3" stroke-linecap="round"/>
<circle cx="90" cy="83" r="8" fill="url(#ID-dk)"/>${E_LED(90, 83)}
<path d="M28 66h60" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
<path d="M32 76l6 6 12-12" class="gw-ok" fill="none" stroke="#3fb860" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
`svg{--ec:#4a90e2}
svg .x-led{fill:#8f98a3}
svg.is-on .x-led{fill:#5fd18a;animation:gw-b 2s ease-in-out infinite}
svg.is-off .x-led{fill:#e0242c}
svg .gw-w path{opacity:0}
svg.is-on .gw-w path{animation:gw-w 2s ease-out infinite}svg.is-on .gw-w .w2{animation-delay:.35s}
svg .gw-ok{opacity:0}svg.is-on .gw-ok{opacity:1}
@keyframes gw-w{0%{opacity:0}30%{opacity:1}80%,100%{opacity:0}}
@keyframes gw-b{50%{opacity:.4}}`, eOn);

// signal: four bars and a mast; bars light up by strength (dBm or %)
const SIGNAL = mkE('Signal', `${eSh(46)}
<g class="sg-p" fill="none" style="stroke:var(--ec)" stroke-width="3" stroke-linecap="round"><path d="M43 28a11 11 0 0 1 0 16M25 28a11 11 0 0 0 0 16M49 23a19 19 0 0 1 0 26M19 23a19 19 0 0 0 0 26"/></g>
<path d="M24 118l10-80 10 80M27 96h14M30 70h8" fill="none" stroke="#8f98a3" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="34" cy="36" r="5" fill="url(#ID-br)"/>
${[0, 1, 2, 3].map((i) => `<rect x="${56 + i * 16}" y="${90 - i * 18}" width="11" height="${24 + i * 18}" rx="3" fill="#7d8792" transform="translate(1.5 2)"/><rect class="sg-b b${i}" x="${56 + i * 16}" y="${90 - i * 18}" width="11" height="${24 + i * 18}" rx="3"/>`).join('')}`,
`svg{--ec:#3fb860}svg.s2{--ec:#f2c14e}svg.s1,svg.s0{--ec:#e0533f}
svg .sg-b{fill:#d3d9e0;stroke:#aab2bc;stroke-width:1}
svg:is(.s1,.s2,.s3,.s4) .b0,svg:is(.s2,.s3,.s4) .b1,svg:is(.s3,.s4) .b2,svg.s4 .b3{fill:var(--ec);stroke:none}
svg .sg-p{animation:sg-p 2.4s ease-out infinite}svg.s0 .sg-p{animation:none;opacity:.2}
@keyframes sg-p{0%{opacity:0}30%{opacity:1}100%{opacity:0}}`,
(st) => { const v = eNum(st); if (v === null) return []; const p = eUnit(st) === '%' ? v : (v >= -60 ? 100 : v >= -70 ? 75 : v >= -80 ? 50 : v >= -90 ? 25 : 0); return ['s' + (p >= 85 ? 4 : p >= 60 ? 3 : p >= 40 ? 2 : p > 0 ? 1 : 0)]; });

// genstart: power plug inside turning arrows; the arrows spin while it runs
const GENSTART = mkE('Restart', `${eSh(40)}
<circle class="x-halo" cx="64" cy="64" r="56" fill="url(#ID-gl)"/>
<g class="gs-r" fill="none" stroke-linecap="round"><path d="M24 60a40 40 0 0 1 70-24" stroke="#4a90e2" stroke-width="9"/><path d="M104 68a40 40 0 0 1-70 24" stroke="#4a90e2" stroke-width="9"/>
<path d="M88 20l14 20-24 2z" fill="#4a90e2"/><path d="M40 108l-14-20 24-2z" fill="#4a90e2"/></g>
<rect x="44" y="42" width="40" height="40" rx="10" fill="#7d8792" transform="translate(2 2)"/>
<rect x="44" y="42" width="40" height="40" rx="10" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<rect x="54" y="30" width="5" height="14" rx="1.5" fill="url(#ID-br)"/><rect x="69" y="30" width="5" height="14" rx="1.5" fill="url(#ID-br)"/>
<path d="M64 82v14q0 10 12 10" fill="none" stroke="#3a4350" stroke-width="5" stroke-linecap="round"/>
<path class="gs-b" d="M66 50l-8 12h6l-3 9 9-13h-6z" fill="#f2a516"/>`,
`svg{--ec:#4a90e2}
svg .x-halo{opacity:0}svg.is-on .x-halo{opacity:.4}
svg .gs-r{transform-box:view-box;transform-origin:64px 64px}
svg.is-on .gs-r{animation:gs-spin 1.4s linear infinite}
svg.is-off .gs-b{opacity:.35}
@keyframes gs-spin{to{transform:rotate(360deg)}}`, eOn);

// sabotage: sensor box with a tamper seal; green and intact when calm, torn and shaking when tampered
const SABOTAGE = mkE('Tamper', `${eSh(40)}
<circle class="x-halo" cx="64" cy="62" r="58" fill="url(#ID-gl)"/>
<g class="sb-box"><rect x="26" y="24" width="76" height="88" rx="10" fill="#7d8792" transform="translate(2 3)"/>
<rect x="26" y="24" width="76" height="88" rx="10" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<circle cx="36" cy="34" r="2.6" fill="#9aa3ad"/><circle cx="92" cy="34" r="2.6" fill="#9aa3ad"/><circle cx="36" cy="102" r="2.6" fill="#9aa3ad"/><circle cx="92" cy="102" r="2.6" fill="#9aa3ad"/>
<g class="sb-ok"><rect x="38" y="54" width="52" height="28" rx="5" fill="#3fb860"/><path d="M52 68l8 7 14-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="sb-bad"><path d="M38 59a5 5 0 0 1 5-5h18l-4 8 5 6-5 6 3 8H43a5 5 0 0 1-5-5z" fill="#e0242c"/><path d="M90 59a5 5 0 0 0-5-5H69l3 8-5 6 5 6-3 8h16a5 5 0 0 0 5-5z" fill="#e0242c" transform="rotate(8 80 68) translate(3 -2)"/>
<path d="M47 62v8M47 74v1" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
<path d="M32 30v76" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g>`,
`svg{--ec:#e0242c}
svg .x-halo,svg .sb-bad{opacity:0}
svg.is-on .sb-ok{opacity:0}svg.is-on .sb-bad{opacity:1}
svg.is-on .x-halo{animation:sb-g 1s ease-in-out infinite}
svg.is-on .sb-box{animation:sb-shake 2.4s ease-in-out infinite;transform-box:view-box;transform-origin:64px 112px}
@keyframes sb-g{0%,100%{opacity:.15}50%{opacity:.7}}
@keyframes sb-shake{0%,70%,100%{transform:rotate(0)}74%{transform:rotate(-4deg)}80%{transform:rotate(4deg)}86%{transform:rotate(-2deg)}92%{transform:rotate(1deg)}}`, eOn);

// Christmas wreath: fir wreath with a red bow and coloured bulbs that twinkle when on. Original design.
const WREATH = {
  name: 'Christmas wreath',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs><radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0444a"/><stop offset="1" stop-color="#b0161f"/></linearGradient>
<filter id="ID-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.6"/></filter></defs><ellipse cx="64" cy="121" rx="30" ry="3.6" fill="url(#ID-sh)"/>
<circle cx="64" cy="58" r="34" fill="none" stroke="#1d4a2c" stroke-width="22"/>
<ellipse cx="103.2" cy="59.5" rx="8.1" ry="2.3" fill="#2c7a45" transform="rotate(102.8 103.2 59.5)"/>
<ellipse cx="105" cy="71.2" rx="7.1" ry="2.3" fill="#2c7a45" transform="rotate(87.9 105 71.2)"/>
<ellipse cx="99.8" cy="77.3" rx="8.4" ry="2.7" fill="#2c7a45" transform="rotate(141.2 99.8 77.3)"/>
<ellipse cx="91.2" cy="85.7" rx="8.4" ry="2.2" fill="#2c7a45" transform="rotate(141.6 91.2 85.7)"/>
<ellipse cx="83.2" cy="93" rx="7.4" ry="2.6" fill="#2c7a45" transform="rotate(126.4 83.2 93)"/>
<ellipse cx="74.8" cy="95.5" rx="6.9" ry="2.6" fill="#24653a" transform="rotate(168.9 74.8 95.5)"/>
<ellipse cx="68.4" cy="96.5" rx="7.1" ry="2.5" fill="#4aa663" transform="rotate(152.9 68.4 96.5)"/>
<ellipse cx="56.2" cy="98" rx="7.7" ry="2.4" fill="#24653a" transform="rotate(177 56.2 98)"/>
<ellipse cx="46.8" cy="95.3" rx="6.7" ry="3" fill="#1f5a34" transform="rotate(231 46.8 95.3)"/>
<ellipse cx="40.5" cy="91.1" rx="8.3" ry="2.5" fill="#24653a" transform="rotate(233.4 40.5 91.1)"/>
<ellipse cx="32.1" cy="80.2" rx="6.9" ry="2.5" fill="#3a9455" transform="rotate(239.2 32.1 80.2)"/>
<ellipse cx="25.3" cy="75.5" rx="8.4" ry="2.6" fill="#2c7a45" transform="rotate(215.6 25.3 75.5)"/>
<ellipse cx="25.7" cy="64.2" rx="8.5" ry="2.9" fill="#4aa663" transform="rotate(274.9 25.7 64.2)"/>
<ellipse cx="23.6" cy="56.6" rx="8.4" ry="2.5" fill="#2c7a45" transform="rotate(283.8 23.6 56.6)"/>
<ellipse cx="25.1" cy="45.3" rx="6.3" ry="2.4" fill="#3a9455" transform="rotate(268.4 25.1 45.3)"/>
<ellipse cx="27" cy="36.3" rx="7" ry="2.4" fill="#1f5a34" transform="rotate(271 27 36.3)"/>
<ellipse cx="34" cy="30.5" rx="8.5" ry="2.7" fill="#1f5a34" transform="rotate(316 34 30.5)"/>
<ellipse cx="43" cy="24.4" rx="6.6" ry="2.4" fill="#24653a" transform="rotate(298.8 43 24.4)"/>
<ellipse cx="51.6" cy="18.5" rx="6.4" ry="2.6" fill="#2c7a45" transform="rotate(326 51.6 18.5)"/>
<ellipse cx="62.1" cy="18" rx="8.4" ry="2.7" fill="#4aa663" transform="rotate(331.1 62.1 18)"/>
<ellipse cx="72.5" cy="18.1" rx="7" ry="2.5" fill="#4aa663" transform="rotate(398 72.5 18.1)"/>
<ellipse cx="79.3" cy="19.2" rx="8.5" ry="2.6" fill="#2c7a45" transform="rotate(350.8 79.3 19.2)"/>
<ellipse cx="88" cy="24.2" rx="6.4" ry="2.3" fill="#4aa663" transform="rotate(367.5 88 24.2)"/>
<ellipse cx="94" cy="33.7" rx="6.9" ry="2.7" fill="#4aa663" transform="rotate(437.2 94 33.7)"/>
<ellipse cx="102.7" cy="43.1" rx="8.1" ry="3" fill="#2c7a45" transform="rotate(427.1 102.7 43.1)"/>
<ellipse cx="104.2" cy="50.5" rx="7.9" ry="2.8" fill="#2c7a45" transform="rotate(410.4 104.2 50.5)"/>
<ellipse cx="90.9" cy="65.6" rx="8.4" ry="2.6" fill="#24653a" transform="rotate(106.9 90.9 65.6)"/>
<ellipse cx="87.4" cy="71.9" rx="6.7" ry="2.7" fill="#4aa663" transform="rotate(87.7 87.4 71.9)"/>
<ellipse cx="83.1" cy="79.4" rx="6.9" ry="2.4" fill="#24653a" transform="rotate(139.6 83.1 79.4)"/>
<ellipse cx="73.1" cy="83.4" rx="8" ry="3" fill="#4aa663" transform="rotate(169.9 73.1 83.4)"/>
<ellipse cx="63.4" cy="86.5" rx="6.5" ry="2.6" fill="#24653a" transform="rotate(203.4 63.4 86.5)"/>
<ellipse cx="54.9" cy="86" rx="6.6" ry="2.8" fill="#1f5a34" transform="rotate(218.3 54.9 86)"/>
<ellipse cx="47.5" cy="79" rx="8.4" ry="2.5" fill="#3a9455" transform="rotate(248.7 47.5 79)"/>
<ellipse cx="44.5" cy="74.7" rx="7.2" ry="3" fill="#24653a" transform="rotate(208.2 44.5 74.7)"/>
<ellipse cx="40.8" cy="66" rx="8" ry="2.3" fill="#3a9455" transform="rotate(279.6 40.8 66)"/>
<ellipse cx="35" cy="58.3" rx="7.2" ry="2.3" fill="#24653a" transform="rotate(289.2 35 58.3)"/>
<ellipse cx="39.2" cy="49.7" rx="7.2" ry="2.8" fill="#1f5a34" transform="rotate(309.6 39.2 49.7)"/>
<ellipse cx="42.1" cy="45.3" rx="6.4" ry="2.9" fill="#2c7a45" transform="rotate(334.7 42.1 45.3)"/>
<ellipse cx="49.4" cy="37.4" rx="7.6" ry="2.5" fill="#1f5a34" transform="rotate(347.6 49.4 37.4)"/>
<ellipse cx="55.6" cy="34.3" rx="7.3" ry="2.9" fill="#2c7a45" transform="rotate(306.4 55.6 34.3)"/>
<ellipse cx="62.7" cy="29.2" rx="6.1" ry="2.4" fill="#24653a" transform="rotate(380.2 62.7 29.2)"/>
<ellipse cx="71.8" cy="30.8" rx="7" ry="2.3" fill="#4aa663" transform="rotate(363.8 71.8 30.8)"/>
<ellipse cx="80" cy="37.2" rx="8" ry="2.6" fill="#4aa663" transform="rotate(394.7 80 37.2)"/>
<ellipse cx="87.6" cy="41.4" rx="7.3" ry="2.2" fill="#24653a" transform="rotate(389.1 87.6 41.4)"/>
<ellipse cx="87.8" cy="49.1" rx="6.4" ry="2.6" fill="#24653a" transform="rotate(394.7 87.8 49.1)"/>
<ellipse cx="91.3" cy="58" rx="7.3" ry="2.6" fill="#4aa663" transform="rotate(437.8 91.3 58)"/>
<ellipse cx="95.6" cy="75" rx="6.7" ry="2.8" fill="#24653a" transform="rotate(87.3 95.6 75)"/>
<ellipse cx="90.2" cy="80.2" rx="7.1" ry="2.7" fill="#2c7a45" transform="rotate(148.5 90.2 80.2)"/>
<ellipse cx="84" cy="85.6" rx="7.3" ry="2.8" fill="#1f5a34" transform="rotate(157.6 84 85.6)"/>
<ellipse cx="76.3" cy="88.3" rx="8.3" ry="2.9" fill="#3a9455" transform="rotate(159.6 76.3 88.3)"/>
<ellipse cx="70" cy="91.2" rx="7.1" ry="2.3" fill="#1f5a34" transform="rotate(163.9 70 91.2)"/>
<ellipse cx="61.9" cy="89.8" rx="8.2" ry="2.3" fill="#2c7a45" transform="rotate(195.7 61.9 89.8)"/>
<ellipse cx="51.6" cy="90.5" rx="8.4" ry="2.4" fill="#24653a" transform="rotate(176 51.6 90.5)"/>
<ellipse cx="44.1" cy="84.9" rx="6.4" ry="2.5" fill="#24653a" transform="rotate(215.5 44.1 84.9)"/>
<ellipse cx="39.6" cy="80.5" rx="6.2" ry="2.5" fill="#3a9455" transform="rotate(206 39.6 80.5)"/>
<ellipse cx="34.8" cy="75" rx="6.8" ry="2.7" fill="#1f5a34" transform="rotate(254.1 34.8 75)"/>
<ellipse cx="33.3" cy="66.3" rx="8.4" ry="2.3" fill="#24653a" transform="rotate(288.9 33.3 66.3)"/>
<ellipse cx="32.3" cy="59.6" rx="7.9" ry="2.9" fill="#3a9455" transform="rotate(286.6 32.3 59.6)"/>
<ellipse cx="30.3" cy="49" rx="6.4" ry="2.9" fill="#1f5a34" transform="rotate(316.2 30.3 49)"/>
<ellipse cx="32.8" cy="42.2" rx="8" ry="2.3" fill="#2c7a45" transform="rotate(268.1 32.8 42.2)"/>
<ellipse cx="40" cy="35.6" rx="8" ry="2.3" fill="#2c7a45" transform="rotate(279.1 40 35.6)"/>
<ellipse cx="46.4" cy="31.4" rx="6" ry="3" fill="#1f5a34" transform="rotate(351.9 46.4 31.4)"/>
<ellipse cx="50.1" cy="24.7" rx="7.3" ry="2.4" fill="#2c7a45" transform="rotate(345.9 50.1 24.7)"/>
<ellipse cx="57.9" cy="26.3" rx="8.3" ry="2.7" fill="#24653a" transform="rotate(317.6 57.9 26.3)"/>
<ellipse cx="67.3" cy="25.6" rx="6.7" ry="2.8" fill="#24653a" transform="rotate(362 67.3 25.6)"/>
<ellipse cx="76.3" cy="28.8" rx="7.4" ry="2.4" fill="#4aa663" transform="rotate(349.2 76.3 28.8)"/>
<ellipse cx="83.8" cy="27.7" rx="7.6" ry="2.6" fill="#1f5a34" transform="rotate(365.6 83.8 27.7)"/>
<ellipse cx="91.8" cy="34.6" rx="8.5" ry="2.5" fill="#24653a" transform="rotate(396.4 91.8 34.6)"/>
<ellipse cx="95.3" cy="42.3" rx="8.5" ry="3" fill="#1f5a34" transform="rotate(432.8 95.3 42.3)"/>
<ellipse cx="94.8" cy="51" rx="7.1" ry="2.2" fill="#3a9455" transform="rotate(446 94.8 51)"/>
<ellipse cx="97.4" cy="57.9" rx="7.5" ry="2.8" fill="#3a9455" transform="rotate(450.2 97.4 57.9)"/>
<ellipse cx="96" cy="63.3" rx="6.7" ry="3" fill="#2c7a45" transform="rotate(443.2 96 63.3)"/>
<ellipse cx="90" cy="83.2" rx="6.5" ry="2.3" fill="#3a9455" transform="rotate(116.2 90 83.2)"/>
<ellipse cx="82.1" cy="86.7" rx="6.6" ry="2.8" fill="#24653a" transform="rotate(132.3 82.1 86.7)"/>
<ellipse cx="73.5" cy="94.4" rx="6.1" ry="2.2" fill="#4aa663" transform="rotate(140.4 73.5 94.4)"/>
<ellipse cx="59.5" cy="92.4" rx="8.1" ry="2.3" fill="#4aa663" transform="rotate(193.4 59.5 92.4)"/>
<ellipse cx="43.5" cy="89.3" rx="7.8" ry="2.6" fill="#3a9455" transform="rotate(220.1 43.5 89.3)"/>
<ellipse cx="37.1" cy="82.9" rx="7.6" ry="2.8" fill="#4aa663" transform="rotate(202.4 37.1 82.9)"/>
<ellipse cx="31.4" cy="68.3" rx="7.4" ry="2.9" fill="#4aa663" transform="rotate(254.2 31.4 68.3)"/>
<ellipse cx="27.2" cy="61.5" rx="6.2" ry="2.2" fill="#24653a" transform="rotate(285.4 27.2 61.5)"/>
<ellipse cx="28.2" cy="44.4" rx="7.4" ry="2.7" fill="#1f5a34" transform="rotate(282.1 28.2 44.4)"/>
<ellipse cx="36" cy="34" rx="7.1" ry="2.3" fill="#2c7a45" transform="rotate(309.9 36 34)"/>
<ellipse cx="47.2" cy="23.9" rx="6.2" ry="2.8" fill="#4aa663" transform="rotate(305.1 47.2 23.9)"/>
<ellipse cx="56.3" cy="25" rx="6.6" ry="2.7" fill="#24653a" transform="rotate(330.5 56.3 25)"/>
<ellipse cx="69.9" cy="20.7" rx="7.9" ry="2.7" fill="#3a9455" transform="rotate(339.4 69.9 20.7)"/>
<ellipse cx="81.4" cy="28.9" rx="7.6" ry="2.8" fill="#3a9455" transform="rotate(366.1 81.4 28.9)"/>
<ellipse cx="90.4" cy="36.3" rx="6.7" ry="2.7" fill="#1f5a34" transform="rotate(409.4 90.4 36.3)"/>
<ellipse cx="98.9" cy="46.2" rx="6.7" ry="2.6" fill="#4aa663" transform="rotate(416.7 98.9 46.2)"/>
<ellipse cx="102.4" cy="59.4" rx="8.4" ry="2.9" fill="#3a9455" transform="rotate(455.5 102.4 59.4)"/>
<ellipse cx="98.6" cy="67" rx="8.5" ry="2.5" fill="#1f5a34" transform="rotate(486.9 98.6 67)"/>
<path d="M22.2 54.1l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(275.7 25.2 54.1)"/>
<path d="M26.6 39.6l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(298.2 29.6 39.6)"/>
<path d="M36.3 27.8l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(320.7 39.3 27.8)"/>
<path d="M49.7 20.7l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(343.2 52.7 20.7)"/>
<path d="M64.9 19.2l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(365.7 67.9 19.2)"/>
<path d="M79.4 23.6l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(388.2 82.4 23.6)"/>
<path d="M91.2 33.3l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(410.7 94.2 33.3)"/>
<path d="M98.3 46.7l6 -1.5" stroke="#7cc68c" stroke-opacity=".55" stroke-width="1.3" stroke-linecap="round" transform="rotate(433.2 101.3 46.7)"/>
<path d="M98 58L100.4 63.8L97.8 69L92.5 72.5L89.4 76.4L88.5 82.5L85.7 87.9L79.9 89.1L73.7 88L69 89.3L64 93.3L58.2 94.5L53.4 90.6L49.8 85.8L45.1 84L38.7 83.3L34.2 79.6L34 73.3L34.5 67.6L31.7 63.1L27.7 58L28 52.3L32.6 47.8L36.4 43.9L37 38.4L38.1 32.1L42.8 28.8L49.3 29.1L54.4 28.4L58.7 24.4L64 21.1L69.6 22.9L73.9 27.6L78.2 30.1L84.4 30L90.2 31.8L92.3 37.5L92.1 43.7L94.2 48.2L98.8 52.5L101 58" fill="none" stroke="#0f2a18" stroke-width="1.2" stroke-opacity=".8"/>
<g class="wr-glow" filter="url(#ID-soft)"><circle class="wr-t0 wr-h0" cx="72.7" cy="28.3" r="9" opacity=".55"/><circle class="wr-t1 wr-h1" cx="92.7" cy="33.1" r="9" opacity=".55"/><circle class="wr-t2 wr-h2" cx="94.7" cy="53.6" r="9" opacity=".55"/><circle class="wr-t0 wr-h3" cx="98.6" cy="73.8" r="9" opacity=".55"/><circle class="wr-t1 wr-h4" cx="80.8" cy="84.1" r="9" opacity=".55"/><circle class="wr-t2 wr-h0" cx="47.2" cy="84.1" r="9" opacity=".55"/><circle class="wr-t0 wr-h1" cx="29.4" cy="73.8" r="9" opacity=".55"/><circle class="wr-t1 wr-h2" cx="33.3" cy="53.6" r="9" opacity=".55"/><circle class="wr-t2 wr-h3" cx="35.3" cy="33.1" r="9" opacity=".55"/><circle class="wr-t0 wr-h4" cx="55.3" cy="28.3" r="9" opacity=".55"/></g>
<g class="wr-b"><g class="wr-t0"><circle class="wr-c0" cx="72.7" cy="28.3" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="71.3" cy="26.8" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t1"><circle class="wr-c1" cx="92.7" cy="33.1" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="91.3" cy="31.6" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t2"><circle class="wr-c2" cx="94.7" cy="53.6" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="93.3" cy="52.1" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t0"><circle class="wr-c3" cx="98.6" cy="73.8" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="97.2" cy="72.3" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t1"><circle class="wr-c4" cx="80.8" cy="84.1" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="79.4" cy="82.6" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t2"><circle class="wr-c0" cx="47.2" cy="84.1" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="45.8" cy="82.6" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t0"><circle class="wr-c1" cx="29.4" cy="73.8" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="28" cy="72.3" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t1"><circle class="wr-c2" cx="33.3" cy="53.6" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="31.9" cy="52.1" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t2"><circle class="wr-c3" cx="35.3" cy="33.1" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="33.9" cy="31.6" r="1.3" fill="#fff" opacity=".75"/></g><g class="wr-t0"><circle class="wr-c4" cx="55.3" cy="28.3" r="4.6" stroke="#0f2a18" stroke-width=".8"/><circle cx="53.9" cy="26.8" r="1.3" fill="#fff" opacity=".75"/></g></g>
<path d="M61 96l-9 20 6-2 3 5 5-21z" fill="#a8171f"/><path d="M67 96l9 20-6-2-3 5-5-21z" fill="#a8171f"/>
<path d="M64 94c-6-9-20-10-20-2s14 6 20 2z" fill="url(#ID-bow)" stroke="#8c121a" stroke-width=".8"/><path d="M64 94c6-9 20-10 20-2s-14 6-20 2z" fill="url(#ID-bow)" stroke="#8c121a" stroke-width=".8"/>
<path d="M49 90c3-3 8-2 11 1" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/>
<rect x="59.5" y="89.5" width="9" height="9" rx="3" fill="#c8202a" stroke="#8c121a" stroke-width=".8"/>`,
  css: `svg .wr-c0{fill:#7c3a36}svg.is-on .wr-c0{fill:#ff3b30}svg .wr-h0{fill:#ff3b30}svg .wr-c1{fill:#7f6234}svg.is-on .wr-c1{fill:#ffb13b}svg .wr-h1{fill:#ffb13b}svg .wr-c2{fill:#36694a}svg.is-on .wr-c2{fill:#3fd16b}svg .wr-h2{fill:#3fd16b}svg .wr-c3{fill:#334f7d}svg.is-on .wr-c3{fill:#3b8bff}svg .wr-h3{fill:#3b8bff}svg .wr-c4{fill:#7a3d63}svg.is-on .wr-c4{fill:#ff5fbf}svg .wr-h4{fill:#ff5fbf}
svg .wr-glow{opacity:0;transition:opacity .5s ease}svg.is-on .wr-glow{opacity:1}
svg .wr-b path,svg .wr-b circle{transition:fill .4s ease}
svg.is-on .wr-t0{animation:wr-tw 1.7s ease-in-out infinite}
svg.is-on .wr-t1{animation:wr-tw 2.3s ease-in-out .6s infinite}
svg.is-on .wr-t2{animation:wr-tw 3.1s ease-in-out 1.2s infinite}
@keyframes wr-tw{0%,100%{opacity:1}45%{opacity:1}60%{opacity:.25}75%{opacity:1}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// String lights: coloured bulbs draped along the roof of a house, twinkling when on. Original design.
const STRING_LIGHTS = {
  name: 'String lights',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs><radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0f3"/><stop offset="1" stop-color="#d3d8de"/></linearGradient>
<linearGradient id="ID-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#56606d"/><stop offset="1" stop-color="#3a4350"/></linearGradient>
<linearGradient id="ID-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3a3"/><stop offset="1" stop-color="#f2a93b"/></linearGradient>
<filter id="ID-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter></defs><ellipse cx="64" cy="121" rx="50" ry="3.6" fill="url(#ID-sh)"/>
<rect x="26" y="62" width="76" height="54" fill="url(#ID-wall)" stroke="#b9bfc7" stroke-width="1"/>
<rect x="56" y="84" width="16" height="32" rx="2" fill="#5a3b2a"/><circle cx="68.5" cy="101" r="1.4" fill="#e5c07b"/>
<g class="sl-win"><rect x="33" y="76" width="16" height="16" rx="1.5" fill="url(#ID-win)" stroke="#6b7480" stroke-width="2"/><rect x="79" y="76" width="16" height="16" rx="1.5" fill="url(#ID-win)" stroke="#6b7480" stroke-width="2"/>
<path d="M41 76v16M33 84h16M87 76v16M79 84h16" stroke="#6b7480" stroke-width="1.6"/></g>
<rect x="84" y="28" width="10" height="20" fill="#7d4a3a"/><rect x="82" y="26" width="14" height="4" rx="1" fill="#5c3529"/>
<path d="M12 66L64 24L116 66Z" fill="url(#ID-roof)"/><path d="M8 67L64 22L120 67" fill="none" stroke="#2a313a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M10 69Q16.8 72.5 23.5 58M23.5 58Q30.2 61.5 37 47M37 47Q43.8 50.5 50.5 36M50.5 36Q57.2 39.5 64 25M64 25Q70.8 39.5 77.5 36M77.5 36Q84.2 50.5 91 47M91 47Q97.8 61.5 104.5 58M104.5 58Q111.2 72.5 118 69" fill="none" stroke="#1b2026" stroke-width="1.6"/>
<g class="sl-glow" filter="url(#ID-soft)"><circle class="sl-t0 sl-h0" cx="16.8" cy="77" r="10" opacity=".6"/><circle class="sl-t1 sl-h1" cx="30.2" cy="66" r="10" opacity=".6"/><circle class="sl-t2 sl-h2" cx="43.8" cy="55" r="10" opacity=".6"/><circle class="sl-t0 sl-h3" cx="57.2" cy="44" r="10" opacity=".6"/><circle class="sl-t1 sl-h4" cx="70.8" cy="44" r="10" opacity=".6"/><circle class="sl-t2 sl-h0" cx="84.2" cy="55" r="10" opacity=".6"/><circle class="sl-t0 sl-h1" cx="97.8" cy="66" r="10" opacity=".6"/><circle class="sl-t1 sl-h2" cx="111.2" cy="77" r="10" opacity=".6"/></g>
<g class="sl-b"><g class="sl-t0"><rect x="14.4" y="67.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c0" d="M12.4 71.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M14.7 73.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t1"><rect x="27.9" y="56.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c1" d="M25.9 60.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M28.1 62.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t2"><rect x="41.5" y="45.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c2" d="M39.5 49.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M41.6 51.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t0"><rect x="55" y="34.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c3" d="M53 38.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M55.1 40.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t1"><rect x="68.5" y="34.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c4" d="M66.5 38.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M68.7 40.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t2"><rect x="82" y="45.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c0" d="M80 49.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M82.2 51.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t0"><rect x="95.5" y="56.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c1" d="M93.5 60.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M95.7 62.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g><g class="sl-t1"><rect x="109" y="67.5" width="4.6" height="4.2" rx="1" fill="#2a313a"/><path class="sl-c2" d="M107 71.9h8.6c.8 5.2-1.3 10.4-4.3 13.5c-3-3.1-5.1-8.3-4.3-13.5z" stroke="#2a313a" stroke-width=".7"/><path d="M109.2 73.6c-.2 2.6 .3 4.7 1.3 6.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linecap="round"/></g></g>`,
  css: `svg .sl-c0{fill:#7c3a36}svg.is-on .sl-c0{fill:#ff3b30}svg .sl-h0{fill:#ff3b30}svg .sl-c1{fill:#7f6234}svg.is-on .sl-c1{fill:#ffb13b}svg .sl-h1{fill:#ffb13b}svg .sl-c2{fill:#36694a}svg.is-on .sl-c2{fill:#3fd16b}svg .sl-h2{fill:#3fd16b}svg .sl-c3{fill:#334f7d}svg.is-on .sl-c3{fill:#3b8bff}svg .sl-h3{fill:#3b8bff}svg .sl-c4{fill:#7a3d63}svg.is-on .sl-c4{fill:#ff5fbf}svg .sl-h4{fill:#ff5fbf}
svg .sl-glow{opacity:0;transition:opacity .5s ease}svg.is-on .sl-glow{opacity:1}
svg .sl-b path,svg .sl-b circle{transition:fill .4s ease}
svg.is-on .sl-t0{animation:sl-tw 1.7s ease-in-out infinite}
svg.is-on .sl-t1{animation:sl-tw 2.3s ease-in-out .6s infinite}
svg.is-on .sl-t2{animation:sl-tw 3.1s ease-in-out 1.2s infinite}
@keyframes sl-tw{0%,100%{opacity:1}45%{opacity:1}60%{opacity:.25}75%{opacity:1}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}
svg .sl-win{opacity:.55;transition:opacity .5s ease}svg.is-on .sl-win{opacity:1}`,
};

// EV battery: a car with a battery gauge that fills with the state of charge (%), red up to 20 %, amber up to 50 %, green above.
// Charging (card option charging_entity, or a charging attribute) shows a pulsing bolt, a sweep over the gauge and the charge cable. Original design.
const evPct = (st) => { if (!st) return null; const v = parseFloat(st.state); return Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : null; };
const EV_CHG = /^(on|true|charging|charge_in_progress|in_progress|active)$/i;
// Charging comes from the card's charging_entity, a charging attribute, or another entity on the same car:
// a binary sensor with device class battery_charging or "charg" in its id, or a sensor with "charging" in its id.
const evChgState = (s) => !!s && EV_CHG.test(String(s.state));
const evCharging = (st, opts) => {
  if (opts && opts.charging !== undefined) return !!opts.charging;
  const a = (st && st.attributes) || {};
  if (a.charging === true || a.is_charging === true || EV_CHG.test(String(a.charging_state || a.charging_status || ''))) return true;
  const h = typeof AmbHub !== 'undefined' && AmbHub.hass();
  const dev = st && h && h.entities && h.entities[st.entity_id] && h.entities[st.entity_id].device_id;
  if (!dev) return false;
  for (const e of Object.values(h.entities)) {
    if (e.device_id !== dev || e.entity_id === st.entity_id) continue;
    const s = h.states[e.entity_id], id = e.entity_id;
    if (!s) continue;
    if (id.startsWith('binary_sensor.') && (s.attributes.device_class === 'battery_charging' || /charg/.test(id)) && !/plug|connect|cable|online|authori/.test(id)) { if (s.state === 'on') return true; }
    else if (id.startsWith('sensor.') && /charging$|charging_?(state|status)$/.test(id) && evChgState(s)) return true;
  }
  return false;
};
const EV_BATTERY = {
  name: 'EV battery',
  viewBox: '0 0 128 128',
  classes: (st, opts) => {
    const p = evPct(st);
    if (p === null) return ['ev-na'];
    const cls = ['lv' + Math.round(p / 5), p <= 20 ? 'ev-low' : p <= 50 ? 'ev-mid' : 'ev-ok'];
    if (evCharging(st, opts)) cls.push('ev-chg');
    return cls;
  },
  body: `<defs>
<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".32"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f9"/><stop offset=".55" stop-color="#d4dae1"/><stop offset="1" stop-color="#9aa5b1"/></linearGradient>
<linearGradient id="ID-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b6b7c"/><stop offset="1" stop-color="#2a3440"/></linearGradient>
<radialGradient id="ID-tyre" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#3a4350"/><stop offset="1" stop-color="#1b2026"/></radialGradient>
<radialGradient id="ID-rim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f4f6f9"/><stop offset="1" stop-color="#8f98a3"/></radialGradient>
<linearGradient id="ID-cell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".15"/></linearGradient>
<linearGradient id="ID-sweep" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-glow"><stop offset="0" style="stop-color:var(--evc)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--evc)" stop-opacity="0"/></radialGradient>
<clipPath id="ID-cl"><rect x="25" y="11" width="72" height="22" rx="4"/></clipPath>
</defs>
<ellipse cx="64" cy="117" rx="54" ry="3.6" fill="url(#ID-sh)"/>
<g transform="translate(5 9) scale(.92)">
<!-- charge cable -->
<g class="ev-cable"><path d="M17 74c-6 4-8 14-6 24s-2 16-8 18" fill="none" stroke="#2a313a" stroke-width="3.2" stroke-linecap="round"/><rect x="14" y="70" width="7" height="7" rx="1.6" fill="#3a4350"/></g>
<!-- car -->
<path d="M10 96V78c0-6 2-9 8-11l16-4 14-13c4-3.5 7-5 13-5h27c6 0 9 1.5 13 5l12 12c8 1 13 3 15 7l1 8v19c0 2-1.5 3-3.5 3H13c-2 0-3-1.5-3-3z" fill="url(#ID-body)" stroke="#7d8792" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M38 63l12-11c3-2.6 5.4-3.6 10-3.6h11v14.6z" fill="url(#ID-glass)"/>
<path d="M75 48.4h13c4 0 6.4 1 9 3.6l10 11H75z" fill="url(#ID-glass)"/>
<path d="M44 58l9-7.5" stroke="#fff" stroke-opacity=".35" stroke-width="2.2" stroke-linecap="round"/>
<path d="M14 80h104" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
<path d="M73 66v26M36 66h76" stroke="#8f98a3" stroke-width="1.1" stroke-linecap="round"/>
<rect x="56" y="71" width="9" height="2.4" rx="1.2" fill="#8f98a3"/><rect x="96" y="71" width="9" height="2.4" rx="1.2" fill="#8f98a3"/>
<path d="M112 72h7.5l-.6 5H111z" fill="#ffe7a8" stroke="#b9a06a" stroke-width=".6"/>
<path d="M10 75h5v6h-5z" fill="#d83a2e"/>
<circle class="ev-port" cx="21" cy="73.5" r="2.6" fill="#8f98a3"/>
<g><circle cx="34" cy="98" r="14" fill="url(#ID-tyre)"/><circle cx="34" cy="98" r="7.5" fill="url(#ID-rim)" stroke="#6b7480" stroke-width=".8"/><circle cx="34" cy="98" r="2.2" fill="#56606d"/></g>
<g><circle cx="98" cy="98" r="14" fill="url(#ID-tyre)"/><circle cx="98" cy="98" r="7.5" fill="url(#ID-rim)" stroke="#6b7480" stroke-width=".8"/><circle cx="98" cy="98" r="2.2" fill="#56606d"/></g>
</g>
<!-- battery gauge -->
<ellipse class="ev-glow" cx="61" cy="22" rx="50" ry="20" fill="url(#ID-glow)"/>
<rect x="21" y="7" width="80" height="30" rx="7.5" fill="#2a313a" stroke="#56606d" stroke-width="1.6"/>
<rect x="102.5" y="15" width="6" height="14" rx="2.5" fill="#56606d"/>
<g clip-path="url(#ID-cl)"><rect class="ev-fill" x="25" y="11" width="72" height="22" style="fill:var(--evc)"/><rect class="ev-fill" x="25" y="11" width="72" height="22" fill="url(#ID-cell)"/>
<rect class="ev-sweep" x="5" y="11" width="24" height="22" fill="url(#ID-sweep)"/></g>
<path d="M39.4 11v22M53.8 11v22M68.2 11v22M82.6 11v22" stroke="#2a313a" stroke-width="2"/>
<path class="ev-bolt" d="M64.5 5l-11.5 17h8l-4 14 13.5-18.5h-8.3z" fill="#fff" stroke="#2a313a" stroke-width="1.2" stroke-linejoin="round"/>`,
  css: `svg{--evc:#8f98a3}
svg.ev-low{--evc:#e0242c}svg.ev-mid{--evc:#f2a516}svg.ev-ok{--evc:#3fb860}
svg .ev-fill{transform-box:view-box;transform-origin:25px 22px;transform:scaleX(0);transition:transform .8s ease}
${Array.from({ length: 21 }, (_, i) => `svg.lv${i} .ev-fill{transform:scaleX(${i / 20})}`).join('')}
svg.lv0 .ev-fill,svg.lv1 .ev-fill{transform:scaleX(.05)}
svg .ev-bolt,svg .ev-cable,svg .ev-glow,svg .ev-sweep{opacity:0;transition:opacity .4s ease}
svg.ev-chg .ev-bolt{opacity:1;animation:ev-bolt 1.6s ease-in-out infinite}
svg.ev-chg .ev-cable{opacity:1}
svg.ev-chg .ev-port{fill:var(--evc)}
svg.ev-chg .ev-glow{animation:ev-glow 1.6s ease-in-out infinite}
svg.ev-chg .ev-sweep{opacity:1;animation:ev-sweep 1.8s linear infinite}
svg.ev-low:not(.ev-chg) .ev-fill{animation:ev-warn 1.4s ease-in-out infinite}
svg.ev-na .ev-fill{transform:scaleX(0)}
@keyframes ev-bolt{0%,100%{opacity:1}50%{opacity:.55}}
@keyframes ev-glow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes ev-sweep{0%{transform:translateX(0)}100%{transform:translateX(96px)}}
@keyframes ev-warn{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// ---- EV charging: charger, price tag, schedule clocks, start and stop buttons. Original artwork, first drawn for the Zaptec charger card.
const C_DEFS = `<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-mt" x1="0" x2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#b3bbc5"/></linearGradient>
<linearGradient id="ID-mtv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d3d9e0"/></linearGradient>
<linearGradient id="ID-br" x1="0" x2="1"><stop offset="0" stop-color="#a77b3e"/><stop offset=".45" stop-color="#f3d79b"/><stop offset="1" stop-color="#8f6630"/></linearGradient>
<linearGradient id="ID-au" x1="0" x2="1"><stop offset="0" stop-color="#c9932f"/><stop offset=".45" stop-color="#ffe08a"/><stop offset="1" stop-color="#b47f22"/></linearGradient>
<radialGradient id="ID-gl"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".6"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></radialGradient>`;
const cSh = (rx, cy = 121) => `<ellipse cx="64" cy="${cy}" rx="${rx}" ry="3.6" fill="url(#ID-sh)"/>`;
// enamel badge in the art's accent colour
const cBadge = (cx, cy, r, inner, cls = '') => `<g class="cb ${cls}">
<circle cx="${cx}" cy="${cy + 2}" r="${r}" fill="#8f98a3"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="${r * 0.79}" style="fill:var(--ac)"/>
<path d="M${cx - r * 0.58} ${cy - r * 0.37}a${r * 0.68} ${r * 0.68} 0 0 1 ${r * 0.84}-${r * 0.32}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="${r * 0.1}" stroke-linecap="round"/>
${inner}</g>`;
const C_CSS = `@keyframes c-halo{0%,100%{opacity:.3}50%{opacity:.85}}
@keyframes c-breathe{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes c-spin{to{transform:rotate(360deg)}}
@keyframes c-zap{0%,70%,100%{transform:scale(1);filter:none}74%{transform:scale(1.08);filter:brightness(1.3)}78%{transform:scale(.98)}82%{transform:scale(1.05);filter:brightness(1.15)}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`;
const cOn = (st) => { if (!st) return []; const v = parseFloat(st.state); return [(isFinite(v) ? v > 0 : ON_STATES.has(st.state)) ? 'is-on' : 'is-off']; };

// Charger state from its text: works with Zaptec (connected_charging …), Easee, OCPP and on/off sensors.
const chState = (st) => {
  if (!st) return [];
  const s = String(st.state).toLowerCase();
  if (/disconnect|unplug|not_?connected|^off$|^available$|^unavailable$|^idle$|^standby$/.test(s)) return ['state-disconnected'];
  if (/schedul|delay/.test(s)) return ['state-scheduled'];
  if (/finish|done|complete|full|^charged$/.test(s)) return ['state-finished'];
  if (/charging|in_progress|^on$/.test(s) && !/requesting|awaiting/.test(s)) return ['state-charging'];
  return ['state-ready'];
};
const CH_OUT = 'M58 122C58 142 76 148 100 146S120 140 126 140';
const CH_HOME = 'M58 122C58 152 106 154 106 122V98';
const EV_CHARGER = {
  name: 'EV charger',
  viewBox: '0 0 128 128',
  classes: chState,
  body: `<defs>${C_DEFS}
<linearGradient id="ID-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46505e"/><stop offset=".55" stop-color="#262c34"/><stop offset="1" stop-color="#1b2026"/></linearGradient>
<radialGradient id="ID-led" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" style="stop-color:var(--ac)"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity=".9"/></radialGradient>
</defs>
<g transform="translate(13 0) scale(.8)">
${cSh(44, 153)}
<ellipse class="ch-halo" cx="58" cy="54" rx="58" ry="54" fill="url(#ID-gl)"/>
<g>
  <path class="ch-c-out" d="${CH_OUT}" fill="none" stroke="#2a313a" stroke-width="8" stroke-linecap="round"/>
  <path class="ch-c-out" d="${CH_OUT}" fill="none" stroke="#7d8792" stroke-width="2" stroke-linecap="round" transform="translate(-1 -1.5)" opacity=".7"/>
  <path class="ch-c-out ch-q" d="${CH_OUT}" fill="none" stroke="#fff6cf" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 13"/>
  <path class="ch-c-home" d="${CH_HOME}" fill="none" stroke="#2a313a" stroke-width="8" stroke-linecap="round"/>
  <path class="ch-c-home" d="${CH_HOME}" fill="none" stroke="#7d8792" stroke-width="2" stroke-linecap="round" transform="translate(-1 -1.5)" opacity=".7"/>
</g>
<rect x="29" y="13" width="64" height="112" rx="18" fill="#7d8792"/>
<rect x="26" y="10" width="64" height="112" rx="18" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<rect x="33" y="19" width="50" height="70" rx="11" fill="url(#ID-glass)" stroke="#1b2026" stroke-width="1"/>
<path d="M37 30q2-6 9-7" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>
<circle cx="58" cy="50" r="19" fill="none" stroke="url(#ID-br)" stroke-width="2"/>
<circle class="ch-ring" cx="58" cy="50" r="14" fill="none" style="stroke:var(--ac)" stroke-width="4.5"/>
<circle class="ch-dot" cx="58" cy="50" r="5.5" fill="url(#ID-led)"/>
<rect x="45" y="97" width="26" height="5" rx="2.5" fill="#c9cfd6"/>
<rect class="ch-bar" x="45" y="97" width="26" height="5" rx="2.5" style="fill:var(--ac)"/>
<circle cx="58" cy="113" r="2.6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".6"/>
<path d="M30.5 28v76" stroke="#fff" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round"/>
<rect x="100" y="62" width="17" height="30" rx="6" fill="#7d8792"/>
<rect x="98" y="60" width="17" height="30" rx="6" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width=".8"/>
<g class="ch-plug"><rect x="101" y="86" width="11" height="14" rx="3" fill="#2a313a"/><rect x="102.5" y="80" width="8" height="8" rx="2" fill="#3a4350"/></g>
${cBadge(88, 108, 15, '<path d="M90.5 97l-8 12.5h5.5l-3 9.5 9.5-13.5h-5.8z" fill="#fff"/>', 'ch-b-chg')}
${cBadge(88, 108, 15, '<circle cx="88" cy="108" r="8" fill="none" stroke="#fff" stroke-width="2.4"/><path class="ch-hand" d="M88 108v-5.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M88 108h4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>', 'ch-b-sch')}
${cBadge(88, 108, 15, '<path d="M81.5 108.5l4.5 4.5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>', 'ch-b-fin')}
</g>`,
  css: `svg{--ac:#f2a516}
svg.state-charging,svg.state-finished{--ac:#3fb860}svg.state-scheduled{--ac:#4a90e2}svg.state-disconnected{--ac:#8a8f98}
svg .ch-halo{opacity:0;transition:opacity .6s ease}
svg .ch-ring,svg .ch-dot,svg .ch-bar{transition:opacity .6s ease}
svg .ch-bar{opacity:.85}
svg .ch-c-out,svg .ch-c-home,svg .ch-plug,svg .cb{transition:opacity .5s ease}
svg .ch-c-home,svg .ch-plug,svg .cb,svg .ch-q{opacity:0}
svg .cb{transform-box:fill-box;transform-origin:50% 50%}
svg .ch-hand{transform-box:fill-box;transform-origin:50% 100%}
svg.state-disconnected .ch-c-out{opacity:0}
svg.state-disconnected .ch-c-home,svg.state-disconnected .ch-plug{opacity:1}
svg.state-disconnected .ch-ring{opacity:.35}svg.state-disconnected .ch-dot{opacity:.25}svg.state-disconnected .ch-bar{opacity:0}
svg.state-charging .ch-halo{animation:c-halo 1.6s ease-in-out infinite}
svg.state-charging .ch-ring{animation:ch-ring 1.6s ease-in-out infinite}
svg.state-charging .ch-q{opacity:1;animation:ch-run 1s linear infinite;filter:drop-shadow(0 0 2px #ffb13b)}
svg.state-charging .ch-b-chg{opacity:1;animation:c-zap 3s ease-in-out infinite}
svg.state-scheduled .ch-halo{opacity:.35;animation:c-breathe 2.6s ease-in-out infinite}
svg.state-scheduled .ch-ring{animation:c-breathe 2.6s ease-in-out infinite}
svg.state-scheduled .ch-b-sch{opacity:1}
svg.state-scheduled .ch-hand{animation:c-spin 4s linear infinite}
svg.state-ready .ch-halo{opacity:.3;animation:c-breathe 3.4s ease-in-out infinite}
svg.state-ready .ch-ring{animation:c-breathe 3.4s ease-in-out infinite}
svg.state-finished .ch-halo{opacity:.35}
svg.state-finished .ch-b-fin{opacity:1;animation:ch-pop .6s ease-out both}
@keyframes ch-ring{0%,100%{stroke-width:4.5;filter:drop-shadow(0 0 1px var(--ac))}50%{stroke-width:6.5;filter:drop-shadow(0 0 6px var(--ac))}}
@keyframes ch-run{to{stroke-dashoffset:-26}}
@keyframes ch-pop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12);opacity:1}100%{transform:scale(1)}}
${C_CSS}`,
};

// price tag with a stack of coins: the cost of a charge session, or any price; the coins hop while the value is above zero
const PRICE_TAG = {
  name: 'Price tag',
  viewBox: '0 0 128 128',
  classes: cOn,
  body: `<defs>${C_DEFS}
<linearGradient id="ID-tag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1f3f6"/><stop offset="1" stop-color="#d5dae0"/></linearGradient>
<linearGradient id="ID-tagside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset="1" stop-color="#a3abb5"/></linearGradient>
</defs>
${cSh(36)}
<ellipse class="pt-glow" cx="66" cy="72" rx="44" ry="40" fill="url(#ID-gl)"/>
<path d="M30 14q-8 6-4 16t20 18" fill="none" stroke="#9aa3ad" stroke-width="2" stroke-linecap="round"/>
<g transform="rotate(-10 64 68)">
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tagside)" transform="translate(0 3)"/>
  <path d="M46 31H96a8 8 0 0 1 8 8V106a8 8 0 0 1-8 8H32a8 8 0 0 1-8-8V53Z" fill="url(#ID-tag)" stroke="#c3cad2" stroke-width="1"/>
  <circle cx="44" cy="50" r="6" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/><circle cx="44" cy="50" r="2.8" fill="#9aa3ad"/>
  <path d="M34 108h62" stroke="#dde2e8" stroke-width="2" stroke-linecap="round"/>
  <path d="M56 38h34" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
  <g class="pt-coin"><ellipse cx="68" cy="84" rx="20" ry="6" fill="#9b6d1c"/><rect x="48" y="74" width="40" height="10" fill="url(#ID-au)"/><ellipse cx="68" cy="74" rx="20" ry="6" fill="#ffe08a" stroke="#c9932f" stroke-width="1"/>
  <ellipse cx="68" cy="64" rx="20" ry="6" fill="#9b6d1c"/><rect x="48" y="54" width="40" height="10" fill="url(#ID-au)"/><ellipse cx="68" cy="54" rx="20" ry="6" fill="#ffe08a" stroke="#c9932f" stroke-width="1"/>
  <path d="M60 53h10" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g>
</g>`,
  css: `svg{--ac:#f2a516}
svg .pt-glow{opacity:0;transition:opacity .6s}
svg.is-on .pt-glow{animation:c-halo 3s ease-in-out infinite}
svg .pt-coin{transform-box:fill-box;transform-origin:50% 100%}
svg.is-on .pt-coin{animation:pt-coin 3s ease-in-out infinite}
@keyframes pt-coin{0%,70%,100%{transform:translateY(0)}76%{transform:translateY(-5px)}82%{transform:translateY(0)}86%{transform:translateY(-2px)}}
${C_CSS}`,
};

// wall clock with a brass bezel; "schedule" carries a go badge, "schedule-cancel" a red cross
const clockArt = (badge) => `<defs>${C_DEFS}
<radialGradient id="ID-case" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#7d8896"/><stop offset=".5" stop-color="#4b5562"/><stop offset="1" stop-color="#262c34"/></radialGradient>
<radialGradient id="ID-face" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#f3f5f8"/><stop offset="1" stop-color="#d9dee5"/></radialGradient>
</defs>
${cSh(36)}
<circle class="ck-halo" cx="60" cy="62" r="58" fill="url(#ID-gl)"/>
<rect x="56" y="10" width="8" height="12" rx="3" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
<circle cx="60" cy="64" r="48" fill="url(#ID-case)" stroke="#20262d" stroke-width="1"/>
<circle cx="60" cy="64" r="43" fill="none" stroke="url(#ID-br)" stroke-width="2.4"/>
<circle cx="60" cy="64" r="39" fill="url(#ID-face)" stroke="#9aa3ad" stroke-width="1"/>
<g stroke="#5a6470" stroke-linecap="round"><path d="M60 30v6M60 92v6M26 64h6M88 64h6" stroke-width="3"/></g>
<path d="M60 64L46 54" stroke="#2b3138" stroke-width="4" stroke-linecap="round"/>
<path class="ck-min" d="M60 64V34" stroke="#2b3138" stroke-width="3" stroke-linecap="round"/>
<circle cx="60" cy="64" r="4.4" fill="#2b3138"/><circle cx="60" cy="64" r="1.8" style="fill:var(--ac)"/>
<path d="M36 46q7-11 20-14" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
${badge}`;
const CLOCK_CSS = `svg .ck-halo{opacity:0;transition:opacity .4s}
svg .ck-min{transform-box:fill-box;transform-origin:50% 100%}
svg.is-on .ck-halo{opacity:.45;animation:c-breathe 2.6s ease-in-out infinite}
svg.is-on .ck-min{animation:c-spin 6s linear infinite}
${C_CSS}`;
const SCHEDULE = {
  name: 'Schedule',
  viewBox: '0 0 128 128',
  classes: cOn,
  body: clockArt(cBadge(98, 99, 19, '<path d="M90 99h7M94 92l7 7-7 7" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>')),
  css: `svg{--ac:#f2a516}${CLOCK_CSS}`,
};
const SCHEDULE_CANCEL = {
  name: 'Schedule cancel',
  viewBox: '0 0 128 128',
  classes: cOn,
  body: clockArt(cBadge(98, 99, 19, '<path d="M91.5 92.5l13 13M104.5 92.5l-13 13" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>')),
  css: `svg{--ac:#d83a2e}${CLOCK_CSS}`,
};

// big enamel push buttons: green start with a bolt, red stop with a square
const cButton = (sym) => `<defs>${C_DEFS}</defs>
${cSh(40)}
<circle class="bt-halo" cx="64" cy="62" r="60" fill="url(#ID-gl)"/>
${cBadge(64, 62, 50, `<g class="bt-sym">${sym}</g>`)}`;
const BT_CSS = `svg .bt-halo{opacity:0;transition:opacity .4s}
svg .bt-sym{transform-box:fill-box;transform-origin:50% 50%}
svg.is-on .bt-halo{animation:c-halo 1.6s ease-in-out infinite}
${C_CSS}`;
const START_BUTTON = {
  name: 'Start button',
  viewBox: '0 0 128 128',
  classes: cOn,
  body: cButton(`<path d="M71 30L49 66h14l-6 30 24-38H67l6-28z" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="1" stroke-linejoin="round"/>
<path d="M68 36L56 58" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`),
  css: `svg{--ac:#3fb860}${BT_CSS}
svg .bt-sym{animation:c-zap 3.2s ease-in-out infinite}`,
};
const STOP_BUTTON = {
  name: 'Stop button',
  viewBox: '0 0 128 128',
  classes: cOn,
  body: cButton('<rect x="46" y="44" width="36" height="36" rx="6" fill="#fff" stroke="rgba(0,0,0,.15)" stroke-width="1"/>'),
  css: `svg{--ac:#d83a2e}${BT_CSS}`,
};

/* ---------- rooms: a room has no state of its own ----------
   Without an entity (area icons, area cards) the art idles with a faint breathing glow.
   On an entity: on/occupied/home/playing (or a number above zero) lights the room and starts its detail animation,
   off dims it. Use e.g. ambient:room-kitchen@binary_sensor.kitchen_occupancy on an area to tie it to an entity. */
const R_DEFS = `${C_DEFS}
<linearGradient id="ID-wood" x1="0" x2="1"><stop offset="0" stop-color="#8a5a30"/><stop offset=".45" stop-color="#c08a52"/><stop offset="1" stop-color="#7a4e27"/></linearGradient>
<linearGradient id="ID-wdk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4e27"/><stop offset="1" stop-color="#4f3219"/></linearGradient>
<linearGradient id="ID-wlt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b47a"/><stop offset="1" stop-color="#b07a45"/></linearGradient>
<linearGradient id="ID-fab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63aeb8"/><stop offset="1" stop-color="#2f6670"/></linearGradient>
<linearGradient id="ID-fbd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b8f99"/><stop offset="1" stop-color="#244f57"/></linearGradient>
<linearGradient id="ID-cer" x1="0" x2="1"><stop offset="0" stop-color="#d3dae2"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#bfc8d2"/></linearGradient>
<linearGradient id="ID-gls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfeaf3"/><stop offset="1" stop-color="#8fa9bf"/></linearGradient>
<linearGradient id="ID-tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf6248"/><stop offset="1" stop-color="#8a3324"/></linearGradient>
<linearGradient id="ID-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6eedf"/><stop offset="1" stop-color="#d6c7ab"/></linearGradient>
<linearGradient id="ID-slate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b7683"/><stop offset="1" stop-color="#3b434d"/></linearGradient>
<radialGradient id="ID-leaf" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9bd884"/><stop offset=".6" stop-color="#5aa84a"/><stop offset="1" stop-color="#2f7a33"/></radialGradient>
<radialGradient id="ID-fur" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e0a96d"/><stop offset=".7" stop-color="#b47a42"/><stop offset="1" stop-color="#8a5a2b"/></radialGradient>
<linearGradient id="ID-pave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa1a9"/><stop offset="1" stop-color="#c9ced4"/></linearGradient>
<radialGradient id="ID-lit"><stop offset="0" style="stop-color:var(--ac)" stop-opacity=".9"/><stop offset="1" style="stop-color:var(--ac)" stop-opacity="0"/></radialGradient>`;
const ROOM_ON = new Set([...['on', 'open', 'opening', 'playing', 'home', 'heat', 'active', 'unlocked', 'cleaning'], 'occupied', 'detected', 'present', 'motion', 'wet', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only']);
const roomCls = (st) => {
  if (!st || st.state === 'unavailable' || st.state === 'unknown') return ['idle'];
  const v = parseFloat(st.state);
  return [(isFinite(v) ? v > 0 : ROOM_ON.has(String(st.state).toLowerCase())) ? 'is-on' : 'is-off'];
};
const ROOM_CSS = `svg{--ac:var(--mh-color,#ffb13b)}
svg .rm-glow{opacity:0;transition:opacity .6s}
svg.idle .rm-glow{animation:rm-idle 7s ease-in-out infinite}
svg.is-on .rm-glow{animation:c-halo 4s ease-in-out infinite}
svg .rm-lit{opacity:0;transition:opacity .5s}
svg.idle .rm-lit{opacity:.35}
svg.is-on .rm-lit{opacity:1}
svg .rm-art{transition:filter .5s}
svg.is-off .rm-art{filter:saturate(.65) brightness(.9)}
svg .rm-a,svg .rm-b,svg .rm-c{transform-box:fill-box;transform-origin:50% 100%}
@keyframes rm-idle{0%,100%{opacity:.06}50%{opacity:.28}}
@keyframes rm-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes rm-rise{0%{transform:translateY(6px);opacity:0}30%{opacity:.9}100%{transform:translateY(-14px);opacity:0}}
@keyframes rm-twinkle{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes rm-flick{0%,100%{opacity:1}40%{opacity:.75}60%{opacity:.95}80%{opacity:.7}}
${C_CSS}`;
const mkRoom = (name, art, css = '') => ({
  name, viewBox: '0 0 128 128', stateless: true, classes: roomCls,
  body: `<defs>${R_DEFS}</defs>${art}`,
  css: ROOM_CSS + css,
});
const rLit = (d) => `<path class="rm-lit" d="${d}" style="fill:var(--ac)"/>`;

const ROOM_LIVING = mkRoom('Living room', `${cSh(52)}
<circle class="rm-glow" cx="104" cy="44" r="40" fill="url(#ID-gl)"/>
<g class="rm-art">
<ellipse cx="106" cy="118" rx="10" ry="2.8" fill="#3b434d"/><path d="M106 117V40" stroke="#4b5560" stroke-width="2.6"/>
<path d="M94 42h24l-5-18h-14z" fill="#efe4cf" stroke="#c9b896" stroke-width="1"/>${rLit('M94 42h24l-5-18h-14z')}
<g opacity=".5"><path class="rm-lit" d="M96 44h20l8 30H88z" fill="url(#ID-lit)"/></g>
<rect x="14" y="56" width="76" height="34" rx="10" fill="url(#ID-fab)"/>
<path d="M22 60h60" stroke="#fff" stroke-opacity=".3" stroke-width="2.4" stroke-linecap="round"/>
<g class="rm-a"><rect x="26" y="62" width="22" height="20" rx="5" fill="#f2a516" transform="rotate(-8 37 72)"/><path d="M30 66l14-2" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" transform="rotate(-8 37 72)"/></g>
<rect x="20" y="82" width="64" height="18" rx="5" fill="url(#ID-fab)"/><path d="M52 84v15" stroke="#244f57" stroke-width="1.6"/>
<rect x="6" y="68" width="18" height="38" rx="8" fill="url(#ID-fbd)"/><rect x="80" y="68" width="18" height="38" rx="8" fill="url(#ID-fbd)"/>
<rect x="8" y="98" width="88" height="11" rx="4" fill="url(#ID-fbd)"/>
<rect x="14" y="109" width="5" height="10" rx="1.5" fill="url(#ID-wdk)"/><rect x="85" y="109" width="5" height="10" rx="1.5" fill="url(#ID-wdk)"/>
</g>`, `svg.is-on .rm-a{animation:rm-sway 5s ease-in-out infinite;transform-origin:50% 50%}`);

const ROOM_KITCHEN = mkRoom('Kitchen', `${cSh(50)}
<circle class="rm-glow" cx="64" cy="66" r="58" fill="url(#ID-gl)"/>
<g class="rm-art">
<g class="rm-steam" fill="none" stroke="#b8c2cc" stroke-width="3.4" stroke-linecap="round"><path class="s1" d="M48 32q-6-7 0-13t0-13"/><path class="s2" d="M64 28q-6-7 0-13t0-13"/><path class="s3" d="M80 32q-6-7 0-13t0-13"/></g>
<rect x="10" y="96" width="108" height="20" rx="4" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<rect x="10" y="92" width="108" height="8" rx="3" fill="#2b3138"/>
<circle cx="24" cy="107" r="4" fill="url(#ID-br)"/><circle cx="104" cy="107" r="4" fill="url(#ID-br)"/>
<g class="rm-flame">${[40, 50, 60, 70, 80, 90].map((x) => `<path d="M${x - 3} 93q3-9 3-9t3 9z" fill="#4a90e2"/>`).join('')}</g>
<rect x="18" y="58" width="16" height="7" rx="3.5" fill="#2b3138"/><rect x="94" y="58" width="16" height="7" rx="3.5" fill="#2b3138"/>
<path d="M30 52h68v26a12 12 0 0 1-12 12H42a12 12 0 0 1-12-12z" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<path d="M38 60v20" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/>
<rect x="26" y="48" width="76" height="7" rx="3.5" fill="url(#ID-mtv)" stroke="#9aa3ad" stroke-width="1"/>
<path d="M32 48q32-20 64 0z" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<rect x="57" y="33" width="14" height="6" rx="3" fill="url(#ID-br)" stroke="#8a632f" stroke-width=".7"/>
</g>`, `svg .rm-steam,svg .rm-flame{opacity:0;transition:opacity .5s}
svg.is-on .rm-flame{opacity:1;animation:rm-flick 1.2s ease-in-out infinite}
svg.is-on .rm-steam{opacity:1}
svg.is-on .rm-steam path{animation:rm-rise 3s ease-out infinite}
svg.is-on .rm-steam .s2{animation-delay:-1s}svg.is-on .rm-steam .s3{animation-delay:-2s}`);

const ROOM_BEDROOM = mkRoom('Bedroom', `${cSh(54)}
<circle class="rm-glow" cx="112" cy="70" r="36" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="10" y="40" width="84" height="56" rx="9" fill="url(#ID-wood)"/>
<rect x="16" y="46" width="72" height="20" rx="5" fill="url(#ID-wdk)" opacity=".5"/>
<rect x="18" y="58" width="30" height="16" rx="7" fill="#fff" stroke="#d5dae0" stroke-width="1"/>
<rect x="56" y="58" width="30" height="16" rx="7" fill="#fff" stroke="#d5dae0" stroke-width="1"/>
<path d="M6 76h92v18a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#6f97c6"/>
<path d="M6 76h92v7H6z" fill="#a9c4e3"/>
<rect x="4" y="96" width="96" height="12" rx="4" fill="url(#ID-wdk)"/>
<rect x="8" y="108" width="6" height="10" rx="1.5" fill="url(#ID-wdk)"/><rect x="90" y="108" width="6" height="10" rx="1.5" fill="url(#ID-wdk)"/>
<rect x="102" y="88" width="22" height="30" rx="2" fill="url(#ID-wood)"/><path d="M104 101h18" stroke="#5a3a1c" stroke-width="1.4"/><circle cx="113" cy="95" r="1.6" fill="url(#ID-br)"/>
<path d="M113 88v-8" stroke="#4b5560" stroke-width="2"/><ellipse cx="113" cy="88" rx="5" ry="1.6" fill="#4b5560"/>
<path d="M104 80h18l-4-14h-10z" fill="#efe4cf" stroke="#c9b896" stroke-width="1"/>${rLit('M104 80h18l-4-14h-10z')}
</g>`);

const STAR = (x, y, r) => `<path d="M${x} ${y - r}q${r * .2} ${r * .8} ${r} ${r}q-${r * .8} ${r * .2}-${r} ${r}q-${r * .2}-${r * .8}-${r}-${r}q${r * .8}-${r * .2} ${r}-${r}z"/>`;
const ROOM_KIDS = mkRoom('Kids room', `${cSh(38)}
<circle class="rm-glow" cx="64" cy="64" r="58" fill="url(#ID-gl)"/>
<g class="rm-stars" fill="#f2c14e"><g class="t1">${STAR(20, 30, 7)}</g><g class="t2">${STAR(106, 24, 6)}</g><g class="t3">${STAR(112, 62, 5)}</g></g>
<g class="rm-art"><g class="rm-b">
<circle cx="42" cy="28" r="12" fill="url(#ID-fur)"/><circle cx="86" cy="28" r="12" fill="url(#ID-fur)"/>
<circle cx="42" cy="28" r="6" fill="#efcfa4"/><circle cx="86" cy="28" r="6" fill="#efcfa4"/>
<ellipse cx="36" cy="86" rx="9" ry="15" fill="url(#ID-fur)" transform="rotate(28 36 86)"/><ellipse cx="92" cy="86" rx="9" ry="15" fill="url(#ID-fur)" transform="rotate(-28 92 86)"/>
<ellipse cx="64" cy="92" rx="28" ry="26" fill="url(#ID-fur)"/><ellipse cx="64" cy="96" rx="16" ry="15" fill="#efcfa4"/>
<ellipse cx="46" cy="113" rx="12" ry="8" fill="url(#ID-fur)"/><ellipse cx="82" cy="113" rx="12" ry="8" fill="url(#ID-fur)"/>
<ellipse cx="46" cy="114" rx="6" ry="4.5" fill="#efcfa4"/><ellipse cx="82" cy="114" rx="6" ry="4.5" fill="#efcfa4"/>
<circle cx="64" cy="48" r="25" fill="url(#ID-fur)"/>
<ellipse cx="64" cy="57" rx="11" ry="8.5" fill="#efcfa4"/><ellipse cx="64" cy="53" rx="4.5" ry="3.2" fill="#3a2a1f"/>
<path d="M64 56v4M59 61q5 3 10 0" stroke="#3a2a1f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<circle cx="54" cy="43" r="2.8" fill="#3a2a1f"/><circle cx="74" cy="43" r="2.8" fill="#3a2a1f"/>
<circle cx="55" cy="42" r=".9" fill="#fff"/><circle cx="75" cy="42" r=".9" fill="#fff"/>
<path d="M62 72l-12-6v13zM66 72l12-6v13z" fill="#d83a2e"/><circle cx="64" cy="72" r="4" fill="#b52d23"/>
</g></g>`, `svg .rm-stars g{opacity:.25}
svg.is-on .rm-stars g{animation:rm-twinkle 2.4s ease-in-out infinite}
svg.is-on .rm-stars .t2{animation-delay:-.8s}svg.is-on .rm-stars .t3{animation-delay:-1.6s}
svg.is-on .rm-b{animation:rm-sway 4s ease-in-out infinite}`);

const ROOM_GUEST = mkRoom('Guest room', `${cSh(42)}
<circle class="rm-glow" cx="64" cy="66" r="56" fill="url(#ID-gl)"/>
<g class="rm-art">
<path d="M48 36V24a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v12" fill="none" stroke="#2b3138" stroke-width="6"/>
<rect x="24" y="34" width="80" height="78" rx="11" fill="#2f7c8a"/>
<rect x="24" y="34" width="80" height="78" rx="11" fill="url(#ID-gls)" opacity=".18"/>
${[50, 64, 78, 92].map((y) => `<path d="M30 ${y}h68" stroke="#1f5a64" stroke-width="1.6"/>`).join('')}
<rect x="40" y="34" width="8" height="78" fill="#6b4423"/><rect x="80" y="34" width="8" height="78" fill="#6b4423"/>
<rect x="38" y="70" width="12" height="9" rx="2" fill="url(#ID-br)"/><rect x="78" y="70" width="12" height="9" rx="2" fill="url(#ID-br)"/>
<path d="M30 40q4-4 12-4" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<circle cx="34" cy="115" r="4.5" fill="#2b3138"/><circle cx="94" cy="115" r="4.5" fill="#2b3138"/>
<g class="rm-c" style="transform-origin:76px 30px"><path d="M76 30l12 14" stroke="#c9b896" stroke-width="1.4"/>
<rect x="82" y="42" width="18" height="12" rx="2" fill="#fff8e1" stroke="#c9b896" stroke-width="1" transform="rotate(40 91 48)"/><circle cx="86" cy="45" r="1.4" fill="#c9b896"/></g>
</g>`, `svg.is-on .rm-c{transform-box:view-box;animation:rm-tag 2.6s ease-in-out infinite}
@keyframes rm-tag{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}`);

const ROOM_OFFICE = mkRoom('Office', `${cSh(54)}
<circle class="rm-glow" cx="64" cy="50" r="52" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="26" y="22" width="76" height="52" rx="5" fill="#2b3138"/>
<rect x="30" y="26" width="68" height="44" rx="2" fill="#26313d"/>
<g class="rm-scr"><rect x="30" y="26" width="68" height="44" rx="2" fill="#2f6fb5"/><rect x="30" y="26" width="68" height="44" rx="2" fill="url(#ID-gls)" opacity=".25"/>
<svg x="30" y="26" width="68" height="44" viewBox="0 0 68 44"><g class="rm-code">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<rect x="${6 + (i % 3) * 6}" y="${5 + i * 7}" width="${[30, 22, 40, 18, 34, 26, 38, 20, 28, 36][i]}" height="3" rx="1.5" fill="#fff" opacity=".75"/>`).join('')}</g></svg></g>
<path d="M58 74h12l3 12H55z" fill="url(#ID-mt)"/>
<rect x="6" y="86" width="116" height="7" rx="2" fill="url(#ID-wlt)"/>
<rect x="12" y="93" width="6" height="25" rx="1.5" fill="url(#ID-wdk)"/><rect x="110" y="93" width="6" height="25" rx="1.5" fill="url(#ID-wdk)"/>
<rect x="40" y="80" width="46" height="6" rx="1.5" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<path d="M100 72h12v12a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3z" fill="#fff" stroke="#c3cad2" stroke-width="1"/><path d="M112 75a4 4 0 0 1 0 8" fill="none" stroke="#c3cad2" stroke-width="2"/>
<path d="M14 86V72" stroke="#7a4e27" stroke-width="0"/><path d="M14 86c0-6 2-8 6-8h4c4 0 6 2 6 8z" fill="#b5473a"/><path d="M22 78c-8-6-8-14-2-18 2 6 4 10 2 18zM22 78c6-8 14-8 16-2-6 2-10 3-16 2z" fill="#5aa84a"/>
</g>`, `svg .rm-scr{opacity:.15;transition:opacity .5s}
svg.idle .rm-scr{opacity:.4}
svg.is-on .rm-scr{opacity:1}
svg.is-on .rm-code{animation:rm-code 6s linear infinite}
@keyframes rm-code{from{transform:translateY(0)}to{transform:translateY(-35px)}}`);

const LED = (x, y, c, i) => `<circle class="rm-led l${i}" cx="${x}" cy="${y}" r="2.2" fill="${c}"/>`;
const ROOM_OFFICE_ALT = mkRoom('Office (tinkerer)', `${cSh(56)}
<circle class="rm-glow" cx="64" cy="46" r="56" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="6" y="30" width="52" height="38" rx="4" fill="#2b3138"/><rect x="9" y="33" width="46" height="32" rx="1.5" fill="#26313d"/>
<g class="rm-scr"><rect x="9" y="33" width="46" height="32" rx="1.5" fill="#123524"/>
${[0, 1, 2, 3].map((i) => `<rect x="13" y="${37 + i * 6}" width="${[26, 18, 32, 14][i]}" height="2.6" rx="1.3" fill="#4be08a" opacity=".85"/>`).join('')}<rect class="rm-cur" x="29" y="55" width="5" height="3" fill="#4be08a"/></g>
<path d="M28 68h8l2 16h-12z" fill="url(#ID-mt)"/>
<rect x="60" y="20" width="62" height="46" rx="4" fill="#2b3138"/><rect x="63" y="23" width="56" height="40" rx="1.5" fill="#26313d"/>
<g class="rm-scr"><rect x="63" y="23" width="56" height="40" rx="1.5" fill="#1d2a3a"/>
<path d="M66 33h50M66 43h50M66 53h50M78 25v36M92 25v36M106 25v36" stroke="#2f4560" stroke-width="1"/>
<svg x="63" y="23" width="56" height="40" viewBox="0 0 56 40"><path class="rm-wave" d="M0 20q4-14 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0 8 0" fill="none" stroke="#f2c14e" stroke-width="2"/></svg></g>
<path d="M86 66h10l2 18H84z" fill="url(#ID-mt)"/>
<rect x="4" y="84" width="120" height="7" rx="2" fill="url(#ID-wlt)"/>
<rect x="8" y="91" width="6" height="27" rx="1.5" fill="url(#ID-wdk)"/><rect x="114" y="91" width="6" height="27" rx="1.5" fill="url(#ID-wdk)"/>
<path d="M10 84l4-8h34l-2 8z" fill="#2f8a4a" stroke="#1f5e32" stroke-width="1"/>
<rect x="18" y="78" width="9" height="4" rx=".8" fill="#2b3138"/><rect x="31" y="77" width="6" height="5" rx=".8" fill="#2b3138"/>
<path d="M14 82h30M20 79h-2" stroke="#d8b75a" stroke-width=".8"/>
${LED(41, 79.5, '#ff4d4d', 0)}${LED(45, 81, '#3fb860', 1)}${LED(16, 81, '#4a90e2', 2)}
<path d="M44 84c4 10-8 14-4 24" fill="none" stroke="#d83a2e" stroke-width="2" stroke-linecap="round"/>
<path d="M40 84c6 12 6 16 16 22" fill="none" stroke="#4a90e2" stroke-width="2" stroke-linecap="round"/>
<path d="M36 84c-2 8 2 12 0 18" fill="none" stroke="#f2c14e" stroke-width="2" stroke-linecap="round"/>
<rect x="50" y="79" width="20" height="5" rx="1.5" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<path d="M104 84l2-4h14l2 4z" fill="#4b5560"/><path d="M110 80c2-4 6-4 8 0" fill="none" stroke="url(#ID-mt)" stroke-width="2"/>
<path d="M104 77.5l18-3" stroke="#2b3138" stroke-width="4.5" stroke-linecap="round"/><path d="M95 79l9-1.5" stroke="url(#ID-mt)" stroke-width="2.2" stroke-linecap="round"/>
<path d="M122 74.5q6 2 2 14" fill="none" stroke="#2b3138" stroke-width="1.6"/>
<rect x="66" y="74" width="8" height="5" rx="1" fill="#2b3138" transform="rotate(-12 70 76)"/><path d="M66 79l-1 2M69 79.5l-.5 2M72 80l0 2" stroke="#aab2bc" stroke-width=".8"/>
<g class="rm-steam" fill="none" stroke="#b8c2cc" stroke-width="2.2" stroke-linecap="round"><path class="s1" d="M94 74q-4-5 0-9t0-9"/><path class="s2" d="M98 72q-4-5 0-9t0-9"/></g>
<rect x="88" y="94" width="20" height="24" rx="2" fill="#3b434d"/><rect x="90" y="96" width="16" height="3" rx="1" fill="#2b3138"/>
${LED(93, 104, '#3fb860', 3)}${LED(98, 104, '#4a90e2', 4)}${LED(103, 104, '#3fb860', 5)}
<path d="M90 110h16M90 113h16" stroke="#2b3138" stroke-width="1.2"/>
</g>`, `svg .rm-scr{opacity:.15;transition:opacity .5s}
svg.idle .rm-scr{opacity:.4}
svg.is-on .rm-scr{opacity:1}
svg .rm-led{opacity:.3}
svg.is-on .rm-led{animation:rm-blink 1.3s steps(1) infinite}
svg.is-on .l1,svg.is-on .l4{animation-delay:-.4s}svg.is-on .l2,svg.is-on .l5{animation-delay:-.9s}
svg.is-on .rm-cur{animation:rm-blink 1s steps(1) infinite}
svg.is-on .rm-wave{animation:rm-wave 2s linear infinite}
svg .rm-steam{opacity:0}
svg.is-on .rm-steam{opacity:1}
svg.is-on .rm-steam path{animation:rm-rise 2.6s ease-out infinite}svg.is-on .rm-steam .s2{animation-delay:-1.3s}
@keyframes rm-blink{0%{opacity:1}50%{opacity:.25}}
@keyframes rm-wave{from{transform:translateX(0)}to{transform:translateX(-16px)}}`);

const ROOM_BATHROOM = mkRoom('Bathroom', `${cSh(50)}
<circle class="rm-glow" cx="64" cy="60" r="56" fill="url(#ID-gl)"/>
<g class="rm-art">
<path d="M22 58V36q0-10 10-10h8" fill="none" stroke="url(#ID-br)" stroke-width="5" stroke-linecap="round"/><rect x="38" y="22" width="6" height="10" rx="2" fill="url(#ID-br)"/>
<g fill="#fff" stroke="#b8d4ec" stroke-width="1.2"><circle cx="46" cy="52" r="8"/><circle cx="60" cy="46" r="10"/><circle cx="76" cy="50" r="8"/><circle cx="90" cy="46" r="7"/><circle cx="102" cy="52" r="6"/></g>
<g class="rm-bub" fill="none" stroke="#9cc3e6" stroke-width="1.6"><circle class="b1" cx="56" cy="34" r="3.5"/><circle class="b2" cx="76" cy="30" r="2.6"/><circle class="b3" cx="92" cy="34" r="3"/></g>
<path d="M14 62h100v8c0 22-16 34-38 34H52C30 104 14 92 14 70z" fill="url(#ID-cer)" stroke="#c3cad2" stroke-width="1"/>
<rect x="8" y="56" width="112" height="9" rx="4.5" fill="url(#ID-mtv)" stroke="#c3cad2" stroke-width="1"/>
<path d="M26 72q4 18 22 24" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M30 98l-7 18h10l5-14zM98 98l7 18H95l-5-14z" fill="url(#ID-br)"/>
</g>`, `svg .rm-bub{opacity:0}
svg.is-on .rm-bub{opacity:1}
svg.is-on .rm-bub circle{animation:rm-rise 3.2s ease-out infinite}
svg.is-on .rm-bub .b2{animation-delay:-1.1s}svg.is-on .rm-bub .b3{animation-delay:-2.2s}`);

const ROOM_TOILET = mkRoom('Toilet', `${cSh(38)}
<circle class="rm-glow" cx="60" cy="60" r="54" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="34" y="14" width="52" height="40" rx="6" fill="url(#ID-cer)" stroke="#c3cad2" stroke-width="1"/>
<rect x="30" y="10" width="60" height="9" rx="4.5" fill="url(#ID-cer)" stroke="#c3cad2" stroke-width="1"/>
<ellipse cx="60" cy="10" rx="7" ry="2" fill="url(#ID-br)"/>
<path d="M28 68c2 24 14 34 32 34s30-10 32-34z" fill="url(#ID-cer)" stroke="#c3cad2" stroke-width="1"/>
<path d="M46 98l-4 18h36l-4-18z" fill="url(#ID-cer)" stroke="#c3cad2" stroke-width="1"/>
<ellipse cx="60" cy="66" rx="34" ry="11" fill="#fff" stroke="#c3cad2" stroke-width="1"/>
<ellipse cx="60" cy="66" rx="22" ry="6" fill="#dbe6f0"/>
<path d="M36 74q4 14 16 20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M100 58h20" stroke="url(#ID-br)" stroke-width="3" stroke-linecap="round"/>
<rect x="102" y="60" width="16" height="20" rx="3" fill="#fff" stroke="#d5dae0" stroke-width="1"/><ellipse cx="110" cy="70" rx="3" ry="8" fill="#e6eaef"/>
<path class="rm-c" d="M104 80h12v12l-6-2-6 2z" fill="#fff" stroke="#d5dae0" stroke-width="1"/>
</g>
<g class="rm-stars" fill="#9cc3e6"><g class="t1">${STAR(24, 36, 5)}</g><g class="t2">${STAR(96, 36, 4)}</g></g>`, `svg .rm-stars g{opacity:0}
svg.is-on .rm-stars g{animation:rm-twinkle 2s ease-in-out infinite}svg.is-on .rm-stars .t2{animation-delay:-1s}
svg .rm-c{transform-origin:50% 0}
svg.is-on .rm-c{animation:rm-flutter 2.4s ease-in-out infinite}
@keyframes rm-flutter{0%,100%{transform:skewX(0)}50%{transform:skewX(-8deg)}}`);

const ROOM_HALLWAY = mkRoom('Hallway', `${cSh(50)}
<circle class="rm-glow" cx="60" cy="40" r="52" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="30" y="8" width="60" height="110" rx="3" fill="url(#ID-wdk)"/>
<rect x="35" y="13" width="50" height="105" rx="2" fill="#5f8f80"/>
<rect x="35" y="13" width="50" height="105" rx="2" fill="url(#ID-gls)" opacity=".12"/>
<path d="M44 50V36a16 16 0 0 1 32 0v14z" fill="url(#ID-gls)" stroke="#3f6b5e" stroke-width="2"/>${rLit('M44 50V36a16 16 0 0 1 32 0v14z')}
<path d="M60 20v30M44 38h32" stroke="#3f6b5e" stroke-width="2"/>
<rect x="44" y="58" width="32" height="22" rx="2" fill="none" stroke="#3f6b5e" stroke-width="2"/>
<rect x="44" y="86" width="32" height="24" rx="2" fill="none" stroke="#3f6b5e" stroke-width="2"/>
<circle cx="79" cy="70" r="3.4" fill="url(#ID-br)"/>
<rect x="28" y="114" width="64" height="6" rx="2" fill="#8a6a46"/>
<rect x="96" y="34" width="28" height="5" rx="2" fill="url(#ID-wood)"/><path d="M104 39v5M118 39v5" stroke="url(#ID-br)" stroke-width="2.4" stroke-linecap="round"/>
<g class="rm-a" style="transform-origin:104px 44px;transform-box:view-box"><path d="M104 44c-5 0-8 3-8 8l-2 34h20l-2-34c0-5-3-8-8-8z" fill="#b5473a"/><path d="M104 46v40" stroke="#8a3324" stroke-width="1.4"/></g>
<path d="M8 30h12v10l-2 6h-8l-2-6z" fill="#efe4cf" stroke="#c9b896" stroke-width="1"/>${rLit('M8 30h12v10l-2 6h-8l-2-6z')}<rect x="12" y="46" width="4" height="8" fill="url(#ID-br)"/>
</g>`, `svg.is-on .rm-a{animation:rm-sway 4.5s ease-in-out infinite}`);

const ROOM_UTILITY = mkRoom('Utility room', `${cSh(42)}
<circle class="rm-glow" cx="64" cy="70" r="56" fill="url(#ID-gl)"/>
<g class="rm-art"><g class="rm-shake">
<rect x="22" y="10" width="84" height="104" rx="8" fill="url(#ID-mtv)" stroke="#aab2bc" stroke-width="1"/>
<path d="M22 34h84" stroke="#aab2bc" stroke-width="1.4"/>
<rect x="30" y="17" width="24" height="10" rx="2" fill="#dfe4ea" stroke="#aab2bc" stroke-width="1"/>
<circle cx="92" cy="22" r="6.5" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/><path d="M92 22l3-4" stroke="#4b5560" stroke-width="1.6" stroke-linecap="round"/>
<circle class="rm-led" cx="76" cy="22" r="2.4" fill="#3fb860"/>
<circle cx="64" cy="74" r="31" fill="url(#ID-mt)" stroke="#9aa3ad" stroke-width="1"/>
<circle cx="64" cy="74" r="23" fill="#2e4a66"/>
<svg x="41" y="51" width="46" height="46" viewBox="-23 -23 46 46"><g class="rm-drum">
<path d="M-18 6q8-14 18-6t18-2v20h-36z" fill="#4a90e2"/>
<path d="M-12-6q6-8 14-4 6 4 2 10-8 2-16-6z" fill="#d83a2e"/><path d="M4-14q8 2 10 10-6 2-12-2z" fill="#f2a516"/><path d="M-16-2q-2 8 4 12 4-6-4-12z" fill="#3fb860"/></g></svg>
<circle cx="64" cy="74" r="23" fill="url(#ID-gls)" opacity=".28"/>
<path d="M48 62a20 20 0 0 1 14-8" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
<rect x="28" y="112" width="10" height="6" rx="2" fill="#4b5560"/><rect x="90" y="112" width="10" height="6" rx="2" fill="#4b5560"/>
</g></g>`, `svg .rm-led{opacity:.25}svg.is-on .rm-led{opacity:1;animation:c-breathe 1.6s ease-in-out infinite}
svg .rm-drum{transform-origin:0 0}
svg.is-on .rm-drum{animation:c-spin 2.4s linear infinite}
svg.is-on .rm-shake{animation:rm-shake .5s linear infinite}
@keyframes rm-shake{0%,100%{transform:translate(0,0)}25%{transform:translate(.6px,-.4px)}75%{transform:translate(-.6px,.4px)}}`);

const JAR = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="url(#ID-gls)" opacity=".35"/><rect x="${x - 1}" y="${y - 4}" width="${w + 2}" height="5" rx="1.5" fill="url(#ID-br)"/><path class="rm-glint" d="M${x + 3} ${y + 4}v${h - 8}" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/>`;
const ROOM_PANTRY = mkRoom('Pantry', `${cSh(52)}
<circle class="rm-glow" cx="64" cy="60" r="56" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="14" y="8" width="100" height="110" rx="4" fill="url(#ID-wood)"/>
<rect x="21" y="15" width="86" height="96" fill="#4f3219"/>
<g opacity=".55"><rect class="rm-lit" x="21" y="15" width="86" height="96" fill="url(#ID-lit)"/></g>
<path class="rm-lit" d="M24 17h80" style="stroke:var(--ac)" stroke-width="2.4" stroke-linecap="round"/>
${JAR(28, 26, 18, 22, '#f2c14e')}${JAR(52, 32, 15, 16, '#d83a2e')}${JAR(73, 24, 14, 24, '#f3ead9')}<rect x="92" y="22" width="10" height="26" rx="3" fill="#3fb860"/><rect x="94" y="16" width="6" height="7" fill="#2f7a33"/>
<rect x="21" y="48" width="86" height="5" fill="url(#ID-wlt)"/>
<path d="M28 82V64q0-6 6-6h10q6 0 6 6v18z" fill="#e8dcc6" stroke="#c9b896" stroke-width="1"/><path d="M32 58l7-4 7 4" fill="none" stroke="#c9b896" stroke-width="1.4"/>
${JAR(56, 62, 18, 20, '#f3d79b')}<path d="M58 68h14M58 74h14" stroke="#c9932f" stroke-width="1.4"/>
<rect x="80" y="62" width="20" height="20" rx="3" fill="#b5473a"/><rect x="80" y="66" width="20" height="8" fill="#fff8e1"/>
<rect x="21" y="82" width="86" height="5" fill="url(#ID-wlt)"/>
<path d="M30 110l4-14h60l4 14z" fill="#b07a45"/><path d="M34 100h60" stroke="#7a4e27" stroke-width="1.4"/>
<circle cx="48" cy="95" r="5" fill="#c8a06a"/><circle cx="60" cy="94" r="5.5" fill="#b98f58"/><circle cx="72" cy="95" r="5" fill="#c8a06a"/><circle cx="83" cy="94" r="4.5" fill="#b98f58"/>
</g>`, `svg .rm-glint{opacity:.35}svg.is-on .rm-glint{animation:rm-twinkle 3s ease-in-out infinite}`);

const GARMENT = (x, c, w, l, cls) => `<g class="${cls}" style="transform-box:view-box;transform-origin:${x}px 30px"><path d="M${x} 30v4" stroke="#9aa3ad" stroke-width="1.6"/><path d="M${x - w / 2} 40l${w / 2}-6 ${w / 2} 6" fill="none" stroke="#9aa3ad" stroke-width="1.6"/>
<path d="M${x - w / 2} 40h${w}l2 ${l}h-${w + 4}z" fill="${c}"/><path d="M${x} 40v${l}" stroke="#000" stroke-opacity=".15" stroke-width="1.4"/></g>`;
const ROOM_CLOSET = mkRoom('Walk-in closet', `${cSh(52)}
<circle class="rm-glow" cx="64" cy="50" r="54" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="18" y="8" width="92" height="108" rx="4" fill="url(#ID-wood)"/>
<rect x="25" y="15" width="78" height="94" fill="#4f3219"/>
<g opacity=".5"><rect class="rm-lit" x="25" y="15" width="78" height="94" fill="url(#ID-lit)"/></g>
<path d="M27 30h74" stroke="url(#ID-br)" stroke-width="3" stroke-linecap="round"/>
${GARMENT(38, '#d83a2e', 16, 40, 'rm-a')}${GARMENT(56, '#4a90e2', 16, 54, 'rm-b')}${GARMENT(74, '#f3ead9', 16, 44, 'rm-a')}${GARMENT(91, '#3fb860', 14, 34, 'rm-b')}
<rect x="30" y="96" width="14" height="8" rx="3" fill="#2b3138"/><rect x="46" y="96" width="14" height="8" rx="3" fill="#2b3138"/>
<path d="M18 8L4 14v100l14 4z" fill="url(#ID-wlt)"/><path d="M110 8l14 6v100l-14 4z" fill="url(#ID-wlt)"/>
<circle cx="14" cy="64" r="2" fill="url(#ID-br)"/><circle cx="114" cy="64" r="2" fill="url(#ID-br)"/>
<rect x="22" y="116" width="6" height="4" fill="url(#ID-wdk)"/><rect x="100" y="116" width="6" height="4" fill="url(#ID-wdk)"/>
</g>`, `svg.is-on .rm-a{animation:rm-hang 3.2s ease-in-out infinite}svg.is-on .rm-b{animation:rm-hang 3.2s ease-in-out -1.6s infinite}
@keyframes rm-hang{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}`);

const ROOM_ATTIC = mkRoom('Attic', `${cSh(52)}
<circle class="rm-glow" cx="64" cy="66" r="50" fill="url(#ID-gl)"/>
<g class="rm-art">
<rect x="88" y="22" width="12" height="28" fill="#8a3324"/><rect x="86" y="18" width="16" height="6" rx="1" fill="#6b2a1e"/>
<path d="M20 74L64 30l44 44v44H20z" fill="url(#ID-wall)"/>
<path d="M4 80L64 16l60 64h-12L64 28 16 80z" fill="url(#ID-tile)"/>
<path d="M14 70L64 18M114 70L64 18" stroke="#6b2a1e" stroke-width="0"/>
${[0, 1, 2, 3].map((i) => `<path d="M${16 + i * 10} ${68 - i * 11}h${8}" stroke="#fff" stroke-opacity=".2" stroke-width="2"/>`).join('')}
<circle cx="64" cy="70" r="17" fill="url(#ID-wood)"/>
<circle cx="64" cy="70" r="12.5" fill="url(#ID-gls)"/>
<circle class="rm-lit rm-win" cx="64" cy="70" r="12.5" style="fill:var(--ac)"/>
<path d="M64 57.5v25M51.5 70h25" stroke="#7a4e27" stroke-width="2.4"/>
<rect x="20" y="104" width="88" height="14" fill="#cdbb9c"/>
<path d="M20 104h88" stroke="#b5a383" stroke-width="1.4"/>
</g>`, `svg.is-on .rm-win{animation:rm-flick 3s ease-in-out infinite}`);

const ROOM_SHED = mkRoom('Shed', `${cSh(52)}
<circle class="rm-glow" cx="70" cy="80" r="50" fill="url(#ID-gl)"/>
<g class="rm-art">
<path d="M18 118l14-74" stroke="#8a5a30" stroke-width="3" stroke-linecap="round"/><path d="M24 42l16 6M26 38l-2 10M30 40l-2 10M34 42l-2 10" stroke="#6b7683" stroke-width="2.4" stroke-linecap="round"/>
<rect x="30" y="52" width="84" height="66" fill="url(#ID-wood)"/>
${[40, 50, 60, 70, 80, 90, 100].map((x) => `<path d="M${x} 52v66" stroke="#6b4423" stroke-width="1.2"/>`).join('')}
<path d="M22 56L72 22l50 34z" fill="url(#ID-slate)"/><path d="M22 56h100" stroke="#2b3138" stroke-width="3" stroke-linecap="round"/>
<rect x="46" y="70" width="28" height="48" fill="url(#ID-wdk)"/>
<g opacity=".9"><path class="rm-lit" d="M74 70v48h-3V72z"/></g>
<path d="M49 74l22 40M49 74h22M49 114h22" stroke="#3a2614" stroke-width="2.4" fill="none"/><circle cx="68" cy="94" r="2.2" fill="url(#ID-br)"/>
<rect x="86" y="68" width="18" height="16" rx="1.5" fill="url(#ID-gls)" stroke="#4f3219" stroke-width="2.4"/>
<rect class="rm-lit" x="87" y="69" width="16" height="14" fill="url(#ID-lit)" style="fill:var(--ac)"/>
<path d="M95 68v16M86 76h18" stroke="#4f3219" stroke-width="1.8"/>
</g>`);

const ROOM_GARDEN = mkRoom('Garden', `${cSh(54)}
<circle class="rm-glow" cx="64" cy="60" r="56" fill="url(#ID-gl)"/>
<g class="rm-art">
<ellipse cx="64" cy="116" rx="58" ry="7" fill="#6aa84f"/>
<path d="M60 116c2-16 2-30-2-44h12c-4 14-4 28-2 44z" fill="url(#ID-wood)"/>
<path d="M62 84l-10-8M66 78l10-8" stroke="#7a4e27" stroke-width="3" stroke-linecap="round"/>
<g class="rm-a" style="transform-origin:64px 80px;transform-box:view-box">
<circle cx="64" cy="46" r="30" fill="url(#ID-leaf)"/><circle cx="40" cy="58" r="20" fill="url(#ID-leaf)"/><circle cx="88" cy="56" r="22" fill="url(#ID-leaf)"/><circle cx="68" cy="26" r="18" fill="url(#ID-leaf)"/>
<circle cx="52" cy="38" r="3" fill="#d83a2e"/><circle cx="80" cy="46" r="3" fill="#d83a2e"/><circle cx="62" cy="62" r="3" fill="#d83a2e"/>
</g>
<circle cx="20" cy="106" r="13" fill="url(#ID-leaf)"/><circle cx="34" cy="108" r="10" fill="url(#ID-leaf)"/>
<circle cx="18" cy="100" r="2.4" fill="#f2c14e"/><circle cx="28" cy="104" r="2.4" fill="#e86aa8"/><circle cx="36" cy="102" r="2.4" fill="#f2c14e"/>
<path d="M98 116v-12M104 116v-9M110 116v-12" stroke="#3d8a3a" stroke-width="2"/><circle cx="98" cy="102" r="3.2" fill="#e86aa8"/><circle cx="110" cy="102" r="3.2" fill="#f2c14e"/>
<g class="rm-fly"><g class="rm-wing"><ellipse cx="102" cy="84" rx="5" ry="3.4" fill="#f2a516" transform="rotate(-30 102 84)"/><ellipse cx="108" cy="84" rx="5" ry="3.4" fill="#f2a516" transform="rotate(30 108 84)"/></g><path d="M105 80v8" stroke="#3a2a1f" stroke-width="1.6" stroke-linecap="round"/></g>
</g>`, `svg .rm-fly{opacity:0}
svg.is-on .rm-fly{opacity:1;animation:rm-flyp 6s ease-in-out infinite}
svg .rm-wing{transform-box:fill-box;transform-origin:50% 50%}
svg.is-on .rm-wing{animation:rm-flap .3s ease-in-out infinite}
svg.is-on .rm-a{animation:rm-sway 5s ease-in-out infinite}
@keyframes rm-flyp{0%,100%{transform:translate(0,0)}25%{transform:translate(-8px,-10px)}50%{transform:translate(-2px,-18px)}75%{transform:translate(6px,-8px)}}
@keyframes rm-flap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.4)}}`);

const ROOM_DRIVEWAY = mkRoom('Driveway', `${cSh(56)}
<circle class="rm-glow" cx="108" cy="36" r="34" fill="url(#ID-gl)"/>
<g class="rm-art">
<path d="M24 46L60 22l36 24v40H24z" fill="url(#ID-wall)"/>
<path d="M16 50L60 18l44 32h-8L60 28 24 50z" fill="url(#ID-tile)"/>
<rect x="34" y="54" width="52" height="32" rx="1.5" fill="url(#ID-mtv)" stroke="#9aa3ad" stroke-width="1"/>
${[60, 66, 72, 78].map((y) => `<path d="M35 ${y}h50" stroke="#aab2bc" stroke-width="1.2"/>`).join('')}
<path d="M32 86h56l24 32H8z" fill="url(#ID-pave)"/>
<path d="M42 86l-14 32M60 86v32M78 86l14 32M28 96h64M20 106h80" stroke="#8d939a" stroke-width="1.2"/>
<ellipse class="rm-lit" cx="100" cy="112" rx="22" ry="6" fill="url(#ID-lit)" style="fill:url(#ID-lit)"/>
<rect x="107" y="42" width="4" height="76" rx="1.5" fill="#3b434d"/><ellipse cx="109" cy="118" rx="6" ry="2" fill="#3b434d"/>
<path d="M101 26h16l-2 16h-12z" fill="url(#ID-gls)" stroke="#2b3138" stroke-width="2"/>
<path class="rm-lit" d="M102.5 27.5h13l-1.6 13h-9.8z" style="fill:var(--ac)"/>
<path d="M99 26l10-6 10 6z" fill="#2b3138"/>
</g>`);

/* ---------- weather: one art per weather entity state ----------
   `weather` follows the entity's state; `weather-<state>` always shows that state. */
const W_DEFS = `<radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-cw" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="56"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd8e2"/></linearGradient>
<linearGradient id="ID-cg" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="56"><stop offset="0" stop-color="#dfe5ec"/><stop offset="1" stop-color="#99a5b2"/></linearGradient>
<linearGradient id="ID-cd" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="56"><stop offset="0" stop-color="#8f9aa7"/><stop offset="1" stop-color="#4b5560"/></linearGradient>
<radialGradient id="ID-sun" cx=".4" cy=".38" r=".7"><stop offset="0" stop-color="#fff6c2"/><stop offset=".55" stop-color="#ffd24a"/><stop offset="1" stop-color="#f29a16"/></radialGradient>
<radialGradient id="ID-sgl"><stop offset="0" stop-color="#ffd24a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd24a" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-moon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#e3cf8f"/></linearGradient>
<linearGradient id="ID-drop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc4f2"/><stop offset="1" stop-color="#2f7fd0"/></linearGradient>
<linearGradient id="ID-bolt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#f2a516"/></linearGradient>
<linearGradient id="ID-warn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#d83a2e"/></linearGradient>`;
const wCloud = (x, y, s, g = 'cw') => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="url(#ID-${g})"><circle cx="30" cy="36" r="18"/><circle cx="54" cy="26" r="23"/><circle cx="78" cy="36" r="16"/><rect x="12" y="34" width="82" height="22" rx="11"/></g>
<path d="M22 32a12 12 0 0 1 12-10M42 14a18 18 0 0 1 16-5" fill="none" stroke="#fff" stroke-opacity="${g === 'cd' ? '.25' : '.85'}" stroke-width="3.2" stroke-linecap="round"/></g>`;
const wSun = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r * 2}" fill="url(#ID-sgl)"/>
<g class="w-rays" style="transform-origin:${cx}px ${cy}px">${Array.from({ length: 8 }, (_, i) => `<rect x="${cx - r * .14}" y="${cy - r * 1.75}" width="${r * .28}" height="${r * .5}" rx="${r * .14}" fill="#f7b928" transform="rotate(${i * 45} ${cx} ${cy})"/>`).join('')}</g>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ID-sun)"/><path d="M${cx - r * .55} ${cy - r * .3}a${r * .62} ${r * .62} 0 0 1 ${r * .5}-${r * .35}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="${r * .12}" stroke-linecap="round"/>`;
const wDrops = (xs, y, cls = 'w-drop') => xs.map((x, i) => `<path class="${cls} d${i % 3}" d="M${x} ${y}q-5.5 9-5.5 13a5.5 5.5 0 0 0 11 0q0-4-5.5-13z" fill="url(#ID-drop)"/>`).join('');
const wFlakes = (pts) => pts.map(([x, y], i) => `<g class="w-flake d${i % 3}"><path d="M${x} ${y - 8}v16M${x - 6.9} ${y - 4}l13.8 8M${x - 6.9} ${y + 4}l13.8-8" stroke="#6fa8dc" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/></g>`).join('');
const wHail = (pts) => pts.map(([x, y], i) => `<circle class="w-hail d${i % 3}" cx="${x}" cy="${y}" r="5.5" fill="#f4f8fc" stroke="#7f9bb5" stroke-width="1.8"/>`).join('');
const wBolt = (x, y) => `<path class="w-bolt" d="M${x + 6} ${y}l-14 24h11l-7 22 21-30H${x + 5}l7-16z" fill="url(#ID-bolt)" stroke="#c9932f" stroke-width="1.2" stroke-linejoin="round"/>`;
const wStar = (x, y, r, i) => `<path class="w-star d${i}" d="M${x} ${y - r}q${r * .2} ${r * .8} ${r} ${r}q-${r * .8} ${r * .2}-${r} ${r}q-${r * .2}-${r * .8}-${r}-${r}q${r * .8}-${r * .2} ${r}-${r}z" fill="#fff3c4"/>`;
const wWind = (y0) => `<g class="w-wind" fill="none" stroke="#9fb0c2" stroke-width="5" stroke-linecap="round">
<path class="d0" d="M12 ${y0}h62a11 11 0 1 0-11-11"/><path class="d1" d="M20 ${y0 + 16}h84a11 11 0 1 1-11 11"/><path class="d2" d="M8 ${y0 + 32}h44"/></g>`;
const W_RAIN_CLOUD = (g) => wCloud(14, 16, 1.02, g);
const WX = {
  'sunny': `${wSun(64, 60, 26)}`,
  'clear-night': `<path d="M72 26a34 34 0 1 0 30 50 28 28 0 1 1-30-50z" fill="url(#ID-moon)"/><path d="M50 40a26 26 0 0 0-8 28" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/>
<circle cx="56" cy="78" r="3" fill="#d9c58a"/><circle cx="46" cy="58" r="2" fill="#d9c58a"/>${wStar(100, 28, 8, 0)}${wStar(110, 58, 5, 1)}${wStar(26, 24, 6, 2)}`,
  'partlycloudy': `${wSun(44, 44, 19)}${wCloud(28, 46, .92)}`,
  'cloudy': `<g class="w-drift2">${wCloud(36, 14, .78, 'cg')}</g><g class="w-drift">${wCloud(8, 42, 1.02)}</g>`,
  'fog': `${wCloud(18, 6, .9, 'cg')}<g class="w-fog" fill="#b7c3cf">${[[14, 76, 70], [40, 90, 74], [20, 104, 60]].map(([x, y, w], i) => `<rect class="d${i}" x="${x}" y="${y}" width="${w}" height="7" rx="3.5"/>`).join('')}</g>`,
  'rainy': `${wDrops([40, 62, 84], 82)}${W_RAIN_CLOUD('cg')}`,
  'pouring': `${wDrops([32, 48, 64, 80, 96, 56, 88, 40], 82, 'w-drop w-fast')}${W_RAIN_CLOUD('cd')}`,
  'snowy': `${wFlakes([[40, 90], [64, 98], [88, 90]])}${W_RAIN_CLOUD('cg')}`,
  'snowy-rainy': `${wDrops([42, 86], 82)}${wFlakes([[64, 94]])}${W_RAIN_CLOUD('cg')}`,
  'hail': `${wHail([[40, 92], [62, 100], [84, 92], [52, 110], [74, 112]])}${W_RAIN_CLOUD('cg')}`,
  'lightning': `${wBolt(60, 70)}${W_RAIN_CLOUD('cd')}`,
  'lightning-rainy': `${wDrops([34, 90], 82)}${wBolt(58, 70)}${W_RAIN_CLOUD('cd')}`,
  'windy': `<g transform="translate(0 -8)">${wWind(52)}</g>`,
  'windy-variant': `<g class="w-drift">${wCloud(52, 8, .66, 'cg')}</g>${wWind(66)}`,
  'exceptional': `<path d="M64 14c4 0 6 2 8 5l42 76c4 7 0 13-8 13H22c-8 0-12-6-8-13l42-76c2-3 4-5 8-5z" fill="url(#ID-warn)" stroke="#a82a20" stroke-width="1.5"/>
<path d="M30 92l32-58" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><g class="w-excl"><rect x="58" y="42" width="12" height="38" rx="6" fill="#fff"/><circle cx="64" cy="94" r="6.5" fill="#fff"/></g>`,
};
const WX_CSS = `svg .w-rays{animation:c-spin 24s linear infinite}
svg .w-drop{animation:w-fall 1.4s linear infinite}svg .w-fast{animation-duration:.8s}
svg .w-flake{animation:w-snow 3.2s linear infinite}
svg .w-hail{animation:w-hail 1.1s cubic-bezier(.5,0,1,.6) infinite}
svg .d1{animation-delay:-.5s!important}svg .d2{animation-delay:-1s!important}
svg .w-bolt{animation:w-flash 3s ease-in-out infinite}
svg .w-star{animation:rm-twinkle 2.6s ease-in-out infinite}
svg .w-drift{animation:w-drift 7s ease-in-out infinite}svg .w-drift2{animation:w-drift 9s ease-in-out -3s infinite reverse}
svg .w-fog rect{animation:w-drift 6s ease-in-out infinite}
svg .w-wind path{stroke-dasharray:120 30;animation:w-wind 2.4s linear infinite}
svg .w-excl{animation:c-breathe 1.8s ease-in-out infinite}
@keyframes w-fall{0%{transform:translateY(-4px);opacity:0}15%,75%{opacity:1}100%{transform:translateY(20px);opacity:0}}
@keyframes w-snow{0%{transform:translate(0,-4px);opacity:0}15%,80%{opacity:1}50%{transform:translate(3px,8px)}100%{transform:translate(-2px,20px);opacity:0}}
@keyframes w-hail{0%{transform:translateY(-6px);opacity:0}15%{opacity:1}80%{transform:translateY(12px)}90%{transform:translateY(8px)}100%{transform:translateY(12px);opacity:0}}
@keyframes w-flash{0%,60%,100%{opacity:1;filter:none}64%{opacity:.2}68%{opacity:1;filter:brightness(1.4) drop-shadow(0 0 6px #ffe680)}72%{opacity:.4}76%{opacity:1}}
@keyframes w-drift{0%,100%{transform:translateX(-3px)}50%{transform:translateX(3px)}}
@keyframes w-wind{to{stroke-dashoffset:-150}}
@keyframes rm-twinkle{0%,100%{opacity:.25}50%{opacity:1}}
${C_CSS}`;
// Night versions for weather cards' forecasts (HA marks forecast items as night); not separate icons.
const WX_NIGHT = { 'sunny': 'clear-night', 'partlycloudy': 'partlycloudy-night' };
WX['partlycloudy-night'] = `<g transform="translate(4 0) scale(.62)"><path d="M72 26a34 34 0 1 0 30 50 28 28 0 1 1-30-50z" fill="url(#ID-moon)"/></g>${wStar(94, 22, 5, 0)}${wStar(108, 40, 3.5, 1)}${wCloud(28, 46, .92)}`;
const WX_ALIAS = { 'clear': 'sunny', 'night': 'clear-night', 'partly-cloudy': 'partlycloudy', 'rain': 'rainy', 'snow': 'snowy', 'thunderstorm': 'lightning-rainy' };
const wxKey = (st) => { if (!st) return 'partlycloudy'; const s = String(st.state).toLowerCase(); return WX[s] ? s : WX_ALIAS[s] || 'cloudy'; };
const WEATHER = {
  name: 'Weather',
  viewBox: '0 0 128 128',
  classes: (st) => ['wx-' + wxKey(st)].concat(!st || st.state === 'unavailable' ? ['na'] : []),
  body: `<defs>${W_DEFS}</defs><ellipse cx="64" cy="121" rx="38" ry="3.6" fill="url(#ID-sh)"/>${Object.entries(WX).map(([k, a]) => `<g class="wx wx-${k}">${a}</g>`).join('')}`,
  css: `svg .wx{display:none}${Object.keys(WX).map((k) => `svg.wx-${k} .wx-${k}`).join(',')}{display:inline}svg.na{filter:grayscale(1);opacity:.6}${WX_CSS}`,
};
const WX_TITLE = { 'sunny': 'Sunny', 'clear-night': 'Clear night', 'partlycloudy': 'Partly cloudy', 'cloudy': 'Cloudy', 'fog': 'Fog', 'rainy': 'Rainy', 'pouring': 'Pouring', 'snowy': 'Snowy', 'snowy-rainy': 'Sleet', 'hail': 'Hail', 'lightning': 'Lightning', 'lightning-rainy': 'Thunderstorm', 'windy': 'Windy', 'windy-variant': 'Windy and cloudy', 'exceptional': 'Exceptional weather', 'partlycloudy-night': 'Partly cloudy night' };
const WX_ICONS = Object.fromEntries(Object.entries(WX).map(([k, a]) => ['weather-' + k, {
  name: 'Weather ' + WX_TITLE[k].toLowerCase(), viewBox: '0 0 128 128', stateless: true, classes: () => [],
  body: `<defs>${W_DEFS}</defs><ellipse cx="64" cy="121" rx="38" ry="3.6" fill="url(#ID-sh)"/>${a}`,
  css: WX_CSS,
}]));

// Wall spot: matt black fluted cylinder on a round wall plate with brass screws and a brass arm; it lights down when on. Original design.
const WALL_SPOT = {
  name: 'Wall spot',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs><radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-cyl" x1="0" x2="1"><stop offset="0" stop-color="#0c0e11"/><stop offset=".3" stop-color="#3c4450"/><stop offset=".45" stop-color="#262c34"/><stop offset="1" stop-color="#0a0c0e"/></linearGradient>
<radialGradient id="ID-plate" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#3a414b"/><stop offset="1" stop-color="#101317"/></radialGradient>
<linearGradient id="ID-rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2b6"/><stop offset=".5" stop-color="#c9a865"/><stop offset="1" stop-color="#8f6f36"/></linearGradient>
<radialGradient id="ID-brass" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#e2b84e"/><stop offset="1" stop-color="#93681f"/></radialGradient>
<linearGradient id="ID-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".75"/><stop offset=".6" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".22"/><stop offset="1" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-wg" cx=".5" cy=".25" r=".7"><stop offset="0" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity="0"/></radialGradient>
</defs><ellipse cx="64" cy="120" rx="30" ry="3.4" fill="url(#ID-sh)"/><g>
<ellipse class="wl-wall" cx="74" cy="93.52" rx="42.6" ry="36.92" fill="url(#ID-wg)"/>
<path class="wl-beam" d="M62.64 85L39.92 115H108.08L85.36 85z" fill="url(#ID-beam)"/>
<ellipse cx="39.92" cy="42.4" rx="16.61" ry="21.3" fill="url(#ID-plate)" stroke="#0e1114" stroke-width="1.14"/>
<ellipse cx="37.79" cy="40.98" rx="13.21" ry="17.47" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.7"/>
<circle cx="42.76" cy="52.34" r="3.41" fill="url(#ID-brass)"/>
<circle cx="27.85" cy="42.4" r="1.99" fill="url(#ID-brass)"/><circle cx="41.34" cy="21.67" r="1.99" fill="url(#ID-brass)"/>
<path d="M42.76 33.17h9.94v7.1h-9.94z" fill="#14171b"/>
<rect x="52.7" y="33.6" width="7.81" height="6.25" rx="1.7" fill="url(#ID-rod)"/>
<rect x="59.8" y="14" width="28.4" height="71" rx="3.55" fill="url(#ID-cyl)"/>
<path d="M62.96 16.84V82.16M66.11 16.84V82.16M69.27 16.84V82.16M72.42 16.84V82.16M75.58 16.84V82.16M78.73 16.84V82.16M81.89 16.84V82.16M85.04 16.84V82.16" stroke="#000" stroke-opacity=".55" stroke-width="1.28"/>
<path d="M64.23 16.84V82.16M67.39 16.84V82.16M70.54 16.84V82.16M73.7 16.84V82.16M76.86 16.84V82.16M80.01 16.84V82.16M83.17 16.84V82.16M86.32 16.84V82.16" stroke="#fff" stroke-opacity=".09" stroke-width="0.99"/>
<ellipse cx="74" cy="14.85" rx="13.63" ry="3.69" fill="#2a3038" stroke="#0e1114" stroke-width="0.85"/>
<ellipse cx="74" cy="85" rx="14.2" ry="3.98" fill="#0b0d10"/>
<ellipse class="wl-lens" cx="74" cy="85" rx="10.65" ry="2.7" fill="#3a4350"/>
</g>`,
  css: `
svg .wl-beam,svg .wl-wall{opacity:0;transition:opacity .6s ease}
svg.is-on .wl-beam{opacity:1;animation:wl-br 4s ease-in-out infinite}svg.is-on .wl-wall{opacity:1}
svg .wl-lens{transition:fill .4s ease}svg.is-on .wl-lens{fill:#fff8e6;filter:drop-shadow(0 0 2px var(--mh-color,#ffc35a))}
@keyframes wl-br{0%,100%{opacity:1}50%{opacity:.82}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

// Two wall spots as a group, mirrored. Original design.
const WALL_SPOTS = {
  name: 'Wall spots',
  viewBox: '0 0 128 128',
  classes: (st) => (st && ON_STATES.has(st.state) ? ['is-on'] : []),
  body: `<defs><radialGradient id="ID-sh"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="ID-cyl" x1="0" x2="1"><stop offset="0" stop-color="#0c0e11"/><stop offset=".3" stop-color="#3c4450"/><stop offset=".45" stop-color="#262c34"/><stop offset="1" stop-color="#0a0c0e"/></linearGradient>
<radialGradient id="ID-plate" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#3a414b"/><stop offset="1" stop-color="#101317"/></radialGradient>
<linearGradient id="ID-rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2b6"/><stop offset=".5" stop-color="#c9a865"/><stop offset="1" stop-color="#8f6f36"/></linearGradient>
<radialGradient id="ID-brass" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#e2b84e"/><stop offset="1" stop-color="#93681f"/></radialGradient>
<linearGradient id="ID-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".75"/><stop offset=".6" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".22"/><stop offset="1" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity="0"/></linearGradient>
<radialGradient id="ID-wg" cx=".5" cy=".25" r=".7"><stop offset="0" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--mh-color,#ffc35a)" stop-opacity="0"/></radialGradient>
</defs><ellipse cx="64" cy="120" rx="46" ry="3.6" fill="url(#ID-sh)"/><g>
<ellipse class="wl-wall" cx="46" cy="86.72" rx="33.6" ry="29.12" fill="url(#ID-wg)"/>
<path class="wl-beam" d="M37.04 80L19.12 114H72.88L54.96 80z" fill="url(#ID-beam)"/>
<ellipse cx="19.12" cy="46.4" rx="13.1" ry="16.8" fill="url(#ID-plate)" stroke="#0e1114" stroke-width="0.9"/>
<ellipse cx="17.44" cy="45.28" rx="10.42" ry="13.78" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.34"/>
<circle cx="21.36" cy="54.24" r="2.69" fill="url(#ID-brass)"/>
<circle cx="9.6" cy="46.4" r="1.57" fill="url(#ID-brass)"/><circle cx="20.24" cy="30.05" r="1.57" fill="url(#ID-brass)"/>
<path d="M21.36 39.12h7.84v5.6h-7.84z" fill="#14171b"/>
<rect x="29.2" y="39.46" width="6.16" height="4.93" rx="1.34" fill="url(#ID-rod)"/>
<rect x="34.8" y="24" width="22.4" height="56" rx="2.8" fill="url(#ID-cyl)"/>
<path d="M37.29 26.24V77.76M39.78 26.24V77.76M42.27 26.24V77.76M44.76 26.24V77.76M47.24 26.24V77.76M49.73 26.24V77.76M52.22 26.24V77.76M54.71 26.24V77.76" stroke="#000" stroke-opacity=".55" stroke-width="1.01"/>
<path d="M38.3 26.24V77.76M40.79 26.24V77.76M43.27 26.24V77.76M45.76 26.24V77.76M48.25 26.24V77.76M50.74 26.24V77.76M53.23 26.24V77.76M55.72 26.24V77.76" stroke="#fff" stroke-opacity=".09" stroke-width="0.78"/>
<ellipse cx="46" cy="24.67" rx="10.75" ry="2.91" fill="#2a3038" stroke="#0e1114" stroke-width="0.67"/>
<ellipse cx="46" cy="80" rx="11.2" ry="3.14" fill="#0b0d10"/>
<ellipse class="wl-lens" cx="46" cy="80" rx="8.4" ry="2.13" fill="#3a4350"/>
</g><g transform="matrix(-1 0 0 1 128 0)"><g>
<ellipse class="wl-wall" cx="46" cy="86.72" rx="33.6" ry="29.12" fill="url(#ID-wg)"/>
<path class="wl-beam" d="M37.04 80L19.12 114H72.88L54.96 80z" fill="url(#ID-beam)"/>
<ellipse cx="19.12" cy="46.4" rx="13.1" ry="16.8" fill="url(#ID-plate)" stroke="#0e1114" stroke-width="0.9"/>
<ellipse cx="17.44" cy="45.28" rx="10.42" ry="13.78" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="1.34"/>
<circle cx="21.36" cy="54.24" r="2.69" fill="url(#ID-brass)"/>
<circle cx="9.6" cy="46.4" r="1.57" fill="url(#ID-brass)"/><circle cx="20.24" cy="30.05" r="1.57" fill="url(#ID-brass)"/>
<path d="M21.36 39.12h7.84v5.6h-7.84z" fill="#14171b"/>
<rect x="29.2" y="39.46" width="6.16" height="4.93" rx="1.34" fill="url(#ID-rod)"/>
<rect x="34.8" y="24" width="22.4" height="56" rx="2.8" fill="url(#ID-cyl)"/>
<path d="M37.29 26.24V77.76M39.78 26.24V77.76M42.27 26.24V77.76M44.76 26.24V77.76M47.24 26.24V77.76M49.73 26.24V77.76M52.22 26.24V77.76M54.71 26.24V77.76" stroke="#000" stroke-opacity=".55" stroke-width="1.01"/>
<path d="M38.3 26.24V77.76M40.79 26.24V77.76M43.27 26.24V77.76M45.76 26.24V77.76M48.25 26.24V77.76M50.74 26.24V77.76M53.23 26.24V77.76M55.72 26.24V77.76" stroke="#fff" stroke-opacity=".09" stroke-width="0.78"/>
<ellipse cx="46" cy="24.67" rx="10.75" ry="2.91" fill="#2a3038" stroke="#0e1114" stroke-width="0.67"/>
<ellipse cx="46" cy="80" rx="11.2" ry="3.14" fill="#0b0d10"/>
<ellipse class="wl-lens" cx="46" cy="80" rx="8.4" ry="2.13" fill="#3a4350"/>
</g></g>`,
  css: `
svg .wl-beam,svg .wl-wall{opacity:0;transition:opacity .6s ease}
svg.is-on .wl-beam{opacity:1;animation:wl-br 4s ease-in-out infinite}svg.is-on .wl-wall{opacity:1}
svg .wl-lens{transition:fill .4s ease}svg.is-on .wl-lens{fill:#fff8e6;filter:drop-shadow(0 0 2px var(--mh-color,#ffc35a))}
@keyframes wl-br{0%,100%{opacity:1}50%{opacity:.82}}
@media (prefers-reduced-motion:reduce){svg *{animation:none!important}}`,
};

/* ---------- weather station sensors ----------
   Pressure, trend, wind speed, gusts, wind direction, Beaufort, UV, solar radiation, rain, rain rate,
   rain chance, lightning, distance to lightning, particulates and air quality. Original designs. */
const WS_DEFS = `${W_DEFS}
<linearGradient id="ID-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3a8"/><stop offset=".45" stop-color="#c99a45"/><stop offset="1" stop-color="#8a6326"/></linearGradient>
<radialGradient id="ID-face" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#eee6d2"/></radialGradient>
<linearGradient id="ID-steel" x1="0" x2="1"><stop offset="0" stop-color="#8f98a3"/><stop offset=".45" stop-color="#eef1f4"/><stop offset="1" stop-color="#7d8792"/></linearGradient>
<linearGradient id="ID-glass" x1="0" x2="1"><stop offset="0" stop-color="#e8f2fb" stop-opacity=".9"/><stop offset=".35" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#c7d9ea" stop-opacity=".85"/></linearGradient>
<linearGradient id="ID-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fbdf2"/><stop offset="1" stop-color="#2a74c4"/></linearGradient>
<linearGradient id="ID-bsc" x1="0" x2="1"><stop offset="0" stop-color="#4a8fdc"/><stop offset=".5" stop-color="#9aa5b2"/><stop offset="1" stop-color="#f2b33a"/></linearGradient>
<radialGradient id="ID-lv"><stop offset="0" style="stop-color:var(--lv)" stop-opacity=".55"/><stop offset="1" style="stop-color:var(--lv)" stop-opacity="0"/></radialGradient>`;
const wsSh = (rx) => `<ellipse cx="64" cy="121" rx="${rx}" ry="3.6" fill="url(#ID-sh)"/>`;
const wsPol = (cx, cy, r, a) => `${(cx + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`;
const wsTxt = (x, y, t, s, c = '#3a4350', w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
// badge, bottom right, coloured by --lv
const wsBadge = (inner) => `<g class="ws-badge"><circle cx="100" cy="102" r="18" fill="#7d8792"/><circle cx="100" cy="100" r="18" fill="#fff" stroke="#aab2bc"/><circle cx="100" cy="100" r="14.5" style="fill:var(--lv)"/><path d="M90 93a12 12 0 0 1 14-5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>${inner}</g>`;
const WS_LV = `svg{--lv:#8f98a3}svg.lv-1{--lv:#3fb860}svg.lv-2{--lv:#e8c22a}svg.lv-3{--lv:#f28c1e}svg.lv-4{--lv:#e0423a}svg.lv-5{--lv:#9b4dca}svg.lv-6{--lv:#7a1f2b}`;
const wsBand = (v, t) => { if (v === null) return []; let i = 0; while (i < t.length && v >= t[i]) i++; return ['lv-' + (i + 1)]; };
const wsSteps = (v, lo, hi, n, p) => (v === null ? [] : [p + Math.max(0, Math.min(n, Math.round((v - lo) / (hi - lo) * n)))]);
const wsRot = (p, n, a0, a1, origin) => `svg .${p}{transform-box:view-box;transform-origin:${origin};transition:transform 1s cubic-bezier(.3,1.3,.6,1)}` +
  Array.from({ length: n + 1 }, (_, i) => `svg.${p}${i} .${p}{transform:rotate(${(a0 + (a1 - a0) * i / n).toFixed(1)}deg)}`).join('');
const wsIcon = (name, body, css, classes) => ({ name, viewBox: '0 0 128 128', classes, body: `<defs>${WS_DEFS}</defs>${body}`, css: css + C_CSS });
const wsNum = eNum;
const wsTextState = (st) => String((st && st.state) || '').toLowerCase();

// ---- barometer: brass aneroid barometer, needle at the pressure (960–1050 hPa) ----
const wsHpa = (st) => { const v = wsNum(st); if (v === null) return null; const u = eUnit(st).toLowerCase(); return u === 'inhg' ? v * 33.8639 : u === 'mmhg' ? v * 1.33322 : u === 'kpa' ? v * 10 : u === 'pa' ? v / 100 : v; };
const BARO_ART = (badge) => `${wsSh(34)}
<path d="M58 6h12v8H58z" fill="url(#ID-brass)"/><circle cx="64" cy="8" r="5" fill="none" stroke="#a87c34" stroke-width="2.4"/>
<circle cx="64" cy="66" r="50" fill="#7a5a22"/><circle cx="64" cy="63" r="50" fill="url(#ID-brass)"/>
<circle cx="64" cy="63" r="42" fill="url(#ID-face)" stroke="#8a6326" stroke-width="1.5"/>
<path d="M${wsPol(64, 63, 34, -120)}A34 34 0 1 1 ${wsPol(64, 63, 34, 120)}" fill="none" stroke="url(#ID-bsc)" stroke-width="6"/>
${Array.from({ length: 19 }, (_, i) => -120 + i * 240 / 18).map((a, i) => `<path d="M${wsPol(64, 63, 30, a)}L${wsPol(64, 63, i % 3 ? 27.5 : 25.5, a)}" stroke="#4b5560" stroke-width="${i % 3 ? 1 : 1.8}"/>`).join('')}
<path d="M26 66q-3 5-3 7a3 3 0 0 0 6 0q0-2-3-7z" fill="#4a8fdc"/>
<circle cx="102" cy="70" r="4" fill="#f2b33a"/><path d="M102 62.5v2M102 75.5v2M94.5 70h2M107.5 70h2" stroke="#f2b33a" stroke-width="1.6" stroke-linecap="round"/>
${wsTxt(64, 90, 'hPa', 10)}
<g class="ws-bn"><g class="ws-jit"><path d="M64 28l3.2 35h-6.4z" fill="#2b3138"/><path d="M64 63l2.4 14h-4.8z" fill="#2b3138"/></g></g>
<circle cx="64" cy="63" r="5.5" fill="url(#ID-brass)" stroke="#8a6326" stroke-width=".8"/>
<path d="M30 40a40 40 0 0 1 22-17" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3" stroke-linecap="round"/>${badge || ''}`;
const BARO_CSS = wsRot('ws-bn', 18, -120, 120, '64px 63px') + `
svg .ws-jit{transform-box:view-box;transform-origin:64px 63px;animation:ws-jit 5s ease-in-out infinite}
@keyframes ws-jit{0%,100%{transform:rotate(-.8deg)}50%{transform:rotate(.8deg)}}`;
const wsBaroCls = (st) => wsSteps(wsHpa(st), 960, 1050, 18, 'ws-bn');
const BAROMETER = wsIcon('Barometer', BARO_ART(), BARO_CSS, wsBaroCls);
// pressure trend: rising, falling or steady, from text (rising, falling, steady, stiger, falder, ...) or a numeric change
const wsTrend = (st) => {
  const s = wsTextState(st), v = wsNum(st);
  if (v !== null) return v > 0.5 ? 'up' : v < -0.5 ? 'down' : 'flat';
  if (/(ris|stig|up|increas|øg|op)/.test(s)) return 'up';
  if (/(fall|fald|down|decreas|sink|ned)/.test(s)) return 'down';
  return s && s !== 'unknown' && s !== 'unavailable' ? 'flat' : null;
};
const PRESSURE_TREND = wsIcon('Pressure trend', BARO_ART(wsBadge(`<g class="ws-tr"><path class="ws-up" d="M100 90l8 9h-5v9h-6v-9h-5z" fill="#fff"/><path class="ws-dn" d="M100 110l8-9h-5v-9h-6v9h-5z" fill="#fff"/><path class="ws-fl" d="M89 97h14v-5l8 8-8 8v-5H89z" fill="#fff"/></g>`)),
  BARO_CSS + WS_LV + `svg .ws-up,svg .ws-dn,svg .ws-fl{display:none}svg.tr-up .ws-up,svg.tr-down .ws-dn,svg.tr-flat .ws-fl{display:inline}
svg.tr-up .ws-tr{animation:ws-bobu 1.8s ease-in-out infinite}svg.tr-down .ws-tr{animation:ws-bobd 1.8s ease-in-out infinite}
@keyframes ws-bobu{0%,100%{transform:translateY(1px)}50%{transform:translateY(-2px)}}@keyframes ws-bobd{0%,100%{transform:translateY(-1px)}50%{transform:translateY(2px)}}`,
  (st) => { const t = wsTrend(st); const h = wsHpa(st); return (h !== null && h > 900 ? wsBaroCls(st) : ['ws-bn9']).concat(t ? ['tr-' + t, t === 'up' ? 'lv-1' : t === 'down' ? 'lv-4' : 'lv-0'] : []); });

// ---- anemometer: three cups on a mast, spinning with the wind speed ----
const wsMs = (st) => { const v = wsNum(st); if (v === null) return null; const u = eUnit(st).toLowerCase().replace(/\s/g, ''); return u === 'km/h' ? v / 3.6 : u === 'mph' ? v * 0.44704 : u === 'kn' || u === 'kt' || u === 'knots' ? v * 0.514444 : u === 'ft/s' ? v * 0.3048 : v; };
const wsWindCls = (st) => { const v = wsMs(st); return v === null ? [] : [v < 0.5 ? 'wd0' : v < 3.4 ? 'wd1' : v < 8 ? 'wd2' : v < 13.9 ? 'wd3' : 'wd4']; };
const CUP = (a) => { const [x, y] = wsPol(64, 40, 36, a).split(' ').map(Number); return `<path d="M64 40L${x} ${y}" stroke="#7d8792" stroke-width="4"/><g transform="rotate(${a} ${x} ${y})"><circle cx="${x}" cy="${y}" r="13" fill="#e9edf1" stroke="#5c6672" stroke-width="1.6"/><path d="M${x - 13} ${y}a13 13 0 0 1 26 0z" fill="#3a4350"/><path d="M${x - 8} ${y + 5}a9 9 0 0 0 10 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`; };
const ANEMO_ART = (extra) => `${wsSh(26)}
${extra || ''}
<path d="M61 44h6l3 70h-12z" fill="url(#ID-steel)"/><path d="M52 112h24l4 8H48z" fill="#7d8792"/>
<g transform="translate(0 40) scale(1 .55) translate(0 -40)"><g class="ws-rot">${CUP(0)}${CUP(120)}${CUP(240)}</g></g>
<circle cx="64" cy="40" r="5" fill="url(#ID-steel)" stroke="#7d8792"/><path d="M60 30h8v8h-8z" fill="#3a4350"/>`;
const ANEMO_CSS = `svg .ws-rot{transform-box:view-box;transform-origin:64px 40px}
svg.wd1 .ws-rot{animation:c-spin 2.4s linear infinite}svg.wd2 .ws-rot{animation:c-spin 1.1s linear infinite}
svg.wd3 .ws-rot{animation:c-spin .55s linear infinite}svg.wd4 .ws-rot{animation:c-spin .3s linear infinite}
svg .ws-gust{opacity:0}svg:is(.wd2,.wd3,.wd4) .ws-gust{opacity:1}
svg .ws-gust path{stroke-dasharray:60 40;animation:w-wind 1.6s linear infinite}svg.wd3 .ws-gust path,svg.wd4 .ws-gust path{animation-duration:.8s}
svg .ws-gust .d1{animation-delay:-.5s}
@keyframes w-wind{to{stroke-dashoffset:-100}}`;
const ANEMOMETER = wsIcon('Anemometer', ANEMO_ART(), ANEMO_CSS, wsWindCls);
const WIND_GUST = wsIcon('Wind gust', ANEMO_ART(`<g class="ws-gust" fill="none" stroke="#9fb0c2" stroke-width="4" stroke-linecap="round"><path d="M4 76h38a8 8 0 1 0-8-8"/><path class="d1" d="M10 92h48a8 8 0 1 1-8 8"/><path d="M86 82h36"/></g>`),
  ANEMO_CSS + 'svg.wd0 .ws-gust,svg.wd1 .ws-gust{opacity:.35}', wsWindCls);

// ---- wind direction: compass rose with a vane arrow pointing to where the wind comes from ----
const WS_DIRS = ['n', 'nne', 'ne', 'ene', 'e', 'ese', 'se', 'sse', 's', 'ssw', 'sw', 'wsw', 'w', 'wnw', 'nw', 'nnw'];
const WS_DIRS_DA = { 'n': 0, 'nø': 2, 'ø': 4, 'sø': 6, 's': 8, 'sv': 10, 'v': 12, 'nv': 14 };
const wsDirCls = (st) => { const v = wsNum(st); let i; if (v !== null) i = Math.round((((v % 360) + 360) % 360) / 22.5) % 16; else { const s = wsTextState(st).replace(/[^a-zæøå]/g, ''); i = WS_DIRS.indexOf(s); if (i < 0 && s in WS_DIRS_DA) i = WS_DIRS_DA[s]; } return i === undefined || i < 0 ? [] : ['ws-dir' + i]; };
const WIND_DIRECTION = wsIcon('Wind direction', `${wsSh(36)}
<circle cx="64" cy="66" r="50" fill="#5c6672"/><circle cx="64" cy="63" r="50" fill="url(#ID-steel)"/>
<circle cx="64" cy="63" r="43" fill="url(#ID-face)" stroke="#9aa3ad"/>
${Array.from({ length: 16 }, (_, i) => i * 22.5).map((a, i) => `<path d="M${wsPol(64, 63, 40, a)}L${wsPol(64, 63, i % 4 ? 37 : 34, a)}" stroke="#7d8792" stroke-width="${i % 4 ? 1 : 2}"/>`).join('')}
<path d="M64 31l5 27-5 5-5-5zM64 95l-5-27 5-5 5 5zM32 63l27-5 5 5-5 5zM96 63l-27 5-5-5 5-5z" fill="#d6dbe1"/>
${wsTxt(64, 28, 'N', 9, '#d83a2e')}${wsTxt(64, 105, 'S', 8)}${wsTxt(101, 66, 'E', 8)}${wsTxt(27, 66, 'W', 8)}
<g class="ws-vane"><g class="ws-sway"><path d="M64 26l9 14h-6v40h-6V40h-6z" fill="#d83a2e" stroke="#9e2a20" stroke-width=".8"/><path d="M58 92l6-10 6 10-6-3z" fill="#4b5560"/><path d="M61 40v40" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/></g></g>
<circle cx="64" cy="63" r="5" fill="url(#ID-brass)" stroke="#8a6326" stroke-width=".8"/>
<path d="M28 42a40 40 0 0 1 22-18" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3" stroke-linecap="round"/>`,
  wsRot('ws-vane', 15, 0, 337.5, '64px 63px').replace(/ws-vane(\d+)/g, 'ws-dir$1').replace(/svg\.ws-dir(\d+) \.ws-vane/g, 'svg.ws-dir$1 .ws-vane') + `
svg .ws-sway{transform-box:view-box;transform-origin:64px 63px;animation:ws-sway 3s ease-in-out infinite}
@keyframes ws-sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}`, wsDirCls);

// ---- windsock: Beaufort 0–12, the sock lifts and flutters with the force ----
const wsBft = (st) => { const v = wsNum(st); return v === null ? [] : ['bf' + Math.max(0, Math.min(6, Math.round(v / 2)))].concat(v >= 8 ? ['bf-storm'] : []); };
const WINDSOCK = wsIcon('Windsock', `${wsSh(20)}
<path d="M30 16h6v104h-6z" fill="url(#ID-steel)"/><circle cx="33" cy="15" r="4" fill="#d83a2e"/>
<g class="ws-sock"><g class="ws-flut">
<path d="M37 26l70 10v16l-70 10z" fill="#fff" stroke="#c4cbd3"/>
<path d="M37 26l14 2v32l-14 2zM65 30l14 2v24l-14 2zM93 34l14 2v16l-14 2z" fill="#f28c1e"/>
<ellipse cx="37" cy="44" rx="4" ry="18" fill="#d6dbe1" stroke="#9aa3ad"/>
<path d="M44 31l56 8" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/></g></g>`,
  WS_LV + `svg .ws-sock{transform-box:view-box;transform-origin:37px 44px;transition:transform 1s ease}
${[78, 62, 46, 30, 16, 6, 0].map((a, i) => `svg.bf${i} .ws-sock{transform:rotate(${a}deg) scaleX(${(0.55 + i * 0.075).toFixed(2)})}`).join('')}
svg .ws-flut{transform-box:view-box;transform-origin:37px 44px}
svg:is(.bf1,.bf2) .ws-flut{animation:ws-flut 2.6s ease-in-out infinite}svg:is(.bf3,.bf4) .ws-flut{animation:ws-flut 1.3s ease-in-out infinite}
svg:is(.bf5,.bf6) .ws-flut{animation:ws-flut .6s ease-in-out infinite}
svg .ws-hide{display:none}
@keyframes ws-flut{0%,100%{transform:rotate(-2.5deg) skewY(-1deg)}50%{transform:rotate(2.5deg) skewY(1.5deg)}}`, wsBft);

// ---- UV index: sun with a UV badge in the WHO colours (low, moderate, high, very high, extreme) ----
const UV_INDEX = wsIcon('UV index', `${wsSh(30)}
<g class="ws-sun">${wSun(56, 54, 26)}</g>
${wsBadge(wsTxt(100, 104.5, 'UV', 12, '#fff', 800))}`,
  WS_LV + `svg .w-rays{animation:c-spin 24s linear infinite}svg.lv-0 .ws-sun{filter:grayscale(1);opacity:.5}svg.lv-0 .w-rays{animation:none}
svg:is(.lv-4,.lv-5) .w-rays{animation-duration:8s}svg:is(.lv-3,.lv-4,.lv-5) .ws-badge{animation:c-breathe 1.6s ease-in-out infinite}`,
  (st) => { const v = wsNum(st); return v === null ? [] : v < 0.5 ? ['lv-0'] : wsBand(v, [3, 6, 8, 11]); });

// ---- solar radiation: a glass-domed pyranometer under the sun, its rays brighten with W/m² ----
const SOLAR_RADIATION = wsIcon('Solar radiation', `${wsSh(32)}
<g class="ws-sun">${wSun(96, 30, 15)}</g>
<g class="ws-beam" stroke="#ffd24a" stroke-width="3.5" stroke-linecap="round"><path class="d0" d="M84 44L70 64"/><path class="d1" d="M90 50L80 70"/><path class="d2" d="M78 38L60 60"/></g>
<rect x="30" y="98" width="68" height="14" rx="4" fill="url(#ID-steel)" stroke="#7d8792"/>
<rect x="36" y="88" width="56" height="12" rx="3" fill="#e9edf1" stroke="#9aa3ad"/>
<path d="M42 88a22 22 0 0 1 44 0z" fill="#2b3138"/><path d="M40 88a24 24 0 0 1 48 0z" fill="url(#ID-glass)" stroke="#9aa3ad"/>
<path d="M46 80a18 18 0 0 1 14-12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
<circle class="ws-cell" cx="64" cy="86" r="6" fill="#3a4350"/>`,
  `svg .w-rays{animation:c-spin 24s linear infinite}svg.sr0 .ws-sun{filter:grayscale(1);opacity:.45}svg.sr0 .w-rays{animation:none}
svg .ws-beam{opacity:0}svg.sr1 .ws-beam{opacity:.35}svg.sr2 .ws-beam{opacity:.7}svg.sr3 .ws-beam{opacity:1}
svg:is(.sr1,.sr2,.sr3) .ws-beam path{stroke-dasharray:8 10;animation:ws-beam 1.2s linear infinite}
svg .ws-cell{transition:fill .6s}svg.sr1 .ws-cell{fill:#7a6a3a}svg.sr2 .ws-cell{fill:#d9a52a}svg.sr3 .ws-cell{fill:#ffd24a}
@keyframes ws-beam{to{stroke-dashoffset:-18}}`,
  (st) => { const v = wsNum(st); return v === null ? [] : [v < 1 ? 'sr0' : v < 150 ? 'sr1' : v < 500 ? 'sr2' : 'sr3']; });

// ---- rain gauge: funnel and glass tube that fills with the amount of rain (0–20 mm) ----
const wsMm = (st) => { const v = wsNum(st); if (v === null) return null; const u = eUnit(st).toLowerCase(); return u === 'in' ? v * 25.4 : u === 'cm' ? v * 10 : v; };
const RAIN_GAUGE = wsIcon('Rain gauge', `${wsSh(26)}
<g class="ws-in">${wDrops([56, 72], 2)}</g>
<path d="M34 28h60l-18 22H52z" fill="url(#ID-steel)" stroke="#7d8792"/><ellipse cx="64" cy="28" rx="30" ry="5" fill="#d6dbe1" stroke="#7d8792"/>
<rect x="46" y="48" width="36" height="66" rx="6" fill="#dfe8f1" stroke="#9aa3ad"/>
<clipPath id="ID-rg"><rect x="48" y="50" width="32" height="62" rx="5"/></clipPath>
<g clip-path="url(#ID-rg)"><g class="ws-lvl"><rect x="46" y="50" width="36" height="70" fill="url(#ID-water)"/><path class="ws-wave" d="M30 50q6-3 12 0t12 0t12 0t12 0t12 0t12 0v4H30z" fill="#a9d4f7"/></g></g>
${[60, 72, 84, 96].map((y, i) => `<path d="M48 ${y}h${i % 2 ? 6 : 10}" stroke="#4b5560" stroke-width="1.4"/>`).join('')}
<rect x="46" y="48" width="36" height="66" rx="6" fill="url(#ID-glass)" opacity=".55"/>
<path d="M52 56v50" stroke="#fff" stroke-opacity=".8" stroke-width="2.6" stroke-linecap="round"/>
<path d="M42 112h44l3 8H39z" fill="#7d8792"/>`,
  `svg .ws-lvl{transform:translateY(62px);transition:transform 1s ease}
${Array.from({ length: 11 }, (_, i) => `svg.rg${i} .ws-lvl{transform:translateY(${(62 - i * 5.4).toFixed(1)}px)}`).join('')}
svg .ws-wave{animation:ws-wave 2.4s linear infinite}svg .ws-in{opacity:0}svg.rg-act .ws-in{opacity:1}
svg .w-drop{animation:ws-drip 1.4s linear infinite}svg .d1{animation-delay:-.7s}
@keyframes ws-wave{to{transform:translateX(-24px)}}
@keyframes ws-drip{0%{transform:translateY(-4px);opacity:0}20%,70%{opacity:1}100%{transform:translateY(22px);opacity:0}}`,
  (st) => { const v = wsMm(st); if (v === null) return []; const i = v <= 0 ? 0 : Math.max(1, Math.min(10, Math.round(v / 2))); return ['rg' + i].concat(v > 0 ? ['rg-act'] : []); });

// ---- rain rate: cloud with rain that falls faster and denser with mm/h ----
const RAIN_RATE = wsIcon('Rain rate', `${wsSh(38)}
<g class="ws-r1">${wDrops([44, 84], 80)}</g><g class="ws-r2">${wDrops([64], 86)}</g><g class="ws-r3">${wDrops([34, 54, 74, 94], 84, 'w-drop w-fast')}</g>
<g class="ws-cl">${wCloud(14, 14, 1.02, 'cg')}</g>`,
  WX_CSS.replace(C_CSS, '') + `svg .ws-r1,svg .ws-r2,svg .ws-r3{display:none}svg:is(.rr1,.rr2,.rr3) .ws-r1{display:inline}svg:is(.rr2,.rr3) .ws-r2{display:inline}svg.rr3 .ws-r3{display:inline}
svg.rr1 .w-drop{animation-duration:2s}svg.rr3 .ws-cl{filter:brightness(.75)}svg.rr0 .ws-cl{opacity:.7}svg .ws-hide{display:none}`,
  (st) => { const v = wsMm(st); return v === null ? [] : [v <= 0 ? 'rr0' : v < 2.5 ? 'rr1' : v < 8 ? 'rr2' : 'rr3']; });

// ---- rain chance: an umbrella that opens as the chance of rain rises, with rain on it above 60 % ----
const RAIN_CHANCE = wsIcon('Chance of rain', `${wsSh(30)}
<g class="ws-rain">${wDrops([36, 92], 6)}${wDrops([64], 0)}</g>
<g class="ws-umb">
<path d="M64 26v70a9 9 0 0 1-18 0" fill="none" stroke="#4b5560" stroke-width="4.5" stroke-linecap="round"/>
<g class="ws-canopy"><path d="M18 62a46 40 0 0 1 92 0q-7.7-7-15.3 0q-7.7-7-15.3 0q-7.7-7-15.4 0q-7.7-7-15.3 0q-7.7-7-15.4 0q-7.6-7-15.3 0z" fill="#3b7fd0"/>
<path d="M33.3 62Q36 36 64 22Q46 38 48.6 62M79.4 62Q82 38 64 22Q92 36 94.7 62" fill="#2a63a8"/>
<path d="M30 46a40 34 0 0 1 22-18" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>
<circle cx="64" cy="22" r="3" fill="#4b5560"/></g>
${wsBadge('<text class="ws-pct" x="100" y="104" text-anchor="middle" font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="800" font-size="11" fill="#fff">%</text>')}`,
  WX_CSS.replace(C_CSS, '') + `svg{--lv:#8f98a3}svg.rc1{--lv:#9fc3e6}svg.rc2{--lv:#4a8fdc}svg.rc3{--lv:#2a63a8}
svg .ws-canopy{transform-box:view-box;transform-origin:64px 24px;transition:transform 1s ease}
svg.rc0 .ws-canopy{transform:scaleX(.28) scaleY(1.15)}svg.rc1 .ws-canopy{transform:scaleX(.6)}svg.rc2 .ws-canopy,svg.rc3 .ws-canopy{transform:none}
svg .ws-rain{display:none}svg.rc3 .ws-rain{display:inline}`,
  (st) => { const v = wsNum(st); return v === null ? [] : [v < 15 ? 'rc0' : v < 40 ? 'rc1' : v < 65 ? 'rc2' : 'rc3']; });

// ---- lightning: a storm cloud; the bolt flashes while strikes are counted (or one was seen in the last hour) ----
const wsLightCls = (st) => {
  if (!st || st.state === 'unknown' || st.state === 'unavailable') return ['lt0'];
  const v = wsNum(st); if (v !== null) return [v > 0 ? 'lt1' : 'lt0'];
  const t = Date.parse(st.state); return [isFinite(t) && Date.now() - t < 3600e3 ? 'lt1' : 'lt0'];
};
const LIGHTNING = wsIcon('Lightning', `${wsSh(36)}
<g class="ws-bolt">${wBolt(60, 70)}</g>${wCloud(14, 16, 1.02, 'cd')}`,
  WX_CSS.replace(C_CSS, '') + `svg.lt0 .ws-bolt{filter:grayscale(1);opacity:.45}svg.lt0 .w-bolt{animation:none}`, wsLightCls);
// distance to lightning: a house with rings and a bolt; red when close (< 10 km), amber (< 25 km), green further away
const wsKm = (st) => { const v = wsNum(st); if (v === null) return null; const u = eUnit(st).toLowerCase(); return u === 'mi' ? v * 1.609 : u === 'm' ? v / 1000 : v; };
const LIGHTNING_DISTANCE = wsIcon('Lightning distance', `${wsSh(40)}
<g class="ws-ring" fill="none" style="stroke:var(--lv)" stroke-width="3" clip-path="url(#ID-ldc)"><clipPath id="ID-ldc"><rect x="0" y="0" width="128" height="119"/></clipPath><circle class="d0" cx="44" cy="96" r="30"/><circle class="d1" cx="44" cy="96" r="38"/><circle class="d2" cx="44" cy="96" r="46"/></g>
<path d="M20 94l24-20 24 20v24H20z" fill="#eef1f4" stroke="#7d8792" stroke-width="1.2"/><path d="M14 97l30-26 30 26" fill="none" stroke="#3a4350" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="38" y="102" width="12" height="16" fill="#7d4a3a"/><rect x="25" y="98" width="9" height="8" fill="#ffd77a" stroke="#7d8792"/>
<g class="ws-far" transform="translate(40 -14) scale(.9)">${wBolt(60, 24)}</g>${wCloud(48, -6, .78, 'cd')}`,
  WS_LV + WX_CSS.replace(C_CSS, '') + `svg .ws-ring circle{opacity:0}svg:is(.lv-1,.lv-2,.lv-4) .ws-ring .d0{opacity:.85}svg:is(.lv-1,.lv-2,.lv-4) .ws-ring .d1{opacity:.55}svg:is(.lv-1,.lv-2,.lv-4) .ws-ring .d2{opacity:.3}
svg:is(.lv-1,.lv-2,.lv-4) .ws-ring circle{animation:ws-ring 2.4s ease-out infinite}svg .ws-ring .d1{animation-delay:.6s}svg .ws-ring .d2{animation-delay:1.2s}
svg.lv-0 .ws-far{filter:grayscale(1);opacity:.45}svg.lv-0 .w-bolt{animation:none}
@keyframes ws-ring{0%{opacity:0}20%{opacity:.9}100%{opacity:0}}`,
  (st) => { const v = wsKm(st); return v === null ? ['lv-0'] : v < 10 ? ['lv-4'] : v < 25 ? ['lv-2'] : ['lv-1']; });

// ---- particulates: dust specks in the air inside a lens, coloured by µg/m³ (WHO bands, PM10 or PM2.5) ----
const wsPm = (st) => { const v = wsNum(st); if (v === null) return []; const pm10 = /pm_?10|pm10/.test(((st.attributes || {}).device_class || '') + ' ' + (st.entity_id || '')); return wsBand(v, pm10 ? [20, 45, 100, 150] : [10, 25, 50, 75]); };
const PARTICULATE = wsIcon('Particulate matter', `${wsSh(34)}
<circle cx="64" cy="58" r="52" fill="url(#ID-lv)"/>
<circle cx="64" cy="60" r="40" fill="#5c6672"/><circle cx="64" cy="58" r="40" fill="url(#ID-steel)"/>
<circle cx="64" cy="58" r="33" fill="#f4f7fa" stroke="#9aa3ad"/>
<clipPath id="ID-pm"><circle cx="64" cy="58" r="32"/></clipPath>
<g clip-path="url(#ID-pm)"><g class="ws-dust" style="fill:var(--lv)">${[[48, 44, 4], [72, 40, 2.6], [84, 58, 3.4], [58, 64, 2.2], [44, 72, 3], [70, 76, 4.2], [62, 48, 1.8], [80, 74, 2], [52, 56, 2.6], [36, 56, 1.8]].map(([x, y, r], i) => `<circle class="d${i % 3}" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g></g>
<path d="M40 40a30 30 0 0 1 18-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<path d="M90 86l18 18" stroke="#4b5560" stroke-width="9" stroke-linecap="round"/><path d="M90 86l18 18" stroke="#7d8792" stroke-width="4" stroke-linecap="round"/>`,
  WS_LV + `svg .ws-dust circle{animation:ws-float 5s ease-in-out infinite}svg .ws-dust .d1{animation-duration:6.5s;animation-delay:-2s}svg .ws-dust .d2{animation-duration:4.2s;animation-delay:-1s}
svg.lv-1 .ws-dust circle{opacity:.55}
@keyframes ws-float{0%,100%{transform:translate(0,0)}33%{transform:translate(3px,-4px)}66%{transform:translate(-3px,2px)}}`, wsPm);

// ---- air quality: a leaf on a round index badge; US AQI bands for device class aqi, otherwise a 1–6 level ----
const wsAqi = (st) => {
  const v = wsNum(st); if (v === null) return [];
  const dc = (st.attributes || {}).device_class;
  if (dc !== 'aqi' && v <= 6 && Number.isInteger(v)) return ['lv-' + [1, 1, 1, 2, 3, 4, 5][v]];
  if (/caqi/.test(st.entity_id || '')) return wsBand(v, [25, 50, 75, 100]);
  return wsBand(v, [51, 101, 151, 201, 301]);
};
const AIR_QUALITY = wsIcon('Air quality', `${wsSh(36)}
<circle cx="64" cy="60" r="54" fill="url(#ID-lv)"/>
<circle cx="64" cy="63" r="44" fill="#5c6672"/><circle cx="64" cy="60" r="44" fill="url(#ID-steel)"/>
<circle cx="64" cy="60" r="37" style="fill:var(--lv)" class="ws-aq"/>
<path d="M44 42a28 28 0 0 1 18-10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
<g class="ws-leaf"><path d="M44 82C40 56 58 36 88 36c2 30-16 50-44 46z" fill="#fff" fill-opacity=".92"/>
<path d="M44 82Q60 62 80 46" fill="none" style="stroke:var(--lv)" stroke-width="3" stroke-linecap="round"/>
<path d="M56 68l-2-10M64 60l-1-10M70 66l10 1M62 72l10 2" style="stroke:var(--lv)" stroke-width="2" stroke-linecap="round"/></g>`,
  WS_LV + `svg .ws-aq{transition:fill .6s}
svg .ws-leaf{transform-box:view-box;transform-origin:44px 82px;animation:ws-leaf 4s ease-in-out infinite}
svg:is(.lv-4,.lv-5,.lv-6) .ws-leaf{animation:ws-wilt 4s ease-in-out infinite}
@keyframes ws-leaf{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
@keyframes ws-wilt{0%,100%{transform:rotate(8deg)}50%{transform:rotate(12deg)}}
@keyframes w-wind{to{stroke-dashoffset:-80}}`, wsAqi);


// ---- humidity: a glass drop that fills with the relative humidity; dry air shows an amber rim, humid air beads with condensation ----
const HUMIDITY = wsIcon('Humidity', `${wsSh(26)}
<clipPath id="ID-hd"><path d="M64 14C52 34 30 56 30 80a34 34 0 0 0 68 0c0-24-22-46-34-66z"/></clipPath>
<path d="M64 16C52 36 30 58 30 82a34 34 0 0 0 68 0c0-24-22-46-34-66z" fill="#5c6672" opacity=".35"/>
<path d="M64 14C52 34 30 56 30 80a34 34 0 0 0 68 0c0-24-22-46-34-66z" fill="#eef4fa"/>
<g clip-path="url(#ID-hd)"><g class="ws-hlv"><rect x="20" y="0" width="90" height="130" fill="url(#ID-water)"/><path class="ws-wave" d="M6 0q6-3 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0v5H6z" fill="#a9d4f7"/>
<g class="ws-bub" fill="#fff" fill-opacity=".7"><circle class="d0" cx="52" cy="40" r="2.6"/><circle class="d1" cx="72" cy="52" r="2"/><circle class="d2" cx="62" cy="64" r="1.6"/></g></g></g>
<path class="ws-rim" d="M64 14C52 34 30 56 30 80a34 34 0 0 0 68 0c0-24-22-46-34-66z" fill="none" stroke="#7d8792" stroke-width="2"/>
<path d="M46 66c-4 8-5 14-4 22" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
${wsTxt(64, 92, '%', 20, '#fff', 800).replace('<text', '<text class="ws-pc"')}
<g class="ws-cond" fill="#7fbdf2"><path d="M104 40q-4 6-4 9a4 4 0 0 0 8 0q0-3-4-9z"/><path class="d1" d="M22 50q-3 5-3 7a3 3 0 0 0 6 0q0-2-3-7z"/><path class="d2" d="M108 70q-2.5 4-2.5 6a2.5 2.5 0 0 0 5 0q0-2-2.5-6z"/></g>`,
  `svg .ws-hlv{transform:translateY(116px);transition:transform 1s ease}
${Array.from({ length: 11 }, (_, i) => `svg.hm${i} .ws-hlv{transform:translateY(${(116 - i * 9.6).toFixed(1)}px)}`).join('')}
svg .ws-wave{animation:ws-wave 2.6s linear infinite}
svg .ws-bub circle{animation:ws-bub 3s ease-in infinite}svg .ws-bub .d1{animation-delay:-1s}svg .ws-bub .d2{animation-delay:-2s}
svg .ws-pc{opacity:.9}svg:is(.hm0,.hm1,.hm2,.hm3) .ws-pc{fill:#4b5560}
svg.hm-dry .ws-rim{stroke:#e0a030;stroke-width:3}
svg .ws-cond{display:none}svg.hm-wet .ws-cond{display:inline}svg.hm-wet .ws-cond path{animation:ws-bead 3s ease-in infinite}
@keyframes ws-wave{to{transform:translateX(-24px)}}
@keyframes ws-bub{0%{transform:translateY(30px);opacity:0}20%{opacity:1}100%{transform:translateY(-6px);opacity:0}}
@keyframes ws-bead{0%,40%{transform:translateY(0);opacity:1}100%{transform:translateY(14px);opacity:0}}`,
  (st) => { const v = wsNum(st); if (v === null) return []; const p = Math.max(0, Math.min(100, v)); return ['hm' + Math.round(p / 10)].concat(p < 30 ? ['hm-dry'] : p > 70 ? ['hm-wet'] : []); });

// ---- visibility: binoculars looking at distant hills that fade into fog when the visibility drops (km, mi or m) ----
const VISIBILITY = wsIcon('Visibility', `${wsSh(34)}
<clipPath id="ID-vv"><rect x="8" y="10" width="112" height="72" rx="14"/></clipPath>
<g clip-path="url(#ID-vv)"><rect x="8" y="10" width="112" height="72" fill="#cfe6f7"/>
<path d="M8 62q20-22 40-10t40-14t32 8v40H8z" fill="#8fb5d0"/><path d="M8 72q26-16 52-6t60-8v24H8z" fill="#5f8fae"/>
<g class="ws-vsun">${wSun(96, 28, 8)}</g>
<g class="ws-fogv" fill="#eef1f4"><rect class="d0" x="-20" y="10" width="170" height="72"/><g class="ws-fogb" fill="#fff"><rect class="d1" x="0" y="40" width="70" height="8" rx="4"/><rect class="d2" x="50" y="56" width="80" height="8" rx="4"/></g></g></g>
<rect x="8" y="10" width="112" height="72" rx="14" fill="none" stroke="#9aa3ad" stroke-width="2"/>
<g transform="translate(0 6)"><rect x="30" y="76" width="26" height="34" rx="9" fill="#2b3138"/><rect x="72" y="76" width="26" height="34" rx="9" fill="#2b3138"/>
<rect x="52" y="82" width="24" height="14" rx="4" fill="#4b5560"/><circle cx="43" cy="110" r="11" fill="#3a4350" stroke="#c99a45" stroke-width="2.5"/><circle cx="85" cy="110" r="11" fill="#3a4350" stroke="#c99a45" stroke-width="2.5"/>
<circle cx="43" cy="110" r="6.5" fill="#6fa8dc"/><circle cx="85" cy="110" r="6.5" fill="#6fa8dc"/><path d="M39 106a5 5 0 0 1 5-2M81 106a5 5 0 0 1 5-2" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`,
  `svg .ws-fogv{opacity:0;transition:opacity 1s}svg.vis0 .ws-fogv{opacity:.92}svg.vis1 .ws-fogv{opacity:.66}svg.vis2 .ws-fogv{opacity:.33}
svg .ws-vsun{opacity:1}svg:is(.vis0,.vis1) .ws-vsun{opacity:0}svg .w-rays{animation:c-spin 24s linear infinite}
svg .ws-fogb rect{animation:w-drift 6s ease-in-out infinite}svg .ws-fogb .d2{animation-duration:8s}
@keyframes w-drift{0%,100%{transform:translateX(-5px)}50%{transform:translateX(5px)}}`,
  (st) => { const v = wsNum(st); if (v === null) return []; const u = eUnit(st).toLowerCase(); const km = u === 'mi' ? v * 1.609 : u === 'm' ? v / 1000 : v; return [km < 1 ? 'vis0' : km < 4 ? 'vis1' : km < 10 ? 'vis2' : 'vis3']; });
const WS_ICONS = {
  'barometer': BAROMETER, 'pressure-trend': PRESSURE_TREND, 'anemometer': ANEMOMETER, 'wind-gust': WIND_GUST,
  'wind-direction': WIND_DIRECTION, 'windsock': WINDSOCK, 'uv-index': UV_INDEX, 'solar-radiation': SOLAR_RADIATION,
  'rain-gauge': RAIN_GAUGE, 'rain-rate': RAIN_RATE, 'rain-chance': RAIN_CHANCE, 'lightning': LIGHTNING,
  'lightning-distance': LIGHTNING_DISTANCE, 'particulate': PARTICULATE, 'air-quality': AIR_QUALITY, 'humidity': HUMIDITY, 'visibility': VISIBILITY,
};

const ICONS = { 'candle': CANDLE, 'lux-sensor': LUX, 'alarm-clock': ALARM, 'sunrise': SUNRISE, 'morning-coffee': COFFEE, 'power-price': PRICE_NOW, 'power-price-min': PRICE_MIN, 'power-price-max': PRICE_MAX, 'security': SECURITY, 'attention': ATTENTION, 'solar-power': SOL_EFFEKT, 'solar-energy': SOL_ENERGI, 'power': EFFEKT, 'voltage': SPAENDING, 'load': BELASTNING, 'current': STROM, 'frequency': FREKVENS, 'grid': ELNET, 'grid-import': ELNET_IND, 'grid-export': ELNET_UD, 'consumption': FORBRUG, 'consumption-energy': FORBRUG_ENERGI, 'battery-power': BATTERI_EFFEKT, 'battery-charge': BATTERI_IND, 'battery-discharge': BATTERI_UD, 'battery-cycles': BATTERI_CYKLUS, 'battery-capacity': BATTERI_KAPACITET, 'money-in': KRONER_IND, 'money-out': KRONER_UD, 'inverter': INVERTER, 'cloud-cover': SKYDAEKKE, 'energy': ENERGI, 'doorbell': DOERKLOKKE, 'co-alarm': CO_ALARM, 'alarm-light': ALARMLYS, 'gateway': GATEWAY, 'signal': SIGNAL, 'restart': GENSTART, 'tamper': SABOTAGE, 'christmas-wreath': WREATH, 'string-lights': STRING_LIGHTS, 'ev-battery': EV_BATTERY, 'ev-charger': EV_CHARGER, 'price-tag': PRICE_TAG, 'schedule': SCHEDULE, 'schedule-cancel': SCHEDULE_CANCEL, 'start-button': START_BUTTON, 'stop-button': STOP_BUTTON, 'room-living': ROOM_LIVING, 'room-kitchen': ROOM_KITCHEN, 'room-bedroom': ROOM_BEDROOM, 'room-kids': ROOM_KIDS, 'room-guest': ROOM_GUEST, 'room-office': ROOM_OFFICE, 'room-office-alt': ROOM_OFFICE_ALT, 'room-bathroom': ROOM_BATHROOM, 'room-toilet': ROOM_TOILET, 'room-hallway': ROOM_HALLWAY, 'room-utility': ROOM_UTILITY, 'room-pantry': ROOM_PANTRY, 'room-closet': ROOM_CLOSET, 'room-attic': ROOM_ATTIC, 'room-shed': ROOM_SHED, 'room-garden': ROOM_GARDEN, 'room-driveway': ROOM_DRIVEWAY, 'weather': { ...WEATHER, stateless: true }, ...WX_ICONS, ...WS_ICONS, 'wall-spot': WALL_SPOT, 'wall-spots': WALL_SPOTS };
const ON_STATES = new Set(['on', 'open', 'opening', 'playing', 'home', 'heat', 'active', 'unlocked', 'cleaning']);

// sets the artwork's state classes; plays the icon's turn-off animation when is-on goes away
function setArt(svg, icon, st) {
  const next = icon.classes(st, svg.__ambOpts), prev = svg.__hjCls || [];
  if (svg.__hjCls && next.join(' ') === prev.join(' ')) return;
  const wasOn = prev.includes('is-on'), on = next.includes('is-on');
  for (const c of prev) svg.classList.remove(c);
  for (const c of next) svg.classList.add(c);
  if (icon.offAnim) {
    svg.classList.remove(icon.offAnim);
    if (svg.__hjCls && wasOn && !on) { void svg.getBoundingClientRect(); svg.classList.add(icon.offAnim); }
  }
  if (st && on && st.attributes && st.attributes.rgb_color && !svg.__hjFixedColor) svg.style.setProperty('--mh-color', `rgb(${st.attributes.rgb_color.join(',')})`);
  else if (!svg.__hjFixedColor) svg.style.removeProperty('--mh-color');
  svg.__hjCls = next;
}

/* =====================================================================================
   CARD + ICON SET
   - custom:ambient-icon-card  animated icon card (layouts: tile, big, bare)
   - ambient:<name>            icon set for entity icons, animated on dashboards
   ===================================================================================== */
const VERSION = '2.10.0';
// Newest version wins. The file can be loaded twice (dashboard resource plus `frontend: extra_module_url`),
// and one copy can be an older one from the browser cache. The newest copy takes over; older or equal ones step aside.
const cmpVer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };
// Options from the file's own URL, such as `/hacsfiles/Ambient-Icons/ambient-icons.js?weather-cards=off`. Every copy
// adds its options to one shared object, so an option given on any loaded copy counts.
const AMB_OPTS = window.__ambientIconsOpts = window.__ambientIconsOpts || {};
try { for (const [k, v] of new URL(import.meta.url).searchParams) if (k !== 'v' && k !== 'hacstag') AMB_OPTS[k] = v; } catch (e) { /* no URL */ }
const ambOff = (k) => /^(off|false|no|0|none)$/i.test(String(AMB_OPTS[k] || ''));
const AMB_PREV = window.__ambientIcons;
const AMB_LEAD = !AMB_PREV || cmpVer(VERSION, AMB_PREV.version) > 0;
// Define a custom element, or move an older copy's element onto this version's code.
const adopt = (tag, Cls) => {
  const Old = customElements.get(tag);
  if (!Old) { customElements.define(tag, Cls); return; }
  if (Old === Cls || !AMB_LEAD) return;
  for (const k of Object.getOwnPropertyNames(Cls.prototype)) if (k !== 'constructor') Object.defineProperty(Old.prototype, k, Object.getOwnPropertyDescriptor(Cls.prototype, k));
  for (const k of Object.getOwnPropertyNames(Cls)) if (!['length', 'name', 'prototype'].includes(k)) Object.defineProperty(Old, k, Object.getOwnPropertyDescriptor(Cls, k));
};
// Static 24x24 silhouettes for the icon set (entity icons cannot animate in HA).
const KEYWORDS = {"candle": ["candle", "light", "flame"], "wall-spot": ["wall lamp", "spot", "reading light", "bedside", "sconce"], "wall-spots": ["wall lamps", "spots", "group", "bedside", "sconce"], "lux-sensor": ["lux", "illuminance", "sensor"], "alarm-clock": ["alarm", "clock", "wake"], "sunrise": ["sunrise", "morning", "sun"], "morning-coffee": ["coffee", "morning", "mug"], "power-price": ["price", "electricity", "tariff"], "power-price-min": ["price", "min", "cheap"], "power-price-max": ["price", "max", "expensive"], "security": ["alarm", "security", "shield"], "attention": ["warning", "attention", "alert"], "solar-power": ["solar", "pv", "power"], "solar-energy": ["solar", "pv", "kwh"], "power": ["power", "watt"], "voltage": ["voltage", "volt"], "load": ["load", "percent"], "current": ["current", "ampere"], "frequency": ["frequency", "hz"], "grid": ["grid", "power"], "grid-import": ["grid", "import", "kwh"], "grid-export": ["grid", "export", "kwh"], "consumption": ["load", "consumption", "house"], "consumption-energy": ["load", "consumption", "kwh"], "battery-power": ["battery", "power"], "battery-charge": ["battery", "charge", "kwh"], "battery-discharge": ["battery", "discharge", "kwh"], "battery-cycles": ["battery", "cycles"], "battery-capacity": ["battery", "capacity", "ah"], "money-in": ["money", "income"], "money-out": ["money", "cost"], "inverter": ["inverter", "mode"], "cloud-cover": ["cloud", "sky", "weather"], "energy": ["energy", "kwh", "meter"], "doorbell": ["doorbell", "door"], "co-alarm": ["co", "carbon monoxide", "alarm"], "alarm-light": ["beacon", "siren", "light"], "gateway": ["gateway", "hub", "connectivity"], "signal": ["signal", "rssi", "dbm"], "restart": ["restart", "power cycle"], "tamper": ["tamper", "sabotage"], "christmas-wreath": ["christmas", "wreath", "xmas", "lights"], "ev-battery": ["ev", "car", "battery", "soc", "charging", "electric vehicle"], "string-lights": ["christmas", "string lights", "fairy lights", "xmas", "house"], "ev-charger": ["ev", "charger", "wallbox", "charge point", "charging"], "price-tag": ["price", "cost", "tag", "coins", "charge session"], "schedule": ["schedule", "timer", "clock", "delayed start"], "schedule-cancel": ["schedule", "cancel", "timer", "clock"], "start-button": ["start", "button", "charge", "go"], "stop-button": ["stop", "button", "halt"], "candle-off": ["candle", "off"]};
const STATIC = {
  'candle': 'M12 1.6c.9 1.7 2.7 3 2.7 5.1A2.7 2.7 0 0 1 12 9.4a2.7 2.7 0 0 1-2.7-2.7c0-2 1.8-3.3 2.7-5.1M11.55 9.6h.9V11h-.9zM8.2 11.2c0-.3 1.7-.6 3.8-.6s3.8.3 3.8.6V19H8.2zM4.5 19.6h15c0 1.6-3.4 2.8-7.5 2.8s-7.5-1.2-7.5-2.8z',
  'lux-sensor': 'M12 1.4a.8.8 0 0 1 .8.8v.9a.8.8 0 0 1-1.6 0v-.9a.8.8 0 0 1 .8-.8zM12 4.4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM7.4 4.5l.7.7a.8.8 0 0 1-1.1 1.1l-.7-.7a.8.8 0 0 1 1.1-1.1zM16.6 4.5a.8.8 0 0 1 1.1 1.1l-.7.7a.8.8 0 0 1-1.1-1.1zM7 10.6h10a3 3 0 0 1 3 3v5.4a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5.4a3 3 0 0 1 3-3zm5 2.4a3 3 0 1 0 0 6a3 3 0 1 0 0-6z',
  'alarm-clock': 'M5.5 2.8a3 3 0 0 0-2.7 4.4l4.4-3.7A3 3 0 0 0 5.5 2.8zM18.5 2.8a3 3 0 0 0-1.7.7l4.4 3.7a3 3 0 0 0-2.7-4.4zM12 4.5a8.2 8.2 0 1 0 0 16.4a8.2 8.2 0 1 0 0-16.4zm-.9 3.3h1.8v5.2h-1.8zM5.3 19.6l1.2 1-1.8 2-1.2-1zM18.7 19.6l1.8 2-1.2 1-1.8-2z',
  'sunrise': 'M12 9a5 5 0 0 1 5 5H7a5 5 0 0 1 5-5zM11.2 3h1.6v3.4h-1.6zM4.4 7.5l1.1-1.1 2.4 2.4-1.1 1.1zM19.6 7.5l-2.4 2.4-1.1-1.1 2.4-2.4zM2 15.5h20v1.8H2zM5 19h14v1.8H5z',
  'morning-coffee': 'M4 10h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11.5h1.5a3 3 0 0 1 0 6H17v-1.8h1.5a1.2 1.2 0 0 0 0-2.4H17zM7.6 2.5c1 1.2-1 2.2 0 3.6l-1.2.8c-1.4-2 .6-3 0-3.6zM11.6 2.5c1 1.2-1 2.2 0 3.6l-1.2.8c-1.4-2 .6-3 0-3.6zM2 22h18v1.2H2z',
  'power-price': 'M13.5 2L5 13.5h6L9.5 22l9.5-12.5h-6L15 2z',
  'power-price-min': 'M10 2h4v8h4l-6 7-6-7h4zM3 18h3v4H3zM8 19.5h3V22H8zM13 20.5h3V22h-3zM18 21h3v1h-3z',
  'power-price-max': 'M10 17h4V9h4l-6-7-6 7h4zM3 21h3v1H3zM8 20.5h3V22H8zM13 19.5h3V22h-3zM18 18h3v4h-3z',
  'security': 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  'attention': 'M12 2L1 21h22zM11 9h2v6h-2zm0 8h2v2h-2z',
  'solar-power': 'M15 2a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM4 11h13l4 8H2zM6 19h1.6v3H6zM16 19h1.6v3H16z',
  'solar-energy': 'M15 2a3 3 0 1 1 0 6a3 3 0 1 1 0-6zM4 11h13l4 8H2zM6 19h1.6v3H6zM16 19h1.6v3H16z',
  'power': 'M12 3a10 10 0 0 1 10 10v4H2v-4A10 10 0 0 1 12 3zM3 19h18v2H3z',
  'voltage': 'M12 3a10 10 0 0 1 10 10v4H2v-4A10 10 0 0 1 12 3zM3 19h18v2H3z',
  'load': 'M12 3a10 10 0 0 1 10 10v4H2v-4A10 10 0 0 1 12 3zM3 19h18v2H3z',
  'current': 'M2 15c4 0 4-6 8-6s4 6 8 6h4v3h-4c-6 0-6-6-8-6s-2 6-8 6z',
  'frequency': 'M3 4h18v14H3zM10 19h4v2h-4z',
  'grid': 'M11 2h2l1 4h5v2h-4.5l.7 3H18v2h-2.4L19 22h-2.2l-.9-3.5H8.1L7.2 22H5l3.4-9H6v-2h2.8l.7-3H5V6h5z',
  'grid-import': 'M11 2h2l1 4h5v2h-4.5l.7 3H18v2h-2.4L19 22h-2.2l-.9-3.5H8.1L7.2 22H5l3.4-9H6v-2h2.8l.7-3H5V6h5z',
  'grid-export': 'M11 2h2l1 4h5v2h-4.5l.7 3H18v2h-2.4L19 22h-2.2l-.9-3.5H8.1L7.2 22H5l3.4-9H6v-2h2.8l.7-3H5V6h5z',
  'consumption': 'M12 3l9 8h-3v10H6V11H3z',
  'consumption-energy': 'M12 3l9 8h-3v10H6V11H3z',
  'battery-power': 'M8 4h3V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  'battery-charge': 'M8 4h3V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  'battery-discharge': 'M8 4h3V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  'battery-cycles': 'M8 4h3V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  'battery-capacity': 'M8 4h3V2h2v2h3a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z',
  'money-in': 'M4 16h12v2H4zM4 19h12v2H4zM15 3a6 6 0 1 1 0 12a6 6 0 1 1 0-12z',
  'money-out': 'M4 16h12v2H4zM4 19h12v2H4zM15 3a6 6 0 1 1 0 12a6 6 0 1 1 0-12z',
  'inverter': 'M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z',
  'cloud-cover': 'M9 3a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM8 21a4 4 0 0 1 0-8a5.5 5.5 0 0 1 10.5 1.5A3.3 3.3 0 0 1 18 21z',
  'energy': 'M5 2h14v20H5zM8 5v4h8V5zM8 12v2h8v-2z',
  'doorbell': 'M9 2h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z',
  'co-alarm': 'M12 3c5.5 0 10 3.6 10 8.5S17.5 20 12 20 2 16.4 2 11.5 6.5 3 12 3z',
  'alarm-light': 'M5 18v-6a7 7 0 0 1 14 0v6zM3 19h18v3H3z',
  'gateway': 'M15 2h1.6v9H15zM3 11h18a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z',
  'signal': 'M3 17h3v5H3zM8 13h3v9H8zM13 9h3v13h-3zM18 4h3v18h-3z',
  'restart': 'M12 3a9 9 0 0 1 8.5 6H18l3 4 3-4h-1.4A11 11 0 0 0 1 12h2a9 9 0 0 1 9-9zM9 8h6v6H9zM12 21a9 9 0 0 1-8.5-6H6l-3-4-3 4h1.4A11 11 0 0 0 23 12h-2a9 9 0 0 1-9 9z',
  'tamper': 'M5 2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
  'christmas-wreath': 'M12 1.5a8.5 8.5 0 1 1 0 17a8.5 8.5 0 1 1 0-17zM12 5.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM12 17.6l-3.6 4.9-.6-3.4-2.2-.4 4.4-3.4zM12 17.6l3.6 4.9.6-3.4 2.2-.4-4.4-3.4z',
  'string-lights': 'M12 2l11 8.6-1.2 1.6L12 4.5 2.2 12.2 1 10.6zM3.4 10.73h1.6v1.3h.6c.4 2-.2 3.9-1.4 5-1.2-1.1-1.8-3-1.4-5h.6zM7.3 7.66h1.6v1.3h.6c.4 2-.2 3.9-1.4 5-1.2-1.1-1.8-3-1.4-5h.6zM11.2 4.6h1.6v1.3h.6c.4 2-.2 3.9-1.4 5-1.2-1.1-1.8-3-1.4-5h.6zM15.1 7.66h1.6v1.3h.6c.4 2-.2 3.9-1.4 5-1.2-1.1-1.8-3-1.4-5h.6zM19 10.73h1.6v1.3h.6c.4 2-.2 3.9-1.4 5-1.2-1.1-1.8-3-1.4-5h.6z',
  'ev-battery': 'M5 2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM19.8 4.2h1.4v2.6h-1.4zM5 4v3h6V4zM8.4 11h7c1.3 0 2 .4 2.9 1.2l2 2c1.5.2 2.5.7 2.9 1.4l.3 1.4v2.4c0 .4-.3.6-.7.6h-1.2a2.6 2.6 0 0 0-5.2 0H8a2.6 2.6 0 0 0-5.2 0H1.9c-.4 0-.6-.3-.6-.6V17c0-1.2.4-1.8 1.6-2.1l3.2-.8 1.6-2.1c.6-.7 1.3-1 2.1-1zM5.4 18.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 1 1 0-3.2zM18.6 18.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 1 1 0-3.2z',
  'wall-spot': 'M5.5 6a3.2 4 0 1 1 0 8a3.2 4 0 1 1 0-8zM8.4 8.6h4.6v1.4H8.4zM13 2.5h6v14.2a.8.8 0 0 1-.8.8h-4.4a.8.8 0 0 1-.8-.8zM12.6 18.6h6.8L22 23H10z',
  'wall-spots': 'M3.2 3.6a2.6 3.3 0 1 1 0 6.6a2.6 3.3 0 1 1 0-6.6zM5.4 6h2v1.2h-2zM7.4 1.5h4v12.4a.7.7 0 0 1-.7.7H8.1a.7.7 0 0 1-.7-.7zM7.2 16h4.4l2 6H5.2zM20.8 3.6a2.6 3.3 0 1 0 0 6.6a2.6 3.3 0 1 0 0-6.6zM18.6 6h-2v1.2h2zM16.6 1.5h-4v12.4a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7zM16.8 16h-4.4l-2 6h8.4z',
  'candle-off': 'M11.55 6.4h.9V11h-.9zM12.45 6.4c0-.8.4-1.3 1-1.6l.4.7c-.4.2-.5.5-.5.9zM8.2 11.2c0-.3 1.7-.6 3.8-.6s3.8.3 3.8.6V19H8.2zM4.5 19.6h15c0 1.6-3.4 2.8-7.5 2.8s-7.5-1.2-7.5-2.8z',
  'ev-charger': 'M8 2h6a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zM11 6a3 3 0 0 0 0 6a3 3 0 0 0 0-6zM18.5 9h1.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1.5z',
  'price-tag': 'M9 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9zM8 6.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3z',
  'schedule': 'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM11 7h2v5.4l3.2 1.9-1 1.7-4.2-2.5z',
  'schedule-cancel': 'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM8.5 9.9l1.4-1.4 2.1 2.1 2.1-2.1 1.4 1.4-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z',
  'start-button': 'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM13.5 5.5L7.5 13h4l-1 5.5 6-7.5h-4z',
  'stop-button': 'M12 2a10 10 0 1 1 0 20a10 10 0 1 1 0-20zM8.5 8.5v7h7v-7z',
};
// flat 24px silhouettes for rooms and weather (icon picker, settings pages)
const s24 = {
  c: (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`,
  r: (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`,
  cloud: (dx = 0, dy = 0, s = 1) => { const p = (v) => +(v * s).toFixed(2); return `M${dx + p(3.5)} ${dy + p(15.5)}a${p(3.5)} ${p(3.5)} 0 0 1 ${p(3.2)}-${p(3.5)}a${p(5.2)} ${p(5.2)} 0 0 1 ${p(9.9)}-${p(1)}a${p(3.6)} ${p(3.6)} 0 0 1 ${p(0.4)} ${p(7.2)}H${dx + p(7)}a${p(3.5)} ${p(3.5)} 0 0 1-${p(3.5)}-${p(2.7)}z`; },
  sun: (x, y, r) => s24.c(x, y, r) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), r1 = r + 1.3, r2 = r + 3, w = .7;
    const P = (rr, o) => `${(x + rr * c - o * s).toFixed(2)} ${(y + rr * s + o * c).toFixed(2)}`; return `M${P(r1, -w)}L${P(r2, -w)}L${P(r2, w)}L${P(r1, w)}z`; }).join(''),
  drops: (xs, y) => xs.map((x) => `M${x} ${y}l-1.2 2.4a1.3 1.3 0 1 0 2.4 0z`).join(''),
};
const ROOM_STATIC = {
  'room-living': 'M6 7h12a2 2 0 0 1 2 2v3H4V9a2 2 0 0 1 2-2zM1.5 12.5a1.5 1.5 0 0 1 3 0V14h15v-1.5a1.5 1.5 0 0 1 3 0V18h-21zM3 18h2v2H3zM19 18h2v2h-2z',
  'room-kitchen': 'M10 3h4v1.6h-4zM5 6.6a7 2.2 0 0 1 14 0zM4 7.4h16v1.6H4zM5 9.6h14v5.4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM1.5 10.5H5v1.8H1.5zM19 10.5h3.5v1.8H19zM3 19.5h18V21H3z',
  'room-bedroom': 'M3 5h17v4H3zM4.5 9.5h6v2.5h-6zM12.5 9.5h6v2.5h-6zM2 12.5h19v5H2zM3 17.5h1.8v2H3zM18.2 17.5H20v2h-1.8zM21 13h1.5v6.5H21z',
  'room-kids': s24.c(7.5, 5, 2.4) + s24.c(16.5, 5, 2.4) + s24.c(12, 8.5, 4.6) + s24.c(12, 16, 5) + s24.c(6.5, 14.5, 1.9) + s24.c(17.5, 14.5, 1.9) + s24.c(8.5, 20.5, 2) + s24.c(15.5, 20.5, 2),
  'room-guest': 'M9 2.5h6a1 1 0 0 1 1 1V6h-1.6V4.1H9.6V6H8V3.5a1 1 0 0 1 1-1zM6 6.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2zM6 21.5h2V23H6zM16 21.5h2V23h-2z',
  'room-office': 'M4 3h16a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM10.5 15h3l.6 2.5h-4.2zM1.5 18h21v1.6h-21zM3 19.6h1.6V23H3zM19.4 19.6H21V23h-1.6z',
  'room-office-alt': 'M1.5 5h10v8h-10zM12.5 3h10v10h-10zM5.5 13h2v3h-2zM16.5 13h2v3h-2zM1 16.5h22V18H1zM2 18h1.6v5H2zM20.4 18H22v5h-1.6zM14 19h3.5v4H14z',
  'room-bathroom': 'M2 10h20v1.6H2zM3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM5.2 18.4L4.2 21.5h2l1.2-2.6zM18.8 18.4l1 3.1h-2l-1.2-2.6zM3.8 9.6V5.5a2.5 2.5 0 0 1 2.5-2.5h2V4.6H6.3a.9.9 0 0 0-.9.9v4.1z',
  'room-toilet': 'M7 2h10a1 1 0 0 1 1 1v5.5H6V3a1 1 0 0 1 1-1zM4 9.5h16V11H4zM4.8 11.8h14.4c-.5 3.8-3 6.2-7.2 6.2s-6.7-2.4-7.2-6.2zM9 18.5h6l.6 3.5H8.4z',
  'room-hallway': 'M5 2h12v20H5zM18 6.5h5v1.4h-5zM19 8.6h3l.8 7.4h-4.6z',
  'room-utility': 'M4 2h16v20H4zM6 6.2h8V4.8H6zM12 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11z' + s24.c(12, 14, 3.2),
  'room-pantry': 'M3 2h18v20h-1.6V3.6H4.6V22H3zM4.6 10.5h14.8v1.5H4.6zM4.6 18h14.8v1.5H4.6zM6 5h3v5.5H6zM10.5 6.5h3v4h-3zM15 4.5h3v6h-3zM6 13.5h4V18H6zM12 14.5h5V18h-5z',
  'room-closet': 'M4 2h16v19H4zM5.6 3.6v15.8h12.8V3.6zM6.5 5.5h11v1h-11zM7.5 7h3l.5 9h-4zM11.5 7h2.5v7h-2.5zM15 7h2.5l.5 10H15zM5 21h2v1.5H5zM17 21h2v1.5h-2z',
  'room-attic': 'M12 2L1 13h3v9h16v-9h3zM9 14a3 3 0 1 1 6 0a3 3 0 1 1-6 0z',
  'room-shed': 'M12 3L1 10h2.5v12h17V10H23zM9 22v-8h5v8zM16 13h3v3h-3z',
  'room-garden': 'M12 2a5 5 0 0 1 4.9 4A4 4 0 0 1 17 14H7a4 4 0 0 1 .1-8A5 5 0 0 1 12 2zM11 14h2v6h-2zM2 20h20v2H2z',
  'room-driveway': 'M12 2L3 7v6.5h18V7zM7 8.5h10v4H7zM5.5 14.5h13l4 7.5h-21z',
};
const WX_STATIC = {
  'sunny': s24.sun(12, 12, 4.6),
  'clear-night': 'M13 2.5a9.5 9.5 0 1 0 8.5 13A7.5 7.5 0 0 1 13 2.5z',
  'partlycloudy': s24.sun(8, 8, 3.2) + s24.cloud(2.5, 3, 1.05),
  'partlycloudy-night': 'M8.5 2.5a5.5 5.5 0 1 0 5 7.6A4.6 4.6 0 0 1 8.5 2.5z' + s24.cloud(2.5, 3, 1.05),
  'cloudy': s24.cloud(-.5, 0, 1.15),
  'fog': s24.cloud(0, -4, 1.05) + s24.r(3, 16, 14, 1.6) + s24.r(6, 19, 15, 1.6),
  'rainy': s24.cloud(0, -5, 1.05) + s24.drops([7, 12, 17], 15.5),
  'pouring': s24.cloud(0, -5, 1.05) + s24.drops([6, 10, 14, 18], 15.5) + s24.drops([8, 12, 16], 19.5),
  'snowy': s24.cloud(0, -5, 1.05) + s24.c(7, 18, 1.3) + s24.c(12, 20, 1.3) + s24.c(17, 18, 1.3),
  'snowy-rainy': s24.cloud(0, -5, 1.05) + s24.drops([7, 17], 15.5) + s24.c(12, 19, 1.4),
  'hail': s24.cloud(0, -5, 1.05) + s24.c(7, 17.5, 1.5) + s24.c(12, 19.5, 1.5) + s24.c(17, 17.5, 1.5),
  'lightning': s24.cloud(0, -5, 1.05) + 'M12.5 14l-3.5 5h2.6l-1.6 4.5 4.6-6h-2.6l1.8-3.5z',
  'lightning-rainy': s24.cloud(0, -5, 1.05) + 'M13 14l-3.5 5h2.6l-1.6 4.5 4.6-6h-2.6l1.8-3.5z' + s24.drops([6.5, 18], 15.5),
  'windy': 'M2 9h11a2.5 2.5 0 1 0-2.5-2.5h-1.7A4.2 4.2 0 1 1 13 10.7H2zM3 12.5h14a3 3 0 1 1-3 3h1.7a1.3 1.3 0 1 0 1.3-1.3H3zM2 16.5h8v1.7H2z',
  'windy-variant': s24.cloud(8, -2, .7) + 'M2 13h12v1.7H2zM4 16.5h15v1.7H4zM2 20h9v1.7H2z',
  'exceptional': 'M12 2L23 21H1zM11 8v7h2V8zM11 17v2h2v-2z',
};
const s24h = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
const WS_STATIC = {
  'barometer': s24.c(12, 13, 10) + s24h(12, 13, 8) + 'M11.2 4.5h1.6v8.5h-1.6zM12 11.4l5.2 4.6-1 1-5-4z' + s24.c(12, 13, 1.6) + 'M10.5 1h3v2h-3z',
  'pressure-trend': s24.c(10, 12, 9) + s24h(10, 12, 7) + 'M9.3 5h1.4v7H9.3z' + s24.c(10, 12, 1.4) + 'M18.5 12l5 5.5h-3V23h-4v-5.5h-3z',
  'anemometer': 'M11 8h2l1 13h-4zM7.5 21h9v2h-9zM11.5 6h1v2h-1z' + s24.c(4.5, 6, 3) + s24.c(19.5, 6, 3) + s24.c(12, 3.5, 2.5) + 'M7 5.4h10v1.2H7z',
  'wind-gust': 'M11 8h2l1 13h-4zM7.5 21h9v2h-9z' + s24.c(5.5, 6, 2.6) + s24.c(18.5, 6, 2.6) + s24.c(12, 3.5, 2.2) + 'M7.5 5.4h9v1.2h-9zM1 12h6.5v1.6H1zM1 16h7v1.6H1zM16.5 14h6.5v1.6h-6.5z',
  'wind-direction': s24.c(12, 12, 11) + s24h(12, 12, 9) + 'M12 3.5l3 6h-2v9.5h-2V9.5H9z',
  'windsock': 'M3 2h1.8v21H3zM5 4l17 2.5v7L5 16z',
  'uv-index': s24.sun(10, 10, 4.6) + s24.c(18.5, 18.5, 5),
  'solar-radiation': s24.sun(18, 5.5, 2.6) + 'M4 21h16v2H4zM5.5 17h13v3.5h-13zM6.5 16.5a5.5 5.5 0 0 1 11 0zM14 9l1.2.8-2.5 3.8-1.2-.8z',
  'rain-gauge': 'M5 2h14l-4.5 5h-5zM8.5 7.5h7v12h-7zM6 20h12v3H6z',
  'rain-rate': s24.cloud(0, -5, 1.05) + s24.drops([6, 10, 14, 18], 14) + s24.drops([8, 12, 16], 19),
  'rain-chance': 'M12 1.5a10.5 9 0 0 1 10.5 9h-21A10.5 9 0 0 1 12 1.5zM11.2 10.5h1.6V19a3 3 0 0 1-6 0h1.6a1.4 1.4 0 0 0 2.8 0z',
  'lightning': s24.cloud(0, -5, 1.05) + 'M11 13h4l-2 4h3l-6 6 1.5-4.5H9z',
  'lightning-distance': 'M2 15l6-5 6 5v7H2z' + s24.cloud(9, -6, .85) + 'M16 8.5h3l-1.5 3h2.3l-4.3 5 1-3.5h-2z',
  'particulate': s24.c(10, 10, 8.5) + s24h(10, 10, 6.5) + 'M15.5 16.6l1.4-1.4 6 6-1.4 1.4z' + s24.c(8, 8, 1.3) + s24.c(12, 9, .9) + s24.c(9.5, 12.5, 1.1) + s24.c(13, 12.6, .7),
  'visibility': 'M2 2h20v13H2zM3.5 3.5v6.5q4-3 8-1t9-2V3.5zM5 15h5v5.5a2.5 2.5 0 0 1-5 0zM14 15h5v5.5a2.5 2.5 0 0 1-5 0zM9.5 16h5v2.5h-5z',
  'humidity': 'M12 1.5C9.5 5.5 5 9.5 5 14.5a7 7 0 0 0 14 0c0-5-4.5-9-7-13zM9.3 11.2a1.3 1.3 0 1 1 0 2.6a1.3 1.3 0 1 1 0-2.6zM14.7 16a1.3 1.3 0 1 1 0 2.6a1.3 1.3 0 1 1 0-2.6zM14.4 11l1 1-5.8 6.6-1-1z',
  'air-quality': s24.c(12, 12, 11) + s24h(12, 12, 9) + 'M7.5 16.5C6.7 11 10 7 17 7c.4 6-3.4 10-9.5 9.5z',
};
Object.assign(STATIC, WS_STATIC, ROOM_STATIC, Object.fromEntries(Object.entries(WX_STATIC).map(([k, p]) => ['weather-' + k, p])), { 'weather': WX_STATIC['partlycloudy'] });
Object.assign(KEYWORDS, {
  'barometer': ['barometer', 'pressure', 'air pressure', 'hpa', 'weather station'], 'pressure-trend': ['pressure', 'trend', 'rising', 'falling', 'barometer'],
  'anemometer': ['wind', 'wind speed', 'anemometer', 'weather station'], 'wind-gust': ['wind', 'gust', 'wind speed', 'anemometer'],
  'wind-direction': ['wind', 'direction', 'bearing', 'compass'], 'windsock': ['wind', 'beaufort', 'windsock'], 'uv-index': ['uv', 'uv index', 'sun'],
  'solar-radiation': ['solar radiation', 'irradiance', 'w/m2', 'pyranometer', 'sun'], 'rain-gauge': ['rain', 'precipitation', 'mm', 'rain gauge'],
  'rain-rate': ['rain', 'rain rate', 'intensity', 'mm/h'], 'rain-chance': ['rain', 'chance', 'probability', 'umbrella'],
  'lightning': ['lightning', 'thunder', 'storm', 'strikes'], 'lightning-distance': ['lightning', 'distance', 'thunder', 'storm'],
  'particulate': ['pm2.5', 'pm10', 'particulate', 'dust', 'air'], 'air-quality': ['air quality', 'aqi', 'caqi', 'pollution', 'air'], 'visibility': ['visibility', 'fog', 'distance', 'binoculars'], 'humidity': ['humidity', 'moisture', 'relative humidity', 'drop', 'percent'],
  'room-living': ['room', 'area', 'living room', 'lounge', 'sofa'], 'room-kitchen': ['room', 'area', 'kitchen', 'cooking'], 'room-bedroom': ['room', 'area', 'bedroom', 'bed', 'sleep'],
  'room-kids': ['room', 'area', 'kids', 'children', 'nursery', 'teddy'], 'room-guest': ['room', 'area', 'guest room', 'suitcase'], 'room-office': ['room', 'area', 'office', 'study', 'desk'],
  'room-office-alt': ['room', 'area', 'office', 'workshop', 'electronics', 'nerd', 'maker'], 'room-bathroom': ['room', 'area', 'bathroom', 'bath', 'tub'], 'room-toilet': ['room', 'area', 'toilet', 'wc', 'guest bathroom'], 'room-hallway': ['room', 'area', 'hallway', 'entrance', 'door'],
  'room-utility': ['room', 'area', 'utility', 'laundry', 'washing machine'], 'room-pantry': ['room', 'area', 'pantry', 'larder', 'storage'], 'room-closet': ['room', 'area', 'closet', 'wardrobe', 'walk-in'],
  'room-attic': ['room', 'area', 'attic', 'loft'], 'room-shed': ['room', 'area', 'shed', 'storage', 'outbuilding'], 'room-garden': ['room', 'area', 'garden', 'yard', 'outdoor'], 'room-driveway': ['room', 'area', 'driveway', 'garage', 'outdoor'],
  'weather': ['weather', 'forecast', 'state'],
  ...Object.fromEntries(Object.keys(WX_STATIC).map((k) => ['weather-' + k, ['weather', ...WX_TITLE[k].toLowerCase().split(' ')]])),
});

// The icon set. Older copies (2.1.0 and earlier) assign it without checking, so the property ignores plain assignments.
const pin = (obj, key, value) => Object.defineProperty(obj, key, { get: () => value, set: () => {}, configurable: true, enumerable: true });
window.customIconsets = window.customIconsets || {};
window.customIcons = window.customIcons || {};
if (AMB_LEAD) {
  pin(window.customIconsets, 'ambient', async (name) => ({ path: STATIC[name] || '', viewBox: '0 0 24 24' }));
  pin(window.customIcons, 'ambient', {
    getIcon: async (name) => ({ path: STATIC[name] || '', viewBox: '0 0 24 24' }),
    getIconList: async () => Object.keys(STATIC).map((name) => ({ name, keywords: KEYWORDS[name] || [] })),
  });
}

const CSS = `:host{display:block;height:100%}
ha-card{position:relative;overflow:hidden;height:100%;box-sizing:border-box;cursor:pointer;color:var(--primary-text-color);-webkit-tap-highlight-color:transparent;outline:none}
ha-card:focus-visible{box-shadow:0 0 0 2px var(--primary-color,#03a9f4)}
ha-card.tile{display:flex;align-items:center;gap:10px;padding:6px 12px 6px 8px;min-height:56px}
ha-card.big{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;min-height:120px}
.ic{flex:none;display:flex;align-items:center;justify-content:center}
.tile .ic{width:44px;height:44px}
.big .ic{width:100%;flex:1;min-height:0}
.ic svg{display:block;width:100%;height:100%}
.big .ic svg{max-width:160px;max-height:160px}
.tx{min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center}
.big .tx{flex:none;align-items:center;text-align:center;max-width:100%}
.big.noname .tx{display:none}
.nm{font-size:14px;font-weight:var(--ha-font-weight-medium,500);line-height:20px;letter-spacing:.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.st{font-size:12px;line-height:16px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.na .ic{opacity:.45;filter:grayscale(1)}
ha-card.bare{background:none;border:0;box-shadow:none;border-radius:0;padding:0;min-height:0;--ha-card-background:none;--card-background-color:transparent}
.bare .tx{display:none}.bare .ic{width:100%;height:100%}
.err{padding:12px;color:var(--error-color,#db4437);font-size:13px}`;

let uid = 0;
class AmbientIconCard extends HTMLElement {
  static getStubConfig(hass) {
    const e = Object.keys(hass?.states || {}).find((k) => /candle/.test(k) && /^(light|switch|input_boolean)\./.test(k));
    return { entity: e || '', icon: 'candle', layout: 'tile' };
  }
  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', required: true, selector: { entity: {} } },
        { name: 'icon', selector: { select: { mode: 'dropdown', options: Object.entries(ICONS).map(([value, v]) => ({ value, label: v.name })) } } },
        { name: 'layout', selector: { select: { mode: 'dropdown', options: [{ value: 'tile', label: 'Tile' }, { value: 'big', label: 'Big icon' }, { value: 'bare', label: 'Icon only' }] } } },
        { name: 'name', selector: { text: {} } },
        { name: 'tap_action', selector: { select: { mode: 'dropdown', options: [{ value: 'toggle', label: 'Toggle' }, { value: 'more-info', label: 'More info' }, { value: 'none', label: 'None' }] } } },
        { name: 'color', selector: { text: {} } },
        { name: 'charging_entity', selector: { entity: {} } },
      ],
      computeLabel: (s) => ({ entity: 'Entity', icon: 'Icon', layout: 'Layout', name: 'Name (optional)', tap_action: 'Tap action', color: 'Glow colour (optional, e.g. #ffb13b)', charging_entity: 'Charging entity (optional, ev-battery)' }[s.name]),
    };
  }
  setConfig(config) {
    if (!config || !config.entity) throw new Error('Choose an entity');
    if (config.icon && !ICONS[config.icon]) throw new Error('Unknown icon: ' + config.icon);
    this._config = { icon: /^sensor\./.test(config.entity) ? 'lux-sensor' : 'candle', layout: 'tile', tap_action: 'toggle', ...config };
    this._built = false;
    this._render();
  }
  getCardSize() { return this._config?.layout === 'tile' ? 1 : 3; }
  getGridOptions() {
    return this._config?.layout === 'tile' ? { rows: 1, columns: 6, min_rows: 1 } : { rows: 3, columns: 4, min_rows: 2, min_columns: 3 };
  }
  set hass(hass) { this._hass = hass; this._render(); }

  _build() {
    const c = this._config;
    const icon = ICONS[c.icon];
    const id = 'hj' + (++uid);
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${CSS}${icon.css}</style>
<ha-card class="${c.layout}" tabindex="0">
  <div class="ic"><svg viewBox="${icon.viewBox}" aria-hidden="true">${icon.body.replaceAll('ID-', id + '-')}</svg></div>
  <div class="tx"><div class="nm"></div><div class="st"></div></div>
</ha-card>`;
    this._card = this.shadowRoot.querySelector('ha-card');
    this._svg = this.shadowRoot.querySelector('svg');
    if (c.color) { this._svg.style.setProperty('--mh-color', c.color); this._svg.__hjFixedColor = true; }
    this._svg.__ambOpts = { thresholds: c.thresholds };
    this._card.addEventListener('click', () => this._tap());
    this._card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this._tap(); } });
    this._built = true;
  }
  _render() {
    if (!this._config || !this._hass) return;
    if (this._ver !== VERSION) { this._built = false; this._ver = VERSION; }   // rebuild cards made by an older copy
    if (!this._built) this._build();
    const c = this._config;
    const st = this._hass.states[c.entity];
    const icon = ICONS[c.icon];
    this._card.classList.toggle('na', !st || st.state === 'unavailable');
    this.shadowRoot.querySelector('.nm').textContent = c.name ?? st?.attributes.friendly_name ?? c.entity;
    this.shadowRoot.querySelector('.st').textContent = st ? this._hass.formatEntityState?.(st) ?? st.state : 'Not found';
    if (c.charging_entity) this._svg.__ambOpts.charging = evChgState(this._hass.states[c.charging_entity]);
    setArt(this._svg, icon, st);
  }
  _tap() {
    const c = this._config;
    if (c.tap_action === 'none') return;
    if (c.tap_action === 'more-info' || !/^(light|switch|input_boolean|fan|media_player|cover|automation|script|scene)\./.test(c.entity)) {
      this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: c.entity } }));
      return;
    }
    this._hass.callService('homeassistant', 'toggle', { entity_id: c.entity });
  }
}
/* =====================================================================================
   ANIMATED ICONS IN ORDINARY CARDS
   `icon: ambient:candle` (on the entity or in any card, optionally `ambient:candle@light.x`) shows the full
   animated artwork in tile cards, Mushroom, entity rows and badges, without the round background.
   Hooks ha-state-icon and ha-icon after each update and lays the artwork over them.
   ===================================================================================== */
const ART_OF = Object.fromEntries(Object.keys(STATIC).map((k) => [k, k.replace(/-off$/, '')]));
const AmbHub = {
  map: new Map(), unsub: null,
  hass() { const r = document.querySelector('home-assistant'); return r && r.hass; },
  add(id, el) { if (!this.map.has(id)) this.map.set(id, new Set()); this.map.get(id).add(el); this.connect(); },
  remove(id, el) { const s = this.map.get(id); if (s) { s.delete(el); if (!s.size) this.map.delete(id); } },
  connect() {
    if (this.unsub) return;
    const h = this.hass(); if (!h || !h.connection) return;
    this.unsub = h.connection.subscribeEvents((ev) => {
      const id = ev && ev.data && ev.data.entity_id, s = id && this.map.get(id);
      if (s) for (const el of s) el.setState(ev.data.new_state);
    }, 'state_changed');
  },
};
let ambAuto = 0;
class AmbientAutoIcon extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  bind(id, kind) {
    if (this._id === id && this._kind === kind && this._ver === VERSION) return;
    if (this._id) AmbHub.remove(this._id, this);
    this._id = id; this._kind = kind; this._ver = VERSION;
    const icon = ICONS[kind], uidp = 'ha' + (++ambAuto);
    this.shadowRoot.innerHTML = `<style>:host{position:absolute;left:50%;top:50%;width:var(--ambient-hero-size,calc(var(--mdc-icon-size,24px)*var(--ambient-icon-scale,1.5)));height:var(--ambient-hero-size,calc(var(--mdc-icon-size,24px)*var(--ambient-icon-scale,1.5)));transform:translate(-50%,-50%);pointer-events:none;display:block}svg{display:block;width:100%;height:100%;overflow:visible}${icon.css}</style><svg viewBox="${icon.viewBox}" aria-hidden="true">${icon.body.replaceAll('ID-', uidp + '-')}</svg>`;
    this._svg = this.shadowRoot.querySelector('svg');
    if (this.isConnected && id) AmbHub.add(id, this);
    const h = AmbHub.hass(); this.setState(h && id ? h.states[id] : null);
  }
  connectedCallback() { if (this._id) AmbHub.add(this._id, this); }
  disconnectedCallback() { if (this._id) AmbHub.remove(this._id, this); }
  setState(st) { if (this._svg) setArt(this._svg, ICONS[this._kind], st); }
}
adopt('ambient-auto-icon', AmbientAutoIcon);

(() => {
  const parse = (icon) => {
    if (typeof icon !== 'string' || !icon.startsWith('ambient:')) return null;
    const [name, entity] = icon.slice(8).split('@');
    const kind = ART_OF[name.trim()];
    return kind ? { kind, entity: entity ? entity.trim() : null } : null;
  };
  const up = (el, test, depth) => { let n = el; for (let i = 0; n && i < depth; i++) { if (test(n)) return n; n = n.parentNode || n.host; } return null; };
  // only on dashboards: never in the icon picker, card editor or dialogs
  // Animated on dashboards, on the device and area pages under Settings, and in the dialogs opened from them (more-info, including a group's member list,
  // and browser_mod pop-ups). Never in editors, the icon picker or entity settings, which keep the flat silhouette.
  const NO_ART = new Set(['hui-dialog-edit-card', 'hui-card-picker', 'hui-card-element-editor', 'ha-icon-picker', 'ha-more-info-settings', 'entity-registry-settings', 'entity-registry-settings-editor', 'dialog-entity-editor']);
  const ART = new Set(['ha-panel-lovelace', 'ha-panel-home', 'ha-more-info-dialog', 'browser-mod-popup', 'ha-config-device-page', 'ha-config-area-page']);
  const inPanel = (el) => {
    if (el.__ambPanel !== undefined) return el.__ambPanel;
    let n = el, ok = false;
    for (let i = 0; n && i < 120; i++) {
      const t = n.localName;
      if (NO_ART.has(t)) break;
      if (ART.has(t) || (t && t.startsWith('browser-mod-popup-'))) { ok = true; break; }
      n = n.parentNode || n.host;
    }
    return (el.__ambPanel = ok);
  };
  const cfgEntity = (el) => { const c = up(el, (n) => n._config && typeof n._config.entity === 'string', 30); return c ? c._config.entity : null; };
  // the frame around the icon loses its round background, and the artwork grows to the frame's size
  const FRAMES = {
    'ha-tile-icon': { f: 1.34, max: 48, css: ':host([ambient-hero]) .container{background:none!important;overflow:visible!important}:host([ambient-hero]) .container::before,:host([ambient-hero]) .container::after{display:none!important}' },
    'mushroom-shape-icon': { f: 1.34, max: 48, css: ':host([ambient-hero]) .shape{background:none!important;box-shadow:none!important;border-color:transparent!important;overflow:visible!important}' },
    'state-badge': { f: 1.0, max: 40, css: ':host([ambient-hero]){background:none!important;overflow:visible!important}' },
  };
  const frameOf = (el) => {
    const p = el.parentNode; if (p && FRAMES[p.localName]) return [p, FRAMES[p.localName]];
    const h = el.getRootNode().host; if (h && FRAMES[h.localName]) return [h, FRAMES[h.localName]];
    return null;
  };
  const hero = (el, ov, yes) => {
    const fr = frameOf(el); if (!fr) return;
    const [frame, spec] = fr;
    if (!yes) { frame.removeAttribute('ambient-hero'); return; }
    const root = frame.shadowRoot;
    if (root && !root.__ambHero) { const s = document.createElement('style'); s.textContent = spec.css; root.append(s); root.__ambHero = s; }
    frame.setAttribute('ambient-hero', '');
    const size = () => { const hgt = frame.getBoundingClientRect().height; if (hgt > 0) ov.style.setProperty('--ambient-hero-size', Math.min(spec.max, Math.round(hgt * spec.f)) + 'px'); return hgt > 0; };
    if (!size()) requestAnimationFrame(() => size() || setTimeout(size, 400));
  };
  const HIDE_STATE = ':host{position:relative;--ambient-icon-scale:1.15}ha-icon,ha-svg-icon,img{visibility:hidden!important}';
  const HIDE_ICON = ':host{position:relative;--ambient-icon-scale:1.3}ha-svg-icon,iron-icon{visibility:hidden!important}';
  function apply(el, spec, id, css) {
    const root = el.shadowRoot; if (!root) return;
    let a = el.__amb;
    if (!spec || (!id && !(ICONS[spec.kind] && ICONS[spec.kind].stateless))) {
      if (a) { a.ov.remove(); a.style.remove(); el.__amb = null; hero(el, a.ov, false); }
      return;
    }
    if (!a) { const style = document.createElement('style'); style.textContent = css; a = el.__amb = { ov: document.createElement('ambient-auto-icon'), style }; }
    if (!a.ov.isConnected) root.append(a.style, a.ov);
    a.ov.bind(id, spec.kind);
    hero(el, a.ov, true);
  }
  function sync(el) {
    if (WX_HOSTS.has(el.localName)) { wxSync(el); return; }
    if (el.localName === 'ha-state-icon') {
      const st = el.stateObj, h = AmbHub.hass();
      const reg = st && h && h.entities && h.entities[st.entity_id];
      const spec = inPanel(el) ? (parse(el.icon) || (!el.icon && parse((reg && reg.icon) || (st && st.attributes && st.attributes.icon)))) : null;
      apply(el, spec, spec && (spec.entity || (st && st.entity_id) || cfgEntity(el)), HIDE_STATE);
    } else if (el.localName === 'ha-icon') {
      const host = el.getRootNode().host;
      if (host && host.localName === 'ha-state-icon') return;   // handled one level up
      const spec = inPanel(el) ? parse(el.icon) : null;
      apply(el, spec, spec && (spec.entity || cfgEntity(el)), HIDE_ICON);
    }
  }
  // Weather dialog and weather forecast card: Home Assistant draws its own weather pictures there, so the entity's icon
  // never reaches them. Lay the animated weather art over the big icon and every forecast icon (night versions where the
  // forecast says night), and the barometer, humidity and anemometer over the pressure, humidity and wind rows.
  const WX_HOSTS = new Set(['more-info-weather', 'hui-weather-forecast-card']);
  const WX_ROW = { 'M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22': ['barometer', 'pressure', 'pressure_unit'], 'M12,3.25C12,3.25 6,10 6,14': ['humidity', 'humidity', '%'], 'M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12': ['anemometer', 'wind_speed', 'wind_speed_unit'], 'M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15': ['visibility', 'visibility', 'visibility_unit'] };
  const WX_CSS_HOST = '.amb-wx{position:relative}.amb-wx>:not(ambient-auto-icon){visibility:hidden!important}.amb-slot{position:relative;display:inline-block;flex:none;width:24px;height:24px}';
  const shown = (v) => v !== undefined && v !== null;
  const wxArt = (cond, night) => { let k = WX[cond] ? cond : WX_ALIAS[cond] || 'cloudy'; if (night && WX_NIGHT[k]) k = WX_NIGHT[k]; return 'weather-' + k; };
  function wxOverlay(box, kind, st, scale) {
    let ov = box.__ambWx;
    if (!ov) {
      ov = box.__ambWx = document.createElement('ambient-auto-icon');
      const orig = [...box.children].find((c) => c.localName !== 'ambient-auto-icon');
      const r = orig ? orig.getBoundingClientRect() : box.getBoundingClientRect();
      const px = Math.max(r.width, r.height) || 40;
      ov.style.setProperty('--ambient-hero-size', Math.round(px * scale) + 'px');
      box.classList.add('amb-wx'); box.append(ov);
    }
    ov.bind(null, kind);
    if (st) ov.setState(st);
  }
  function wxUndo(root) {
    for (const b of root.querySelectorAll('.amb-wx')) { b.classList.remove('amb-wx'); if (b.__ambWx) { b.__ambWx.remove(); b.__ambWx = null; } }
    for (const sl of root.querySelectorAll('.amb-slot')) { const ic = sl.nextElementSibling; if (ic) ic.style.removeProperty('display'); sl.remove(); }
  }
  function wxSync(el) {
    const root = el.shadowRoot; if (!root) return;
    // Opt out with `?weather-cards=off` on the file's URL, or the theme variable `ambient-weather-cards: off` (or `none`/`false`/`0`); the cards then keep Home Assistant's own pictures.
    if (!inPanel(el) || ambOff('weather-cards') || /^(off|none|false|0)$/i.test(getComputedStyle(el).getPropertyValue('--ambient-weather-cards').trim())) { wxUndo(root); return; }
    const h = AmbHub.hass() || el.hass;
    const st = el.stateObj || (h && el._config && h.states[el._config.entity]);
    if (!st) return;
    if (!root.__ambWxCss) { const css = document.createElement('style'); css.textContent = WX_CSS_HOST; root.append(css); root.__ambWxCss = css; }
    const main = root.querySelector('.icon-image');
    if (main) wxOverlay(main, wxArt(String(st.state).toLowerCase(), st.state === 'clear-night'), null, 1.1);
    const ev = el._forecastEvent, attrs = st.attributes || {};
    const list = ((ev && ev.forecast && ev.forecast.length > 2) ? ev.forecast : attrs.forecast || []).filter((i) => shown(i.temperature) || shown(i.templow));
    const items = root.querySelectorAll('.forecast-item:not(.label-only)');
    if (items.length <= list.length)
      items.forEach((node, i) => {
        const box = node.querySelector('.forecast-image-icon'), f = list[i];
        if (box && f && f.condition) wxOverlay(box, wxArt(f.condition, !(f.is_daytime || f.is_daytime === undefined)), null, 1.25);
      });
    for (const ic of root.querySelectorAll('.flex > ha-svg-icon, .flex > .amb-slot + ha-svg-icon')) {
      const key = Object.keys(WX_ROW).find((k) => String(ic.path || '').startsWith(k)); if (!key) continue;
      const [kind, attr, unit] = WX_ROW[key];
      let slot = ic.previousElementSibling;
      if (!slot || !slot.classList.contains('amb-slot')) { slot = document.createElement('span'); slot.className = 'amb-slot'; const cs = getComputedStyle(ic); slot.style.margin = cs.margin; ic.before(slot); ic.style.display = 'none'; }
      const fake = { entity_id: st.entity_id, state: String(attrs[attr]), attributes: { unit_of_measurement: unit === '%' ? '%' : attrs[unit] } };
      let ov = slot.__ambWx;
      if (!ov) { ov = slot.__ambWx = document.createElement('ambient-auto-icon'); ov.style.setProperty('--ambient-hero-size', '34px'); slot.append(ov); }
      ov.bind(null, kind); ov.setState(fake);
    }
  }
  function walk(node) {
    for (const el of node.querySelectorAll('*')) {
      try { if (el.localName === 'ha-state-icon' || el.localName === 'ha-icon' || WX_HOSTS.has(el.localName)) ((window.__ambientIcons && window.__ambientIcons.sync) || sync)(el); } catch (e) { /* never break the host card */ }
      if (el.shadowRoot) walk(el.shadowRoot);
    }
  }
  // The hook looks up the newest copy's sync on every update, so it is installed once.
  // A hook from 2.1.0 or earlier keeps running underneath; it ends up in this version's code anyway.
  function patch(tag) {
    const C = customElements.get(tag);
    if (!C || C.prototype.__ambDyn) return;
    const orig = C.prototype.updated;
    C.prototype.updated = function (changed) {
      if (orig) orig.call(this, changed);
      try { const A = window.__ambientIcons; if (A && A.sync) A.sync(this); } catch (e) { console.warn('Ambient Icons:', e); }
    };
    C.prototype.__ambPatched = C.prototype.__ambDyn = true;
  }
  if (!AMB_LEAD) return;
  window.__ambientIcons = { version: VERSION, sync };
  Promise.all([customElements.whenDefined('ha-state-icon'), customElements.whenDefined('ha-icon')]).then(() => {
    patch('ha-state-icon'); patch('ha-icon');
    const kick = () => { AmbHub.connect(); walk(document); };
    kick(); setTimeout(kick, 1500); setTimeout(kick, 5000);
  });
  for (const t of WX_HOSTS) customElements.whenDefined(t).then(() => { patch(t); walk(document); });
})();

adopt('ambient-icon-card', AmbientIconCard);
window.customCards = window.customCards || [];
if (AMB_LEAD) window.customCards = window.customCards.filter((x) => x.type !== 'ambient-icon-card');
if (AMB_LEAD)
  window.customCards.push({ type: 'ambient-icon-card', name: 'Ambient Icons', preview: true, description: 'Animated, state-aware icons: ' + Object.values(ICONS).map((i) => i.name).join(', ') });
if (!AMB_LEAD) console.info('Ambient Icons v' + VERSION + ': v' + AMB_PREV.version + ' is already loaded, so this copy steps aside.');
else console.info('%c AMBIENT ICONS %c v' + VERSION + ' · ' + Object.keys(ICONS).length + ' icons ', 'background:#c98a2b;color:#fff;border-radius:3px 0 0 3px;padding:1px 4px', 'background:#f3ead9;color:#14171b;border-radius:0 3px 3px 0;padding:1px 4px');

// Self-update: browsers keep a cached copy of a URL without ?v= (such as extra_module_url), so after an update the
// old copy can keep running. Ask the server for the file once per page load (a cheap revalidation, usually 304),
// read the version in its header, and if it is newer, import it with ?v=<version>. The newer copy then takes over.
// The revalidation also refreshes the browser cache, so the next page load gets the new file directly.
(async () => {
  try {
    if (window.__ambientIconsChecked) return;
    window.__ambientIconsChecked = true;
    const own = new URL(import.meta.url), url = new URL(own.href); url.search = ''; url.hash = '';
    if (!/^https?:$/.test(url.protocol)) return;
    const res = await fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' });
    if (!res.ok || !res.body) return;
    const reader = res.body.getReader(); const { value } = await reader.read(); reader.cancel().catch(() => {});
    const m = /Ambient Icons v(\d+\.\d+\.\d+)/.exec(new TextDecoder().decode((value || new Uint8Array()).slice(0, 400)));
    const cur = window.__ambientIcons ? window.__ambientIcons.version : VERSION;
    if (m && cmpVer(m[1], cur) > 0) {
      console.info('Ambient Icons: v' + m[1] + ' is on the server, loading it in place of v' + cur + '.');
      own.hash = ''; own.searchParams.set('v', m[1]);   // keep the copy's options, such as weather-cards=off
      await import(own.href);
    }
  } catch (e) { /* offline or blocked: keep the copy we have */ }
})();
