import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
/* empty css                                    */
/* empty css                                     */
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import 'clsx';
import { d as displayDate, p as provocations } from '../../chunks/provocations_DkrjsZzX.mjs';
import { u } from '../../chunks/url_Ch-I_CUs.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro$1 = createAstro("https://street-labs.github.io");
const $$Prov = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Prov;
  const { p, href, idx = 0 } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<blockquote class="provocation"${addAttribute(`--i:${idx}`, "style")} data-astro-cid-emrlvcie> <span class="num" data-astro-cid-emrlvcie>${displayDate(p.date)}</span> <span class="txt" data-astro-cid-emrlvcie>${href ? renderTemplate`<a class="prov-link"${addAttribute(href, "href")} data-astro-cid-emrlvcie>${p.text}</a>` : p.text}</span> ${p.author && renderTemplate`<a class="byline"${addAttribute(`https://njump.me/${p.nevent}`, "href")} target="_blank" rel="noopener" data-astro-cid-emrlvcie>${p.author}</a>`} </blockquote> `;
}, "/Users/derrida/worktree/src/components/Prov.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  const pages = Math.max(1, Math.ceil(provocations.length / 10));
  return Array.from({ length: pages }, (_, i) => ({
    // page 1 is /provocations itself; the rest are /provocations/2, /3…
    params: { page: i === 0 ? void 0 : String(i + 1) }
  }));
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const pageNo = Number(Astro2.params.page ?? 1);
  const pageCount = Math.max(1, Math.ceil(provocations.length / 10));
  const pageProvs = provocations.slice((pageNo - 1) * 10, pageNo * 10);
  const provHref = (n) => u(n === 1 ? "/provocations" : `/provocations/${n}`);
  const pageItems = (() => {
    if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);
    const keep = [.../* @__PURE__ */ new Set([1, pageNo - 1, pageNo, pageNo + 1, pageCount])].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b);
    return keep.flatMap((n, i) => i && n - keep[i - 1] > 1 ? ["\u2026", n] : [n]);
  })();
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Provocations", "description": "Provocations from Thinking With\u2026", "data-astro-cid-ebbmai5d": true }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template([" <script>\n    // Before first paint: with JS on and motion allowed, arm the typewriter.\n    try {\n      if (!matchMedia('(prefers-reduced-motion: reduce)').matches)\n        document.documentElement.classList.add('typing');\n    } catch {}\n  <\/script> ", '<section class="section page" data-astro-cid-ebbmai5d> <div class="wrap cols" data-astro-cid-ebbmai5d> <header class="head" data-astro-cid-ebbmai5d> <a', ' class="back" data-astro-cid-ebbmai5d>\u2190 Back to writings</a>  <h1 class="title" data-astro-cid-ebbmai5d>Provocations</h1>   <p class="subtitle" data-astro-cid-ebbmai5d>to make you reflect, grin, and maybe even write</p>  <p class="hint" data-astro-cid-ebbmai5d>(click on the provocation to respond)</p> </header> <aside class="panel" data-astro-cid-ebbmai5d> <div class="figure" data-astro-cid-ebbmai5d> <img class="art"', ' alt="" width="1200" height="1200" data-astro-cid-ebbmai5d>  <img class="frame"', ' alt="" aria-hidden="true" width="1000" height="842" data-astro-cid-ebbmai5d> </div> </aside> <div class="feed" data-astro-cid-ebbmai5d> ', " ", " </div> </div> </section> <script>\n    // Spray (nstreet, 2026-12-16): the word and the framed picture arrive as\n    // if from a spray can - paint lands in speckles, the coat thickens each\n    // beat, and the shape solidifies. Both use the same mechanic: an\n    // accumulating speckle mask laid over the real element, so the text stays\n    // selectable and the art stays a real <img>; the mask is dropped at the\n    // end and nothing is left behind to smudge the rendering.\n    (() => {\n      if (!document.documentElement.classList.contains('typing')) return;\n      const titleEl = document.querySelector('.title');\n      const subEl = document.querySelector('.subtitle');\n      const hintEl = document.querySelector('.hint');\n      const artEl = document.querySelector('.art');\n\n      // A coat: random dots of paint, denser and fatter as the steps go, with\n      // the last coat laid solid so the shape finishes clean.\n      const spray = (el, steps, ms) =>\n        new Promise((done) => {\n          const box = el.getBoundingClientRect();\n          const W = Math.max(1, Math.ceil(box.width));\n          const H = Math.max(1, Math.ceil(box.height));\n          const mask = document.createElement('canvas');\n          mask.width = W;\n          mask.height = H;\n          const mx = mask.getContext('2d');\n          let step = 0;\n          (function coat() {\n            const dots = Math.max(140, Math.round((W * H) / 420));\n            mx.fillStyle = '#fff';\n            for (let i = 0; i < dots; i++) {\n              const r = 0.4 + Math.random() * (0.7 + step * 0.45);\n              mx.beginPath();\n              mx.arc(Math.random() * W, Math.random() * H, r, 0, 6.283);\n              mx.fill();\n            }\n            const last = step >= steps - 1;\n            if (last) mx.fillRect(0, 0, W, H);\n            const url = 'url(' + mask.toDataURL() + ')';\n            el.style.webkitMaskImage = url;\n            el.style.maskImage = url;\n            el.style.webkitMaskSize = '100% 100%';\n            el.style.maskSize = '100% 100%';\n            el.style.maskRepeat = 'no-repeat';\n            if (last) {\n              el.style.maskImage = '';\n              el.style.webkitMaskImage = '';\n              done();\n              return;\n            }\n            step += 1;\n            setTimeout(coat, ms);\n          })();\n        });\n\n      const subText = subEl ? subEl.textContent : '';\n\n      const beat = (ms) => new Promise((r) => setTimeout(r, ms));\n\n      (async () => {\n        // 1. the word is sprayed on\n        titleEl.style.visibility = 'visible';\n        await spray(titleEl, 10, 90);\n\n        // 2. the picture is sprayed into its frame while the subtitle, one beat\n        //    behind the word, gets its own coat (nstreet, 2026-12-16)\n        artEl.style.visibility = 'visible';\n        const art = spray(artEl, 12, 110);\n        await beat(220);\n        if (subEl && subText) {\n          subEl.style.visibility = 'visible';\n          await spray(subEl, 9, 85);\n        }\n        // the hint arrives with the finished subtitle - it never types itself\n        if (hintEl) hintEl.style.setProperty('visibility', 'visible');\n        await art;\n      })();\n    })();\n  <\/script> "])), maybeRenderHead(), addAttribute(u("/writing"), "href"), addAttribute(u("/covers/provocations-card.jpg"), "src"), addAttribute(u("/covers/prov-frame.jpg"), "src"), pageProvs.map((p, i) => renderTemplate`${renderComponent($$result2, "Prov", $$Prov, { "p": p, "href": u(`/provocations/${p.id}`), "idx": i, "data-astro-cid-ebbmai5d": true })}`), pageCount > 1 && renderTemplate`<nav class="pager" aria-label="Provocations pages" data-astro-cid-ebbmai5d> ${pageNo > 1 ? renderTemplate`<a class="page-link"${addAttribute(provHref(pageNo - 1), "href")} rel="prev" data-astro-cid-ebbmai5d>← Previous</a>` : renderTemplate`<span class="page-link is-off" aria-hidden="true" data-astro-cid-ebbmai5d>← Previous</span>`} <span class="pages" data-astro-cid-ebbmai5d> ${pageItems.map((n) => n === "\u2026" ? renderTemplate`<span class="gap" data-astro-cid-ebbmai5d>…</span>` : n === pageNo ? renderTemplate`<span class="page-num is-current" aria-current="page" data-astro-cid-ebbmai5d>${n}</span>` : renderTemplate`<a class="page-num"${addAttribute(provHref(n), "href")} data-astro-cid-ebbmai5d>${n}</a>`)} </span> ${pageNo < pageCount ? renderTemplate`<a class="page-link"${addAttribute(provHref(pageNo + 1), "href")} rel="next" data-astro-cid-ebbmai5d>Next →</a>` : renderTemplate`<span class="page-link is-off" aria-hidden="true" data-astro-cid-ebbmai5d>Next →</span>`} </nav>`) })}   `;
}, "/Users/derrida/worktree/src/pages/provocations/[...page].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/provocations/[...page].astro";
const $$url = "/thinking-with-staging/provocations/[...page]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
