import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, u as unescapeHTML, d as addAttribute } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
/* empty css                         */

const $$Astro = createAstro("https://street-labs.github.io");
const $$Diptych = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Diptych;
  const { title, byline, tagline, author, avatar, image, focus, mirror, href, class: className, "aria-hidden": ariaHidden, tabindex } = Astro2.props;
  const Tag = href ? "a" : "section";
  return renderTemplate`${renderComponent($$result, "Tag", Tag, { "class:list": [className, "hero-card", { "no-art": !image, mirror }], "style": image ? `--cover:url(${image}); --focus:${focus ?? "center"}` : void 0, "href": href, "aria-hidden": ariaHidden, "tabindex": tabindex, "data-astro-cid-z6iz3sfq": true }, { "default": ($$result2) => renderTemplate`${image && renderTemplate`${maybeRenderHead()}<div class="hc-art" data-astro-cid-z6iz3sfq></div>`}<div class="hc-text" data-astro-cid-z6iz3sfq> ${byline && renderTemplate`<span class="hc-byline" data-astro-cid-z6iz3sfq>${byline}</span>`} <h2 class="hc-title" data-astro-cid-z6iz3sfq>${unescapeHTML(title)}</h2> ${tagline && renderTemplate`<p class="hc-tagline" data-astro-cid-z6iz3sfq>${tagline}</p>`} ${author && renderTemplate`<span class="hc-author" data-astro-cid-z6iz3sfq> ${avatar && renderTemplate`<img class="hc-avatar"${addAttribute(avatar, "src")} alt="" width="32" height="32" data-astro-cid-z6iz3sfq>`} ${author} </span>`} </div> ` })} `;
}, "/Users/derrida/worktree/src/components/Diptych.astro", void 0);

export { $$Diptych as $ };
