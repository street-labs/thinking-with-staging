import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { nip19 } from 'nostr-tools';

const AUTHORS = {
  "f4d59f3f6d8a72d5969a34c084ef879e8aae85a10775e5636047ebe6ddc5c323": "Luke"
};
const SIGNED_TAGS = {
  "owning-the-words": ["essays"]
};
function loadSignedEvents(kind = 30023) {
  const dir = join(process.cwd(), "src", "content", "events");
  return readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => {
    const ev = JSON.parse(readFileSync(join(dir, f), "utf8"));
    const title = ev.tags.find(([k]) => k === "title")?.[1] ?? "Untitled";
    const ts = Number(ev.tags.find(([k]) => k === "published_at")?.[1] ?? ev.created_at);
    const intro = ev.content.split("\n\n")[0];
    const sentence = intro.slice(0, 181).match(/^[\s\S]*[.!?]\s/);
    const description = sentence ? sentence[0].trim() : intro.length <= 180 ? intro : intro.slice(0, 180).replace(/\s+\S*$/, "");
    return {
      slug: f.replace(/\.json$/, ""),
      kind: ev.kind,
      title,
      description,
      date: new Date(ts * 1e3),
      tags: SIGNED_TAGS[f.replace(/\.json$/, "")] ?? [],
      content: ev.content,
      author: AUTHORS[ev.pubkey] ?? "Unknown",
      pubkey: ev.pubkey,
      npub: nip19.npubEncode(ev.pubkey),
      id: ev.id,
      nevent: nip19.neventEncode({ id: ev.id, author: ev.pubkey, kind: ev.kind }),
      raw: JSON.stringify(ev)
    };
  }).filter((e) => e.kind === kind);
}
function eventParagraphs(content) {
  return content.split("\n\n");
}

export { eventParagraphs as e, loadSignedEvents as l };
