import React, { useEffect, useRef, useState } from "react";

// ============================================================
// The Killing of Dante East: landing page (/dante-east)
//
// Edit the text below freely. Images and audio live in
// public/dante-east/.
// ============================================================

const comic = {
  title: ["The Killing", "of Dante East"],
  presenter: "PeaceLand Records presents",
  kind: "A comic book",
  intro:
    "The Killing of Dante East is a comic book from PeaceLand Records, set in San Francisco, with an original soundtrack by the PeaceLand roster.",
  status: "Coming soon",
};

const theme = {
  title: "Summoresht",
  artist: "Rnd1",
  src: "/dante-east/rnd1-summoresht.mp3",
};

const mixtape = {
  title: "Beats to Kill Dante East To Vol. 1",
  by: "w0rmw00d",
  url: "https://on.soundcloud.com/auMPoknfgEDaFSfcLC",
};

const newsletterAction =
  "https://buttondown.com/api/emails/embed-subscribe/peacelandrecords415";

function withSlash(path) {
  return path.startsWith("/") ? path : `/${path}`;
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

export default function DanteEastPage({ artists }) {
  const audioRef = useRef(null);
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "The Killing of Dante East · PeaceLand Records";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Try to start the loop as soon as the page opens. Most browsers
  // block sound until the visitor clicks, so the "enter" screen
  // starts it on click if this is refused.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.8;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  function enter() {
    setEntered(true);
    const audio = audioRef.current;
    if (audio && audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  function toggleSound() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="de-page de-grain min-h-screen overflow-x-hidden font-mono">
      <audio
        ref={audioRef}
        src={theme.src}
        loop
        preload="auto"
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
            <h1 className="de-display de-flicker text-[clamp(44px,11vw,120px)] leading-[0.88] text-[#f1ecdc]">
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
            {theme.artist} · {theme.title}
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
          <h2 className="de-display text-[clamp(52px,12vw,168px)] leading-[0.86] text-[#f1ecdc] drop-shadow-[4px_4px_0_#0c0c0c]">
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
          <p className="de-display de-outline text-[clamp(56px,9vw,120px)] leading-[0.9]">
            Dante
            <br />
            East
          </p>

          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-[#f1ecdc]/90">
            {comic.intro}
          </p>

          <div className="mt-8 inline-block rotate-[-3deg] bg-[#b0246b] px-4 py-2">
            <p className="de-display text-[28px] leading-none text-[#f1ecdc]">
              Dante for Prez
            </p>
          </div>
        </div>
      </section>

      {/* ---------- soundtrack ---------- */}
      <section className="de-halftone border-y-2 border-[#f1ecdc]/15 py-20 md:py-28">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h3 className="de-display text-[clamp(44px,7vw,96px)] leading-[0.9]">
              The
              <br />
              <span className="text-[#3ccbc4]">Soundtrack</span>
            </h3>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#f1ecdc]/80">
              Original music for the comic, made by PeaceLand artists.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {artists.map((artist, index) => (
              <li key={artist.name} className="group">
                <div
                  className={`overflow-hidden border-2 border-[#f1ecdc]/20 bg-[#1a1a1a] transition group-hover:border-[#3ccbc4] ${
                    index % 2 ? "rotate-[1deg]" : "rotate-[-1deg]"
                  }`}
                >
                  <img
                    src={withSlash(artist.image)}
                    alt={artist.name}
                    className="de-mono aspect-square w-full object-cover"
                  />
                </div>
                <p className="de-display mt-3 text-[24px] leading-none">
                  {artist.name}
                </p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.15em] text-[#f1ecdc]/60">
                  {artist.location}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#f1ecdc]/20 pt-6 text-[15px] sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="text-[#f1ecdc]/60">Now playing: </span>
              {theme.artist}, “{theme.title}”
            </p>
            <a
              href={mixtape.url}
              target="_blank"
              rel="noreferrer"
              className="self-start border-2 border-[#f1ecdc] px-4 py-2 text-[13px] font-bold uppercase tracking-[0.15em] hover:border-[#3ccbc4] hover:bg-[#3ccbc4] hover:text-[#0c0c0c]"
            >
              {mixtape.title} →
            </a>
          </div>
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
