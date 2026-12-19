import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import 'clsx';
import { l as listen } from './url_Ch-I_CUs.mjs';
/* empty css                           */

const $$Astro = createAstro("https://street-labs.github.io");
const $$SubscribeLinks = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SubscribeLinks;
  const { size = "md" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`subscribe subscribe--${size}`, "class")} data-astro-cid-h54pva6k> <a class="btn btn--ghost"${addAttribute(listen.apple, "href")} target="_blank" rel="noopener" data-astro-cid-h54pva6k> <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor" data-astro-cid-h54pva6k><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4.4a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Zm-3.6 9.1c0-1.6 2.4-2.5 3.6-2.5s3.6.9 3.6 2.5v.6c0 .4-.3.7-.7.7H9.1a.7.7 0 0 1-.7-.7v-.6Z" data-astro-cid-h54pva6k></path></svg>
Apple Podcasts
</a> <a class="btn btn--ghost"${addAttribute(listen.spotify, "href")} target="_blank" rel="noopener" data-astro-cid-h54pva6k> <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor" data-astro-cid-h54pva6k><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.8.8 0 0 1-1.1.3c-3-1.8-6.7-2.2-11.1-1.2a.8.8 0 1 1-.3-1.5c4.8-1.1 8.9-.6 12.2 1.4.4.2.5.7.3 1Zm1.2-2.8a1 1 0 0 1-1.3.3c-3.4-2.1-8.6-2.7-12.6-1.5a1 1 0 0 1-.6-1.9c4.6-1.4 10.3-.7 14.2 1.7.5.3.6 1 .3 1.4Zm.1-2.9C14 8.2 7.7 8 4.2 9a1.2 1.2 0 1 1-.7-2.3C7.6 5.5 14.5 5.7 18.9 8.3a1.2 1.2 0 0 1-1.2 2.1l.2-.6Z" data-astro-cid-h54pva6k></path></svg>
Spotify
</a> <a class="btn btn--ghost"${addAttribute(listen.rss, "href")} target="_blank" rel="noopener" data-astro-cid-h54pva6k> <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor" data-astro-cid-h54pva6k><path d="M4 11a9 9 0 0 1 9 9h-3a6 6 0 0 0-6-6v-3Zm0-5a14 14 0 0 1 14 14h-3A11 11 0 0 0 4 9V6Zm2.2 9.6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" data-astro-cid-h54pva6k></path></svg>
RSS
</a> </div> `;
}, "/Users/derrida/worktree/src/components/SubscribeLinks.astro", void 0);

export { $$SubscribeLinks as $ };
