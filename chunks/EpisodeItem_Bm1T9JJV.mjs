import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import 'clsx';
import { f as slugByGuid, u } from './url_Ch-I_CUs.mjs';
import { h as hasTranscript } from './transcripts_DWwrvjOI.mjs';
/* empty css                          */

const $$Astro = createAstro("https://street-labs.github.io");
const $$EpisodeItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$EpisodeItem;
  const { episode: ep, accent = "var(--accent)", cover } = Astro2.props;
  const slug = ep.guid ? slugByGuid.get(ep.guid) : void 0;
  const transcript = ep.guid ? hasTranscript(ep.guid) : false;
  function fmtDuration(d) {
    if (!d) return "";
    if (/^\d+$/.test(d)) {
      const s = +d;
      const h = Math.floor(s / 3600);
      const m = Math.round(s % 3600 / 60);
      return h ? `${h} hr ${m} min` : `${m} min`;
    }
    const parts = d.split(":").map(Number);
    if (parts.length === 3) return `${parts[0]} hr ${parts[1]} min`;
    if (parts.length === 2) return `${parts[0]} min`;
    return d;
  }
  const label = ep.kind === "intro" ? "Intro" : ep.episode ? `Ep. ${ep.episode}` : "Episode";
  return renderTemplate`${maybeRenderHead()}<article${addAttribute(["ep card", { "has-cover": !!cover }], "class:list")}${addAttribute(`--ep-accent:${accent}${cover ? `;--cover:url(${cover})` : ""}`, "style")} data-astro-cid-oh6wuc3t> <div class="ep-head" data-astro-cid-oh6wuc3t> <span class="ep-no" data-astro-cid-oh6wuc3t>${label}</span> <h3 class="ep-title" data-astro-cid-oh6wuc3t> ${slug ? renderTemplate`<a${addAttribute(u(`/episodes/${slug}`), "href")} data-astro-cid-oh6wuc3t>${ep.title}</a>` : ep.title} </h3> <div class="ep-meta" data-astro-cid-oh6wuc3t> <span data-astro-cid-oh6wuc3t>${ep.dateLabel}</span> ${ep.duration && renderTemplate`<span aria-hidden="true" data-astro-cid-oh6wuc3t>·</span>`} ${ep.duration && renderTemplate`<span data-astro-cid-oh6wuc3t>${fmtDuration(ep.duration)}</span>`} </div> </div> ${(ep.brief ?? ep.description) && renderTemplate`<p class="ep-desc" data-astro-cid-oh6wuc3t>${ep.brief ?? ep.description}</p>`} <!-- ponytail: preload=metadata so list counters show duration before play (john m, 2026-10) --> <audio class="ep-audio" controls preload="metadata"${addAttribute(ep.audio, "src")} data-astro-cid-oh6wuc3t></audio> ${slug && renderTemplate`<div class="ep-links" data-astro-cid-oh6wuc3t> <a class="ep-link"${addAttribute(u(`/episodes/${slug}`), "href")} data-astro-cid-oh6wuc3t> ${transcript ? "Show notes & transcript" : "Show notes"} →
</a> ${ep.season && renderTemplate`<a class="ep-link"${addAttribute(u(`/episodes/${slug}/comments`), "href")} data-astro-cid-oh6wuc3t>Comments →</a>`} </div>`} </article> `;
}, "/Users/derrida/worktree/src/components/EpisodeItem.astro", void 0);

export { $$EpisodeItem as $ };
