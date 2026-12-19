import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$ProvComments } from '../../../chunks/ProvComments_CTe7BoFs.mjs';
import { a as allEpisodes, u } from '../../../chunks/url_Ch-I_CUs.mjs';
/* empty css                                          */
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return allEpisodes.filter((ep) => Boolean(ep.seasonSlug)).map((ep) => ({ params: { slug: ep.slug }, props: { ep } }));
}
const $$Comments = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Comments;
  const { ep } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": `Comments \u2014 ${ep.title}`, "description": `Join the conversation about ${ep.title}.`, "data-astro-cid-vyl4523h": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="ep-hero"${addAttribute(`--accent:${ep.accent}; --accent-ink:${ep.accentInk}`, "style")} data-astro-cid-vyl4523h> <div class="wrap" data-astro-cid-vyl4523h> <a${addAttribute(u(`/episodes/${ep.slug}`), "href")} class="back" data-astro-cid-vyl4523h>← ${ep.title}</a> <p class="eyebrow on-accent" data-astro-cid-vyl4523h> ${ep.seasonAlias}${ep.episode ? ` \xB7 Episode ${ep.episode}` : ""} </p> ${renderComponent($$result2, "ProvComments", $$ProvComments, { "id": ep.guid, "subtitle": "Join the Conversation", "data-astro-cid-vyl4523h": true })} </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/episodes/[slug]/comments.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/episodes/[slug]/comments.astro";
const $$url = "/thinking-with-staging/episodes/[slug]/comments";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Comments,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
