const show = {
  name: "Thinking With…",
  // Per nstreet (2026-12): the header sub-line is now "A place for figuring things out."
  tagline: "A place for figuring things out.",
  description: "“Thinking With…” takes a major work of philosophy each season and reads it slowly, generously, and together. Three teachers of rhetorical theory follow the text where it leads, less to explain it than to think alongside it.",
  email: "info@thinkingwith.org"};
const listen = {
  apple: "https://podcasts.apple.com/us/podcast/thinking-with-a-rhetorical-theory-podcast/id1554914351",
  spotify: "https://open.spotify.com/show/2LgqapM9QT9qYHAPVQ4p8K",
  rss: "https://anchor.fm/s/4d44a168/podcast/rss"
};
const hosts = [
  {
    name: "Nate DeProspo",
    slug: "nate-deprospo",
    role: "Assistant Professor of English at East Stroudsburg University",
    photo: "/nate-deprospo.jpg",
    bio: [
      "I am an Assistant Professor of English at East Stroudsburg University in Pennsylvania. My research and teaching interests include rhetorical theory, composition pedagogy, professional communication, continental philosophy, digital rhetoric, and the rhetoric of science. My scholarship takes a rhetorical-theoretical approach to the study of writing practices, academic institutional dynamics, and knowledge production across disciplines.",
      "I teach courses in autotheory and experimental academic writing, rhetorical theory, professional writing and communication, and college writing. My teaching aims to empower students to interpret and produce complex texts with nuance and curiosity. Developing this capacity for intellectual exchange is central to my broader goal of equipping students with the skills and confidence in writing and communication that will support them across their coursework and beyond their college lives. To that end, I ask students to approach their writing as public-facing, with the possibility of publication in mind, even in introductory classes.",
      "I also teach hybrid and multimodal approaches to academic and professional writing, in which students might, for instance, blend elements of creative nonfiction with traditional research methods, or engage web design, sound design, graphic design, podcasting, and other modes of communication when building research projects, community outreach projects, or professional portfolios."
    ]
  },
  {
    name: "John Muckelbauer",
    slug: "john-muckelbauer",
    role: "Associate Professor, University of South Carolina",
    photo: "/john-muckelbauer.jpg",
    bio: [
      "I am a writer, teacher, and theorist whose work links fields such as rhetoric, philosophy, literary theory, pedagogy, and cultural criticism. While I am not opposed to disciplinary identities, I am more interested in thinking through the ways that practices of interpretation, inscription, and repetition work to form and transform things like disciplines and identities.",
      "I have published one book, *The Future of Invention,* and multiple articles in journals such as *College English*, *Philosophy & Rhetoric*, *Quarterly Journal of Speech*, and *Rhetoric Society Quarterly*. I am currently working on 1) a book on “style” that focuses on Nietzschean sense of dispositions 2) a graduate “intro” book on Derrida and Writing 3) this podcast and website.",
      "Across these different projects, I continue to be drawn to investigating the practices of thinking, writing, and training such that “theories” or “traditions” are not so much fixed bodies of knowledge or positions, but are regularized patterns of action and response."
    ]
  },
  {
    name: "Nathaniel Street",
    slug: "nathaniel-street",
    role: "Associate Professor of Writing and Rhetoric, Mount Saint Vincent University",
    location: "Halifax, Nova Scotia",
    photo: "/nathaniel-street.jpg",
    bio: [
      "I’m an Associate Professor of Writing and Rhetoric in the English Department at Mount Saint Vincent University in Halifax, Nova Scotia. I’ve taught at MSVU and coordinated the English Department’s Writing Program since 2017. I routinely teach courses on academic, persuasive, and creative writing, rhetorical analysis, the history of rhetoric, and rhetorical theory.",
      "During the pandemic, I took up hand-tool woodworking to re-orient myself after long sessions of talking with Nate and John about esoteric ideas. More recently, I managed to collapse the two worlds by writing on how contemporary hand-tool woodworkers / internet-content-makers configure their relationship to the past in a distinctly digital medium."
    ]
  }
];
const seasons = [
  {
    number: 7,
    slug: "critique",
    alias: "Critique",
    thinker: "",
    work: "critique",
    title: "Thinking With… Critique",
    accent: "#3F5D63",
    accentInk: "#F6F0E1",
    status: "in-production",
    statusNote: "Planning & recording",
    blurb: "For the first time we organize a season around an idea rather than a single text: critique — what it is, what it’s for, and whether it has exhausted itself. We’re planning and recording it now, with a public syllabus and written provocations alongside the episodes."
  },
  {
    number: 6,
    slug: "being-and-time",
    alias: "Being & Time",
    thinker: "Martin Heidegger",
    workLead: "Martin Heidegger’s ",
    work: "Being and Time",
    title: "Thinking With… Being and Time",
    accent: "#3B5747",
    accentInk: "#F6F0E1",
    status: "in-production",
    bookLinks: [
      { label: "Buy the book", url: "https://www.thriftbooks.com/w/sein-und-zeit_martin-heidegger/263636/all-editions/" }
    ],
    statusNote: "Recorded — in editing",
    blurb: "Back to Heidegger — this time the big one. We return to the question that organizes everything else: what does it mean to be? The season is fully recorded and now in editing; episodes arrive in the feed as they’re finished."
  },
  {
    number: 5,
    slug: "the-gay-science",
    alias: "Season of the Nietzsche",
    thinker: "Friedrich Nietzsche",
    workLead: "Friedrich Nietzsche’s ",
    work: "The Gay Science",
    title: "Thinking With… The Gay Science",
    cover: "/covers/season-5.png",
    // ponytail: original square art until nstreet supplies 16:9 masters
    accent: "#B4392F",
    accentInk: "#F6F0E1",
    status: "published",
    bookLinks: [
      { label: "About Nietzsche", url: "https://plato.stanford.edu/entries/nietzsche/" },
      { label: "Buy the book", url: "https://www.thriftbooks.com/w/the-gay-science-with-a-prelude-in-rhymes-and-an-appendix-of-songs_friedrich-nietzsche/256880/all-editions/" }
    ],
    blurb: "Nietzsche's <em>The Gay Science</em> is John's favorite book—it's therapy for him. It's got aphorisms on top of aphorisms: on the death of God, on life as experimentation, on the importance of laughter, and even on womanhood (some issues there, obv). Endlessly provocative. Entirely Nietzsche™️."
  },
  {
    number: 4,
    slug: "derrida",
    alias: "Truth or Derrida",
    thinker: "Jacques Derrida",
    workLead: "Selections from Jacques Derrida",
    work: "",
    title: "Thinking With… Selections from Jacques Derrida",
    cover: "/covers/season-4.jpg",
    cardCover: "/covers/cards/season-4-dunes.jpg",
    bookLinks: [
      { label: "About Derrida", url: "https://plato.stanford.edu/entries/derrida/" },
      { label: "Buy the books", url: "https://www.thriftbooks.com/browse/?b.search=derrida#b.s=mostPopular-desc&b.p=1&b.pp=50&b.oos&b.tile" }
    ],
    accent: "#D2782E",
    accentInk: "#231a12",
    status: "published",
    blurb: "From “Differance” to “Plato’s Pharmacy” to “Signature Event Context”—a season with Derrida’s essays. We (re)learn and (re)teach and (re)iterate (shout out to Searle) many of Derrida’s important lessons, including that every signified is always already a signifier, that context is everything, that difference is not a thing in itself but the condition of possibility for things to become themselves, and that decisions must be made even (or especially) in the face of undecidability."
  },
  {
    number: 3,
    slug: "what-is-called-thinking",
    alias: "The Heidegger Files",
    thinker: "Martin Heidegger",
    workLead: "Martin Heidegger’s ",
    work: "What Is Called Thinking?",
    title: "Thinking With… “What is Called Thinking?”",
    cover: "/covers/season-3.png",
    bookLinks: [
      { label: "About Heidegger", url: "https://plato.stanford.edu/entries/heidegger/" },
      { label: "Buy the book", url: "https://www.thriftbooks.com/w/what-is-called-thinking_martin-heidegger/281649/all-editions/" }
    ],
    accent: "#E4B53B",
    accentInk: "#231a12",
    status: "published",
    blurb: "A season on the movement of thinking and Martin Heidegger. Reading one of his later works, <em>What is Called Thinking?</em>, we discuss Heidegger’s ethic of perpetual questioning (why certain philosophical questions <em>cannot</em> have answers), his affinity for (and desire to surpass) Nietzsche, and his ambiguous and problematic concept of authenticity."
  },
  {
    number: 2,
    slug: "the-logic-of-sense",
    alias: "Deleuze Cast",
    thinker: "Gilles Deleuze",
    workLead: "Gilles Deleuze’s ",
    work: "The Logic of Sense",
    title: "Thinking With… The Logic of Sense",
    cover: "/covers/season-2.jpg",
    bookLinks: [
      { label: "About Deleuze", url: "https://plato.stanford.edu/entries/deleuze/" },
      { label: "Buy the book", url: "https://www.thriftbooks.com/w/logique-du-sens_gilles-deleuze/594340/all-editions/" }
    ],
    accent: "#6E79E0",
    accentInk: "#F6F0E1",
    status: "published",
    // nstreet's own copy (2026-10-31); <em> kept in the string, rendered with
    // set:html on the season page and stripped for the meta description.
    blurb: "<em>The Logic of Sense</em> is a strange book, composed of 34 “series of paradoxes” rather than a progression of chapters. Over the course of the season, we try to make sense of this composition and, along the way, what a paradox can be, other than as a head scratching contradiction; what a problem is other than a knot to be untied; what the sense of something is other than the “true meaning” that lies behind it; and what an event is other than a drama that plays out on an otherwise blank stage."
  },
  {
    number: 1,
    slug: "phenomenology-of-spirit",
    alias: "The Hegel Tapes",
    thinker: "G. W. F. Hegel",
    workLead: "G. W. F. Hegel’s ",
    work: "Phenomenology of Spirit (Preface)",
    title: "Thinking With… The Phenomenology of Spirit (preface)",
    cover: "/covers/season-1.jpg",
    bookLinks: [
      { label: "About Hegel", url: "https://plato.stanford.edu/entries/hegel/" },
      { label: "Buy the book", url: "https://www.thriftbooks.com/w/the-phenomenology-of-mind_georg-wilhelm-friedrich-hegel/258225/all-editions/" }
    ],
    accent: "#C25B45",
    accentInk: "#F6F0E1",
    status: "published",
    // nstreet's own copy (2026-10); <em> kept in the string, rendered with
    // set:html on the season page and stripped for the meta description.
    blurb: "The entire season is us reading through and thinking with the preface of <em>The Phenomenology of Spirit.</em> The preface. That’s it. But it’s a hard read and we go very slowly. Some of these episodes focus on a few paragraphs. But we let them provoke us to discuss everything from teaching, to the role that theory plays in the study of rhetoric, and especially what role the “negative” plays in philosophy. But ultimately, we’re just trying to figure out what’s going on in these pages that pre-figure Hegel’s most important of texts."
  }
];
const series = [
  {
    slug: "nba",
    title: "NBA",
    tagline: "Thinking with basketball",
    accent: "#C5642A",
    // Confirmed: this segment is about the basketball NBA — the league as a text to think with.
    // Refine the framing with the hosts; episodes appear here once they're in the feed.
    blurb: "The same attention we bring to Hegel or Nietzsche, turned on the hardwood. A recurring segment thinking with the NBA — the league as a text in its own right, full of styles, tendencies, and ideas worth reading closely."
  },
  {
    slug: "deep-cuts-with-sircy",
    title: "Deep Cuts with Sircy",
    tagline: "Closer readings, with Sircy",
    accent: "#7A4E8C",
    // PLACEHOLDER copy — confirm the segment’s premise and Sircy’s full name/bio.
    blurb: "A recurring segment going deep on a single passage, problem, or text. Slow reading as its own pleasure."
  }
];
const standaloneMeta = {
  "Bo Burnham": {
    thinker: "Bo Burnham",
    work: "Bo Burnham’s Inside",
    accent: "#8C2B1B",
    accentInk: "#F6F0E1",
    cardCover: "/covers/cards/bo-burnham-inside.jpg"
  }
};
function standaloneSeason(ep) {
  const meta = Object.entries(standaloneMeta).find(([k]) => ep.title.includes(k))?.[1];
  return {
    number: 0,
    slug: "",
    alias: ep.title,
    thinker: meta?.thinker ?? "",
    work: meta?.work ?? ep.title,
    title: ep.title,
    accent: meta?.accent ?? "#3F5D63",
    accentInk: meta?.accentInk ?? "#F6F0E1",
    cover: meta?.cardCover,
    status: "published",
    blurb: ""
  };
}

