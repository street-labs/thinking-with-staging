import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from '../chunks/astro/server_DeFu4fqg.mjs';
import 'kleur/colors';
import { $ as $$Base } from '../chunks/Base_Bi4lV3j9.mjs';
import { h as hosts, u, s as show } from '../chunks/url_Ch-I_CUs.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "title": "About", "description": show.description, "data-astro-cid-kh7btl4r": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="section" data-astro-cid-kh7btl4r> <div class="wrap prose-wrap" data-astro-cid-kh7btl4r> <p class="eyebrow" data-astro-cid-kh7btl4r>About</p> <div class="body" data-astro-cid-kh7btl4r> <!-- Full welcome statement (john m, 2026-10): the carousel card carries a
             short version and links here. Wording is his, verbatim. --> <h2 id="about-this-site" data-astro-cid-kh7btl4r>About This Site</h2> <p data-astro-cid-kh7btl4r>
We’ve designed this website as a place to experiment with what is sometimes
          called “critical theory” in universities (or sometimes “rhetorical theory” or
          “continental philosophy”). Our goal is to publish material that arises from our
          curiosity and fascination with thinking, teaching, and being alive today. You will
          find all of our podcast seasons, as well as lectures we’ve composed, short essays
          we’ve written, and even shorter “Provocations.” Through this material, we invite
          you to think along with us. And we also hope that you’ll consider contributing to
          this project with questions, connections, and even your own writing. While this work
          emerged from our day jobs as academics, this is not an academic journal or a news
          outlet or a social media site for hot takes. We hope it can be a place where people
          gather for the sheer joy of <strong class="mark-thinking" data-astro-cid-kh7btl4r>Thinking</strong><strong class="mark-with" data-astro-cid-kh7btl4r>With</strong><strong class="mark-dots" data-astro-cid-kh7btl4r>…</strong>each other.
</p> <h2 data-astro-cid-kh7btl4r>Who we are</h2> <p data-astro-cid-kh7btl4r>We're three academics who specialize in rhetorical theory.</p> <ul class="hosts" data-astro-cid-kh7btl4r> ${hosts.map((h) => renderTemplate`<li class="host" data-astro-cid-kh7btl4r> <a class="host-link"${addAttribute(u(`/about/${h.slug}`), "href")} data-astro-cid-kh7btl4r> ${h.photo && renderTemplate`<img class="host-photo"${addAttribute(u(h.photo), "src")}${addAttribute(`Photo of ${h.name}`, "alt")} loading="lazy" data-astro-cid-kh7btl4r>`} <span class="host-info" data-astro-cid-kh7btl4r> <span class="host-name" data-astro-cid-kh7btl4r>${h.name}</span> <span class="host-role muted" data-astro-cid-kh7btl4r>${h.role}</span> <span class="host-more" data-astro-cid-kh7btl4r>Read more →</span> </span> </a> </li>`)} </ul> <h2 data-astro-cid-kh7btl4r>Contributors to <strong class="mark-thinking" data-astro-cid-kh7btl4r>Thinking</strong><strong class="mark-with" data-astro-cid-kh7btl4r>With</strong><strong class="mark-dots" data-astro-cid-kh7btl4r>…</strong></h2> <p class="contrib-note" data-astro-cid-kh7btl4r>Note: Interested in contributing to the site? Get in touch with us on our <a${addAttribute(u("/contact"), "href")} data-astro-cid-kh7btl4r>Contact page</a>.</p> <ul class="contributors" data-astro-cid-kh7btl4r> <li data-astro-cid-kh7btl4r>
Alissa Reed
<span class="contrib-bio" data-astro-cid-kh7btl4r>Lives and researches in the Outer Banks, focusing on the sensory experiences of sharing space with other species. In her human-focused work, she develops corporate communication strategies. · <a href="https://www.linkedin.com/in/alissareedma/" target="_blank" rel="noopener" data-astro-cid-kh7btl4r>LinkedIn</a></span> </li> <li data-astro-cid-kh7btl4r>
Brooke Rollins
<span class="contrib-bio" data-astro-cid-kh7btl4r>Associate Professor of English at Lehigh University. Her book, <em data-astro-cid-kh7btl4r>The Ethics of Persuasion</em>, brings together the thought of Jacques Derrida with the classical Greek rhetorical tradition. · <a href="https://english.cas.lehigh.edu/faculty-staff/brooke-rollins" target="_blank" rel="noopener" data-astro-cid-kh7btl4r>Lehigh faculty page</a></span> </li> <li data-astro-cid-kh7btl4r>
Caddie Alford
<span class="contrib-bio" data-astro-cid-kh7btl4r>Associate Professor of Rhetoric at Virginia Commonwealth University. Her work critically engages the socio-political consequences of Big-Tech’s power. Her first book is <em data-astro-cid-kh7btl4r>Entitled Opinions: Doxa After Digitality</em> · <a href="https://caddiealford.com" target="_blank" rel="noopener" data-astro-cid-kh7btl4r>caddiealford.com</a></span> </li> <li data-astro-cid-kh7btl4r>
Caroline Wigmore
<span class="contrib-bio" data-astro-cid-kh7btl4r>Social Media Director for Turner Classic Movies.</span> </li> <li data-astro-cid-kh7btl4r>
Leanne Johnson
</li> <li data-astro-cid-kh7btl4r>
Luke Street
</li> <li data-astro-cid-kh7btl4r>
Thomas Rickert
<span class="contrib-bio" data-astro-cid-kh7btl4r>Professor of English at Purdue University who works on histories and theories of rhetoric, with particular focuses on the sophists, comparative rhetoric, ecology, and post-phenomenological approaches to media and technology. He has published <em data-astro-cid-kh7btl4r>Acts of Enjoyment: Rhetoric, Žižek, and the Return of the Subject</em> and <em data-astro-cid-kh7btl4r>Ambient Rhetoric: The Attunements of Rhetorical Being</em>.</span> </li> </ul> <h2 data-astro-cid-kh7btl4r>How it started</h2> <p data-astro-cid-kh7btl4r>
We started Thinking With… in 2020, during the depths of the pandemic. We were all
          stuck, largely isolated, and intellectually starving — teaching online, our usual
          conferences canceled, with little of the ordinary opportunity to think and talk with
          other people. Then, on some random day in June, John called Nathaniel and said,
          “hey, you should read this really smart dissertation proposal I just got from a
          student of mine, Nate DeProspo.” Things spiraled from there. Nathaniel and Nate met,
          along with John, on this new thing called “Zoom,” to talk about Nate's project — and
          to ask him why in the world he was so invested in G. W. F. Hegel of all people.
