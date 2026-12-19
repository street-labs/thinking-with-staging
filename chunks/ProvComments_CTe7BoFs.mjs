import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate } from './astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                            */

const $$Astro = createAstro("https://street-labs.github.io");
const $$ProvComments = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ProvComments;
  const { id, subtitle } = Astro2.props;
  const endpoint = "https://thinkingwith-subscribe.leannehindman.workers.dev";
  return renderTemplate`${maybeRenderHead()}<section class="comments-block" id="comments"${addAttribute(endpoint, "data-endpoint")}${addAttribute(id, "data-prov")} data-astro-cid-niwqln25> <h2 class="comments-head" data-astro-cid-niwqln25>Comments</h2> ${subtitle && renderTemplate`<p class="comments-sub" data-astro-cid-niwqln25>${subtitle}</p>`} <form class="cform" novalidate data-astro-cid-niwqln25> <label class="field" data-astro-cid-niwqln25> <span data-astro-cid-niwqln25>Name</span> <input name="name" type="text" maxlength="80" autocomplete="name" data-astro-cid-niwqln25> </label> <label class="field" data-astro-cid-niwqln25> <span data-astro-cid-niwqln25>Comment</span> <textarea name="text" rows="3" maxlength="2000" required data-astro-cid-niwqln25></textarea> </label> <input class="hp" name="company" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" data-astro-cid-niwqln25> <div class="actions" data-astro-cid-niwqln25> <button type="submit" data-astro-cid-niwqln25>Post comment</button> <span class="status" role="status" aria-live="polite" data-astro-cid-niwqln25></span> </div> </form> <ol class="clist" data-astro-cid-niwqln25></ol> </section>  `;
}, "/Users/derrida/worktree/src/components/ProvComments.astro", void 0);

export { $$ProvComments as $ };
