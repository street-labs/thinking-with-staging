import { l as loadSignedEvents } from './events_ZJH9RuiV.mjs';
import { createHash } from 'node:crypto';

const staticProvs = [
  {
    date: "12/17/2026",
    text: "People often say that certain writers and thinkers “speak to them,” implying a kind of resonance between two different idioms.  In some cases, this is imprecise.  Certain writers actually teach us to think and speak so fundamentally that they become the condition for “our own” idiom.  In these cases, they don’t so much speak to us, as allow us to speak."
  },
  {
    date: "11/24/2026",
    text: '“Multinational corporations treat our attention as an extraordinarily valuable resource while many of us simply ‘kill time’ with it.  What if we treated it with half the care that they do?"'
  },
  {
    // 2026-12-17 (john m): dates made unique per prov - Plato shifted one day
    // back from 11/24 so no two provs share a date.
    date: "11/23/2026",
    text: "Everyone knows that Plato is the great champion of rhetoric: he introduced the idea of a non-rhetorical truth, an act of persuasion greater than all persuasion!"
  },
  {
    date: "11/1/2026",
    text: "“Down With Slogans” doesn’t have to be a self-canceling paradox; it can be a positive expression of the necessary impurity of all politics. The difference in these readings will become more essential: it is the difference between logic and pragmatics."
  },
  {
    date: "10/15/2026",
    text: "it seems important to think of ‘the everyday’ as an intensification of Dionysian rituals rather than necessarily an opposition to it - an intensification that has moved beyond needing to be recognized as ‘anti-conventions’"
  },
  {
    date: "10/14/2026",
    text: "It seems to me that Nietzsche dramatically underestimates the insane experiments of domestication and civilization - or rather, that a certain Nietzsche does"
  },
  {
    // 2026-12-17 (john m): unique dates - shifted back from 10/14 (10/13 was taken).
    date: "10/12/2026",
    text: "These days, if a student writer shows marked improvement on a paper, it will immediately cross the teacher’s mind that AI was involved. Maybe we should admit that to them, without accusation."
  },
  {
    date: "10/13/2026",
    text: "Turns out that what i used to think of as a fear of “settling” was more like a fear of “living”"
  },
  {
    date: "10/7/2026",
    text: "Don't ask me for slogans about anything"
  },
  {
    date: "10/6/2026",
    text: "When you do something as commonplace as sprinkle talcum powder on an infant’s bottom, the only reason you can trust that there isn’t, for example, cancer-causing asbestos in the powder is due to government regulation. Without regulation, the makers of that product could decide on your behalf that it’s worth it to them to tolerate the risk to your baby. But this is surely paranoid, right? I mean, what American company would ever do something so brutal and diabolical? And if they did, surely they would be driven out of business by the free market, right? RIGHT?"
  },
  {
    date: "10/5/2026",
    text: "What if the purpose of K-12 education was to match kids with topics that make them curious and to foster that curiosity?"
  },
  {
    date: "10/3/2026",
    text: "As Plato pointed out in the Phaedrus, there is a difference between a love that wants to enable the loved one and a love that wants to possess the loved one. Of course, they are not at all mutually exclusive and there are all kinds of complex ways they might be combined, but  the point here is simply that there is a difference between these styles of love.  But it is a difference that neither the lover nor the loved one can ever be sure of (about the other or even within themselves).  The difference is real, and yet is not simply knowable as something that one could point to with certainty.  I think this is a difficult line to hear: differences are real and consequential without necessarily being objective or verifiable - even within oneself."
  },
  {
    date: "10/1/2026",
    text: "a practice test: does the thought that all of your desire is social induce anxiety or gratitude?"
  },
  {
    // 2026-11-01: swapped slots with #243 at john m's request - this prov
    // (#244) moves up into the 10/23 slot; #243 drops back to 9/30.
    date: "10/23/2026",
    text: "The extent to which you desire to be an individual is the extent to which you are not one"
  },
  {
    // 2026-10-23: re-posted at john m's request - was 9/29, moved to the
    // top of the wall + carousel. 2026-11-01: dropped back to 9/30, traded
    // slots with #244.
    date: "9/30/2026",
    text: "Just say “no” to binaries!"
  },
  {
    date: "9/28/2026",
    text: "relativism can save us all!"
  },
  {
    date: "9/23/2026",
    text: "Let’s stop referring to being thoughtful about something as “taking it seriously.” It’s important not to equate attentive engagement with earnestness and solemnity!"
  },
  {
    date: "9/22/2026",
    text: "freedom is not escaping the relations that constitute us, but acquiring some capacity to participate in the recomposition of those relations"
  },
  {
    date: "9/21/2026",
    text: "individuality is much harder to achieve than people think. people think it’s just a matter of standing out from “the crowd” in some way. but it has absolutely nothing to do with the crowd, but with your ability to calibrate how events impact you."
  },
  {
    date: "9/20/2026",
    text: "Taking something for granted can also be a wonderful expression of generosity - to feel so comfortable and confident in another person’s behavior toward you that you take them for granted can be a deep compliment"
  },
  {
    date: "9/19/2026",
    text: "Given that histories of wars have been to a large extent determined by technological superiority, why aren’t the nerds of the era the paradigm of subjectivity, and not the guy who gets in barfights?"
  },
  {
    date: "9/18/2026",
    text: "We aren’t beings who undergo training. We are ongoing effects of training that continue to remain trainable."
  },
  {
    date: "9/17/2026",
    text: "criticism often figures the critic as a judge, whose job is to assign the proper value to an object. but that’s not a necessary role. Couldn’t the critic be figured as an interlocutor or a respondent or an apprentice or just a traveling passenger? Think of how dramatically different scholarly traditions would be if we assumed roles other than that of judges."
  },
  {
    date: "9/16/2026",
    text: "For Scholarship: Enough fidelity to the text and its traditions to encounter pushback; enough irreverence to make something different with it"
  }
];
const signedProvs = loadSignedEvents(1).map((e) => ({
  date: e.date.toLocaleDateString("en-US"),
  text: e.content,
  author: e.author,
  nevent: e.nevent
}));
const dateKey = (d) => {
  const [m, day, y] = d.split("/").map(Number);
  return y * 1e4 + m * 100 + day;
};
const todayKey = (() => {
  const d = /* @__PURE__ */ new Date();
  return d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
})();
const PROV_BASE = 234;
const provocations = [
  ...staticProvs.map((p, i, arr) => ({
    ...p,
    num: PROV_BASE + (arr.length - 1 - i)
    // oldest (last) = 234, newest (first) = top
  })),
  // ponytail: signed provs number after the statics, in event order; no
  // signed provs exist yet - revisit if a backdated static ever lands.
  ...signedProvs.map((p, i) => ({
    ...p,
    num: PROV_BASE + staticProvs.length + i
  }))
].map((p) => ({
  ...p,
  ts: dateKey(p.date),
  // Same formula the digest manifest uses (manifest.json.ts) - one id
  // scheme everywhere, so worker-stored responses survive digest changes.
  id: createHash("sha1").update(p.date + "\n" + p.text).digest("hex").slice(0, 12)
})).filter((p) => p.ts <= todayKey).sort((a, b) => b.ts - a.ts);
const displayDate = (d) => {
  const [m, day, y] = d.split("/").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
};
const longProv = (t) => t.length > 400;

export { displayDate as d, longProv as l, provocations as p };
