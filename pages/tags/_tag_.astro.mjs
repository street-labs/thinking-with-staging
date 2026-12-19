import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute, u as unescapeHTML } from '../../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$EpisodeItem } from '../../chunks/EpisodeItem_Bm1T9JJV.mjs';
import { $ as $$Diptych } from '../../chunks/Diptych_Bnpjy8kq.mjs';
import { l as lectures } from '../../chunks/lectures_B1EJbbWi.mjs';
import { getCollection } from '../../chunks/_astro_content_DPqZmn7I.mjs';
import { l as loadSignedEvents } from '../../chunks/events_ZJH9RuiV.mjs';
import { b as seasons, a as allEpisodes, u } from '../../chunks/url_Ch-I_CUs.mjs';
import { h as heroFocus, a as heroArt, b as authorAvatars } from '../../chunks/hero_BfRzPiqD.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const tags = [
  {
    slug: "critique",
    label: "Critique",
    blurb: "Our current organizing question: what critique is, what it is for, and whether it has exhausted itself."
  },
  {
    slug: "teaching",
    label: "Teaching",
    blurb: "The pedagogical thread — thinking with a text as a practice rather than a transfer of information."
  },
  {
    slug: "heidegger",
    label: "Heidegger",
    blurb: "Everything on our two Heidegger seasons and the question of what calls for thinking."
  },
  {
    slug: "affirmation",
    label: "Affirmation",
    blurb: "Eternal return, the cheerful science, and the styles of thinking that risk everything."
  },
  {
    slug: "lectures",
    label: "Lectures",
    blurb: "The following is a selection of video lectures from John’s 2026 undergraduate class on Science Fiction and Posthumanism. Links to the readings and films are available below each video"
  },
  {
    slug: "thoughts-from-the-pod",
    label: "Echoes",
    blurb: "Responses to podcast episodes"
  },
  {
    slug: "essays",
    label: "Essays",
    blurb: "Longer form trains of thought"
  },
  {
    slug: "notes",
    label: "Notes",
    blurb: "Shorter provocations, reading notes, and dispatches from the show."
  }
];

const _README = "Manual editorial tags per episode, keyed by episode GUID. These are MERGED with tags derived automatically from the season (see lib/tags.ts: Heidegger seasons -> 'heidegger', Nietzsche -> 'affirmation', a season's Critique theme -> 'critique'). Add entries like \"<guid>\": [\"teaching\", \"critique\"]. Use slugs from src/data/tags.ts. Keys starting with '_' are ignored.";
const rawEpisodeTags = {
	_README: _README,
	"1552e84e-c814-4a78-96b3-4922d9bcc707": [
	"teaching",
	"notes"
]
};

