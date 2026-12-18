import React, { useEffect, useRef, useState } from "react";

// ============================================================
// The Killing of Dante East: landing page (/dante-east)
//
// Edit the text below freely. Images and audio live in
// public/dante-east/ (and artist photos in public/).
// ============================================================

const comic = {
  title: ["The Killing", "of Dante East"],
  presenter: "PeaceLand Records presents",
  kind: "A comic book",
  story: [
    "Dante East has the biggest album in the country and his eyes on the White House. The campaign is the rollout. The rollout is the campaign. Every single is a stump speech, every hook a loyalty oath, and his latest drop isn’t built to chart. It’s built to get inside your head and stay there.",
    "Not everyone is singing along. A ragtag resistance, armed with spray cans, pirate radio, and records of their own, is fighting to break the spell before the whole country presses play.",
    "The Killing of Dante East is a satire about fame, power, and the music that moves us: a battle of good and evil, set in San Francisco.",
  ],
  status: "Coming soon",
};

// The seven beat tapes, one per issue, in order.
// To give an issue its own song on the page, add
//   track: { title: "Song title", src: "/dante-east/file.mp3" }
// `focus` sets which part of the photo stays in the square crop.
const issues = [
  {
    issue: 1,
    name: "Ohbliv",
    location: "Richmond, VA",
    image: "/ohbliv.jpg",
    focus: "60% 30%",
    track: { title: "Joneses", src: "/dante-east/ohbliv-joneses.mp3" },
  },
  {
    issue: 2,
    name: "Rnd1",
    location: "Tucson, AZ",
    image: "/rnd1_cover.png",
    track: { title: "Summoresht", src: "/dante-east/rnd1-summoresht.mp3" },
  },
  {
    issue: 3,
    name: "Ahwlee",
    location: "Long Beach, CA",
    image: "/ahwlee_final.png",
  },
  {
    issue: 4,
    name: "Linafornia",
    location: "Los Angeles, CA",
    image: "/linafornia.jpg",
    focus: "50% 38%",
    track: {
      title: "Belo Horizonte 83",
      src: "/dante-east/linafornia-belo-horizonte-83.mp3",
    },
  },
  {
    issue: 5,
    name: "AshTreJinkins",
    location: "Fresno, CA",
    image: "/ashtrejinkins_cover.png",
  },
  {
    issue: 6,
    name: "Lance Skiiiwalker",
    location: "Los Angeles, CA",
    image: "/Lance Skiiiwalkerinsta.png",
    track: {
      title: "Untitled 8",
      src: "/dante-east/lance-skiiiwalker-8.mp3",
    },
  },
  {
    issue: 7,
    name: "Swarvy",
    location: "Los Angeles, CA",
    image: "/swarvy-image.jpg",
    track: { title: "Untitled 21", src: "/dante-east/swarvy-21.mp3" },
  },
];

const volumeZero = {
  title: "Beats to Kill Dante East To Vol. 0",
  by: "w0rmw00d",
  note: "The mix that inspired the comic.",
  url: "https://on.soundcloud.com/auMPoknfgEDaFSfcLC",
};

const newsletterAction =
  "https://buttondown.com/api/emails/embed-subscribe/peacelandrecords415";

// The order the beats play in, then it starts over. Use the names
// from `issues` above. Any other issue with a track plays after these.
const playOrder = [
  "Rnd1",
  "Linafornia",
  "Lance Skiiiwalker",
  "Swarvy",
  "Ohbliv",
];

const withTracks = issues.filter((entry) => entry.track);
const playlist = [
  ...playOrder
    .map((name) => withTracks.find((entry) => entry.name === name))
    .filter(Boolean),
  ...withTracks.filter((entry) => !playOrder.includes(entry.name)),
];

function issueLabel(n) {
  return `Issue #${String(n).padStart(2, "0")}`;
}

function SoundBars({ playing }) {
  return (
    <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
      {[0, 0.2, 0.4, 0.1].map((delay) => (
        <span
          key={delay}
          className={`w-[3px] bg-[#3ccbc4] ${playing ? "de-bar" : ""}`}
          style={{
            height: "100%",
            animationDelay: `${delay}s`,
            transform: playing ? undefined : "scaleY(0.3)",
            transformOrigin: "bottom",
          }}
        />
      ))}
    </span>
  );
}

