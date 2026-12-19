import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { getCollection } from '../chunks/_astro_content_DPqZmn7I.mjs';
import { u, a as allEpisodes } from '../chunks/url_Ch-I_CUs.mjs';
import { p as provocations } from '../chunks/provocations_DkrjsZzX.mjs';
import { l as lectures } from '../chunks/lectures_B1EJbbWi.mjs';
import { l as loadSignedEvents } from '../chunks/events_ZJH9RuiV.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const endpoint = "https://thinkingwith-subscribe.leannehindman.workers.dev";
  const targets = {};
  for (const p of provocations) {
    targets[p.id] = { title: p.text, href: u(`/provocations/${p.id}`), kind: "provocation" };
  }
  for (const post of await getCollection("writing")) {
    targets[`essay-${post.slug}`] = { title: post.data.title, href: u(`/writing/${post.slug}`), kind: "essay" };
  }
  for (const ev of loadSignedEvents()) {
    targets[`essay-${ev.slug}`] = { title: ev.title, href: u(`/writing/${ev.slug}`), kind: "essay" };
  }
  for (const lec of lectures) {
    targets[`lecture-${lec.id}`] = { title: lec.title, href: u(`/lectures/${lec.id}`), kind: "lecture" };
  }
  for (const ep of allEpisodes) {
    targets[ep.guid] = { title: ep.title, href: u(`/episodes/${ep.slug}/comments`), kind: "podcast" };
  }
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Echoes", "description": "Responses to Thinking With\u2026", "data-astro-cid-dmdrjyx6": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section page" data-astro-cid-dmdrjyx6> <div class="wrap" data-astro-cid-dmdrjyx6> <h1 class="title" data-astro-cid-dmdrjyx6>Echoes</h1> <p class="subhead" data-astro-cid-dmdrjyx6>
Where the conversations are happening on <span class="tw" data-astro-cid-dmdrjyx6>Thinking</span><span class="tw-with" data-astro-cid-dmdrjyx6>With</span> </p> <div class="feed" id="echo-feed"${addAttribute(endpoint, "data-endpoint")}${addAttribute(JSON.stringify(targets), "data-targets")} data-astro-cid-dmdrjyx6> <p class="msg" data-astro-cid-dmdrjyx6>Loading echoes…</p> </div> </div> </section> ` })}  `;
}, "/Users/derrida/worktree/src/pages/echoes/index.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/echoes/index.astro";
const $$url = "/thinking-with-staging/echoes";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