const bySeason = {
	"1": [
		{
			title: "Introduction to the Podcast",
			fullTitle: "Introduction to the Podcast",
			season: 1,
			episode: 0,
			kind: "intro",
			date: "2021-02-21",
			dateLabel: "February 21, 2021",
			duration: "00:24:30",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/26966184/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-1-19%2F827db123-00b8-450c-8ff8-67c185266c7d.mp3",
			guid: "1552e84e-c814-4a78-96b3-4922d9bcc707",
			description: "We talk through the impetus and structure of the podcast: this is not an introduction (or advanced) course on Hegel. We are not Hegel experts. We are not even in philosophy departments. The \"Hegel Tap",
			brief: "We talk through the impetus and structure of the podcast: this is not an introduction (or advanced) course on Hegel. We are not Hegel experts. We are not even in philosophy departments. The \"Hegel Tapes\" takes sections of The Phenomenology of Spirit as touchstones and catalysts for thinking through a range of theoretical questions."
		},
		{
			title: "Styles of Reading / Academic Dispositions / Hegel's \"Appropriation Machine\"",
			fullTitle: "EP 1 - Styles of Reading / Academic Dispositions / Hegel's \"Appropriation Machine\"",
			season: 1,
			episode: 1,
			kind: "episode",
			date: "2021-02-21",
			dateLabel: "February 21, 2021",
			duration: "01:01:37",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/26966781/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-1-19%2Fffbe5f88-52e1-20bb-9943-7c7370d70668.mp3",
			guid: "cd7d14d9-7f14-4dbe-b61c-dea295f73b38",
			description: "0:00-5:00 shooting the shit 5:00 - 13:00 styles of reading, styles of teaching 13:00-20:00 pedagogy, authority, academic types/dispositions 20:30-30:00 we get into Hegel and start with paragraph 13 of",
			brief: "We start by talking about styles of reading and teaching and then academic dispositions and authority. We move into the opening paragraphs of the Preface, especially focusing on ¶13 to discuss Hegel's ‘Understanding' versus 'Self-Consciousness,' and the conditions of possibility for scientific knowledge."
		},
		{
			title: "How to Read Theory (and Complications)",
			fullTitle: "EP 2 - How to Read Theory (and Complications)",
			season: 1,
			episode: 2,
			kind: "episode",
			date: "2021-03-01",
			dateLabel: "March 1, 2021",
			duration: "01:21:32",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/27586860/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-2-1%2Fc5a4df2d-a578-ea47-449f-4a325540ab45.mp3",
			guid: "ebeb210f-acb3-443a-986e-22abb15a095c",
			description: "The entire episode is engaged in the question of how to read theory, using Hegel as a jumping off point. We discuss philosophy as a matter of \"taste\" (beginning around minute 5), the \"both/and\" respon",
			brief: "We take up the seemingly simple question, \"how to read theory?\" What would it mean to treat philosophy as a matter of “taste?” The crew considers the difference between affirmative and adversarial styles of reading, especially in relation to Hegel and, especially for Nate, Karen Barad."
		},
		{
			title: "In/Distinction",
			fullTitle: "EP 3 - In/Distinction",
			season: 1,
			episode: 3,
			kind: "episode",
			date: "2021-03-15",
			dateLabel: "March 15, 2021",
			duration: "01:15:19",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/28614389/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-2-10%2F5978b2fd-c1d1-8a4f-3b35-37885bf95cbd.mp3",
			guid: "41f7e4b2-e0ed-4afd-a581-03d83b7e40b0",
			description: "0:00-5:00&nbsp; our particular investments in the text&nbsp; affirmation and negation&nbsp; Hegel and Deleuze&nbsp; 5:00-22:20&nbsp; abyss or multiplicity? void or response?&nbsp; self-consciousness a",
			brief: "The Preface reading continues, with some extra attention paid to paragraphs 17 and 18. We consider the basic movement of the dialectic and Hegel's simultaneous critique of empiricism and subjectivism. We return to questions of affirmation and negation by setting Hegel beside Nietzsche and Deleuze — will to power, active and reactive force — and ask why Hegel insists so forcefully on distinguishing his system from every other possible system. This leads us to the question of distinctiveness versus indistinction."
		},
		{
			title: "Grading and Other Essences",
			fullTitle: "EP 4 - Grading and Other Essences",
			season: 1,
			episode: 4,
			kind: "episode",
			date: "2021-03-22",
			dateLabel: "March 22, 2021",
			duration: "00:56:53",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/29625431/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-2-22%2Fb2160dea-fbea-549e-0f92-b53f4acf4901.mp3",
			guid: "060e348d-1a2a-426c-9d49-03927344ece2",
			description: "0:00-5:30 framework of the podcast NBA references commentary on academic culture 5:30–18:10 politics of grading grading and teaching styles 18:10-24:30 institutional ethics various institutional conte",
			brief: "We start by discussing the politics of grading and teaching styles before turning the Preface, especially ¶19, to consider the \"seriousness\" of Hegel and his emphasis on suffering, labor, and the tragic dimension of life. From there we think through Hegel's ostensible essentialism and his anti-humanism, weighing the different valences of negation and the immanent \"engine\" of the dialectic."
		},
		{
			title: "On the Curious Desire for Conceptual Stability",
			fullTitle: "EP 5 - On the Curious Desire for Conceptual Stability",
			season: 1,
			episode: 5,
			kind: "episode",
			date: "2021-03-29",
			dateLabel: "March 29, 2021",
			duration: "01:24:54",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/30211558/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-2-29%2F3aeb6e34-8356-4e2f-2c47-4dd3fa82fe8d.mp3",
			guid: "ae36ff94-269b-4581-805e-6d6d0d449d23",
			description: "0:00-5:00 basketball talk 5:00-14:00 talking around paragraph 21 of the preface totalizing impulse in Hegel maintaining distinctions, identity, branding in scholarship Barad and branding in academia e",
			brief: "Working around paragraph 21 of the Preface, we discuss Hegel's totalizing impulse and the desire to maintain stable distinctions and identities. Why do anti-dialectical thinkers like Deleuze and Foucault resist Hegel so fiercely? From there we take up the ethics of negation versus affirmation, the implicit moralisms of theory, and what it would take to actually inhabit (rather than just endorse) a difficult text."
		},
		{
			title: "Cutting, Blurring, and the Agony of Overcoming the Human",
			fullTitle: "EP 6 - Cutting, Blurring, and the Agony of Overcoming the Human",
			season: 1,
			episode: 6,
			kind: "episode",
			date: "2021-04-08",
			dateLabel: "April 8, 2021",
			duration: "01:13:16",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/30953279/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-3-8%2Fc5dcd12f-e313-7699-8ab1-452d641db691.mp3",
			guid: "2840c0da-5d1f-49f6-92b3-13a8d29925fa",
			description: "Jimmy Butler Works Out Too Hard (Start) Blurring the Production/Consumption Divide (1:10) On Enemies and Indistinction (11:45) On (Meta)Reflection and Decision (22:50) On the Supposed Superiority of t",
			brief: "We consider Nietzsche's challenge of \"overcoming the human\" in relation to the Phenomenology. Along the way, we consider the relationship between production and consumption, enemies and indistinction, (meta)reflection and decision, the supposed superiority of the \"inside,\" and post/humanism and the unavoidability of invention."
		},
		{
			title: "One or Several Hegels?",
			fullTitle: "EP 7 - One or Several Hegels?",
			season: 1,
			episode: 7,
			kind: "episode",
			date: "2021-04-12",
			dateLabel: "April 12, 2021",
			duration: "01:13:45",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/31267441/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-3-12%2F174804576-44100-2-48074322792ed.m4a",
			guid: "677d9044-c438-4235-9fc1-5fbdfb9b252c",
			description: "Why do humans matter? (start) No, seriously, why do humans matter? (8:30) Theological and Anthropological Hegels (16:11) Differentiation on a Flat Ontological Plan (29:24) Monisms and Dualisms (37:15)",
			brief: "Nathaniel starts with a blunt question: \"why do humans matter, at least for the realization of absolute spirit?\" From there we weigh theological and anthropological readings of Hegel, the prospect of a flat ontology and differentiation on a single plane, and the tension between monism and dualism. We close by emphasizing the importance of lingering with a text like this."
		},
		{
			title: "Math and Other (Lifeless?) Repetitions",
			fullTitle: "EP 8 - Math and Other (Lifeless?) Repetitions",
			season: 1,
			episode: 8,
			kind: "episode",
			date: "2021-04-19",
			dateLabel: "April 19, 2021",
			duration: "01:13:30",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/31748346/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-3-19%2F7df2a374-e437-c5d3-c786-987c0ab0d34c.mp3",
			guid: "c16a2f5c-39f5-4812-be1a-5e96bbb97e09",
			description: "0:00-8:16 john’s turning point on reading Hegel Hegel as a thinker of movement dialectical monism 8:16-18:40 paragraph 46 of the preface Bridging Deleuze and Hegel... both thinkers of movement, both c",
			brief: "John proposes that we read Hegel as a thinker of movement and of \"dialectical monism.\" Then, we focus on ¶46 and Hegel's critique of mathematical, representational thinking. We continue to think Hegel in relation to Deleuze and other thinkers of movement and repetition. There’s plenty of discussion on \"team affirmation\" against \"team negation\" before ending by considering repetition as a vehicle for creation in nature, quantum physics, and autopoiesis."
		},
		{
			title: "Propositions and Other Delusions",
			fullTitle: "EP 9 - Propositions and Other Delusions",
			season: 1,
			episode: 9,
			kind: "episode",
			date: "2021-04-26",
			dateLabel: "April 26, 2021",
			duration: "01:18:23",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/32242345/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-3-26%2F544a93bd-a98f-3ead-1cc3-9a7f9fdcd3b4.mp3",
			guid: "8f7ac685-0960-47c9-a2c9-54c4d80d6884",
			description: "Hegel’s Authoritative Tone (start) Post-Human Idealism (6:00) Inversion of Plato’s Idealism (10:15) ¶56 and the Shame of Learning (20:53) Demand of Metareflection (25:43) Imperiousness of the Text (34",
			brief: "We pick up around ¶56 and discuss Hegel's authoritative, imperious tone and his relentless critique of \"picture thinking\" or representational thought. We read his idealism as a kind of post-humanism – as an inversion of Platonism – while teasing out where and how the text seems to deconstruct itself — Hegel's argument about arguments — and reflecting on the difficulty of philosophical writing and the shame of learning."
		},
		{
			title: "The Error of Dread: Why Ethics Isn't \"For\" Us",
			fullTitle: "EP 10 - The Error of Dread: Why Ethics Isn't \"For\" Us",
			season: 1,
			episode: 10,
			kind: "episode",
			date: "2021-05-03",
			dateLabel: "May 3, 2021",
			duration: "00:50:06",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/32736590/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-4-3%2F9f4ba87c-36b3-16e6-7f96-a5351491f0ba.mp3",
			guid: "7c9de342-92a7-4022-8eac-4a8409b4ec7d",
			description: "0:00-11:00 the Understanding vs Self-Consciousness the shape of knowledge in Hegel progress and teleology 11:00-20:00 the logic of the proposition essentiality vs performativity the “real” as mobile r",
			brief: "We try to differentiate \"Understanding\" from \"Self-Consciousness\" and consider the roles of knowledge, progress, and teleology in Hegel's thinking. We then consider the logic of the proposition in relation to performativity. We end with a discussion of failure, lack, and the fear of error, and finally, whether there is anything like an ethics, a theism, or a virtue theory in Hegel."
		},
		{
			title: "The Language of Theory",
			fullTitle: "EP 11 - The Language of Theory",
			season: 1,
			episode: 11,
			kind: "episode",
			date: "2021-05-10",
			dateLabel: "May 10, 2021",
			duration: "01:16:38",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/33217274/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-4-10%2F342ffec7-bc5b-5c4c-74d8-b2218d0620b2.mp3",
			guid: "4f1f9b8c-29df-4bc9-85a7-d08b26e9d415",
			description: "0-6 philosophy as \"bad writing\" 7-13 the case of Judith Butler 14-19 thinking and emotions (scapegoating) 19-24 developmental writing/from simplicty to complexity 24-36 the impact of grammar on thinki",
			brief: "This episode takes up \"the language of theory\" and the common complaint that philosophy, especially continental philosophy, constitutes \"bad writing.\" Hegel is our reference, but we also consider the case of Judith Butler, and how grammar itself shapes (and limits) thought. The talk moves from development and complexity in writing toward universals, animals, contingency, and violence. We end by considering theory as a kind of therapy in a fraught political climate."
		},
		{
			title: "The Essence of Genius",
			fullTitle: "EP 12 - The Essence of Genius",
			season: 1,
			episode: 12,
			kind: "episode",
			date: "2021-05-17",
			dateLabel: "May 17, 2021",
			duration: "01:01:16",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/33674145/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-4-17%2Fcb52edf0-0eb9-155a-cda4-08127f2990d4.mp3",
			guid: "a8cbc5b6-c966-4c24-96b4-8c37ae396b90",
			description: "EP 12 - The Essence of Genius&nbsp;",
			brief: "We finish up our discussion of the Preface by talking through Hegel's recursive \"moves\" of thinking: the way each apparent arrival at truth is revealed as only a pseudo-truth that mediates the next. The discussion turns on the figure of the genius, the individual gift, and whether such notions can survive Hegel's account of science and mediation."
		}
	],
	"2": [
		{
			title: "Intro to Deleuzecast",
			fullTitle: "Intro to Deleuzecast",
			season: 2,
			episode: 0,
			kind: "intro",
			date: "2021-06-07",
			dateLabel: "June 7, 2021",
			duration: "00:34:04",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/35011582/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-5-7%2F0beb842f-e8d5-84b9-851c-b885ed525fce.mp3",
			guid: "0492fded-02c6-495e-9adb-03d3d9356fbb",
			description: "In this brief episode, Nathaniel and Nate preview the forthcoming second season of the podcast, in which we dive into Gilles Deleuze's The Logic of Sense. We also discuss the neuroses of the writing p",
			brief: "Nathaniel and Nate preview the season and discuss neuroses of writing"
		},
		{
			title: "Starting into Sense: Plato and the \"Field\" of Rhetoric",
			fullTitle: "S2 EP 1 - Starting into Sense: Plato and the \"Field\" of Rhetoric",
			season: 2,
			episode: 1,
			kind: "episode",
			date: "2021-06-15",
			dateLabel: "June 15, 2021",
			duration: "01:24:20",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/35529169/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-5-15%2F36bdd426-a8fe-11e4-6a86-deb03916489b.mp3",
			guid: "e1ec52cd-d9b7-4929-9459-36e035019b58",
			description: "Focus: Logic of Sense \"First Series of Paradoxes of Pure Becoming\" and \"Second Series of Paradoxes of Surface Events\" With: Caddie Alford, Nate DeProspo, John Muckelbauer, and Nathaniel Street 0:00-8:",
			brief: "Caddie joins us to discuss the first two series. 'Paradoxes of Pure Becoming' and 'Paradoxes of Surface Events.'"
		},
		{
			title: "Parataxis and Teaching",
			fullTitle: "S2 EP 2 - Parataxis and Teaching",
			season: 2,
			episode: 2,
			kind: "episode",
			date: "2021-06-23",
			dateLabel: "June 23, 2021",
			duration: "01:04:02",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/36003784/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-5-23%2F8481a1bf-2418-ddc8-7db3-f5f1a264de08.mp3",
			guid: "4d583144-e379-4a2d-bf02-458c82d07606",
			description: "Focus: The Logic of Sense \"Fourth Series of Duality,\" \"Fifth Series of Sense,\" and \"Sixth Series on Serialization\" With: Caddie Alford, Nate DeProspo, John Muckelbauer, and Nathaniel Street 0:00-15:00",
			brief: "The crew works through the Fourth, Fifth, and Sixth series, on duality, sense, and serialization."
		},
		{
			title: "The Structure of Chance",
			fullTitle: "S2 EP 3 - The Structure of Chance",
			season: 2,
			episode: 3,
			kind: "episode",
			date: "2021-06-28",
			dateLabel: "June 28, 2021",
			duration: "01:16:20",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/36331116/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-5-28%2F13ae0ab5-0051-34e4-3ec1-91764d27e128.mp3",
			guid: "b22d8002-f97b-4b2f-bd8c-7b33008da87c",
			description: "Focus: The Logic of Sense \"Seventh Series of Esoteric Words,\" \"Eighth Series of Structure,\" and \"Ninth Series of the Problematic\" With: Caddie Alford, Nate DeProspo, John Muckelbauer, Brooke Rollins,",
			brief: "Brooke and Caddie both join to read the \"Seventh Series of Esoteric Words,\" \"Eighth Series of Structure,\" and \"Ninth Series of the Problematic\""
		},
		{
			title: "It's About Time",
			fullTitle: "S2 EP 4 - It's About Time",
			season: 2,
			episode: 4,
			kind: "episode",
			date: "2021-07-05",
			dateLabel: "July 5, 2021",
			duration: "00:56:52",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/36732112/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-6-5%2F9f8c2933-1138-54fa-ef28-27c328a680c5.mp3",
			guid: "b2bf95e2-e4c5-4327-b3c0-bd3a6a1f5f49",
			description: "Focus: The Logic of Sense \"Tenth Series of the Ideal Game\" and \"Eleventh Series of Nonsense\" With: Caddie Alford, John Muckelbauer, and Nathaniel Street 0:00-15:00 Deleuze’s concept of time kairos and",
			brief: "We think through the \"Tenth Series of the Ideal Game\" and the \"Eleventh Series Of Nonsense\"."
		},
		{
			title: "Becoming Connotative",
			fullTitle: "S2 EP 5 - Becoming Connotative",
			season: 2,
			episode: 5,
			kind: "episode",
			date: "2021-07-12",
			dateLabel: "July 12, 2021",
			duration: "01:01:07",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/37101756/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-6-12%2Fabe51a0b-4e96-6269-c4d1-ed3f7f9ae5e5.mp3",
			guid: "070d7e95-a6e8-4fd4-8b4b-4b4622135989",
			description: "Focus: The Logic of Sense \"Twelfth Series of the Paradox\" and \"Thirteenth Series of the Schizophrenic and the Little Girl\" With: Caddie Alford, John Muckelbauer, and Nathaniel Street 0:00-16:00 the me",
			brief: "This one's on the \"Twelfth Series of the Paradox\" and \"Thirteenth Series of the Schizophrenic and the Little Girl.\""
		},
		{
			title: "Amateur Philosophy, Expertise, and Intimacy",
			fullTitle: "S2 EP 6 - Amateur Philosophy, Expertise, and Intimacy",
			season: 2,
			episode: 6,
			kind: "episode",
			date: "2021-07-19",
			dateLabel: "July 19, 2021",
			duration: "00:46:33",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/37498658/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-6-19%2Facdb567e-2467-1421-c2f2-de9c608459e3.mp3",
			guid: "1789acd5-4b83-4446-a443-08f86f91ff74",
			description: "Focus: Logic of Sense \"Fourteenth Series of Double Causality\" and \"Fifteenth Series of Singularities\" With: Caddie Alford, John Muckelbauer, and Nathaniel Street",
			brief: "We focus on the \"Fourteenth Series of Double Causality\" and the \"Fifteenth Series Of Singularities.\""
		},
		{
			title: "Heights, Depths, and Other Surfaces",
			fullTitle: "S2 EP 7 - Heights, Depths, and Other Surfaces",
			season: 2,
			episode: 7,
			kind: "episode",
			date: "2021-08-02",
			dateLabel: "August 2, 2021",
			duration: "00:58:46",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/38205220/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-7-2%2Fe35f4682-071a-d9c8-39e1-288a62c249e4.mp3",
			guid: "eb63a247-4ec3-4e68-888a-44ccae8bafdb",
			description: "Focus: Logic of Sense \"Sixteenth Series of the Static Ontological Genesis\" With: Nate DeProspo, John Muckelbauer, and Nathaniel Street - on being lost when reading Deleuze - an attempt at an intro to",
			brief: "We slow down and just focus on the \"Sixteenth Series of the Static Ontological Genesis\""
		},
		{
			title: "No Deleuze",
			fullTitle: "S2 EP 8 – No Deleuze",
			season: 2,
			episode: 8,
			kind: "episode",
			date: "2021-08-09",
			dateLabel: "August 9, 2021",
			duration: "00:45:05",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/38519828/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-7-9%2Fc9e0db3d-73eb-f149-5f1a-2a56387ecceb.mp3",
			guid: "a0d27857-7ced-4b21-9807-30383e2747df",
			description: "Focus: Not Deleuze With: Nate DeProspo, John Muckelbauer, and Nathaniel Street Superfans; Calcifying/Undoing Mimetic Rhythms; Nietzche’s Mustache Oil; Impossibility of Non-Individuation (Start-16:45)",
			brief: "We never quite make it to the text, but have an interesting convo nonetheless. We spent the second half talking teaching"
		},
		{
			title: "Two Ways of Unravelling String",
			fullTitle: "S2 EP 9 – Two Ways of Unravelling String",
			season: 2,
			episode: 9,
			kind: "episode",
			date: "2021-08-16",
			dateLabel: "August 16, 2021",
			duration: "01:22:29",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/38880059/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-7-16%2F3ec8e9c4-888b-c399-97a0-4315d6ce6b69.mp3",
			guid: "db774d3f-216e-4214-84ac-9aafa533d9f9",
			description: "Focus: The Logic of Sense – \"Seventeenth Series of the Static Logical Genesis,\" Eighteenth Series of the Three Images of Philosophers,\" and \"Nineteenth Series of Humor\" With: Caddie Alford, Nate DePro",
			brief: "We pick it back up with the \"Seventeenth Series of the Static Logical Genesis,\" the \"Eighteenth Series of the Three Images of Philosophers,\" and \"Nineteenth Series of Humor.\""
		},
		{
			title: "No Affirmation. Not Now",
			fullTitle: "S2 EP 10 - No Affirmation. Not Now",
			season: 2,
			episode: 10,
			kind: "episode",
			date: "2021-08-23",
			dateLabel: "August 23, 2021",
			duration: "01:11:01",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/39220105/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-7-27%2Fc3465115-1625-b203-17d0-61e8a22cee8b.mp3",
			guid: "a1f2dae6-312b-4db3-904a-26c637debd6f",
			description: "Focus: Logic of Sense \"Twentieth Series on the Moral Problem in Stoic Philosophy\" and \"Twenty-First Series of the Event\" With: Nate DeProspo, John Muckelbauer, and Nathaniel Street hair / beard care p",
			brief: "We read through the \"Twentieth Series on the Moral Problem in Stoic Philosophy\" and the \"Twenty-First Series of the Event.\""
		},
		{
			title: "Hard Times with Time",
			fullTitle: "S2 EP 11 – Hard Times with Time",
			season: 2,
			episode: 11,
			kind: "episode",
			date: "2021-08-30",
			dateLabel: "August 30, 2021",
			duration: "01:14:02",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/39554934/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-7-30%2Fa70c64eb-5107-e82f-fd39-bab0b2908f8f.mp3",
			guid: "7cd45fa8-edbb-4e61-86e4-25a9d110c031",
			description: "Focus: Logic of Sense “22nd Series – Porcelain and Volcano” and “23rd Series of the Aion” With: Nate DeProspo, John Muckelbauer, and Nathaniel Street Hard Times with Time (Start – 5:45) Derrida and th",
			brief: "The crew reads the \"Twenty-Second Series – Porcelain and Volcano\" and the \"Twenty-Third Series of the Aion.\""
		},
		{
			title: "Same Same, but Different ~or~ To Infinitive, But Not Beyond",
			fullTitle: "S2 EP 12 – Same Same, but Different ~or~ To Infinitive, But Not Beyond",
			season: 2,
			episode: 12,
			kind: "episode",
			date: "2021-09-07",
			dateLabel: "September 7, 2021",
			duration: "01:18:38",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/39945924/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-8-7%2F40679459-a672-1acf-df37-b9106fbd610d.mp3",
			guid: "823ac2d2-3ad0-4a8e-9920-5b5b2f8f84ba",
			description: "Focus The Logic of Sense “Twenty-Fourth Series of the Communication of Events” With: Caddie Alford, Nate DeProspo, John Muckelbauer, & Nathaniel Street John Discovers Conditioner (Start–2:20) Deleuze",
			brief: "We continue with the \"Twenty-Fourth Series of the Communication of Events.\""
		},
		{
			title: "The Answer",
			fullTitle: "S2 EP 13 - The Answer",
			season: 2,
			episode: 13,
			kind: "episode",
			date: "2021-09-14",
			dateLabel: "September 14, 2021",
			duration: "01:01:11",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/40248359/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-8-13%2F8a61f65b-920d-a95f-2eed-617e2644d57e.mp3",
			guid: "35e8ffa6-fd36-4f8b-95d5-df81c3b25f0a",
			description: "Focus The Logic of Sense “Twenty-Sixth Series of Language,” “Thirty-Third Series of Alice’s Adventures” and “Thirty-Fourth Series of Primary Order and Secondary Organization” With: “Nate DeProspo, Joh",
			brief: "We focus on the \"Twenty-Sixth Series of Language,\" \"Thirty-Third Series of Alice's Adventures\" and \"Thirty-Fourth Series of Primary Order and Secondary Organization.\""
		},
		{
			title: "Aparallel Evolution and Other Pedagogies",
			fullTitle: "S2 EP 14 - Aparallel Evolution and Other Pedagogies",
			season: 2,
			episode: 14,
			kind: "episode",
			date: "2021-09-21",
			dateLabel: "September 21, 2021",
			duration: "01:15:08",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/40625104/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-8-21%2Fe5955231-b0ac-9b8d-6b63-9bdc7e0ca3f9.mp3",
			guid: "1f21667d-5dae-4010-a10d-39d9b6cf6742",
			description: "In the season finale of Deleuzecast, we talk through the appendix of Deleuze’s Logic of Sense: \"The Simulacrum and Ancient Philosophy.\" 0:00-14:00 difference and identity atomism clinamen 14:00-23:00",
			brief: "We continue to skip through some more of the psychoanalytic series and end by talking through the appendixed essay, \"The Simulacrum and Ancient Philosophy.\""
		}
	],
	"3": [
		{
			title: "Heidegger: Affirmations and Irritations",
			fullTitle: "S3 EP 1 - Heidegger: Affirmations and Irritations",
			season: 3,
			episode: 1,
			kind: "episode",
			date: "2022-04-12",
			dateLabel: "April 12, 2022",
			duration: "01:22:29",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/50479155/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-3-12%2F259347052-44100-2-e6c1e4e847ad.m4a",
			guid: "132c5f95-6da4-4dcc-97c3-d11b8935f20d",
			description: "The Heidegger Files Focus: What is Called Thinking? By Martin Heidegger Lectures I, II, III With: Nate DeProspo, John Muckelbauer, & Nathaniel Street Opening Gambit: Thinking is not simply a mental ev",
			brief: "The hosts discuss Heidegger’s idea that thinking is never a private mental event but always emerges in relation. We work through Heidegger's example of the woodworker and his views on the essence of technology."
		},
		{
			title: "Mood Playlists in Philosophy",
			fullTitle: "S3 EP 2 - Mood Playlists in Philosophy",
			season: 3,
			episode: 2,
			kind: "episode",
			date: "2022-04-19",
			dateLabel: "April 19, 2022",
			duration: "01:03:36",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/50794975/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-3-19%2Fa258c93b-5d03-d57e-4486-34bbb03ebe0d.mp3",
			guid: "c1159584-05c3-4d2e-bbcd-9aa076d5313f",
			description: "0:00-4:00 The therapeutics of reading philosophy 4:00-9:00 Heidegger’s pace and style preliminary reflections on H’s notion of authenticity essences of being and thinking 9:00-23:00 critique of repres",
			brief: "The conversation reads Heidegger's style as a clue to his critique of representational and technological language. It probes H’s anthropocentrism, and ultimately theorizes “thinking” as a matter of being grounded in groundlessness."
		},
		{
			title: "Training the Last Metaphysician",
			fullTitle: "S3 EP 3 - Training the Last Metaphysician",
			season: 3,
			episode: 3,
			kind: "episode",
			date: "2022-04-26",
			dateLabel: "April 26, 2022",
			duration: "00:48:56",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/51129610/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-3-26%2F684203bf-7f47-bbc1-ffd9-36193ff279f9.mp3",
			guid: "a6a3276d-5cb0-424b-bac3-0f4d9545bc56",
			description: "0:00-4:00 Nate trying to learn the game, “Go” John’s golf game 4:00-20:00 instinct or “feel” vs analysis / cognition Heidegger’s commitment to authenticity (and to pluralism / becoming) Heidegger’s st",
			brief: "This episode opens with a discussion of instinct or \"feel\" versus analysis. It then turns to the strange etymology of \"blinking.\" And then to the decisive importance of Nietzsche for Heidegger."
		},
		{
			title: "The Most Profound Thought",
			fullTitle: "S3 EP 4 - The Most Profound Thought",
			season: 3,
			episode: 4,
			kind: "episode",
			date: "2022-05-04",
			dateLabel: "May 4, 2022",
			duration: "01:10:52",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/51533127/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-4-4%2F557d55e3-de4a-d96d-218d-aabc3d88b6dc.mp3",
			guid: "7b4ecf72-24e6-45c2-9c52-a628663b2997",
			description: "0:00-13:00 teaching on zoom unpacking theory for students lectures 9 and 10 what makes Heidegger and this text so compelling how Heidegger rehabilitates Nietzsche 13:00-24:00 the “treasure of metaphys",
			brief: "The hosts ask what makes this text so compelling—and how Heidegger rehabilitates Nietzsche. The talk centers on the \"treasure of metaphysics” and the problems with representationalism."
		},
		{
			title: "Heidegger's Eternal Return",
			fullTitle: "S3 EP 5 – Heidegger's Eternal Return",
			season: 3,
			episode: 5,
			kind: "episode",
			date: "2022-05-11",
			dateLabel: "May 11, 2022",
			duration: "01:00:47",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/51846731/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-4-11%2F4d9d7a41-fb40-95e8-208c-c9277afb0c1d.mp3",
			guid: "d5588fb9-8819-4310-9317-db55910830a8",
			description: "The Heidegger Files: What is Called Thinking? By Martin Heidegger Lecture X With: Nate DeProspo, John Muckelbauer, & Nathaniel Street Time Complicates Being, Eternal Return of the Same, Deliverance fr",
			brief: "This episode discusses how time complicates Being, the eternal return of the same, and Nietzsche's \"deliverance from revenge.\""
		},
		{
			title: "Teaching Constructivism (Provisionally)",
			fullTitle: "S3 EP 6 - Teaching Constructivism (Provisionally)",
			season: 3,
			episode: 6,
			kind: "episode",
			date: "2022-05-17",
			dateLabel: "May 17, 2022",
			duration: "01:03:06",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/52140044/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-4-17%2Fe310bbc2-5266-ab79-fd67-0ec366dbcd33.mp3",
			guid: "191f8ecc-8a8e-4b9a-bf6f-816c8cf93188",
			description: "0:00-16:00 Heidegger’s central question diagnosing representational thinking propriety / purity in Heidegger the fascism built into the text 16:00-38:00 Heidegger’s disdain for commonness and traditio",
			brief: "The hosts trace Heidegger’s critique of representational thinking alongside his rhetoric of propriety and purity—and the fascism they find built into the text."
		},
		{
			title: "Beating the Authenticity Horse Again",
			fullTitle: "S3 EP 7 - Beating the Authenticity Horse Again",
			season: 3,
			episode: 7,
			kind: "episode",
			date: "2022-05-24",
			dateLabel: "May 24, 2022",
			duration: "00:58:46",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/52505812/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-4-24%2F11082428-7a9f-b12c-1dc4-4a7f0658ef53.mp3",
			guid: "b4268633-69e2-4315-a404-b2a6c5a14c00",
			brief: "This episode returns to the season's recurring worry about authenticity. The hosts probe Heidegger's mysticism and nostalgia, as well as his etymological linking of \"thinking\" and \"thanking.\"",
			description: "0:00-13:00 teaching deconstructive moves in the classroom meta-reflection Nathaniel’s exploratory essay assignment 13:00-27:00 AF / AM critical discourse Teaching Ta Nehisi Coates an argument in favor"
		},
		{
			title: "How to NOT Answer Questions",
			fullTitle: "S3 EP 8 - How to NOT Answer Questions",
			season: 3,
			episode: 8,
			kind: "episode",
			date: "2022-06-07",
			dateLabel: "June 7, 2022",
			duration: "01:04:36",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/53103841/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-5-6%2F270112065-44100-2-6b49b4d00d7ff.m4a",
			guid: "d47295d9-c9b9-4c3f-880b-ba16affcf2cb",
			brief: "This episode dwells on Heidegger's claim that genuine philosophical questions cannot, structurally, have answers. It pushes back on his fetishizing of ambiguity and asks whether a definitive answer is really as reductive as he assumes.",
			description: "0:00-13:00 thinking as perceiving dwelling in the problematic slogans in philosophy H’s notion that philosophical questions cannot (structurally) have answers 13:00-19:00 thinking the movement of thin"
		},
		{
			title: "What Counts as Philosophy",
			fullTitle: "S3 EP 9 - What Counts as Philosophy",
			season: 3,
			episode: 9,
			kind: "episode",
			date: "2022-06-14",
			dateLabel: "June 14, 2022",
			duration: "00:47:54",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/53475728/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-5-14%2F271604352-44100-2-004a214832d0f.m4a",
			guid: "f0a303d1-21ea-4f62-b3c3-809ccceeb2e1",
			description: "0:00-16:00 as thinkers of movement, why don’t Hegel and Heidegger use the term, “becoming”? Heidegger’s celebrating of ancient Greek thought the duality of “Being” and “being” the performative undercu",
			brief: "The hosts ask why Heidegger avoids the word \"becoming.\" The conversation works through Heidegger's celebration of ancient Greek thought, H’s obsession with origins, and what finally counts as philosophy for him."
		},
		{
			title: "Outtakes",
			fullTitle: "S3 EP 10 - Outtakes",
			season: 3,
			episode: 10,
			kind: "episode",
			date: "2022-06-21",
			dateLabel: "June 21, 2022",
			duration: "00:43:52",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/53806883/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-5-21%2Fe4b04162-ea41-97a6-b3cb-22a722cdc3f9.mp3",
			guid: "42b3fae1-bb8c-4537-ba41-84f95234c0b8",
			description: "Sampled conversations from previously recorded episodes on Heidegger that did not make the cut (but are still potentially worth your time)."
		}
	],
	"4": [
		{
			title: "\"Différance\"",
			fullTitle: "S4 EP 1 - \"Différance\"",
			season: 4,
			episode: 1,
			kind: "episode",
			date: "2022-11-30",
			dateLabel: "November 30, 2022",
			duration: "01:11:27",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/61452052/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-10-30%2Fb9916407-4660-13c2-b138-58b61d6068de.mp3",
			brief: "This episode discusses Derrida’s “Différence,” the various components of Derrida’s central (non)concept, the differences between Heidegger and Derrida, and the dynamics of contemporary theory.",
			guid: "7c4404c3-1fc6-4730-bdec-5c9e4d9ed16c",
			description: "Thinking With... is back! This season, we cover a variety of Derrida's texts, including \"Différance,\" Of Grammatology, \"Plato's Pharmacy,\" \"Signature Event Context,\" \"From General to Restricted Econom"
		},
		{
			title: "An Itinerant Episode",
			fullTitle: "S4 EP 2 - An Itinerant Episode",
			season: 4,
			episode: 2,
			kind: "episode",
			date: "2022-12-07",
			dateLabel: "December 7, 2022",
			duration: "00:44:50",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/61710884/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-11-7%2F17996eeb-cfa6-52dc-9af4-997381946d71.mp3",
			brief: "We cover a lot of ground in this episode, but not a lot of this ground is tied directly to Derrida. We talk about math and physics, the terminology of becoming, Heraclitus, and the genius of the Matrix.",
			guid: "467f210c-54b9-43b1-af20-cd98a232eea2",
			description: "We cover a lot of ground in this episode, but not a lot of this ground is tied directly to Derrida. In the beginning of the episode, we talk about the dynamics of appropriation, math, physics, the ter"
		},
		{
			title: "Grammatology: Under Erasure",
			fullTitle: "S4 EP 3 - Grammatology: Under Erasure",
			season: 4,
			episode: 3,
			kind: "episode",
			date: "2022-12-14",
			dateLabel: "December 14, 2022",
			duration: "01:05:16",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/62193983/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-11-14%2F801b3aec-8237-6d6f-bafc-9b8839ff4c0a.mp3",
			brief: "This episode walks through the first 25 pages of Derrida’s Of Grammatology, wherein we discuss the primacy of writing, the embededness of metaphysics, signifiers and signifieds, and writing instruction.",
			guid: "55072789-e2c7-4cbd-92e8-d3bdd9eab10c",
			description: "In this episode, we talk through the first 25 pages of Derrida's Of Grammatology:&nbsp; - the primacy of writing&nbsp; - embeddedness of metaphysics&nbsp; - who needs Saussure anymore?&nbsp; - signifi"
		},
		{
			title: "Plato's Pharmacy - The Limits of the Text",
			fullTitle: "S4 EP 4 - Plato's Pharmacy - The Limits of the Text",
			season: 4,
			episode: 4,
			kind: "episode",
			date: "2022-12-21",
			dateLabel: "December 21, 2022",
			duration: "00:47:20",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/62467778/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2022-11-20%2F47f1c32a-e7d8-c07f-a38b-d4c44a547418.mp3",
			brief: "The hosts talk through the first half of Derrida’s “Plato’s Pharmacy.” The conversation tracks Derrida’s reading of Plato’s Phaedrus and the pharmakon—writing as both remedy and poison.",
			guid: "fb40219f-00fc-4e0a-9bab-677f1896632c",
			description: "In this episode, Nathaniel, John, and Nate talk through the first half of Derrida's \"Plato's Pharmacy.\"&nbsp;"
		},
		{
			title: "Plato's Pharmacy II",
			fullTitle: "S4 EP 5 - Plato's Pharmacy II",
			season: 4,
			episode: 5,
			kind: "episode",
			date: "2023-01-12",
			dateLabel: "January 12, 2023",
			duration: "00:51:40",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/63370019/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-0-12%2F9403c8a6-4fbe-ddac-42b9-50bc42232a1e.mp3",
			brief: "The hosts discuss the second half of Derrida’s “Plato’s Pharmacy,” returning to the concept of the pharmakon and the relation of writing to speech. The discussion also pulls in Hegel and Foucault.",
			guid: "1438c2bb-c6c0-45b3-8cb6-6ee610b32e1e",
			description: "First ep of 2023! We took a lil break for the holidays. In this ep, we're talking about Derrida's \"Plato's Pharmacy\" again, among other things. Good episode -- no effort in the episode description."
		},
		{
			title: "Signature Event Context",
			fullTitle: "S4 EP 6 - Signature Event Context",
			season: 4,
			episode: 6,
			kind: "episode",
			date: "2023-01-18",
			dateLabel: "January 18, 2023",
			duration: "00:56:17",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/63691154/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-0-18%2Fbab77256-cf78-8236-c6d0-653173b429c0.mp3",
			brief: "This episode discusses Derrida’s “Signature Event Context,” which is primarily a reading and extension of J.L. Austin’s How to Do Things with Words. Our conversation covers concepts such as iterability, performativity, and illocutionary force.",
			guid: "be4f47dd-6792-406b-82be-029311769369",
			description: "In this episode, we talk through Derrida's \"Signature Event Context,\" which is primarily a reading and extension of J.L. Austin's How to Do Things with Words. Our conversation covers, among other thin"
		},
		{
			title: "Structure, Sign, and Play",
			fullTitle: "S4 EP 7 - Structure, Sign, and Play",
			season: 4,
			episode: 7,
			kind: "episode",
			date: "2023-01-25",
			dateLabel: "January 25, 2023",
			duration: "00:53:54",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/64024134/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-0-25%2F95bb89bc-9129-8a9c-ef6b-983a5363c03d.mp3",
			brief: "This episode covers Derrida’s essay “Structure, Sign, and Play.” We talk about the relationship between ethnocentrism and metaphysics, Derrida’s version of rigor, and the limits of deconstruction.",
			guid: "6fc2ff03-a0cc-447e-9590-1f43c3ff2f4b",
			description: "In this episode, we discuss Derrida's essay, \"Structure, Sign, and Play.\"&nbsp; Topics covered include:&nbsp; - the relationship between ethnocentrism and metaphysics - our culpability in metaphysical"
		},
		{
			title: "From Restricted to General Economy",
			fullTitle: "S4 EP 8 - From Restricted to General Economy",
			season: 4,
			episode: 8,
			kind: "episode",
			date: "2023-02-01",
			dateLabel: "February 1, 2023",
			duration: "00:55:59",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/64364670/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-1-1%2F61d996cd-ba8e-56cc-7483-01c669315d91.mp3",
			brief: "The hosts talk through Derrida’s essay “From Restricted to General Economy: A Hegelianism Without Reserve.” Much of the episode is dedicated to teasing out the orientational differences between Hegel and Derrida.",
			guid: "a795ee72-40bc-4eff-86f4-85e01bb7cb02",
			description: "In this ep, we talk through Derrida's essay, \"From Restricted to General Economy: A Hegelianism Without Reserve.\" Much of this episode is dedicated to teasing the orientational differences between Heg"
		},
		{
			title: "Dr. Brooke Rollins / Decisions and Responsibility in Sports and in Life",
			fullTitle: "S4 EP 9 - Dr. Brooke Rollins / Decisions and Responsibility in Sports and in Life",
			season: 4,
			episode: 9,
			kind: "episode",
			date: "2023-02-08",
			dateLabel: "February 8, 2023",
			duration: "01:14:30",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/64727652/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-1-8%2Ffd546a54-e5ca-964f-75a6-082dd7948641.mp3",
			brief: "In this special episode, Dr. Brooke Rollins, an Associate Professor of English at Lehigh University, joins us to discuss Derrida’s “Nietzsche and the Machine” interview, as well as Brooke’s research on risk, gambling, and analytics.",
			guid: "2f38294a-7aa9-4ad2-9a1c-0008fae5c6d0",
			description: "In this special episode, Dr. Brooke Rollins, an Associate Professor of English at Lehigh University, joins the Thinking With crew to discuss Derrida's \"Nietzsche and the Machine\" interview, as well as"
		},
		{
			title: "White Mythology",
			fullTitle: "S4 EP 10 - White Mythology",
			season: 4,
			episode: 10,
			kind: "episode",
			date: "2023-02-15",
			dateLabel: "February 15, 2023",
			duration: "00:59:26",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/65091416/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2023-1-15%2F3a071795-eb4c-2fb4-308a-8cfc21c15324.mp3",
			brief: "This episode discusses Derrida’s “White Mythology.” Some themes and talking points include metaphor as an organizing principle of philosophy and the problem of philosophical grounds/foundations.",
			guid: "e961e9b7-553c-46de-bc76-4463b9b5cc3c",
			description: "In this ep, we discuss Derrida's \"White Mythology.\"&nbsp; Some themes and talking points:&nbsp; - metaphor as an organizing principle of philosophy - how to ground or \"unground\" a philosophical system"
		}
	],
	"5": [
		{
			title: "Becoming Bovine",
			fullTitle: "S5 EP 1 - Becoming Bovine",
			season: 5,
			episode: 1,
			kind: "episode",
			date: "2025-07-21",
			dateLabel: "July 21, 2025",
			duration: "01:11:31",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/105793411/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-6-21%2F8512a9e8-a6e7-59c1-dd33-f2671f9083d6.mp3",
			guid: "81b7b30f-9cb0-42b9-a222-920272d7739f",
			description: "0:00–5:20 – Pedagogical query: “Why can’t white dudes follow simple instructions?” 5:20–18:50 – Intro to the new season; Structure of the book, tone, question of completeness, title: gay, joy, queer?"
		},
		{
			title: "Questioning, Evaluating, and Other Injustices",
			fullTitle: "S5 EP 2 - Questioning, Evaluating, and Other Injustices",
			season: 5,
			episode: 2,
			kind: "episode",
			date: "2025-07-28",
			dateLabel: "July 28, 2025",
			duration: "01:11:22",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106111945/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-6-28%2Ffd826b1d-ab08-f79d-fa33-17ba9caa0a18.mp3",
			guid: "1f13297e-1da4-449f-8517-1cb7316c961a",
			description: "0:00-8:50 – Intro; §2 “Intellectual Conscience” ; My questioning, my certainty, my injustice. 8:50-28:30 – The instinct to evaluate; The art of questioning; The mystical allure of authorial intention;"
		},
		{
			title: "A Taste for Thinking",
			fullTitle: "S5 EP 3 - A Taste for Thinking",
			season: 5,
			episode: 3,
			kind: "episode",
			date: "2025-08-04",
			dateLabel: "August 4, 2025",
			duration: "01:03:51",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106112703/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-6-28%2F1e816b86-69f2-6112-5a45-906a7c5d5999.mp3",
			guid: "365cdcae-431a-4f4d-a090-0b426f6384ff",
			description: "0:00–18:30 Intro; Approach for a second read; Nate gratuitously makes it about Hegel; §26 “What is Life?” ; the positivity of becoming; §23 “The Signs of Corruption” and §24 “Different Forms of Dissat"
		},
		{
			title: "The Truth of Social Formation",
			fullTitle: "S5 EP 4 - The Truth of Social Formation",
			season: 5,
			episode: 4,
			kind: "episode",
			date: "2025-08-11",
			dateLabel: "August 11, 2025",
			duration: "00:47:51",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106114046/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-6-28%2F6109d68e-d0f8-6484-f490-a0f8fafe1e82.mp3",
			guid: "83860b04-2db3-467d-a0b2-08d86acd9f90",
			description: "0:00–22:30 What does The Gay Science have to do with rhetoric? ; §57 “To the Realists”, §58 “Only as Creators”, §59 “We Artists” ; our drunken passion for reality and reason ; our ridiculous desire to"
		},
		{
			title: "Responding to Nietzsche's \"Woman\"",
			fullTitle: "S5 EP 5 - Responding to Nietzsche's \"Woman\"",
			season: 5,
			episode: 5,
			kind: "episode",
			date: "2025-08-18",
			dateLabel: "August 18, 2025",
			duration: "01:44:44",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106114175/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-6-28%2F664d1678-c39d-958c-719d-91cf333a7a47.mp3",
			guid: "8b2c4fbe-f395-437b-a3b0-47c11f2bccd8",
			description: "0:00–14:25 The sections on “woman” are not distinct from the rest of the book; §68 “Will and Willingness” §64 “Skeptics” superficiality of existence ; the feminine operation and the body marked by the"
		},
		{
			title: "Shadows of God",
			fullTitle: "S5 EP 6 - Shadows of God",
			season: 5,
			episode: 6,
			kind: "episode",
			date: "2025-08-25",
			dateLabel: "August 25, 2025",
			duration: "00:57:15",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106114463/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-7-4%2F840fd5a9-1d0c-ba23-8ccf-da7face01e17.mp3",
			guid: "ab50d7f6-e777-432b-810c-90452a1bf78c",
			description: "§108-125 0- 3:00 Podcasting and Romance; new intros; 3:00- 22:40 Book 3 Gay Science §108— The Death of God; theology of atheism; §109 anthropomorphism and will to power; the need for error life v know"
		},
		{
			title: "Poly and Mono Theism",
			fullTitle: "S5 EP 7 - Poly and Mono Theism",
			season: 5,
			episode: 7,
			kind: "episode",
			date: "2025-09-01",
			dateLabel: "September 1, 2025",
			duration: "00:58:34",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/106425375/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-7-4%2F9b4a94aa-6053-3b27-b5db-82c07440d3e6.mp3",
			guid: "e34ec8c4-088f-4dde-a4d6-b6d233781b40",
			description: "Book 3 (again) 0- 3:15 Bad intros 3:20 - 16:00 Nietzsche’s materialist comedy; section 124 - the infinite; panic attacks - cognitive models vs. affective experiential; subjectivity; thinking as terror"
		},
		{
			title: "The Smell of Thinking",
			fullTitle: "S5 EP 8 - The Smell of Thinking",
			season: 5,
			episode: 8,
			kind: "episode",
			date: "2025-09-15",
			dateLabel: "September 15, 2025",
			duration: "01:12:01",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/108181471/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-8-11%2F837ecc76-d078-be1b-17d1-e15b125fe869.mp3",
			guid: "344ea602-b947-4d9b-9290-6b84bfda6fb7",
			description: "Episode 8 - The Smell of Thinking End of Book3 00:30 - 4:00 section 213 cause and effects - cause is added later as an intervention; 4:00 - 18:15 Reading the short maxims vs. reading aphorisms; teachi"
		},
		{
			title: "The Tone of Affirmative Thinking",
			fullTitle: "S5 EP 9 - The Tone of Affirmative Thinking",
			season: 5,
			episode: 9,
			kind: "episode",
			date: "2025-09-22",
			dateLabel: "September 22, 2025",
			duration: "01:17:49",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/108621954/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-8-21%2F284b0aa2-267b-b106-52e1-5fa621dc1668.mp3",
			guid: "e731648d-62cb-4d81-90a7-0a2be49333a4",
			description: "Episode 9 – The tone of affirmative thinking Gay Science Book 4 00:30-12:40 Nietzsche’s affirmative direction; 276; 307; reason is a symptom of a way of life; 278 – how great that we aren’t always hon"
		},
		{
			title: "Endings and Eternal Re-turnings",
			fullTitle: "S5 EP 10 - Endings and Eternal Re-turnings",
			season: 5,
			episode: 10,
			kind: "episode",
			date: "2025-09-29",
			dateLabel: "September 29, 2025",
			duration: "00:58:52",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/108960501/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-8-29%2Fb3676315-a6f9-2f67-bbad-a65095495069.mp3",
			guid: "2233f912-6f73-4054-a554-2419fa73c90f",
			description: "Gay Science – Book 4 continued 00:30-3:30 Quitting tobacco and scotch (or not); 3:38-13:45 Like the stoics; 308 – advice vs. diagnostics (both are actions); 301 and 306 – no blanket advice, it always"
		},
		{
			title: "The Gravity of Teaching (and its overcoming)",
			fullTitle: "S5 EP 11 - The Gravity of Teaching (and its overcoming)",
			season: 5,
			episode: 11,
			kind: "episode",
			date: "2025-10-13",
			dateLabel: "October 13, 2025",
			duration: "01:14:55",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/109578783/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-9-13%2Fbc723220-76a0-9a20-d0fd-7e0818714bd0.mp3",
			guid: "2dd833ff-3602-4469-bfbb-454f9c25d235",
			description: "00:30 – 1:55 Gay Science Book 5 (which we hardly mention) 2:05 - 30:00 the recurring end-of-semester dilemma; applying a policy vs. making a decision; “fairness” as a way to avoid making a decision?;"
		},
		{
			title: "Plant Sex Everywhere",
			fullTitle: "S5 EP 12 - Plant Sex Everywhere",
			season: 5,
			episode: 12,
			kind: "episode",
			date: "2025-11-17",
			dateLabel: "November 17, 2025",
			duration: "01:04:50",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/111313115/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-10-17%2F5e2dc403-d8ed-ea26-3467-9c7676122eb7.mp3",
			guid: "8ccd8070-9339-46d5-a70b-788b4432fc45",
			description: "Episode 12 – Plant Sex Everywhere! Gay Science Book 5 continued 0:30 – 1:50 – How to Lose Listeners 1:55 – 19:45 Nathaniel went on strike: normally likes complexity but sees the allure of dogmatic ang"
		}
	],
	"one-offs": [
		{
			title: "A response to Bo Burnham's Inside",
			fullTitle: "A response to Bo Burnham's Inside",
			season: null,
			episode: null,
			kind: "one-off",
			date: "2021-07-27",
			dateLabel: "July 27, 2021",
			duration: "01:31:02",
			audio: "https://anchor.fm/s/4d44a168/podcast/play/37913262/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2021-6-27%2Ff25f07aa-cfb1-19c0-d3fc-8d9e0e2b7ffe.mp3",
			guid: "f7ed8eae-6f88-4a88-b041-695f0aeb0f23",
			description: "For this special episode, Nate, Nathaniel, and John are joined by Caroline Wigmore, and the group riffs in response to Bo Burnham's recent Netflix comedy special Inside. We discuss different styles of"
		}
	]
};
const episodes = {
	bySeason: bySeason};

