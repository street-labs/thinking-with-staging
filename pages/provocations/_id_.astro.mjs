import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$ProvComments } from '../../chunks/ProvComments_CTe7BoFs.mjs';
import { p as provocations, d as displayDate } from '../../chunks/provocations_DkrjsZzX.mjs';
import { u } from '../../chunks/url_Ch-I_CUs.mjs';
/* empty css                                   */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return provocations.map((p) => ({ params: { id: p.id }, props: { p } }));
}
const $$id = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { p } = Astro2.props;
  const plain = p.text.replace(/[“”"']/g, "").slice(0, 120);
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": `Provocation \xB7 ${plain}`, "description": plain, "data-astro-cid-ufo23qdu": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section page" data-astro-cid-ufo23qdu> <div class="wrap" data-astro-cid-ufo23qdu> <a${addAttribute(u("/provocations"), "href")} class="back" data-astro-cid-ufo23qdu>← Back to provocations</a> <article class="prov" data-astro-cid-ufo23qdu> <span class="num" data-astro-cid-ufo23qdu>${displayDate(p.date)}</span> <h1 class="head" data-astro-cid-ufo23qdu>${p.text}</h1> ${p.author && renderTemplate`<a class="byline"${addAttribute(`https://njump.me/${p.nevent}`, "href")} target="_blank" rel="noopener" data-astro-cid-ufo23qdu>${p.author}</a>`} ${renderComponent($$result2, "ProvComments", $$ProvComments, { "id": p.id, "data-astro-cid-ufo23qdu": true })} </article> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/provocations/[id].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/provocations/[id].astro";
const $$url = "/thinking-with-staging/provocations/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
