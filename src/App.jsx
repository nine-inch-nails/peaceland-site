import React, { useMemo, useState } from "react";
import {
  bandcampUrl,
  contactEmail,
  Footer,
  Header,
} from "./layout.jsx";
import { findProduct, ProductPage, ShopPage } from "./shop/ShopPages.jsx";
import DanteEastPage from "./dante-east/DanteEastPage.jsx";

const tvVideo = {
  title: "Gundagschmundag",
  artist: "Trip Shrubb",
  release: "NÜJJE!",
  src: "/trip-shrubb-gundagschmundag.mp4",
  poster: "/trip-shrubb-gundagschmundag-poster.jpg",
  shop: "/shop/nujje",
  bandcamp: "https://peaceland.bandcamp.com/album/n-jje",
};

const artists = [
  {
    name: "Ahwlee",
    location: "Long Beach, CA",
    image: "ahwlee_final.png",
    bio: "Killing Dante East",
  },
  {
    name: "AshTreJinkins",
    location: "Fresno, CA",
    image: "ashtrejinkins_cover.png",
    bio: "Killing Dante East",
  },
  {
    name: "LanceSkiiiwalker",
    location: "Los Angeles, CA",
    image: "Lance Skiiiwalkerinsta.png",
    bio: "Killing Dante East",
  },
  {
    name: "Linafornia",
    location: "Los Angeles, CA",
    image: "linafornia.jpg",
    bio: "Killing Dante East",
  },
  {
    name: "Ohbliv",
    location: "Richmond, VA",
    image: "ohbliv.jpg",
    bio: "Killing Dante East",
  },
  {
    name: "Rnd1",
    location: "Tucson, AZ",
    image: "rnd1_cover.png",
    bio: "Killing Dante East",
  },
  {
    name: "Swarvy",
    location: "Los Angeles, CA",
    image: "swarvy-image.jpg",
    bio: "Killing Dante East",
  },
  
  {
    name: "Trip Shrubb",
    location: "Hillentrup, Germany",
    image: "michael_beckett_blackwhite.jpeg",
    bio: "Michael Beckett has a way of working that feels almost stubborn in the best sense. He commits early. He makes decisions while the sound is still warm. He lets the process leave fingerprints. The result is music that feels less like it was assembled and more like it was captured, shaped in real time, then released into the world without being overprotected.",
  },
];

// About page text: one entry per paragraph.
// Radio links: paste the station URLs here.
const radioAlharaUrl = "https://radioalhara.net/";
const glouRadioUrl = "https://xn--glu-radi-64ag.com/";

const aboutLink = (label, href) =>
  href ? (
    <a href={href} target={href.startsWith("/") ? undefined : "_blank"} rel="noreferrer" className="underline underline-offset-4 hover:opacity-60">
      {label}
    </a>
  ) : (
    label
  );

const aboutText = [
  "Hi. I’m Justin. I go by w0rmw00d.",
  "I’m from San Antonio, Texas. I moved to the Bay to work in AI and tech. I love music, and after OpenAI I finally figured out that I wanted to be doing something with music and creative spaces. So I left tech behind.",
  "So I started PeaceLand Records. The name is an homage to “Peaceland,” my favorite Nujabes track.",
  "The goal is simple: don’t be shitty like the rest of the music industry. Do the right thing. Artist-forward, always. Put out cool shit, share cool shit. Rinse and repeat.",
  <>
    When I’m not doing PeaceLand, I write comics. One of them,{" "}
    {aboutLink("The Killing of Dante East", "/dante-east")}, will be released very soon with music we’ll put out.
  </>,
  <>
    I also DJ on {aboutLink("Radio Alhara", radioAlharaUrl)} and {aboutLink("Glou Radio", glouRadioUrl)} every last Wednesday of the month.
  </>,
  "PeaceLand Records is based out of my home in San Francisco.",
];

