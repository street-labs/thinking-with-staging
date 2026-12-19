import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { getCollection } from '../../chunks/_astro_content_DPqZmn7I.mjs';
import { u } from '../../chunks/url_Ch-I_CUs.mjs';
import { l as loadSignedEvents, e as eventParagraphs } from '../../chunks/events_ZJH9RuiV.mjs';
import { a as heroArt, h as heroFocus, b as authorAvatars } from '../../chunks/hero_BfRzPiqD.mjs';
import { $ as $$Diptych } from '../../chunks/Diptych_Bnpjy8kq.mjs';
import { $ as $$ProvComments } from '../../chunks/ProvComments_CTe7BoFs.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://street-labs.github.io");
async function getStaticPaths() {
  const posts = await getCollection("writing");
  const md = posts.map((post) => ({ params: { slug: post.slug }, props: { post } }));
  const events = loadSignedEvents().map((e) => ({ params: { slug: e.slug }, props: { event: e } }));
  return [...md, ...events];
}
const $$ = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const props = Astro2.props;
  const signed = props.event ?? null;
  const post = props.post;
  const { Content } = signed ? { Content: null } : await post.render();
  const signedCovers = {
    "owning-the-words": "/covers/owning-the-words-hero.jpg"
  };
  const slug = signed ? signed.slug : post.slug;
  const title = signed ? signed.title : post.data.title;
  const description = signed ? signed.description : post.data.description;
  const author = signed ? signed.author : post.data.author;
  const date = signed ? signed.date : post.data.date;
  const cover = signed ? signedCovers[slug] : post.data.image;
  const art = heroArt[slug] ?? cover;
  const fmt = (d) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": title, "description": description, "ogImage": cover, "data-astro-cid-zgcwdgoy": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="article" data-astro-cid-zgcwdgoy> <div class="wrap prose-wrap" data-astro-cid-zgcwdgoy> <a${addAttribute(u("/writing"), "href")} class="back" data-astro-cid-zgcwdgoy>← Writing</a> ${!art && renderTemplate`<header class="article-head" data-astro-cid-zgcwdgoy> ${!signed && post.data.series && renderTemplate`<p class="eyebrow" data-astro-cid-zgcwdgoy>${post.data.series}</p>`} <h1 data-astro-cid-zgcwdgoy>${title}</h1> <p class="article-desc" data-astro-cid-zgcwdgoy>${description}</p> <p class="article-meta muted" data-astro-cid-zgcwdgoy> ${author} · <time${addAttribute(date.toISOString(), "datetime")} data-astro-cid-zgcwdgoy>${fmt(date)}</time> ${!signed && post.data.draft && renderTemplate`<span class="pill draft" data-astro-cid-zgcwdgoy>Draft</span>`} </p> </header>`} </div> ${art && renderTemplate`<div class="wrap" data-astro-cid-zgcwdgoy> ${renderComponent($$result2, "Diptych", $$Diptych, { "byline": "Essay", "title": title, "tagline": description, "author": author, "avatar": author ? authorAvatars[author] : void 0, "image": art, "focus": heroFocus[slug], "data-astro-cid-zgcwdgoy": true })} </div>`} <div class="wrap prose-wrap" data-astro-cid-zgcwdgoy> ${signed && renderTemplate`<p class="article-meta muted verify-row" data-astro-cid-zgcwdgoy> <span class="pill draft" data-astro-cid-zgcwdgoy>Signed</span> <button id="verify-btn" type="button"${addAttribute(signed.raw, "data-ev")}${addAttribute(signed.author, "data-author")}${addAttribute(signed.npub, "data-npub")} data-astro-cid-zgcwdgoy>Verify signature</button> <button id="copy-btn" type="button"${addAttribute(signed.raw, "data-ev")} data-astro-cid-zgcwdgoy>Copy event JSON</button> <span id="verify-result" data-astro-cid-zgcwdgoy></span> </p>`} <div class="prose" data-astro-cid-zgcwdgoy> ${signed ? eventParagraphs(signed.content).map((p) => renderTemplate`<p data-astro-cid-zgcwdgoy>${p}</p>`) : renderTemplate`${renderComponent($$result2, "Content", Content, { "data-astro-cid-zgcwdgoy": true })}`} </div> ${renderComponent($$result2, "ProvComments", $$ProvComments, { "id": `essay-${slug}`, "data-astro-cid-zgcwdgoy": true })} </div> </article> ` })}   `;
}, "/Users/derrida/worktree/src/pages/writing/[...slug].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/writing/[...slug].astro";
const $$url = "/thinking-with-staging/writing/[...slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
