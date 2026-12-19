import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$EpisodeItem } from '../../chunks/EpisodeItem_Bm1T9JJV.mjs';
import { $ as $$SubscribeLinks } from '../../chunks/SubscribeLinks_D9muBJc4.mjs';
import { d as series, u } from '../../chunks/url_Ch-I_CUs.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return series.map((sr) => ({ params: { slug: sr.slug }, props: { item: sr } }));
}
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { item } = Astro2.props;
  const oneOffs = [];
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": item.title, "description": item.blurb, "data-astro-cid-n7wrilah": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section"${addAttribute(`--accent:${item.accent}`, "style")} data-astro-cid-n7wrilah> <div class="wrap" data-astro-cid-n7wrilah> <a${addAttribute(u("/podcasts"), "href")} class="back" data-astro-cid-n7wrilah>← All podcasts</a> <p class="eyebrow" style="color:var(--accent)" data-astro-cid-n7wrilah>Series</p> <h1 class="title" data-astro-cid-n7wrilah>${item.title}</h1> <p class="tag" data-astro-cid-n7wrilah>${item.tagline}</p> <p class="lede prose-wrap" data-astro-cid-n7wrilah>${item.blurb}</p> ${oneOffs.length > 0 ? renderTemplate`<div class="eps" data-astro-cid-n7wrilah> ${oneOffs.map((ep) => renderTemplate`${renderComponent($$result2, "EpisodeItem", $$EpisodeItem, { "episode": ep, "accent": item.accent, "data-astro-cid-n7wrilah": true })}`)} </div>` : renderTemplate`<div class="soon card" data-astro-cid-n7wrilah> <h2 data-astro-cid-n7wrilah>Coming soon</h2> <p class="muted" data-astro-cid-n7wrilah>
This segment is on the way. Subscribe and you'll catch it the moment it lands.
</p> ${renderComponent($$result2, "SubscribeLinks", $$SubscribeLinks, { "size": "sm", "data-astro-cid-n7wrilah": true })} </div>`} </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/series/[slug].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/series/[slug].astro";
const $$url = "/thinking-with-staging/series/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