const pressReleases = [
  {
    date: "12.07.2026",
    title: "The Killing of Dante East",
    artist: "PeaceLand Records",
    image: "/dante-east/skyline.jpg",
    href: "/press/the-killing-of-dante-east",
    link: { label: "enter dante east", href: "/dante-east" },
    format: "Journal",
    text: "PeaceLand is making a comic book: The Killing of Dante East, with a beat tape for every issue. The first drops arrive in early 2027.",
    lede: "A comic book with a beat tape for every issue. Arriving early 2027.",
    longText: [
      "PeaceLand Records is working on its first comic book: The Killing of Dante East.",
      "It’s a satire set in San Francisco. Dante East has the biggest album in the country and his eyes on the White House, and his latest drop is built to get inside your head and stay there. Not everyone is singing along: a resistance armed with spray cans, pirate radio, and records of their own is fighting to break the spell.",
      "Every issue comes with its own beat tape, each one made by a different producer: Ohbliv (issue #01), Rnd1 (#02), Ahwlee (#03), Linafornia (#04), AshTreJinkins (#05), Lance Skiiiwalker (#06), and Swarvy (#07). The whole thing started with a mix: w0rmw00d’s Beats to Kill Dante East To Vol. 0.",
      "Expect the first issue and beat tapes to start dropping in early 2027. Until then, the Dante East page has concept art, the story so far, and a few beats from the tapes. Sound on.",
    ],
  },
  // Journal entry: Trip Shrubb: NÜJJE!
  //   text     → short blurb shown on the homepage / journal grid
  //   lede     → optional one-line intro under the title on the entry page
  //   longText → the full entry; one string per paragraph
  {
    date: "11.06.2026",
    title: "Trip Shrubb: NÜJJE!",
    artist: "Trip Shrubb",
    image: "/nujje_cover.jpg",
    href: "/press/trip-shrubb-nujje",
    bandcamp: "https://peaceland.bandcamp.com/album/n-jje",
    format: "Journal",
    text: "Nüjje! is a reimagining of my copy of the first Neu! album....one of the few truly psychedelic artefacts in our home.",
    longText: [
      "Nüjje! is a reimagining of my copy of the first Neu! album....one of the few truly psychedelic artefacts in our home. My copy came to me around 90/91, when the older boyfriend of a friend lent it to me because I was into The Velvet Underground and he thought I may dig it.",
      "He was correct.",
      "Judging by the state of the cover, the album had obviously been used in many a ritual by the time I got my hands on it. I can't remember what state the vinyl was in but now it has a ratio of around 50% surface noise to 50% music. I was about 18 years old at this point in time. I guess my first round of \"owning\" and using my copy lasted from when I received it until around 96/97. This is when I lent it to a younger cosmic adventurer who was heavily into acid and Hawkwind. He must have dug it because that was the last I saw of it, whilst the last I saw of him was in some bushes in a local park with a bow and arrow, on the hunt for whatever.",
      "A few years later I heard a story that he had a big freak out whilst tripping and consequently burned all his vinyl. This I actually believed because at the time, it sadly made sense. So I spent a whole lot of years thinking that my copy of Neu! had been sacrificed during a massive bummer of a psychedelic ritual gone wrong and no longer existed.",
      "Thankfully, the story I had heard wasn't true because many years, many kilometers, maybe even lives later, I'm guessing around 2005 or so, the Hawkwind guy sent me a picture via MySpace of himself, dressed in full Taliban gear, holding my copy of Neu! with the words \"Want Back?\" written below. What a guy!",
      "Nüjje! is dedicated to this rare and fine specimen of our race.",
      "-Trip Shrubb",
    ],
  },
  {
    date: "05.11.2026",
    title: "PeaceLand Records Launch",
    artist: "PeaceLand Records",
    image: "/mondrian%20grey%20scale.png",
    href: "/press/peaceland-records-launch",
    format: "Press Release",
    lede: "PeaceLand Records launches with a simple belief: LISTEN FIRST.",
    text: "PeaceLand Records announces its launch as a small, artist-first independent label built around deep listening, physical culture, direct-to-fan relationships, and cultural exchange between California, Tokyo, and the global underground.",
    longText: [
      "PeaceLand Records announces its launch as a small, artist-first independent label built around deep listening, physical culture, direct-to-fan relationships, and cultural exchange between California, Tokyo, and the global underground.",
      "The label begins with a simple belief: music deserves more than being uploaded, scrolled past, and forgotten.",
      "PeaceLand exists to give singular artists a world around their music. Not just distribution. Not just a logo. Not just another post in the feed. The label is built to support the full life of a release: narrative, design, physical editions, direct fan relationships, live experiences, cultural placement, and the slower work of helping music find the people who will truly care for it.",
      "At the center of PeaceLand is the phrase LISTEN FIRST. It is both a slogan and a way of moving. Listen before speaking. Listen before deciding what something is. Listen deeply enough that the music tells you what it needs.",
      "PeaceLand Records is not built for scale at any cost. It is not a major-label imitation, a playlist company, a content farm, or a fake-viral marketing machine. It is a home for music that feels human, soulful, experimental, intentional, and difficult to place.",
      "The genre matters less than the feeling. The music has to have a pulse. It has to have a point of view.",
      "PeaceLand believes in records as worlds. In songs as places. In artists as people with histories, contradictions, obsessions, and futures. A release should feel like more than a file on a platform. It should have a room around it. A story. A physical trace. A sound system. A flyer on a wall. A record on the table. A tape in the bag. A liner note. A late-night email. A friend telling another friend, “you need to hear this.”",
      "PeaceLand exists to build those rooms.",
      "Rooted in California and open to everywhere, the label also imagines itself as a cultural bridge between California, Tokyo, and the wider underground. That bridge is not aesthetic decoration. It is a way of thinking about how music actually travels: through artists, record shops, listening bars, DJs, venues, writers, friends, and fans who still care enough to pay attention.",
      "In practice, PeaceLand will begin carefully. Small roster. High taste. Direct relationships. Releases that feel detailed enough to archive and alive enough to hit the street. The label will focus on artist-friendly release structures, transparent rights, meaningful physical objects, intentional design, editorial framing, and long-term trust.",
      "Alongside its catalog, PeaceLand will gradually develop a small media arm: PeaceLand Radio, mix series, artist notes, studio visits, record pulls, live sessions, liner note essays, and California ⇄ Tokyo dispatches. The point is not content for content’s sake. It is documentation, taste-making, and world-building. A label should not only release music; it should help preserve the conditions around the music.",
      "PeaceLand is anti-hype and pro-depth. It will avoid staged discovery narratives, fake grassroots marketing, manipulative scarcity, and the machinery that turns artists into content pipelines. Instead, it will move through real listening parties, real artist notes, real DJ support, real radio, real record-store relationships, real newsletters, real physical objects, and real community.",
      "The work is simple, but not small: make music feel less disposable. Give singular artists a world around their work. Press things into memory. Build community without pretending it is marketing. Move carefully, show up loudly, and leave behind a catalog that still feels alive years from now.",
      "LISTEN FIRST.",
    ],
  },
];