function slugify(s) {
  return s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
}
const accentBySeason = new Map(
  seasons.map((s) => [String(s.number), s])
);
function buildSlug(ep) {
  const t = slugify(ep.title || ep.fullTitle || ep.guid);
  if (ep.kind === "intro") return t;
  if (ep.season && ep.episode) return `s${ep.season}e${ep.episode}-${t}`;
  return t;
}
const all = Object.entries(
  episodes.bySeason
).flatMap(
  ([key, list]) => list.map((ep) => {
    const s = accentBySeason.get(String(ep.season));
    return {
      ...ep,
      slug: buildSlug(ep),
      accent: s?.accent ?? "var(--accent)",
      accentInk: s?.accentInk ?? "var(--accent-ink)",
      seasonAlias: s?.alias ?? (key === "one-offs" ? "One-offs" : `Season ${ep.season}`),
      seasonSlug: s?.slug,
      seasonCover: (() => {
        const c = s?.cardCover ?? s?.cover;
        return c ? `${"/thinking-with-staging"}${c}` : void 0;
      })(),
      episodeCover: ep.season === 5 && ep.episode ? `${"/thinking-with-staging"}/covers/cards/s5-ep${ep.episode}.png` : void 0,
      cardImage: ep.season === 5 && ep.episode ? `${"/thinking-with-staging"}/covers/cards/s5-ep${ep.episode}-sm.jpg` : void 0
    };
  })
);
const seen = /* @__PURE__ */ new Map();
for (const ep of all) {
  const n = (seen.get(ep.slug) ?? 0) + 1;
  seen.set(ep.slug, n);
  if (n > 1) ep.slug = `${ep.slug}-${n}`;
}
const allEpisodes = all.sort(
  (a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0
);
new Map(allEpisodes.map((e) => [e.slug, e]));
const slugByGuid = new Map(allEpisodes.map((e) => [e.guid, e.slug]));

function u(path = "") {
  if (/^([a-z]+:|\/\/|#|mailto:|tel:)/i.test(path)) return path;
  const base = "/thinking-with-staging".replace(/\/$/, "");
  const p = path.startsWith("/") ? path : "/" + path;
  return base + p;
}

export { allEpisodes as a, seasons as b, standaloneSeason as c, series as d, episodes as e, slugByGuid as f, hosts as h, listen as l, show as s, u };