</p> <p data-astro-cid-kh7btl4r>
We kept Zooming, as a reading group. After a while we imagined our discussions were
          for an audience. It was something of a joke at first — us, starting a podcast on
          esoteric philosophy. But it got us thinking about how we'd relate to listeners. If we
          were to make a podcast, what would the goal be, especially since we spend most of our
          time teaching in a classroom? There's no shortage of material on the internet aimed at
          teaching. And one of the ideas we kept circling back to is that the most powerful
          teaching and learning we do has little to do with presenting and remembering
          propositions, arguments, and histories. For us, philosophy <em data-astro-cid-kh7btl4r>and</em> rhetoric are
          about teaching styles of thinking — and we learn styles of thinking by getting swept
          up in a current.
</p> <p data-astro-cid-kh7btl4r>
We wanted our podcast to be a stream to get caught up in, for our listeners and for
          us. We wanted to “think with.” The question was, think with <em data-astro-cid-kh7btl4r>what?</em> The answer
          had to be ambiguous and precise at once: think with each other, with texts, with
          intellectual traditions and longstanding but ever-mutating questions and concepts. We
          wanted to imagine that our listeners weren't taking notes for an exam but were swept up
          and thinking along with us — and imagining that audience shaped how we read, spoke, and
          positioned ourselves while recording. That's why we added the ellipsis: the whole idea
          was an experiment in thinking with… an ever-changing complex of things.
</p> <h2 data-astro-cid-kh7btl4r>What's changing</h2> <p data-astro-cid-kh7btl4r>
After six years, and a surprising number of positive responses from listeners, we
          decided to change things up a little. Our goal is still the same: to provoke different
          styles of thinking by thinking with… But we decided to put some of our “behind the
          scenes” work into the foreground and to invite even more others to Think With us.
</p> <p data-astro-cid-kh7btl4r>
First, there's the podcast archive where you can listen and read transcripts from any of
          our seasons or standalone episodes. But we're also including some of the writing that
          circulates around the podcast – from provocations, to essays, lectures and echo
          responses to anything else.
</p> <p data-astro-cid-kh7btl4r>
The signature aspect of Thinking<em data-astro-cid-kh7btl4r>With</em>… is the relation that occurs <em data-astro-cid-kh7btl4r>between</em>
us; we are always looking to invite others who are interested in such experiments,
          whether conceptual, visual, technological, or otherwise. If you are interested in
          contributing in some way, just drop us a note <a${addAttribute(u("/contact"), "href")} data-astro-cid-kh7btl4r>here</a>.
</p> </div> <figure class="about-photo" data-astro-cid-kh7btl4r> <img${addAttribute(u("/about-photo-sea-2026-10-v3.jpg"), "src")} alt="John Muckelbauer, Nate DeProspo, and Nathaniel Street by the sea" loading="lazy" data-astro-cid-kh7btl4r> <figcaption data-astro-cid-kh7btl4r>John (left), Nate (centre), and Nathaniel (right).</figcaption> </figure> </div> </section> ` })} `;
}, "/Users/derrida/worktree/src/pages/about.astro", void 0);

const $$file = "/Users/derrida/worktree/src/pages/about.astro";
const $$url = "/thinking-with-staging/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
