import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute, F as Fragment, u as unescapeHTML } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$EpisodeItem } from '../../chunks/EpisodeItem_Bm1T9JJV.mjs';
import { $ as $$SubscribeLinks } from '../../chunks/SubscribeLinks_D9muBJc4.mjs';
import { e as episodes, b as seasons, u } from '../../chunks/url_Ch-I_CUs.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return seasons.map((s) => ({ params: { slug: s.slug }, props: { season: s } }));
}
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { season } = Astro2.props;
  const list = episodes.bySeason[String(season.number)] ?? [];
  const ordered = [...list].reverse();
  const inProduction = season.status === "in-production";
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": season.alias, "description": season.blurb.replace(/<[^>]+>/g, ""), "ogImage": season.cover ?? "/covers/season-5.png", "data-astro-cid-jrgigfsz": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="hero"${addAttribute(`--accent:${season.accent}; --accent-ink:${season.accentInk}`, "style")} data-astro-cid-jrgigfsz> <div class="wrap hero-grid" data-astro-cid-jrgigfsz> <div class="hero-art" data-astro-cid-jrgigfsz> ${season.cover ? renderTemplate`<img${addAttribute(u(season.cover), "src")}${addAttribute(`${season.alias} cover art`, "alt")} width="600" height="600" data-astro-cid-jrgigfsz>` : renderTemplate`<div class="hero-ph" data-astro-cid-jrgigfsz> <span data-astro-cid-jrgigfsz>${season.thinker}</span> <strong data-astro-cid-jrgigfsz>${season.alias}</strong> </div>`} </div> <div class="hero-text" data-astro-cid-jrgigfsz> <a${addAttribute(u("/podcasts"), "href")} class="back" data-astro-cid-jrgigfsz>← All seasons</a>  <p class="eyebrow on-accent" data-astro-cid-jrgigfsz>Season ${season.number}</p> <h1 class="hero-title" data-astro-cid-jrgigfsz>${season.alias}</h1> <p class="hero-work" data-astro-cid-jrgigfsz>Thinking With… ${season.workLead}${season.work && renderTemplate`<em data-astro-cid-jrgigfsz>${season.work}</em>`}</p> ${season.bookLinks && renderTemplate`<p class="hero-booklinks" data-astro-cid-jrgigfsz> ${season.bookLinks.map((l, i) => renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-jrgigfsz": true }, { "default": ($$result3) => renderTemplate`${i > 0 && renderTemplate`<span class="sep" aria-hidden="true" data-astro-cid-jrgigfsz>·</span>`}<a${addAttribute(l.url, "href")} target="_blank" rel="noopener" data-astro-cid-jrgigfsz>${l.label}</a> ` })}`)} </p>`} ${season.theme && renderTemplate`<p class="hero-theme" data-astro-cid-jrgigfsz>Organized around <strong data-astro-cid-jrgigfsz>${season.theme}</strong></p>`} <p class="hero-blurb" data-astro-cid-jrgigfsz>${unescapeHTML(season.blurb)}</p>  ${inProduction && renderTemplate`<p class="hero-note" data-astro-cid-jrgigfsz>${season.statusNote ? `${season.statusNote}. ` : ""}New episodes drop as they're finished — subscribe to hear them first.</p>`} ${renderComponent($$result2, "SubscribeLinks", $$SubscribeLinks, { "size": "sm", "data-astro-cid-jrgigfsz": true })} </div> </div> </section> <section class="section" data-astro-cid-jrgigfsz> <div class="wrap" data-astro-cid-jrgigfsz> ${ordered.length > 0 ? renderTemplate`<div class="eps" data-astro-cid-jrgigfsz> ${ordered.map((ep) => renderTemplate`${renderComponent($$result2, "EpisodeItem", $$EpisodeItem, { "episode": ep, "accent": season.accent, "data-astro-cid-jrgigfsz": true })}`)} </div>` : renderTemplate`<div class="empty card" data-astro-cid-jrgigfsz> <h2 data-astro-cid-jrgigfsz>In production</h2> <p class="muted" data-astro-cid-jrgigfsz>
We're recording ${season.title.replace("Thinking With\u2026 ", "")} now. Subscribe and the first
            episodes will arrive in your feed automatically.
</p> ${renderComponent($$result2, "SubscribeLinks", $$SubscribeLinks, { "size": "sm", "data-astro-cid-jrgigfsz": true })} </div>`} </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/seasons/[slug].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/seasons/[slug].astro";
const $$url = "/thinking-with-staging/seasons/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