const episodeTagMap = rawEpisodeTags;
const seasonByNumber = new Map(seasons.map((s) => [s.number, s]));
function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function derivedEpisodeTags(ep) {
  const out = /* @__PURE__ */ new Set();
  const season = seasonByNumber.get(ep.season);
  if (season?.thinker?.includes("Heidegger")) out.add("heidegger");
  if (season?.thinker?.includes("Nietzsche")) out.add("affirmation");
  if (season?.theme) out.add(slugify(season.theme));
  return [...out];
}
function episodeTagsFor(ep) {
  const manual = episodeTagMap[ep.guid] ?? [];
  return Array.from(/* @__PURE__ */ new Set([...manual, ...derivedEpisodeTags(ep)]));
}
async function itemsForTag(tagSlug) {
  const posts = await getCollection("writing");
  const writing = posts.filter((p) => (p.data.tags ?? []).includes(tagSlug)).map((p) => ({
    kind: "writing",
    ts: p.data.date.valueOf(),
    slug: p.slug,
    title: p.data.title,
    description: p.data.description,
    date: p.data.date,
    author: p.data.author,
    series: p.data.series,
    draft: !!p.data.draft
  }));
  const signed = loadSignedEvents().filter((e) => e.tags.includes(tagSlug)).map((e) => ({
    kind: "writing",
    ts: e.date.valueOf(),
    slug: e.slug,
    title: e.title,
    description: e.description,
    date: e.date,
    author: e.author,
    draft: false
  }));
  const eps = allEpisodes.filter((ep) => episodeTagsFor(ep).includes(tagSlug)).map((ep) => ({ kind: "episode", ts: new Date(ep.date).valueOf(), episode: ep }));
  return [...writing, ...signed, ...eps].sort((a, b) => b.ts - a.ts);
}

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://street-labs.github.io");
function getStaticPaths() {
  return tags.map((t) => ({ params: { tag: t.slug }, props: { tag: t } }));
}
const $$tag = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$tag;
  const { tag } = Astro2.props;
  const items = await itemsForTag(tag.slug);
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": tag.label, "description": tag.blurb, "data-astro-cid-tge3q7ae": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-tge3q7ae> <div class="wrap" data-astro-cid-tge3q7ae> <a${addAttribute(u("/writing"), "href")} class="back" data-astro-cid-tge3q7ae>← Back to writings</a> <h1 class="page-title" data-astro-cid-tge3q7ae>${tag.label}</h1> ${tag.blurb && renderTemplate`<p class="lede prose-wrap" data-astro-cid-tge3q7ae>${tag.blurb}</p>`} ${tag.slug === "lectures" && lectures.length > 0 && renderTemplate`<div class="lectures" data-astro-cid-tge3q7ae> ${lectures.map((lec) => renderTemplate`<div class="card panel lecture" data-astro-cid-tge3q7ae>  <h2 class="lecture-title" data-astro-cid-tge3q7ae> <a class="lecture-link"${addAttribute(u(`/lectures/${lec.id}`), "href")} data-astro-cid-tge3q7ae>${lec.title}</a> </h2> <div class="video-wrap" data-astro-cid-tge3q7ae> <iframe${addAttribute(`https://www.youtube-nocookie.com/embed/${lec.youtubeId}?enablejsapi=1`, "src")}${addAttribute(lec.title, "title")} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen data-astro-cid-tge3q7ae></iframe> </div> <p class="lecture-runtime" data-astro-cid-tge3q7ae>Runtime: ${lec.duration}</p> ${lec.readings && renderTemplate`<ul class="lecture-readings" data-astro-cid-tge3q7ae> ${lec.readings.map((r) => renderTemplate`<li data-astro-cid-tge3q7ae> <span class="rkind" data-astro-cid-tge3q7ae>${r.kind}:</span>${" "} ${r.href ? renderTemplate`<a${addAttribute(r.href, "href")} target="_blank" rel="noopener" data-astro-cid-tge3q7ae><span data-astro-cid-tge3q7ae>${unescapeHTML(r.text)}</span></a>` : renderTemplate`<span data-astro-cid-tge3q7ae>${unescapeHTML(r.text)}</span>`} </li>`)} </ul>`} </div>`)} </div>`} ${tag.slug === "lectures" && lectures.length > 0 && renderTemplate(_a || (_a = __template(["<!-- one lecture plays at a time: YouTube's iframe API pauses the others (john m, 2026-10) -->\n        <script>\n          (() => {\n            const frames = [...document.querySelectorAll('.lecture iframe')];\n            if (!frames.length) return;\n            const players = [];\n            window.onYouTubeIframeAPIReady = () => {\n              for (const f of frames) {\n                players.push(\n                  new YT.Player(f, {\n                    events: {\n                      onStateChange: (e) => {\n                        if (e.data !== YT.PlayerState.PLAYING) return;\n                        for (const p of players) {\n                          if (p !== e.target && p.getPlayerState() === YT.PlayerState.PLAYING) p.pauseVideo();\n                        }\n                      },\n                    },\n                  })\n                );\n              }\n              window.lecturePlayers = players; // ponytail: testable handle, drop if it ever bothers anyone\n            };\n            const s = document.createElement('script');\n            s.src = 'https://www.youtube.com/iframe_api';\n            document.head.append(s);\n          })();\n        <\/script>"])))} ${items.length === 0 && !(tag.slug === "lectures" && lectures.length > 0) ? renderTemplate`<div class="empty card" data-astro-cid-tge3q7ae> <p class="muted" data-astro-cid-tge3q7ae>Nothing tagged “${tag.label}” yet — check back as we publish.</p> </div>` : renderTemplate`<div${addAttribute(["items", { "items-full": tag.slug === "essays" }], "class:list")} data-astro-cid-tge3q7ae> ${items.map(
    (it) => it.kind === "writing" ? renderTemplate`${renderComponent($$result2, "Diptych", $$Diptych, { "byline": "Essay", "title": it.title, "tagline": it.description, "author": it.author, "avatar": it.author ? authorAvatars[it.author] : void 0, "image": heroArt[it.slug], "focus": heroFocus[it.slug], "href": u(`/writing/${it.slug}`), "data-astro-cid-tge3q7ae": true })}` : renderTemplate`${renderComponent($$result2, "EpisodeItem", $$EpisodeItem, { "episode": it.episode, "accent": it.episode.accent, "data-astro-cid-tge3q7ae": true })}`
  )} </div>`} </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/tags/[tag].astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/tags/[tag].astro";
const $$url = "/thinking-with-staging/tags/[tag]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$tag,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
