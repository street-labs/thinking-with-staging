import { a as createComponent, m as maybeRenderHead, b as renderTemplate, c as createAstro, d as addAttribute, r as renderComponent, F as Fragment } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { getCollection } from '../chunks/_astro_content_DPqZmn7I.mjs';
import { u, a as allEpisodes, b as seasons } from '../chunks/url_Ch-I_CUs.mjs';
import { l as loadSignedEvents } from '../chunks/events_ZJH9RuiV.mjs';
import { p as provocations, l as longProv } from '../chunks/provocations_DkrjsZzX.mjs';
import { h as heroFocus, a as heroArt, b as authorAvatars } from '../chunks/hero_BfRzPiqD.mjs';
import { $ as $$Diptych } from '../chunks/Diptych_Bnpjy8kq.mjs';
import 'clsx';
/* empty css                                 */
/* empty css                                 */
import { $ as $$SeasonCard } from '../chunks/SeasonCard_BuqD4ObA.mjs';
export { renderers } from '../renderers.mjs';

const $$HumanWordsBadge = createComponent(($$result, $$props, $$slots) => {
  const note = `We believe it is important to take responsibility for the words we generate, to get involved with language in the practice of writing. But writing involves us with more histories and more technologies than anyone can possibly account for. All of our reading and writing has been technological for our entire lives, and the recent history of LLMs (which were trained in part on our writing as well) means the entanglements are even more complex. There can be no \u201Cpurity\u201D of the \u201CHuman Words Only\u201D type. There can, however, be an acknowledgement of the responsibility we assume when writing, and the promise that the three of us were involved with generating, composing, and revising every word on these pages - and we expect the same of our contributors.`;
  return renderTemplate`${maybeRenderHead()}<div class="hw" data-astro-cid-w6u5dlqf> <button class="hw-trigger" type="button" aria-describedby="hw-note" aria-expanded="false" data-astro-cid-w6u5dlqf> <span class="hw-label" data-astro-cid-w6u5dlqf> <span class="hw-words" data-astro-cid-w6u5dlqf><span data-astro-cid-w6u5dlqf>Human</span><span data-astro-cid-w6u5dlqf>Words</span><span data-astro-cid-w6u5dlqf>Only</span></span> </span> </button> <div class="hw-note" id="hw-note" role="note" data-astro-cid-w6u5dlqf> <span class="hw-roll" data-astro-cid-w6u5dlqf> <span class="hw-roll-inner" data-astro-cid-w6u5dlqf> <span class="hw-title" data-astro-cid-w6u5dlqf>The Practice</span> ${note} </span> </span> </div> </div>  `;
}, "/Users/derrida/worktree/src/components/HumanWordsBadge.astro", void 0);

