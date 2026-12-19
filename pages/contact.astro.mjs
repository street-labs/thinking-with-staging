import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { $ as $$SubscribeLinks } from '../chunks/SubscribeLinks_D9muBJc4.mjs';
import { s as show } from '../chunks/url_Ch-I_CUs.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Contact = createComponent(async ($$result, $$props, $$slots) => {
  const newsletterEndpoint = "https://thinkingwith-subscribe.leannehindman.workers.dev";
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "Contact", "description": "Join the Thinking With\u2026 email list, or get in touch.", "data-astro-cid-uw5kdbxl": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-uw5kdbxl> <div class="wrap contact-grid" data-astro-cid-uw5kdbxl> <div class="col" data-astro-cid-uw5kdbxl> <p class="eyebrow" data-astro-cid-uw5kdbxl>Stay in touch</p> <h1 class="title" id="subscribe" data-astro-cid-uw5kdbxl>Join the email list</h1> <p class="lede" data-astro-cid-uw5kdbxl>
Get notified when a new episode or essay goes up.
</p> <form class="news" id="news"${addAttribute("true" , "data-live")}${addAttribute(newsletterEndpoint, "data-endpoint")} data-astro-cid-uw5kdbxl> <div class="row" data-astro-cid-uw5kdbxl> <label class="sr-only" for="email" data-astro-cid-uw5kdbxl>Email address</label> <input id="email" name="email" type="email" required placeholder="you@example.com" autocomplete="email" data-astro-cid-uw5kdbxl> <button class="btn btn--primary" type="submit" data-astro-cid-uw5kdbxl>Subscribe</button> </div> <fieldset class="interests" data-astro-cid-uw5kdbxl> <legend data-astro-cid-uw5kdbxl>Send me:</legend> <label data-astro-cid-uw5kdbxl><input type="checkbox" name="interests" value="episodes" checked data-astro-cid-uw5kdbxl> New podcast episodes</label> <label data-astro-cid-uw5kdbxl><input type="checkbox" name="interests" value="provocations" checked data-astro-cid-uw5kdbxl> Provocations</label> <label data-astro-cid-uw5kdbxl><input type="checkbox" name="interests" value="writing" checked data-astro-cid-uw5kdbxl> Writing</label> <input class="hp" type="text" name="company" tabindex="-1" autocomplete="off" aria-hidden="true" data-astro-cid-uw5kdbxl> </fieldset> </form> ${!newsletterEndpoint} <p class="unsub" id="unsubscribe" data-astro-cid-uw5kdbxl>
Want to change what you get, or stop hearing from us entirely? Enter your email above, then
<button type="submit" form="news" name="action" value="unsubscribe" class="unsub-btn" data-astro-cid-uw5kdbxl>unsubscribe</button>.
</p> </div> <aside class="col" data-astro-cid-uw5kdbxl> <div class="card panel" data-astro-cid-uw5kdbxl> <h2 data-astro-cid-uw5kdbxl>Listen everywhere</h2> <p class="muted" data-astro-cid-uw5kdbxl>Subscribe in your app of choice — new episodes arrive automatically.</p> ${renderComponent($$result2, "SubscribeLinks", $$SubscribeLinks, { "size": "sm", "data-astro-cid-uw5kdbxl": true })} </div> <div class="card panel" data-astro-cid-uw5kdbxl> <h2 data-astro-cid-uw5kdbxl>Get in touch</h2> <p class="muted" data-astro-cid-uw5kdbxl>Have a question about the podcast? A suggestion for something to read? Interested in contributing an essay, lecture, or echo response? Let us know!</p> <a class="email"${addAttribute(`mailto:${show.email}`, "href")} data-astro-cid-uw5kdbxl>${show.email}</a> </div> </aside> </div> </section> ` })}  `;
}, "/Users/derrida/worktree/src/pages/contact.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/contact.astro";
const $$url = "/thinking-with-staging/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
