import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent, F as Fragment } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { u } from './url_Ch-I_CUs.mjs';
/* empty css                         */

const $$Astro = createAstro("https://street-labs.github.io");
const $$SeasonCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SeasonCard;
  const { season: s, href, kicker, alt } = Astro2.props;
  const inProduction = s.status === "in-production";
  const cardAlt = alt ?? (s.number ? `${s.alias} \u2014 season ${s.number} cover art` : `${s.alias} cover art`);
  return renderTemplate`${maybeRenderHead()}<a class="scard"${addAttribute(href ?? u(`/seasons/${s.slug}`), "href")}${addAttribute(`--accent:${s.accent}; --accent-ink:${s.accentInk}`, "style")} data-astro-cid-gwcaf7bw> <div class="scard-cover" data-astro-cid-gwcaf7bw> ${s.cover ? renderTemplate`<img${addAttribute(u(s.cover), "src")}${addAttribute(cardAlt, "alt")} loading="lazy" width="600" height="600" data-astro-cid-gwcaf7bw>` : renderTemplate`<div class="scard-placeholder" data-astro-cid-gwcaf7bw> <span class="ph-kicker" data-astro-cid-gwcaf7bw>Thinking With…</span> <span class="ph-alias" data-astro-cid-gwcaf7bw>${s.alias}</span> </div>`} ${inProduction && renderTemplate`<span class="scard-flag" data-astro-cid-gwcaf7bw>${s.statusNote ?? "In production"}</span>`} </div> <div class="scard-body" data-astro-cid-gwcaf7bw> ${inProduction ? renderTemplate`<span class="scard-no" data-astro-cid-gwcaf7bw>Season ${s.number} coming soon</span>` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-gwcaf7bw": true }, { "default": ($$result2) => renderTemplate` <span class="scard-no" data-astro-cid-gwcaf7bw>${kicker ?? `Season ${s.number}`}</span> <h3 class="scard-title" data-astro-cid-gwcaf7bw>${s.alias}</h3> <p class="scard-work" data-astro-cid-gwcaf7bw>Thinking With… ${s.workLead}${s.work && renderTemplate`<em data-astro-cid-gwcaf7bw>${s.work}</em>`}</p> ${s.theme && renderTemplate`<span class="scard-theme" data-astro-cid-gwcaf7bw>Theme · ${s.theme}</span>`}` })}`} </div> </a> `;
}, "/Users/derrida/worktree/src/components/SeasonCard.astro", void 0);

export { $$SeasonCard as $ };
