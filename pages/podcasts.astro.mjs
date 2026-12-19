import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$SeasonCard } from '../chunks/SeasonCard_BuqD4ObA.mjs';
import { $ as $$SubscribeLinks } from '../chunks/SubscribeLinks_D9muBJc4.mjs';
import { b as seasons, a as allEpisodes, u, c as standaloneSeason } from '../chunks/url_Ch-I_CUs.mjs';
/* empty css                                    */
export { renderers } from '../renderers.mjs';

const $$Podcasts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Podcasts", "description": "Six seasons of Thinking With\u2026 \u2014 Hegel, Deleuze, Heidegger, Derrida, and Nietzsche, read slowly and closely.", "data-astro-cid-5k7fbrfe": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-5k7fbrfe> <div class="wrap" data-astro-cid-5k7fbrfe> <p class="eyebrow" data-astro-cid-5k7fbrfe>Podcasts</p> <div class="sub" data-astro-cid-5k7fbrfe>${renderComponent($$result2, "SubscribeLinks", $$SubscribeLinks, { "size": "sm", "data-astro-cid-5k7fbrfe": true })}</div> <div class="grid" data-astro-cid-5k7fbrfe> ${seasons.filter((s) => s.status === "published").map((s) => renderTemplate`${renderComponent($$result2, "SeasonCard", $$SeasonCard, { "season": s, "data-astro-cid-5k7fbrfe": true })}`)} </div> </div> </section> <section class="section" data-astro-cid-5k7fbrfe> <div class="wrap" data-astro-cid-5k7fbrfe> <p class="eyebrow" data-astro-cid-5k7fbrfe>Standalone Episodes</p> <div class="grid" data-astro-cid-5k7fbrfe> ${allEpisodes.filter((e) => !e.seasonSlug).map((ep) => renderTemplate`${renderComponent($$result2, "SeasonCard", $$SeasonCard, { "season": standaloneSeason(ep), "href": u(`/episodes/${ep.slug}`), "kicker": "Standalone episode", "alt": `${ep.title} cover art`, "data-astro-cid-5k7fbrfe": true })}`)} </div> </div> </section> <section class="section" data-astro-cid-5k7fbrfe> <div class="wrap" data-astro-cid-5k7fbrfe> <p class="eyebrow" data-astro-cid-5k7fbrfe>Upcoming Seasons</p> <div class="grid" data-astro-cid-5k7fbrfe> ${seasons.filter((s) => s.status === "in-production").map((s) => renderTemplate`${renderComponent($$result2, "SeasonCard", $$SeasonCard, { "season": s, "data-astro-cid-5k7fbrfe": true })}`)} </div> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/podcasts.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/podcasts.astro";
const $$url = "/thinking-with-staging/podcasts";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Podcasts,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
