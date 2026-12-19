import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { u } from '../chunks/url_Ch-I_CUs.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  const categories = [
    { href: "/provocations", label: "Provocations", blurb: "To make you reflect, laugh, and write.", img: "/covers/provocations-card.jpg" },
    { href: "/tags/lectures", label: "Lectures", blurb: "Written and video", img: "/covers/lectures-card.jpg" },
    { href: "/echoes", label: "Echoes", blurb: "Responses, Comments, Thinking With\u2026", img: "/covers/echoes-card.jpg", pos: "0% 50%" },
    { href: "/tags/essays", label: "Essays", blurb: "Longer form trains of thought", img: "/covers/essays-card-2026-10.jpg" }
  ];
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Writing", "description": "Essays and reading notes from Thinking With\u2026", "data-astro-cid-cp3zdscb": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-cp3zdscb> <div class="wrap" data-astro-cid-cp3zdscb> <p class="eyebrow grid-eyebrow" data-astro-cid-cp3zdscb>Writing</p> <div class="grid" data-astro-cid-cp3zdscb> ${categories.map((c) => renderTemplate`<a${addAttribute(["wcard", "card", { hasimg: c.img }], "class:list")}${addAttribute(u(c.href), "href")} data-astro-cid-cp3zdscb> ${c.img && renderTemplate`<img class="cardimg"${addAttribute(u(c.img), "src")} alt="" loading="lazy"${addAttribute(c.pos ? `object-position: ${c.pos}` : void 0, "style")} data-astro-cid-cp3zdscb>`} <div class="capt" data-astro-cid-cp3zdscb> <h2 data-astro-cid-cp3zdscb>${c.label}</h2> <p class="blurb" data-astro-cid-cp3zdscb>${c.blurb}</p> </div> </a>`)} </div> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/writing/index.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/writing/index.astro";
const $$url = "/thinking-with-staging/writing";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
