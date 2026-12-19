import { u, a as allEpisodes } from '../chunks/url_Ch-I_CUs.mjs';
import { p as provocations } from '../chunks/provocations_DkrjsZzX.mjs';
import { l as loadSignedEvents } from '../chunks/events_ZJH9RuiV.mjs';
import { h as heroFocus, a as heroArt, b as authorAvatars } from '../chunks/hero_BfRzPiqD.mjs';
export { renderers } from '../renderers.mjs';

async function GET() {
  const { getCollection } = await import('../chunks/_astro_content_DPqZmn7I.mjs');
  const writing = await getCollection("writing");
  const manifest = {
    episodes: allEpisodes.map((e) => ({ id: e.slug, title: e.title, url: u(`/episodes/${e.slug}/`) })),
    // Card fields for the digest email templates (Diptych card + full text).
    // text is the author's own markdown body, unmodified - no copy here.
    writing: [
      ...writing.map((p) => ({
        id: p.slug,
        title: p.data.title,
        url: u(`/writing/${p.slug}/`),
        description: p.data.description,
        author: p.data.author,
        avatar: authorAvatars[p.data.author],
        heroImage: heroArt[p.slug],
        focus: heroFocus[p.slug],
        text: p.body ?? ""
      })),
      ...loadSignedEvents(30023).map((e) => ({
        id: e.slug,
        title: e.title,
        url: u(`/writing/${e.slug}/`),
        description: e.description,
        author: e.author,
        avatar: authorAvatars[e.author],
        heroImage: heroArt[e.slug],
        focus: heroFocus[e.slug],
        text: e.content
      }))
    ],
    provocations: provocations.map((p) => ({
      id: p.id,
      // computed in the data file; responses/likes use the same id
      date: p.date,
      text: p.text,
      url: u("/provocations/")
    }))
  };
  return new Response(JSON.stringify(manifest), { headers: { "content-type": "application/json; charset=utf-8" } });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