const releases = [
  {
    slug: "nujje",
    catalogNumber: "PLR-001",
    date: "11.06.2026",
    artist: "Trip Shrubb",
    title: "NÜJJE!",
    format: "Album",
    image: "/nujje_cover.jpg",
    bandcamp: "https://peaceland.bandcamp.com/album/n-jje",
    stream: "https://go.mhe.fm/ts_njje",
    single: "https://go.mhe.fm/ts_leuwerhanning",
    youtube: "https://youtu.be/s5UrcKI6Xyg?si=YNAvq62doaTzRBYr",
    youtubeEmbed: "https://www.youtube-nocookie.com/embed/s5UrcKI6Xyg",
    text: "PeaceLand Records presents NÜJJE!, Trip Shrubb's reimagining of Neu!'s debut album. Out November 6, 2026.",
    longText: [
      "NÜJJE! is Trip Shrubb's reimagining of Neu!'s debut album: not a replica, not a restoration, but a record built from the feeling of encountering that music and carrying it somewhere else.",
      "Trip Shrubb is the project of Michael Beckett, whose work has previously appeared on Faitiche. Here, the repetition, momentum, looseness, and physicality associated with Neu! become material for a new record rather than instructions for imitation.",
      "The result feels handmade and immediate. Decisions remain audible. The process leaves fingerprints. NÜJJE! is less interested in polishing away those traces than in preserving the energy that made them worth recording in the first place.",
      "NÜJJE! arrives November 6, 2026 on PeaceLand Records.",
    ],
  },
];