const $$ProvTagArt = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<span class="tag-art" data-astro-cid-5vzo3u7m>Provocations</span> `;
}, "/Users/derrida/worktree/src/components/ProvTagArt.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://street-labs.github.io");
const $$FeaturedLatest = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FeaturedLatest;
  const { count = 3 } = Astro2.props;
  const fmt = (d) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const essays = (await getCollection("writing")).map((p) => ({
    kind: "Essay",
    href: u(`/writing/${p.slug}`),
    title: p.data.title,
    description: p.data.description,
    dateLabel: fmt(p.data.date),
    ts: p.data.date.valueOf(),
    cover: p.data.image ? u(p.data.image) : void 0,
    author: p.data.author,
    heroImage: heroArt[p.slug],
    focus: heroFocus[p.slug],
    meta: p.data.series ? `${p.data.series} \xB7 ${p.data.author}` : p.data.author
  }));
  const eps = allEpisodes.filter((ep) => ep.slug).map((ep) => ({
    kind: ep.kind === "intro" ? "Intro" : ep.episode ? `Episode ${ep.episode}` : "Episode",
    href: u(`/episodes/${ep.slug}`),
    title: ep.title,
    description: ep.description ?? `${ep.seasonAlias} \u2014 ${ep.title}`,
    dateLabel: ep.dateLabel,
    ts: new Date(ep.date).valueOf(),
    meta: ep.seasonAlias,
    cover: ep.episodeCover ?? ep.seasonCover
  }));
  const signedCovers = {
    "owning-the-words": u("/covers/owning-the-words.svg")
  };
  const signedEssays = loadSignedEvents().map((p) => ({
    kind: "Essay",
    href: u(`/writing/${p.slug}`),
    title: p.title,
    description: p.description,
    dateLabel: fmt(p.date),
    ts: p.date.valueOf(),
    meta: p.author,
    author: p.author,
    heroImage: heroArt[p.slug],
    focus: heroFocus[p.slug],
    cover: signedCovers[p.slug]
  }));
  const provFeatures = provocations.slice(0, 1).map((p) => {
    const [m, d, y] = p.date.split("/").map(Number);
    const day = new Date(y, m - 1, d);
    return {
      kind: "Provocations",
      href: u("/provocations"),
      title: fmt(day),
      // the date serves as the header
      description: p.text,
      dateLabel: fmt(day),
      ts: day.valueOf()
    };
  });
  const byTitle = (t) => [...essays, ...signedEssays, ...eps].find((f) => f.title === t);
  const pinnedEssays = [byTitle("The Pleasure of Being Persuaded"), byTitle("Owning the Words")].filter(Boolean);
  for (const f of pinnedEssays) f.hero = true;
  const welcome = {
    kind: "Welcome",
    href: u("/about"),
    // whole card links to the about page (nstreet, 2026-10-30)
    title: 'Welcome to <span class="hc-brand">Thinking</span><span class="hc-brand-with">With</span><span class="hc-brand-ellip">\u2026</span>',
    description: (
      // Short card copy (nstreet, 2026-10-30, verbatim - never edit it here).
      // Rendered as the standard hero tagline so the type matches the other
      // non-provocation hero cards.
      "This is a place for thinking together, experimentally and joyfully. Explore our podcasts, lectures, essays, and provocations. But also reach out to us. This site exists as a gathering place to think with each other."
    ),
    dateLabel: "",
    ts: 0,
    hero: true,
    byline: "",
    // the title already says welcome
    heroImage: u("/covers/diogenes-hero-2026-12.jpg")
  };
  const pool = [...essays, ...signedEssays, ...eps].sort((a, b) => b.ts - a.ts);
  const pinned = [welcome, provFeatures[0], pinnedEssays[0], pinnedEssays[1]].filter(Boolean);
  const features = pinned.length === count ? pinned : [...pool.slice(0, count - 1), provFeatures[0]].filter(Boolean);
  return renderTemplate(_a || (_a = __template(["", '<section class="featured water" aria-roledescription="carousel" aria-label="Latest publications" data-featured data-astro-cid-pewcyc2u> <div class="wrap featured-inner" data-astro-cid-pewcyc2u> <div class="slides" data-astro-cid-pewcyc2u> ', " ", " </div> ", " </div> </section>  <script>\n  (() => {\n    const root = document.querySelector('[data-featured]');\n    if (!root) return;\n    const slides = Array.from(root.querySelectorAll('.slide, .hc-slide'));\n    const dots = Array.from(root.querySelectorAll('.dot'));\n    if (slides.length < 2) return;\n\n    let current = 0;\n    let timer = null;\n    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n    const show = (n) => {\n      current = (n + slides.length) % slides.length;\n      slides.forEach((s, i) => {\n        const on = i === current;\n        s.classList.toggle('active', on);\n        s.setAttribute('aria-hidden', on ? 'false' : 'true');\n        if (on) s.removeAttribute('tabindex');\n        else s.setAttribute('tabindex', '-1');\n      });\n      dots.forEach((d, i) => {\n        d.classList.toggle('active', i === current);\n        d.setAttribute('aria-selected', i === current ? 'true' : 'false');\n      });\n    };\n\n    const start = () => {\n      if (reduce || timer) return;\n      timer = window.setInterval(() => show(current + 1), 12000); // 12s per slide (nstreet, 2026-10-30; was 6s)\n    };\n    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };\n\n    dots.forEach((d, i) =>\n      d.addEventListener('click', () => { stop(); show(i); start(); })\n    );\n    // Pause zone is the visible card + dots, not the section: the section\n    // spans the full window width and ~80% of the viewport height, so\n    // hovering almost anywhere on the page paused the carousel (Leanne,\n    // 2026-09). focusin/focusout stay on root - they bubble.\n    root.querySelectorAll('.slides, .dots').forEach((el) => {\n      el.addEventListener('mouseenter', stop);\n      el.addEventListener('mouseleave', start);\n    });\n    root.addEventListener('focusin', stop);\n    root.addEventListener('focusout', start);\n\n    // ponytail: swipe = touchend delta, no pointer lib; add drag preview if needed\n    let touchX = null;\n    root.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });\n    root.addEventListener('touchend', (e) => {\n      if (touchX === null) return;\n      const dx = e.changedTouches[0].clientX - touchX;\n      touchX = null;\n      if (Math.abs(dx) > 40) { stop(); show(current + (dx < 0 ? 1 : -1)); start(); }\n    }, { passive: true });\n\n    // Deep link (nstreet, 2026-10): ?slide=provocations opens the carousel on\n    // the provocation card and holds it there - no autoplay; dots and swipe\n    // still work. Used by the email digest's clickable prov card.\n    const want = new URLSearchParams(location.search).get('slide');\n    const deep = want ? slides.findIndex((s) => s.dataset.kind === want) : -1;\n    if (deep > 0) { show(deep); return; }\n\n    start();\n  })();\n<\/script>"])), maybeRenderHead(), features.map((f, i) => f.hero ? renderTemplate`${renderComponent($$result, "Diptych", $$Diptych, { "class": `hc-slide${i === 0 ? " active" : ""}`, "aria-hidden": i === 0 ? "false" : "true", "tabindex": i === 0 ? void 0 : -1, "title": f.title, "byline": f.byline ?? f.kind, "tagline": f.description, "mirror": f.mirror, "author": f.author, "avatar": f.author ? authorAvatars[f.author] : void 0, "image": f.heroImage, "focus": f.focus, "href": f.href, "data-astro-cid-pewcyc2u": true })}` : renderTemplate`<a${addAttribute(f.href, "href")}${addAttribute(["slide", { active: i === 0, "has-cover": !!f.cover, prov: f.kind === "Provocations", "prov-long": f.kind === "Provocations" && longProv(f.description), crow: !!f.cover?.includes("crow"), dunes: !!f.cover?.includes("dunes"), bare: !!f.cover && !f.cover?.includes("crow") && !f.cover?.includes("dunes") }], "class:list")}${addAttribute(f.kind === "Provocations" ? "provocations" : void 0, "data-kind")}${addAttribute(f.kind === "Provocations" ? `--cover:url(${u("/covers/provocations-card.jpg")})` : f.cover ? `--cover:url(${f.cover})` : void 0, "style")}${addAttribute(f.cover && !f.cover.includes("crow") && !f.cover.includes("dunes") ? f.title : void 0, "aria-label")}${addAttribute(i, "data-slide")}${addAttribute(i === 0 ? "false" : "true", "aria-hidden")}${addAttribute(i === 0 ? void 0 : -1, "tabindex")} data-astro-cid-pewcyc2u> ${f.kind === "Provocations" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-pewcyc2u": true }, { "default": async ($$result2) => renderTemplate` <div class="prov-art" aria-hidden="true" data-astro-cid-pewcyc2u></div> <div class="prov-pane" data-astro-cid-pewcyc2u> ${renderComponent($$result2, "ProvTagArt", $$ProvTagArt, { "data-astro-cid-pewcyc2u": true })} <h2 class="slide-title" data-astro-cid-pewcyc2u>${f.title}</h2> <span class="slide-desc" data-astro-cid-pewcyc2u>${f.description}</span> </div> ` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-pewcyc2u": true }, { "default": async ($$result2) => renderTemplate` <span class="slide-kind" data-astro-cid-pewcyc2u>${f.kind}</span> <h2 class="slide-title" data-astro-cid-pewcyc2u>${f.title}</h2> <span class="slide-desc" data-astro-cid-pewcyc2u>${f.description}</span> <span class="slide-meta muted" data-astro-cid-pewcyc2u>${f.dateLabel}</span> ` })}`} </a>`), renderComponent($$result, "HumanWordsBadge", $$HumanWordsBadge, { "data-astro-cid-pewcyc2u": true }), features.length > 1 && renderTemplate`<div class="dots" role="tablist" aria-label="Choose a publication" data-astro-cid-pewcyc2u> ${features.map((f, i) => renderTemplate`<button type="button"${addAttribute(["dot", { active: i === 0 }], "class:list")}${addAttribute(i, "data-dot")} role="tab"${addAttribute(i === 0 ? "true" : "false", "aria-selected")}${addAttribute(`Show: ${f.title}`, "aria-label")} data-astro-cid-pewcyc2u></button>`)} </div>`);
}, "/Users/derrida/worktree/src/components/FeaturedLatest.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const signedCovers = {
    "owning-the-words": u("/covers/owning-the-words.svg")
  };
  const fmt = (d) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const essays = (await getCollection("writing")).map((p) => ({
    kind: "Essay",
    href: u(`/writing/${p.slug}`),
    title: p.data.title,
    description: p.data.description,
    dateLabel: fmt(p.data.date),
    ts: p.data.date.valueOf(),
    cover: p.data.image
  }));
  const eps = allEpisodes.filter((ep) => ep.slug).map((ep) => ({
    kind: ep.kind === "intro" ? "Intro" : ep.episode ? `Episode ${ep.episode}` : "Episode",
    href: u(`/episodes/${ep.slug}`),
    title: ep.title,
    description: ep.description ?? `${ep.seasonAlias} \u2014 ${ep.title}`,
    dateLabel: ep.dateLabel,
    ts: new Date(ep.date).valueOf(),
    cover: ep.episodeCover ?? ep.seasonCover,
    coverSm: ep.cardImage ?? ep.episodeCover ?? ep.seasonCover,
    seasonSlug: ep.seasonSlug
  }));
  const signedEssays = loadSignedEvents().map((p) => ({
    kind: "Essay",
    href: u(`/writing/${p.slug}`),
    title: p.title,
    description: p.description,
    dateLabel: fmt(p.date),
    ts: p.date.valueOf(),
    cover: signedCovers[p.slug]
  }));
  const seasonCards = seasons.filter((s) => eps.some((e) => e.seasonSlug === s.slug)).map((s) => {
    const list = eps.filter((e) => e.seasonSlug === s.slug);
    const cover = u(s.cardCover ?? s.cover);
    return {
      kind: `Season ${s.number}`,
      href: u(`/seasons/${s.slug}`),
      title: s.alias,
      dateLabel: `${list.length} episodes`,
      ts: new Date(list[0].date).valueOf(),
      cover,
      coverSm: cover,
      // Rendered with the podcasts page's SeasonCard (nstreet, 2026-09) instead
      // of the generic latest-item background hack.
      season: s,
      count: list.length
    };
  });
  const oneOffs = eps.filter((e) => !e.seasonSlug);
  const burnhamEp = oneOffs.find((e) => e.title.includes("Bo Burnham"));
  const burnhamCard = burnhamEp && {
    kind: "Special episode",
    href: burnhamEp.href,
    title: burnhamEp.title,
    dateLabel: burnhamEp.dateLabel,
    ts: burnhamEp.ts,
    kicker: "Special episode",
    season: {
      number: 0,
      slug: "bo-burnhams-inside",
      alias: burnhamEp.title,
      thinker: "Bo Burnham",
      work: "Bo Burnham\u2019s Inside",
      title: burnhamEp.title,
      accent: "#8C2B1B",
      accentInk: "#F6F0E1",
      status: "published",
      blurb: "",
      cover: "/covers/cards/bo-burnham-inside.jpg"
    }
  };
  const carouselTitles = /* @__PURE__ */ new Set(["Provocations", "The Pleasure of Being Persuaded", "Owning the Words"]);
  const latest = [...essays, ...signedEssays, ...seasonCards, ...burnhamCard ? [burnhamCard] : [], ...oneOffs.filter((e) => e !== burnhamEp)].sort((a, b) => b.ts - a.ts).filter((i) => !carouselTitles.has(i.title)).slice(0, 12);
  const seasonItems = latest.filter((i) => i.season);
  const otherItems = latest.filter((i) => !i.season);
  const seasonRow1 = seasonItems.slice(0, 3);
  const seasonRow2 = seasonItems.slice(3);
  const provDay = (p) => {
    const [m, d, y] = p.date.split("/").map(Number);
    return new Date(y, m - 1, d);
  };
  const provCards = provocations.slice(1, 3).filter(Boolean);
  const provCardArt = [u("/covers/provocation-9-28.jpg"), u("/covers/provocation-9-23.jpg")];
  const artClass = (item) => ({ "has-cover": !!item.cover, crow: !!item.cover?.includes("crow"), dunes: !!item.cover?.includes("dunes"), bare: !!item.cover && !item.cover?.includes("crow") && !item.cover?.includes("dunes") });
  const artStyle = (item) => item.coverSm ? `--cover:url(${item.coverSm})` : void 0;
  const artLabel = (item) => item.cover && !item.cover.includes("crow") && !item.cover.includes("dunes") ? item.title : void 0;
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "FeaturedLatest", $$FeaturedLatest, { "count": 4, "data-astro-cid-j7pv25f6": true })}  ${maybeRenderHead()}<section class="section latest water" data-astro-cid-j7pv25f6> <div class="wrap" data-astro-cid-j7pv25f6> <div class="row-head" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <p class="eyebrow" data-astro-cid-j7pv25f6>The Latest</p> </div> </div> <div class="latest-grid" data-astro-cid-j7pv25f6> ${seasonRow1.map((item) => renderTemplate`${renderComponent($$result2, "SeasonCard", $$SeasonCard, { "season": item.season, "count": item.count, "data-astro-cid-j7pv25f6": true })}`)} </div> ${provCards[0] && renderTemplate`<a class="prov-card"${addAttribute(`--cover:url(${provCardArt[0]});--focus:center bottom`, "style")}${addAttribute(u("/provocations"), "href")} aria-label="Provocations" data-astro-cid-j7pv25f6> <div class="prov-art" aria-hidden="true" data-astro-cid-j7pv25f6></div> <div class="prov-pane" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "ProvTagArt", $$ProvTagArt, { "data-astro-cid-j7pv25f6": true })} <span class="prov-header" data-astro-cid-j7pv25f6>${fmt(provDay(provCards[0]))}</span> <p${addAttribute(["prov-text", { "prov-sm": longProv(provCards[0].text) }], "class:list")} data-astro-cid-j7pv25f6>${provCards[0].text}</p> </div> </a>`} <div class="latest-grid" data-astro-cid-j7pv25f6> ${seasonRow2.map((item) => renderTemplate`${renderComponent($$result2, "SeasonCard", $$SeasonCard, { "season": item.season, "count": item.count, "kicker": "kicker" in item ? item.kicker : void 0, "href": "kicker" in item ? item.href : void 0, "data-astro-cid-j7pv25f6": true })}`)} </div> ${provCards[1] && renderTemplate`<a class="prov-card"${addAttribute(`--cover:url(${provCardArt[1]})`, "style")}${addAttribute(u("/provocations"), "href")} aria-label="Provocations" data-astro-cid-j7pv25f6> <div class="prov-art" aria-hidden="true" data-astro-cid-j7pv25f6></div> <div class="prov-pane" data-astro-cid-j7pv25f6> ${renderComponent($$result2, "ProvTagArt", $$ProvTagArt, { "data-astro-cid-j7pv25f6": true })} <span class="prov-header" data-astro-cid-j7pv25f6>${fmt(provDay(provCards[1]))}</span> <p${addAttribute(["prov-text", { "prov-sm": longProv(provCards[1].text) }], "class:list")} data-astro-cid-j7pv25f6>${provCards[1].text}</p> </div> </a>`} ${otherItems.length > 0 && renderTemplate`<div class="latest-grid" data-astro-cid-j7pv25f6> ${otherItems.map((item) => renderTemplate`<a${addAttribute(["latest-item card", artClass(item)], "class:list")}${addAttribute(artStyle(item), "style")}${addAttribute(item.href, "href")}${addAttribute(artLabel(item), "aria-label")} data-astro-cid-j7pv25f6> <span class="latest-kind" data-astro-cid-j7pv25f6>${item.kind}</span> <h3 class="latest-title" data-astro-cid-j7pv25f6>${item.title}</h3> <span class="latest-date muted" data-astro-cid-j7pv25f6>${item.dateLabel}</span> </a>`)} </div>`} </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/index.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/index.astro";
const $$url = "/thinking-with-staging";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
