import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { u } from '../chunks/url_Ch-I_CUs.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const linkSections = [
  {
    slug: "vibes",
    title: "Podcasts we like to listen to",
    items: [
      { label: "The Partially Examined Life", url: "https://partiallyexaminedlife.com/", image: "/links/pel.jpg" },
      { label: "In Our Time (BBC Radio 4)", url: "https://www.bbc.co.uk/programmes/b006qykl", image: "/links/in-our-time.jpg" },
      { label: "Why Theory", url: "https://soundcloud.com/whytheory", image: "/links/why-theory.jpg" }
    ]
  },
  {
    slug: "scholarly",
    title: "Academic presses and journals we read",
    items: [
      { label: "Northwestern University Press — Studies in Phenomenology", url: "https://nupress.northwestern.edu/", note: "Continental philosophy in translation." },
      { label: "University of Chicago Press", url: "https://press.uchicago.edu/" },
      { label: "Philosophy & Rhetoric (Penn State University Press)", url: "https://www.psupress.org/journals/jnls_pr.html" },
      { label: "Rhetoric Society Quarterly", url: "https://www.tandfonline.com/journals/rrsq20" },
      { label: "Rhetoric Review", url: "https://www.tandfonline.com/journals/hrhr20" },
      { label: "Provocations", url: "https://www.provocationsbooks.com" }
    ]
  }
];

const $$Links = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Links", "description": "Presses and journals, and podcasts we're vibing with.", "data-astro-cid-au7rboj5": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-au7rboj5> <div class="wrap" data-astro-cid-au7rboj5> <p class="eyebrow" data-astro-cid-au7rboj5>Links</p> <div class="sections" data-astro-cid-au7rboj5> ${linkSections.map((sec) => renderTemplate`<section class="lsec"${addAttribute(sec.slug, "id")} data-astro-cid-au7rboj5> <div class="lsec-head" data-astro-cid-au7rboj5> <h2 data-astro-cid-au7rboj5>${sec.title}</h2> </div> ${sec.items.some((i) => i.image) && renderTemplate`<ul class="lgrid" data-astro-cid-au7rboj5> ${sec.items.filter((i) => i.image).map((item) => renderTemplate`<li data-astro-cid-au7rboj5> <a class="lcard"${addAttribute(item.url, "href")} target="_blank" rel="noopener" data-astro-cid-au7rboj5> <img${addAttribute(u(item.image), "src")}${addAttribute(item.label, "alt")} width="300" height="300" loading="lazy" data-astro-cid-au7rboj5> </a> </li>`)} </ul>`} ${sec.items.some((i) => !i.image) && renderTemplate`<ul class="llist" data-astro-cid-au7rboj5> ${sec.items.filter((i) => !i.image).map((item) => renderTemplate`<li class="litem" data-astro-cid-au7rboj5> ${item.url ? renderTemplate`<a${addAttribute(item.url, "href")} target="_blank" rel="noopener" data-astro-cid-au7rboj5>${item.label}</a>` : renderTemplate`<span class="litem-label" data-astro-cid-au7rboj5>${item.label}</span>`} ${item.note && renderTemplate`<span class="lnote muted" data-astro-cid-au7rboj5>${item.note}</span>`} ${item.links?.map((l) => renderTemplate`<a class="lsub"${addAttribute(l.url, "href")} target="_blank" rel="noopener" data-astro-cid-au7rboj5>${l.label}</a>`)} ${item.subs?.map((sub) => renderTemplate`<span class="litem-sub" data-astro-cid-au7rboj5> <span class="litem-label" data-astro-cid-au7rboj5>${sub.label}</span> ${sub.links.map((l) => renderTemplate`<a class="lsub"${addAttribute(l.url, "href")} target="_blank" rel="noopener" data-astro-cid-au7rboj5>${l.label}</a>`)} </span>`)} </li>`)} </ul>`} </section>`)} </div> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/links.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/links.astro";
const $$url = "/thinking-with-staging/links";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Links,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