const radioMixes = [
  {
    date: "11.24.2025",
    title: "Human Error: BluntsGiving Show",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/cCH4DXclqoZzfHcyUm",
    image: "/bluntsgiving%20show.png",
    synopsis:
      "A smoke-thick holiday broadcast moving through dusty loops, left-field beat music, soul fragments, and late-night selections.",
  },
  {
    date: "12.24.2025",
    title: "Happy KNXmas",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/w0hNscmRMmiLodk6bi",
    image: "/Knxmas%20show.png",
    synopsis:
      "A winter dedication to the swing, looseness, and emotional grammar of the LA beat scene, with KNXwledge energy at the center.",
  },
  {
    date: "01.28.2026",
    title: "New Year Mix",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/Z2sP7uxckd5DEZVLqR",
    image: "/new%20year%20show.png",
    synopsis:
      "A reflective turn-of-year session of jazz textures, soft loops, private moods, and records for beginning again.",
  },
  {
    date: "02.07.2026",
    title: "Dilla Days | Nujabes Nights",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/EWU66sn8UTdB7MiiAL",
    image: "/nujabes%3Adilla.png",
    synopsis:
      "A tribute to two architects of feeling in beat music: Dilla’s drum language and Nujabes’ melodic, drifting sense of memory.",
  },
  {
    date: "02.25.2026",
    title: "Human Error: Pour Éliane",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/ign93075Oqdz2o3Rvn",
    image: "/radigue.png",
    synopsis:
      "A slow, patient transmission around Éliane Radigue, resonance, stillness, and the emotional force of small changes in sound.",
  },
  {
    date: "03.27.2026",
    title: "Human Error: Beats to Kill Dante East To Vol. 0",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/auMPoknfgEDaFSfcLC",
    image: "/ashtre-release.png",
    synopsis:
      "A score-like beattape transmission for The Killing of Dante East; dusty loops, strange tension, and comic-book atmosphere.",
  },
  {
    date: "04.04.2026",
    title: "Human Error: Ras G 404 Day Tribute",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/UPaa3koYwgDQNTb4RS",
    image: "/404%20day.png",
    synopsis:
      "A 404 Day tribute to Ras G and the Afrikan Space Program: cosmic debris, SP-404 pressure, raw rhythm, and low-end memory.",
  },
  {
    date: "04.20.2026",
    title: "Human Error: 420 BBs",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/AYVwc7XcXsTV2eqaox",
    image: "/420.png",
    synopsis:
      "A hazy 420 transmission of smoked-out beat music, low-slung loops, strange grooves, and altered-room selections.",
  },
  {
    date: "04.22.2026",
    title: "Human Error: Madlib Jazz",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/1Vd5N3uO0XDaYd6uCQ",
    image: "/madlib%20jazz.png",
    synopsis:
      "A trip through Madlib’s jazz universe: cracked swing, deep crates, aliases, fragments, and the looseness that turns records into language.",
  },

  {
    date: "06.05.2026",
    title: "Human Error: Bebop Al Haara",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/GbuC7IJBq3xrXU5z3B",
    image: "/bebop%20al%20haara.png",
    synopsis:
      "A Cowboy Bebop-inspired transmission for Radio Al Haara: smoky jazz fragments, drifting city moods, beat-tape noir, and late-night space-western atmosphere.",
  },
  {
    date: "08.24.2026",
    title: "Bumps Al Haara August 26",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/yWptO5k9YXnPCR6dVL",
    image: "/radio-bumps-al-haara.jpg",
    synopsis:
      "Adult Swim bumps are life: an hour of bump-length beats, run live through the 404.",
  },
  {
    date: "09.21.2026",
    title: "Summertime Chi",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/Jz8AEnpkzNuZKoPoyc",
    image: "/radio-summertime-chi.jpg",
    synopsis:
      "Summertime Chi for life: Chicago footwork and jookin energy alongside Savemoney, Pivot Gang, Noname, Chance, Vic Mensa, Saba, and Towkio.",
  },
  {
    date: "10.28.2026",
    title: "Human Error: Scarin’ The Hoes (Happy Halloween)",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/b5KgRXMldyj6FwMqYL",
    image: "/radio-scarin-the-hoes.jpg",
    synopsis:
      "The Halloween edition of Human Error on Radio Al Haara. We scarin’ the hoes.",
  },
  {
    date: "11.13.2026",
    title: "Gløu Radio 001",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/DYrWGFeTlIDpXmX7xD",
    image: "/radio-glou-001.jpg",
    synopsis:
      "A downtempo, lo-fi electronic set for Gløu Radio, moving from beat music through drum & bass and dubstep, with AshTreJinkins, Pink Siifu, and Mndsgn along the way.",
  },
  {
    date: "11.15.2026",
    title: "Gløu Radio: Reggae Mix",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/3AAiv2YxAZRhxmKc8S",
    image: "/radio-glou-reggae.jpg",
    synopsis: "Dub and reggae transmissions on Gløu Radio.",
  },
  {
    date: "11.25.2026",
    title: "Human Error: Happy ThxGiving 2026",
    artist: "w0rmw00d",
    url: "https://on.soundcloud.com/AOfxeAfplzQXXu87zz",
    image: "/radio-thxgiving-2026.jpg",
    synopsis:
      "A one-year anniversary Human Error: beats, loops, and lo-fi downtempo, a year on from the first BluntsGiving show.",
  },
];