export default function DanteEastPage() {
  const audioRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Every visit starts at the top of the play order.
  const [current, setCurrent] = useState(playlist[0]);
  const playAfterSwitch = useRef(false);

  useEffect(() => {
    if (playAfterSwitch.current) {
      playAfterSwitch.current = false;
      play();
    }
  }, [current]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "The Killing of Dante East · PeaceLand Records";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Try to start the music as soon as the page opens. Most browsers
  // block sound until the visitor clicks, so the "enter" screen
  // starts it on click if this is refused.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.8;
    audio.play().catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  function play() {
    const audio = audioRef.current;
    if (audio) audio.play().catch(() => {});
  }

  function enter() {
    setEntered(true);
    if (audioRef.current && audioRef.current.paused) play();
  }

  function toggleSound() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }

  function playNext() {
    const index = playlist.indexOf(current);
    const next = playlist[(index + 1) % playlist.length];
    if (next === current) {
      play();
      return;
    }
    playAfterSwitch.current = true;
    setCurrent(next);
  }

  function playIssue(entry) {
    if (entry === current) {
      toggleSound();
      return;
    }
    playAfterSwitch.current = true;
    setCurrent(entry);
  }

  return (
    <div className="de-page de-grain min-h-screen overflow-x-hidden font-mono">
      <audio
        ref={audioRef}
        src={current.track.src}
        preload="auto"
        onEnded={playNext}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {/* ---------- enter screen ---------- */}
      {!entered && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0c0c0c]">
          <img
            src="/dante-east/portrait-bw.jpg"
            alt=""
            className="absolute left-1/2 top-1/2 w-[min(88vw,560px)] -translate-x-1/2 -translate-y-1/2 rotate-[-4deg] opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/30 via-transparent to-[#0c0c0c]" />

          <div className="relative z-10 px-6 text-center">
            <p className="mb-4 text-[12px] uppercase tracking-[0.3em] text-[#f1ecdc]/70">
              {comic.presenter}
            </p>
            <h1 className="de-display de-flicker text-[clamp(34px,8.5vw,104px)] leading-[0.92] text-[#f1ecdc]">
              {comic.title[0]}
              <br />
              <span className="text-[#3ccbc4]">{comic.title[1]}</span>
            </h1>

            <button
              type="button"
              onClick={enter}
              className="mt-10 border-2 border-[#3ccbc4] bg-[#0c0c0c]/60 px-8 py-3 text-[15px] font-bold uppercase tracking-[0.25em] text-[#3ccbc4] hover:bg-[#3ccbc4] hover:text-[#0c0c0c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1ecdc]"
            >
              enter
            </button>

            <p className="mt-4 text-[12px] uppercase tracking-[0.2em] text-[#f1ecdc]/50">
              sound on
            </p>
          </div>
        </div>
      )}

      {/* ---------- top bar ---------- */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 bg-gradient-to-b from-[#0c0c0c]/85 to-transparent px-5 py-4 text-[12px] uppercase tracking-[0.2em]">
        <a href="/" className="hover:text-[#3ccbc4]">
          ← PeaceLand Records
        </a>

        <button
          type="button"
          onClick={toggleSound}
          aria-label={playing ? "Pause music" : "Play music"}
          className="flex items-center gap-3 border border-[#f1ecdc]/40 bg-[#0c0c0c]/60 px-3 py-2 hover:border-[#3ccbc4]"
        >
          <SoundBars playing={playing} />
          <span className="hidden sm:inline">
            {current.name} · {current.track.title}
          </span>
          <span className="text-[#3ccbc4]">{playing ? "pause" : "play"}</span>
        </button>
      </header>

      {/* ---------- hero: the city ---------- */}
      <section className="relative h-[92vh] min-h-[520px] w-full overflow-hidden">
        <img
          src="/dante-east/skyline.jpg"
          alt="San Francisco at sunset, the Golden Gate Bridge behind a row of Victorian houses"
          className="absolute inset-0 h-full w-full object-cover object-[30%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1180px] px-5 pb-12 sm:pb-16">
          <p className="mb-3 text-[12px] uppercase tracking-[0.3em] text-[#f1ecdc]/80">
            {comic.kind}
          </p>
          <h2 className="de-display text-[clamp(38px,9vw,124px)] leading-[0.9] text-[#f1ecdc] drop-shadow-[4px_4px_0_#0c0c0c]">
            {comic.title[0]}
            <br />
            {comic.title[1]}
          </h2>
        </div>
      </section>

      {/* ---------- dante ---------- */}
      <section className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-5 py-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:py-28">
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -inset-3 rotate-[3deg] border-2 border-[#3ccbc4]" />
          <img
            src="/dante-east/dante-concept.jpg"
            alt="Concept art of Dante East: purple coat, magenta trousers, gold chain, outlined in teal"
            className="relative w-full rotate-[-2deg] shadow-[10px_10px_0_#b0246b]"
          />
        </div>

        <div>
          <p className="de-display de-outline text-[clamp(48px,8vw,104px)] leading-[0.92]">
            Dante
            <br />
            East
          </p>

          <div className="mt-8 max-w-xl space-y-5 text-[17px] leading-relaxed text-[#f1ecdc]/90">
            {comic.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="de-marker mt-8 inline-block rotate-[-3deg] bg-[#b0246b] px-4 py-2 text-[26px] leading-none text-[#f1ecdc]">
            Dante for Prez
          </p>
        </div>
      </section>

      {/* ---------- the beat tapes ---------- */}
      <section className="de-halftone border-y-2 border-[#f1ecdc]/15 py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h3 className="de-display text-[clamp(44px,7vw,96px)] leading-[0.9]">
              The
              <br />
              <span className="text-[#3ccbc4]">Beat Tapes</span>
            </h3>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#f1ecdc]/80">
              Every issue comes with its own beat tape, each one made by a
              different producer.
            </p>
          </div>

          <ol className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {/* Vol. 0: the inspiration mix */}
            <li className="flex">
              <a
                href={volumeZero.url}
                target="_blank"
                rel="noreferrer"
                className="group flex w-full rotate-[-1deg] flex-col justify-between border-2 border-dashed border-[#3ccbc4] bg-[#0c0c0c] p-4 hover:bg-[#3ccbc4] hover:text-[#0c0c0c]"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#3ccbc4] group-hover:text-[#0c0c0c]">
                    Before issue #01
                  </p>
                  <p className="de-display mt-3 whitespace-nowrap text-[clamp(34px,4vw,52px)] leading-[0.9]">
                    Vol. 0
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-[20px] font-bold leading-none">
                    {volumeZero.by}
                  </p>
                  <p className="mt-2 text-[13px] leading-snug opacity-80">
                    {volumeZero.note} Beats to Kill Dante East To, on
                    SoundCloud →
                  </p>
                </div>
              </a>
            </li>

            {issues.map((entry, index) => {
              const isCurrent = entry === current;
              return (
                <li key={entry.issue} className="group">
                  <div
                    className={`relative overflow-hidden border-2 bg-[#1a1a1a] transition ${
                      isCurrent ? "border-[#3ccbc4]" : "border-[#f1ecdc]/20"
                    } group-hover:border-[#3ccbc4] ${
                      index % 2 ? "rotate-[-1deg]" : "rotate-[1deg]"
                    }`}
                  >
                    <img
                      src={entry.image}
                      alt={entry.name}
                      className="de-mono aspect-square w-full object-cover"
                      style={entry.focus ? { objectPosition: entry.focus } : undefined}
                    />
                    <p className="de-display absolute left-0 top-0 bg-[#0c0c0c] px-2 py-1 text-[15px] leading-none text-[#f1ecdc]">
                      #{String(entry.issue).padStart(2, "0")}
                    </p>
                    {entry.track && (
                      <button
                        type="button"
                        onClick={() => playIssue(entry)}
                        className="absolute bottom-2 right-2 flex items-center gap-2 bg-[#0c0c0c]/85 px-2 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#3ccbc4] hover:bg-[#3ccbc4] hover:text-[#0c0c0c]"
                      >
                        <SoundBars playing={isCurrent && playing} />
                        {isCurrent && playing ? "playing" : "play"}
                      </button>
                    )}
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-[#3ccbc4]">
                    {issueLabel(entry.issue)} beat tape
                  </p>
                  <p className="de-display mt-1 break-words text-[16px] leading-tight sm:text-[20px] lg:text-[22px]">
                    {entry.name}
                  </p>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.15em] text-[#f1ecdc]/60">
                    {entry.location}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------- coming soon ---------- */}
      <section className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="order-2 md:order-1">
          <p className="de-display text-[clamp(48px,8vw,104px)] leading-[0.9]">
            {comic.status}
          </p>
          <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#f1ecdc]/80">
            Join the PeaceLand mailing list to hear when The Killing of Dante
            East arrives.
          </p>

          <form
            action={newsletterAction}
            method="post"
            target="_blank"
            className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="de-email" className="sr-only">
              Email
            </label>
            <input
              id="de-email"
              type="email"
              name="email"
              required
              placeholder="email"
              className="min-w-0 flex-1 border-2 border-[#f1ecdc]/60 bg-transparent px-3 py-2 text-[14px] outline-none placeholder:text-[#f1ecdc]/40 focus:border-[#3ccbc4]"
            />
            <input
              type="submit"
              value="notify me"
              className="cursor-pointer bg-[#3ccbc4] px-5 py-2 text-[14px] font-bold uppercase tracking-[0.15em] text-[#0c0c0c] hover:bg-[#f1ecdc]"
            />
          </form>
        </div>

        <div className="order-1 md:order-2">
          <img
            src="/dante-east/portrait-bw.jpg"
            alt="Black and white ink sketch of Dante East in profile"
            className="mx-auto w-full max-w-[480px] rotate-[3deg]"
          />
          <p className="mt-4 text-center text-[12px] uppercase tracking-[0.2em] text-[#f1ecdc]/50">
            Dante East · early concept
          </p>
        </div>
      </section>

      <footer className="border-t-2 border-[#f1ecdc]/15 px-5 py-8 text-[12px] uppercase tracking-[0.2em]">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-4 sm:flex-row">
          <p>© PeaceLand Records · San Francisco</p>
          <a href="/" className="hover:text-[#3ccbc4]">
            peacelandrecords.com
          </a>
        </div>
      </footer>
    </div>
  );
}
