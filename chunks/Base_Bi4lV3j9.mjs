import { c as createAstro, a as createComponent, b as renderTemplate, d as addAttribute, m as maybeRenderHead, r as renderComponent, e as renderSlot, f as renderHead } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
/* empty css                         */
import 'clsx';
import { b as seasons, a as allEpisodes, c as standaloneSeason, u, s as show, l as listen } from './url_Ch-I_CUs.mjs';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$1 = createAstro("https://street-labs.github.io");
const $$Nav = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Nav;
  const path = Astro2.url.pathname;
  const featured = [
    { href: "/podcasts", label: "Podcasts", dropdown: [
      // ponytail: five most recent published seasons, newest first
      ...seasons.filter((s) => s.status === "published").slice(0, 5).map((s) => ({ href: `/seasons/${s.slug}`, label: s.alias ?? s.title })),
      ...allEpisodes.filter((e) => !e.seasonSlug).map((e) => ({ href: `/episodes/${e.slug}`, label: standaloneSeason(e).work }))
    ] },
    { href: "/writing", label: "Writings", dropdown: [
      { href: "/provocations", label: "Provocations" },
      { href: "/tags/lectures", label: "Lectures" },
      { href: "/echoes", label: "Echoes" },
      { href: "/tags/essays", label: "Essays" }
    ] }
  ];
  const links = [
    { href: "/links", label: "Links" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
  ];
  const isActive = (href) => path === u(href) || path.startsWith(u(href) + "/");
  return renderTemplate(_a$1 || (_a$1 = __template$1(["", '<header class="site-header" data-astro-cid-dmqpwcec> <div class="wrap bar" data-astro-cid-dmqpwcec> <a class="brand"', "", ' data-astro-cid-dmqpwcec> <span class="brand-mark" data-astro-cid-dmqpwcec><span class="brand-word" data-astro-cid-dmqpwcec>Thinking</span><span class="brand-with" data-astro-cid-dmqpwcec>With</span><span class="ellip" data-astro-cid-dmqpwcec>\u2026</span></span> ', ' </a> <nav class="nav nav--featured" aria-label="Featured" data-astro-cid-dmqpwcec> ', ' </nav> <nav class="nav nav--utility" aria-label="Primary" data-astro-cid-dmqpwcec> ', ' <button type="button" class="theme-toggle" data-theme-toggle aria-label="Toggle dark mode" data-astro-cid-dmqpwcec> <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-dmqpwcec><circle cx="12" cy="12" r="4.5" data-astro-cid-dmqpwcec></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" data-astro-cid-dmqpwcec></path></svg> <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-astro-cid-dmqpwcec><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" data-astro-cid-dmqpwcec></path></svg> </button> <a', ' class="btn btn--primary nav-cta" data-astro-cid-dmqpwcec>Subscribe</a> </nav> <details class="menu" data-astro-cid-dmqpwcec> <summary aria-label="Menu" data-astro-cid-dmqpwcec><span data-astro-cid-dmqpwcec></span><span data-astro-cid-dmqpwcec></span><span data-astro-cid-dmqpwcec></span></summary> <div class="menu-panel" data-astro-cid-dmqpwcec> ', ' <button type="button" class="theme-toggle theme-toggle--row" data-theme-toggle aria-label="Toggle dark mode" data-astro-cid-dmqpwcec> <span class="tt-label" data-astro-cid-dmqpwcec>Dark mode</span> <svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-dmqpwcec><circle cx="12" cy="12" r="4.5" data-astro-cid-dmqpwcec></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" data-astro-cid-dmqpwcec></path></svg> <svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-astro-cid-dmqpwcec><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" data-astro-cid-dmqpwcec></path></svg> </button> <a', ` class="btn btn--primary" data-astro-cid-dmqpwcec>Subscribe</a> </div> </details> </div> </header>  <script>
  (() => {
    const root = document.documentElement;
    const meta = document.getElementById('theme-color');
    const colors = { light: '#ffffff', dark: '#15171a' };
    const sync = () => {
      const t = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      if (meta) meta.setAttribute('content', colors[t]);
    };
    sync();
    // click anywhere outside the menu closes it
    document.addEventListener('click', (e) => {
      document.querySelectorAll('details.menu[open]').forEach((d) => {
        if (!d.contains(e.target)) d.removeAttribute('open');
      });
    });
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        sync();
      });
    });
  })();
<\/script>`])), maybeRenderHead(), addAttribute(u("/"), "href"), addAttribute(`${show.name} home`, "aria-label"), renderTemplate`<span class="brand-sub" data-astro-cid-dmqpwcec>${show.tagline}</span>`, featured.map((l) => renderTemplate`<div class="dropdown" data-astro-cid-dmqpwcec> <a${addAttribute(u(l.href), "href")}${addAttribute(["nav-link", { active: isActive(l.href) }], "class:list")} data-astro-cid-dmqpwcec>${l.label}</a> <div class="dropdown-panel" data-astro-cid-dmqpwcec> ${l.dropdown.map((d) => renderTemplate`<a${addAttribute(u(d.href), "href")} class="dropdown-link" data-astro-cid-dmqpwcec>${d.label}</a>`)} </div> </div>`), links.map((l) => renderTemplate`<a${addAttribute(u(l.href), "href")}${addAttribute(["nav-link", { active: isActive(l.href) }], "class:list")} data-astro-cid-dmqpwcec>${l.label}</a>`), addAttribute(u("/contact#subscribe"), "href"), [...featured, ...links].map((l) => renderTemplate`<a${addAttribute(u(l.href), "href")} class="nav-link" data-astro-cid-dmqpwcec>${l.label}</a>`), addAttribute(u("/contact#subscribe"), "href"));
}, "/Users/derrida/worktree/src/components/Nav.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer class="site-footer" data-astro-cid-sz7xmlte> <div class="wrap foot-row" data-astro-cid-sz7xmlte> <span class="brand-mark" data-astro-cid-sz7xmlte><span class="brand-word" data-astro-cid-sz7xmlte>Thinking</span><span class="brand-with" data-astro-cid-sz7xmlte>With</span><span class="ellip" data-astro-cid-sz7xmlte>…</span></span> <span class="listen-line" data-astro-cid-sz7xmlte> <span class="listen-label" data-astro-cid-sz7xmlte>listen to us on</span> <a${addAttribute(listen.apple, "href")} target="_blank" rel="noopener" data-astro-cid-sz7xmlte>Apple Podcasts</a> <a${addAttribute(listen.spotify, "href")} target="_blank" rel="noopener" data-astro-cid-sz7xmlte>Spotify</a> <a${addAttribute(listen.rss, "href")} target="_blank" rel="noopener" data-astro-cid-sz7xmlte>RSS</a> </span> </div> </footer> `;
}, "/Users/derrida/worktree/src/components/Footer.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://street-labs.github.io");
const $$Base = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Base;
  const {
    title,
    description = show.description,
    // Site-wide social card: the homepage wordmark on white (nstreet, 2026-10-29),
    // not a season cover. Swap when the real logo lands.
    ogImage = "/covers/site-card.png"
  } = Astro2.props;
  const fullTitle = title ? `${title} \xB7 ${show.name}` : [show.name, show.tagline].filter(Boolean).join(" ");
  const canonical = new URL(Astro2.url.pathname, Astro2.site ?? Astro2.url).href;
  return renderTemplate(_a || (_a = __template([`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>
      (() => {
        try {
          const stored = localStorage.getItem('theme');
          const theme =
            stored ||
            (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
          document.documentElement.setAttribute('data-theme', theme);
          const meta = { light: '#ffffff', dark: '#15171a' };
          document.documentElement.dataset.themeColor = meta[theme] || meta.light;
        } catch (e) {}
      })();
    <\/script><title>`, '</title><meta name="description"', '><link rel="canonical"', '><meta property="og:type" content="website"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" id="theme-color" content="#ffffff"><link rel="icon"', ' type="image/svg+xml"><link rel="alternate" type="application/rss+xml"', ' href="https://anchor.fm/s/4d44a168/podcast/rss"><script data-goatcounter="https://thinkingwith.goatcounter.com/count" async src="https://gc.zgo.at/count.js"><\/script>', '</head> <body> <a href="#main" class="skip">Skip to content</a> ', ' <main id="main"> ', " </main> ", "  <!-- one podcast plays at a time: starting any <audio> pauses the others (john m, 2026-10) --> <script>\n      document.addEventListener(\n        'play',\n        (e) => {\n          const el = e.target;\n          if (!el || el.tagName !== 'AUDIO') return;\n          for (const a of document.querySelectorAll('audio')) {\n            if (a !== el && !a.paused) a.pause();\n          }\n        },\n        true\n      );\n    <\/script> <script>\n      // Podcast player extras (nstreet, 2026-12): 15s skip buttons, and a\n      // timestamp tooltip that follows the cursor over the native seek bar.\n      (() => {\n        const fmt = (s) => {\n          s = Math.max(0, Math.floor(s || 0));\n          const h = Math.floor(s / 3600);\n          const m = Math.floor((s % 3600) / 60);\n          const sec = s % 60;\n          return h\n            ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`\n            : `${m}:${String(sec).padStart(2, '0')}`;\n        };\n\n        // Native control insets differ by engine; Chromium's elapsed-time label\n        // pushes the timeline well right of the play button (measured on macOS).\n        const chromium = /Chrome|Chromium|Edg\\//.test(navigator.userAgent);\n        const leftInset = chromium ? 155 : 55;\n        const rightInset = chromium ? 92 : 80;\n\n        const tip = document.createElement('div');\n        tip.className = 'p-time-tip';\n        tip.hidden = true;\n        document.body.appendChild(tip);\n        window.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });\n\n        for (const audio of document.querySelectorAll('.ep-player audio')) {\n          if (audio.dataset.enhanced) continue;\n          audio.dataset.enhanced = '1';\n\n          const shell = document.createElement('div');\n          shell.className = 'p-shell';\n          audio.before(shell);\n          shell.appendChild(audio);\n\n          const btns = document.createElement('div');\n          btns.className = 'p-btns';\n          for (const [delta, label, name] of [\n            [-15, '\u221215s', 'Back 15 seconds'],\n            [15, '+15s', 'Forward 15 seconds'],\n          ]) {\n            const b = document.createElement('button');\n            b.type = 'button';\n            b.className = 'p-btn';\n            b.textContent = label;\n            b.setAttribute('aria-label', name);\n            b.addEventListener('click', () => {\n              const end = Number.isFinite(audio.duration) ? audio.duration : Infinity;\n              audio.currentTime = Math.min(Math.max(0, audio.currentTime + delta), end);\n            });\n            btns.appendChild(b);\n          }\n          shell.appendChild(btns);\n\n          audio.addEventListener('pointermove', (e) => {\n            const r = audio.getBoundingClientRect();\n            const left = Math.min(leftInset, r.width * 0.55);\n            const right = Math.min(rightInset, r.width * 0.35);\n            const usable = r.width - left - right;\n            const d = audio.duration;\n            if (usable <= 4 || !Number.isFinite(d) || d <= 0) { tip.hidden = true; return; }\n            const x = e.clientX - r.left;\n            if (x < left || x > r.width - right) { tip.hidden = true; return; }\n            const ratio = Math.min(1, Math.max(0, (x - left) / usable));\n            tip.textContent = fmt(ratio * d);\n            tip.style.left = `${e.clientX}px`;\n            tip.style.top = `${Math.max(4, r.top - 30)}px`;\n            tip.hidden = false;\n          });\n          audio.addEventListener('pointerleave', () => { tip.hidden = true; });\n        }\n      })();\n    <\/script> </body> </html>"], [`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>
      (() => {
        try {
          const stored = localStorage.getItem('theme');
          const theme =
            stored ||
            (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
          document.documentElement.setAttribute('data-theme', theme);
          const meta = { light: '#ffffff', dark: '#15171a' };
          document.documentElement.dataset.themeColor = meta[theme] || meta.light;
        } catch (e) {}
      })();
    <\/script><title>`, '</title><meta name="description"', '><link rel="canonical"', '><meta property="og:type" content="website"><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" id="theme-color" content="#ffffff"><link rel="icon"', ' type="image/svg+xml"><link rel="alternate" type="application/rss+xml"', ' href="https://anchor.fm/s/4d44a168/podcast/rss"><script data-goatcounter="https://thinkingwith.goatcounter.com/count" async src="https://gc.zgo.at/count.js"><\/script>', '</head> <body> <a href="#main" class="skip">Skip to content</a> ', ' <main id="main"> ', " </main> ", "  <!-- one podcast plays at a time: starting any <audio> pauses the others (john m, 2026-10) --> <script>\n      document.addEventListener(\n        'play',\n        (e) => {\n          const el = e.target;\n          if (!el || el.tagName !== 'AUDIO') return;\n          for (const a of document.querySelectorAll('audio')) {\n            if (a !== el && !a.paused) a.pause();\n          }\n        },\n        true\n      );\n    <\/script> <script>\n      // Podcast player extras (nstreet, 2026-12): 15s skip buttons, and a\n      // timestamp tooltip that follows the cursor over the native seek bar.\n      (() => {\n        const fmt = (s) => {\n          s = Math.max(0, Math.floor(s || 0));\n          const h = Math.floor(s / 3600);\n          const m = Math.floor((s % 3600) / 60);\n          const sec = s % 60;\n          return h\n            ? \\`\\${h}:\\${String(m).padStart(2, '0')}:\\${String(sec).padStart(2, '0')}\\`\n            : \\`\\${m}:\\${String(sec).padStart(2, '0')}\\`;\n        };\n\n        // Native control insets differ by engine; Chromium's elapsed-time label\n        // pushes the timeline well right of the play button (measured on macOS).\n        const chromium = /Chrome|Chromium|Edg\\\\//.test(navigator.userAgent);\n        const leftInset = chromium ? 155 : 55;\n        const rightInset = chromium ? 92 : 80;\n\n        const tip = document.createElement('div');\n        tip.className = 'p-time-tip';\n        tip.hidden = true;\n        document.body.appendChild(tip);\n        window.addEventListener('scroll', () => { tip.hidden = true; }, { passive: true });\n\n        for (const audio of document.querySelectorAll('.ep-player audio')) {\n          if (audio.dataset.enhanced) continue;\n          audio.dataset.enhanced = '1';\n\n          const shell = document.createElement('div');\n          shell.className = 'p-shell';\n          audio.before(shell);\n          shell.appendChild(audio);\n\n          const btns = document.createElement('div');\n          btns.className = 'p-btns';\n          for (const [delta, label, name] of [\n            [-15, '\u221215s', 'Back 15 seconds'],\n            [15, '+15s', 'Forward 15 seconds'],\n          ]) {\n            const b = document.createElement('button');\n            b.type = 'button';\n            b.className = 'p-btn';\n            b.textContent = label;\n            b.setAttribute('aria-label', name);\n            b.addEventListener('click', () => {\n              const end = Number.isFinite(audio.duration) ? audio.duration : Infinity;\n              audio.currentTime = Math.min(Math.max(0, audio.currentTime + delta), end);\n            });\n            btns.appendChild(b);\n          }\n          shell.appendChild(btns);\n\n          audio.addEventListener('pointermove', (e) => {\n            const r = audio.getBoundingClientRect();\n            const left = Math.min(leftInset, r.width * 0.55);\n            const right = Math.min(rightInset, r.width * 0.35);\n            const usable = r.width - left - right;\n            const d = audio.duration;\n            if (usable <= 4 || !Number.isFinite(d) || d <= 0) { tip.hidden = true; return; }\n            const x = e.clientX - r.left;\n            if (x < left || x > r.width - right) { tip.hidden = true; return; }\n            const ratio = Math.min(1, Math.max(0, (x - left) / usable));\n            tip.textContent = fmt(ratio * d);\n            tip.style.left = \\`\\${e.clientX}px\\`;\n            tip.style.top = \\`\\${Math.max(4, r.top - 30)}px\\`;\n            tip.hidden = false;\n          });\n          audio.addEventListener('pointerleave', () => { tip.hidden = true; });\n        }\n      })();\n    <\/script> </body> </html>"])), fullTitle, addAttribute(description, "content"), addAttribute(canonical, "href"), addAttribute(fullTitle, "content"), addAttribute(description, "content"), addAttribute(new URL(u(ogImage), Astro2.site ?? Astro2.url).href, "content"), addAttribute(u("/favicon.svg"), "href"), addAttribute(show.name, "title"), renderHead(), renderComponent($$result, "Nav", $$Nav, {}), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, {}));
}, "/Users/derrida/worktree/src/layouts/Base.astro", void 0);

export { $$Base as $ };