const journalEntries = [...pressReleases];

const staticSearchItems = [
  {
    type: "page",
    title: "about",
    subtitle: "about",
    text: "From San Antonio to the Bay, out of AI and tech and into creative work full time. PeaceLand is named for a Nujabes track. Artist-forward, always. Based in San Francisco.",
    href: "/about",
  },
  {
    type: "page",
    title: "catalog",
    subtitle: "PeaceLand Records catalog",
    text: "Release pages, catalog numbers, formats, credits, notes, physical editions, and archive entries.",
    href: "/catalog",
  },
  {
    type: "page",
    title: "shop",
    subtitle: "PeaceLand Records shop",
    text: "Records, tapes, and physical editions from PeaceLand Records, sold through bandcamp.",
    href: "/shop",
  },
  {
    type: "page",
    title: "radio",
    subtitle: "Radio Al Haara archive",
    text: "Mixes, record pulls, studio notes, live sessions, Radio Al Haara transmissions, and San Francisco dispatches.",
    href: "/radio",
  },
  {
    type: "page",
    title: "tv",
    subtitle: "PeaceLand TV",
    text: "Trip Shrubb, Gundagschmundag: the video, from NÜJJE!",
    href: "/tv",
  },
  {
    type: "page",
    title: "artists",
    subtitle: "AshTreJinkins / Trip Shrubb",
    text: "Artist pages, bios, images, release histories, and longform notes.",
    href: "/artists",
  },
  ...artists.map((artist) => ({
    type: "artist",
    title: artist.name,
    subtitle: "PeaceLand artist",
    text: artist.bio,
    href: "/artists",
  })),
];

function normalize(value) {
  return value.toLowerCase().trim();
}

function NewsletterSection() {
  return (
    <section
      id="newsletter"
      className="mb-8 grid grid-cols-1 gap-8 border-t-2 border-black pt-5 md:grid-cols-3"
    >
      <div className="font-bold leading-snug">
        <p>newsletter</p>
      </div>

      <div className="md:col-span-2">
        <p className="mb-4 max-w-3xl text-[16px] leading-snug normal-case">
          Join the PeaceLand mailing list for release notes, radio
          transmissions, physical editions, artist notes, and occasional
          dispatches from San Francisco.
        </p>

        <form
          action="https://buttondown.com/api/emails/embed-subscribe/peacelandrecords415"
          method="post"
          target="_blank"
          className="flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="bd-email" className="sr-only">
            Enter your email
          </label>

          <input
            type="email"
            name="email"
            id="bd-email"
            required
            placeholder="email"
            className="min-w-0 flex-1 border-2 border-black bg-transparent px-3 py-2 text-[14px] lowercase outline-none placeholder:text-black/45"
          />

          <input
            type="submit"
            value="subscribe"
            className="cursor-pointer border-2 border-black bg-transparent px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
          />
        </form>
      </div>
    </section>
  );
}

