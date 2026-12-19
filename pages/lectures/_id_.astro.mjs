import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute, u as unescapeHTML } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$ProvComments } from '../../chunks/ProvComments_CTe7BoFs.mjs';
import { l as lectures } from '../../chunks/lectures_B1EJbbWi.mjs';
import { u } from '../../chunks/url_Ch-I_CUs.mjs';
/* empty css                                   */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return lectures.map((lec) => ({ params: { id: lec.id }, props: { lec } }));
}
const $$id = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { lec } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": `Lecture \xB7 ${lec.title}`, "description": lec.title, "data-astro-cid-ty6btgve": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section page" data-astro-cid-ty6btgve> <div class="wrap" data-astro-cid-ty6btgve> <a${addAttribute(u("/tags/lectures"), "href")} class="back" data-astro-cid-ty6btgve>← Back to lectures</a> <article class="lec" data-astro-cid-ty6btgve> <p class="num" data-astro-cid-ty6btgve>Runtime: ${lec.duration}</p> <h1 class="head" data-astro-cid-ty6btgve>${lec.title}</h1> <div class="video-wrap" data-astro-cid-ty6btgve> <iframe${addAttribute(`https://www.youtube-nocookie.com/embed/${lec.youtubeId}`, "src")}${addAttribute(lec.title, "title")} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen data-astro-cid-ty6btgve></iframe> </div> ${lec.readings && renderTemplate`<ul class="lecture-readings" data-astro-cid-ty6btgve> ${lec.readings.map((r) => renderTemplate`<li data-astro-cid-ty6btgve> <span class="rkind" data-astro-cid-ty6btgve>${r.kind}:</span>${" "} ${r.href ? renderTemplate`<a${addAttribute(r.href, "href")} target="_blank" rel="noopener" data-astro-cid-ty6btgve><span data-astro-cid-ty6btgve>${unescapeHTML(r.text)}</span></a>` : renderTemplate`<span data-astro-cid-ty6btgve>${unescapeHTML(r.text)}</span>`} </li>`)} </ul>`} ${renderComponent($$result2, "ProvComments", $$ProvComments, { "id": `lecture-${lec.id}`, "data-astro-cid-ty6btgve": true })} </article> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/lectures/[id].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/lectures/[id].astro";
const $$url = "/thinking-with-staging/lectures/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
