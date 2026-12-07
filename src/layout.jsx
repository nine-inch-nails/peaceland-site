import React from "react";

export const contactEmail = "peacelandrecords415@gmail.com";
export const bandcampUrl = "https://peaceland.bandcamp.com/";
export const instagramUrl = "https://www.instagram.com/peacelandrecords/";

export const nav = [
  "journal",
  "dante east",
  "catalog",
  "shop",
  "radio",
  "tv",
  "artists",
  "about",
];

export function getNavHref(item) {
  if (item === "journal") return "/#journal";
  if (item === "dante east") return "/dante-east";
  if (item === "about") return "/#about";
  if (item === "catalog") return "/catalog";
  if (item === "shop") return "/shop";
  if (item === "radio") return "/radio";
  if (item === "tv") return "/tv";
  if (item === "artists") return "/artists";

  return "/";
}

export function Header() {
  return (
    <header className="mb-4">
      <div className="mb-3 flex items-end justify-between gap-8">
        <a
          href="/"
          className="text-[22px] font-bold leading-[0.9] tracking-tight"
        >
          PeaceLand
          <br />
          Records
        </a>

        <nav className="hidden gap-5 text-[15px] font-bold lowercase md:flex lg:gap-8">
          {nav.map((item) => (
            <a
              key={item}
              href={getNavHref(item)}
              className="whitespace-nowrap underline decoration-transparent underline-offset-4 hover:decoration-current"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>

      <div className="relative mb-5 h-[210px] w-full overflow-hidden bg-black sm:h-[260px]">
        <img
          src="/mondrian-grid.png"
          alt="PeaceLand Records banner"
          className="h-full w-full object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-white/10" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="banner-ink text-center leading-[0.9] tracking-tight" />
        </div>
      </div>

      <nav className="mb-9 flex flex-wrap gap-x-7 gap-y-2 border-b-2 border-black pb-3 text-[15px] font-bold lowercase md:hidden">
        {nav.map((item) => (
          <a
            key={item}
            href={getNavHref(item)}
            className="whitespace-nowrap underline decoration-transparent underline-offset-4 hover:decoration-current"
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t-2 border-black py-5 text-[14px] lowercase"
    >
      <div className="flex flex-col justify-between gap-5 sm:flex-row">
        <div>
          <p className="font-bold">© PeaceLand Records</p>
          <p>san francisco</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {["bandcamp", "instagram", "email"].map((item) => (
            <a
              key={item}
              href={
                item === "email"
                  ? `mailto:${contactEmail}`
                  : item === "bandcamp"
                    ? bandcampUrl
                    : item === "instagram"
                      ? instagramUrl
                      : "#"
              }
              className="underline decoration-transparent underline-offset-4 hover:decoration-current"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