function PressReleasePage({ press }) {
  const buyUrl = press.link ? press.link.href : press.bandcamp || bandcampUrl;
  const buyLabel = press.link ? press.link.label : "bandcamp";

  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <article className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <aside className="text-[15px] leading-snug">
            <p className="mb-2 tabular-nums">{press.date}</p>
            <p className="font-bold">{press.format}</p>
            <p>{press.artist}</p>

            <a
              href={buyUrl}
              className="mt-5 inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
            >
              {buyLabel}
            </a>

            <a
              href={`mailto:${contactEmail}`}
              className="mt-3 inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
            >
              contact
            </a>
          </aside>

          <div className="md:col-span-2">
            <h1 className="mb-5 text-[28px] font-bold leading-tight sm:text-[34px]">
              {press.title}
            </h1>

            {press.lede && (
              <p className="mb-8 max-w-3xl text-[20px] leading-snug">
                {press.lede}
              </p>
            )}

            <div className="mb-8 w-full overflow-hidden bg-black/10">
              <a href={buyUrl}>
                <img
                  src={press.image}
                  alt={press.title}
                  className="w-full object-cover"
                />
              </a>
            </div>

            <div className="space-y-5 text-[16px] leading-snug">
              {press.longText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t-2 border-black pt-5 text-[15px] leading-snug">
              <p className="font-bold">PeaceLand Records</p>
              <p>San Francisco</p>
              <p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="underline underline-offset-4"
                >
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>
        </article>

        <Footer />
      </div>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <article className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <aside className="text-[15px] leading-snug">
            <p className="mb-4 font-bold lowercase">about</p>

            <div className="w-full max-w-[360px] overflow-hidden bg-black/10">
              <img
                src="/about-founder.jpg"
                alt="PeaceLand Records founder, eyes closed, throwing up a peace sign"
                className="w-full object-cover"
              />
            </div>

            <p className="mt-3 text-[13px] lowercase opacity-70">
              founder, PeaceLand Records
            </p>
          </aside>

          <div className="md:col-span-2">
            <h1 className="mb-6 text-[28px] font-bold leading-tight sm:text-[34px]">
              PeaceLand Records
            </h1>

            <div className="max-w-3xl space-y-5 text-[20px] leading-snug">
              {aboutText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="pt-2">
                peace.
                <br />
                -w0rmw00d
              </p>
            </div>

            <div className="mt-10 border-t-2 border-black pt-5 text-[15px] leading-snug">
              <p className="font-bold">PeaceLand Records</p>
              <p>San Francisco</p>
              <p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="underline underline-offset-4"
                >
                  {contactEmail}
                </a>
              </p>
            </div>
          </div>
        </article>

        <NewsletterSection />
        <Footer />
      </div>
    </main>
  );
}

function CatalogPage() {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <section className="mb-10 grid grid-cols-1 gap-8 pb-8 md:grid-cols-3">
          <div className="text-[15px] font-bold leading-snug lowercase">
            <p>catalog</p>
          </div>

          <div className="text-[18px] leading-snug md:col-span-2">
            <p>
              PeaceLand Records releases: catalog numbers, credits, notes,
              links, and physical edition information.
            </p>
          </div>
        </section>

        <section
          id="catalog"
          className="mb-14 grid grid-cols-1 gap-x-8 gap-y-14 border-t-2 border-black pt-8 md:grid-cols-3"
        >
          {releases.map((release) => (
            <article key={release.slug} className="text-[15px] leading-snug">
              <a
                href={release.bandcamp}
                className="mb-3 block aspect-square w-full overflow-hidden bg-black/10"
              >
                <img
                  src={release.image}
                  alt={`${release.artist} – ${release.title}`}
                  className="h-full w-full object-cover"
                />
              </a>

              <p className="mb-2 tabular-nums">
                {release.catalogNumber && `${release.catalogNumber} · `}
                {release.date}
              </p>

              <h2 className="mb-2 text-[18px] font-bold leading-tight">
                <a
                  href={release.bandcamp}
                  className="underline decoration-transparent underline-offset-4 hover:decoration-current"
                >
                  {release.title}
                </a>
              </h2>

              <p className="mb-3 text-[14px] uppercase tracking-[0.12em]">
                {release.artist}
              </p>

              <div className="flex items-center justify-between border-t border-black/40 pt-3 text-[13px]">
                <span>{release.format}</span>

                <div className="flex gap-2">
                  <a
                    href={`/shop/${release.slug}`}
                    className="border-2 border-black px-3 py-1 text-[13px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
                  >
                    buy
                  </a>
                  <a
                    href={release.bandcamp}
                    className="border-2 border-black px-3 py-1 text-[13px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
                  >
                    bandcamp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <Footer />
      </div>
    </main>
  );
}

function RadioPage() {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <section className="mb-10 grid grid-cols-1 gap-8 pb-8 md:grid-cols-3">
          <div className="text-[15px] font-bold leading-snug lowercase">
            <p>Radio Al Haara archive</p>
          </div>

          <div className="text-[18px] leading-snug md:col-span-2">
            <p>
              A running archive of Human Error transmissions for Radio Al Haara,
              plus sets for Gløu Radio: beat tapes, tribute sets, dusty jazz,
              private moods, and records pulled for late-night listening.
            </p>
          </div>
        </section>

        <section className="mb-14 border-t-2 border-black">
          {radioMixes.map((mix, index) => (
            <article
              key={mix.url}
              className="grid grid-cols-1 gap-4 border-b border-black/40 py-5 text-[15px] leading-snug md:grid-cols-[70px_120px_130px_1fr_120px]"
            >
              <p className="tabular-nums opacity-70">
                {String(index + 1).padStart(2, "0")}
              </p>

              <div className="h-[90px] w-[90px] overflow-hidden bg-black/10">
                <img
                  src={mix.image}
                  alt={mix.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="tabular-nums">{mix.date}</p>

              <div>
                <h1 className="text-[18px] font-bold leading-tight">
                  {mix.title}
                </h1>

                <p className="mt-1 text-[14px] uppercase tracking-[0.12em]">
                  {mix.artist}
                </p>

                <p className="mt-3 max-w-3xl">{mix.synopsis}</p>
              </div>

              <div className="md:text-right">
                <a
                  href={mix.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
                >
                  soundcloud
                </a>
              </div>
            </article>
          ))}
        </section>

        <Footer />
      </div>
    </main>
  );
}

function TVPage() {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <section className="mb-10 grid grid-cols-1 gap-8 pb-8 md:grid-cols-3">
          <div className="text-[15px] font-bold leading-snug lowercase">
            <p>tv</p>
            <p>PeaceLand transmissions</p>
          </div>

          <div className="text-[18px] leading-snug md:col-span-2">
            <p>
              {tvVideo.artist}, “{tvVideo.title},” from {tvVideo.release}. Video
              by {tvVideo.artist}.
            </p>
          </div>
        </section>

        <section className="mb-8 border-t-2 border-black pt-5">
          <div className="aspect-video w-full overflow-hidden bg-black">
            <video
              src={tvVideo.src}
              poster={tvVideo.poster}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full"
            >
              <a href={tvVideo.src}>Download the video</a>
            </video>
          </div>
        </section>

        <section className="mb-14 grid grid-cols-1 gap-8 border-t-2 border-black pt-5 md:grid-cols-3">
          <div className="text-[15px] font-bold leading-snug lowercase">
            <p>now showing</p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[18px] font-bold leading-tight">
              {tvVideo.title}
            </p>

            <p className="mt-1 text-[14px] uppercase tracking-[0.12em]">
              {tvVideo.artist}
            </p>

            <p className="mt-3 text-[15px] leading-snug">
              From {tvVideo.release}, out now on PeaceLand Records.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={tvVideo.shop}
                className="border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
              >
                buy the LP
              </a>
              <a
                href={tvVideo.bandcamp}
                className="border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
              >
                bandcamp
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}

function ArtistsPage() {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <section className="mb-14 border-t-2 border-black">
          {artists.map((artist) => (
            <article
              key={artist.name}
              className="grid grid-cols-1 gap-8 border-b border-black/40 py-8 md:grid-cols-3"
            >
              <div>
                <p className="mb-2 text-[13px] lowercase opacity-70">artist</p>

                <h1 className="text-[24px] font-bold leading-tight">
                  {artist.name}
                </h1>

                {artist.location && (
                  <p className="mt-2 text-[14px] uppercase tracking-[0.12em]">
                    {artist.location}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                {artist.image ? (
                  <div className="mb-6 aspect-[4/3] w-full overflow-hidden bg-black/10">
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="mb-6 flex aspect-[4/3] w-full items-center justify-center border-2 border-black bg-transparent text-[14px] lowercase opacity-60">
                    image coming soon
                  </div>
                )}

                <div className="space-y-5 text-[16px] leading-snug">
                  <p>{artist.bio}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={bandcampUrl}
                    className="inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
                  >
                    bandcamp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <Footer />
      </div>
    </main>
  );
}

function HomePage() {
  const [search, setSearch] = useState("");

  const searchItems = useMemo(() => {
    const pressItems = pressReleases.map((press) => ({
      type: "journal",
      title: press.title,
      subtitle: press.artist,
      text: `${press.text} ${press.longText.join(" ")} ${press.format}`,
      href: press.href,
    }));

    const radioItems = radioMixes.map((mix) => ({
      type: "radio",
      title: mix.title,
      subtitle: mix.artist,
      text: `${mix.date} ${mix.synopsis}`,
      href: "/radio",
    }));

    const tvItems = [
      {
        type: "tv",
        title: tvVideo.title,
        subtitle: tvVideo.artist,
        text: `${tvVideo.release} video`,
        href: "/tv",
      },
    ];

    return [...pressItems, ...radioItems, ...tvItems, ...staticSearchItems];
  }, []);

  const results = useMemo(() => {
    const query = normalize(search);

    if (!query) return [];

    return searchItems.filter((item) => {
      const haystack = normalize(
        `${item.type} ${item.title} ${item.subtitle} ${item.text}`,
      );

      return haystack.includes(query);
    });
  }, [search, searchItems]);

  const filteredJournalEntries = useMemo(() => {
    const query = normalize(search);

    if (!query) return journalEntries;

    return journalEntries.filter((entry) => {
      const haystack = normalize(
        `${entry.date} ${entry.title} ${entry.artist} ${entry.text} ${entry.format || ""}`,
      );

      return haystack.includes(query);
    });
  }, [search]);

  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />

        <section id="search" className="mb-10 border-b-2 border-black pb-4">
          <div className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>

            <label htmlFor="site-search" className="sr-only">
              Search PeaceLand Records
            </label>

            <input
              id="site-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="search"
              className="w-full bg-transparent text-[16px] lowercase outline-none placeholder:text-black/45"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="shrink-0 text-[13px] lowercase underline underline-offset-4"
              >
                clear
              </button>
            )}
          </div>

          {search && (
            <div className="mt-4">
              <p className="mb-3 text-[13px] lowercase opacity-70">
                {results.length} result{results.length === 1 ? "" : "s"}
              </p>

              {results.length > 0 ? (
                <div className="border-t border-black/30">
                  {results.map((result) => (
                    <a
                      key={`${result.type}-${result.title}`}
                      href={result.href}
                      className="block border-b border-black/30 py-3 hover:bg-black hover:text-[#eeeeea]"
                    >
                      <p className="text-[13px] lowercase opacity-70">
                        {result.type}
                      </p>

                      <h2 className="text-[18px] font-bold leading-tight">
                        {result.title}
                      </h2>

                      <p className="mt-1 text-[14px] uppercase tracking-[0.12em]">
                        {result.subtitle}
                      </p>

                      <p className="mt-2 max-w-3xl text-[14px] leading-snug">
                        {result.text}
                      </p>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[15px] leading-snug">
                  no results. try “madlib,” “ras g,” “radio,” “tv,” “artists,”
                  “launch,” or “catalog.”
                </p>
              )}
            </div>
          )}
        </section>

        <section
          id="journal"
          className="mb-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3"
        >
          {filteredJournalEntries.map((entry) => (
            <article
              key={`${entry.date}-${entry.title}`}
              className="text-[15px] leading-snug"
            >
              <p className="mb-2 tabular-nums">{entry.date}</p>

              <h2 className="mb-2 text-[18px] font-bold leading-tight">
                <a
                  href={entry.href}
                  className="underline decoration-transparent underline-offset-4 hover:decoration-current"
                >
                  {entry.title}
                </a>
              </h2>

              <p className="mb-3 text-[14px] uppercase tracking-[0.12em]">
                {entry.artist}
              </p>

              <p className="mb-5">{entry.text}</p>

              <div className="mb-3 aspect-[4/3] w-full overflow-hidden bg-black/10">
                <img
                  src={entry.image}
                  alt={`${entry.artist} – ${entry.title}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex justify-between border-t border-black/40 pt-2 text-[13px]">
                <span>{entry.format}</span>
              </div>
            </article>
          ))}

          {filteredJournalEntries.length === 0 && (
            <div className="text-[15px] leading-snug md:col-span-3">
              <p className="font-bold">no journal entries found.</p>
              <p>clear the search to see all entries.</p>
            </div>
          )}
        </section>

        <section
          id="about"
          className="mb-10 grid grid-cols-1 gap-8 border-t-2 border-black pt-5 md:grid-cols-3"
        >
          <div className="text-[15px] font-bold leading-snug">
            <p>about</p>
          </div>

          <div className="text-[18px] leading-snug md:col-span-2">
            <p>
              {aboutText[0]} {aboutText[1]}
            </p>

            <a
              href="/about"
              className="mt-5 inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]"
            >
              read more
            </a>
          </div>
        </section>

        <NewsletterSection />
        <Footer />
      </div>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  if (path === "/about") {
    return <AboutPage />;
  }

  if (path === "/dante-east") {
    return <DanteEastPage />;
  }

  if (path === "/shop") {
    return <ShopPage />;
  }

  if (path.startsWith("/shop/")) {
    const product = findProduct(path.slice("/shop/".length));
    if (product) return <ProductPage product={product} />;
  }

  if (path === "/catalog") {
    return <CatalogPage />;
  }

  const press = pressReleases.find((entry) => entry.href === path);

  if (press) {
    return <PressReleasePage press={press} />;
  }

  if (path === "/radio") {
    return <RadioPage />;
  }

  if (path === "/tv") {
    return <TVPage />;
  }

  if (path === "/artists") {
    return <ArtistsPage />;
  }

  return <HomePage />;
}
