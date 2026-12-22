import { For } from "solid-js";
import vinylBg from "~/assets/vinyl-bg.webp";
import tipJarQr from "~/assets/DB-qr.png";
import facebookIcon from "~/assets/logo-facebook.png";
import instagramIcon from "~/assets/logo-instagram.png";
import youtubeIcon from "~/assets/logo-youtube.png";
import soundcloudIcon from "~/assets/logo-soundcloud.png";

const SOCIALS = [
  ["Facebook", "https://www.facebook.com/danny.banfield/", facebookIcon],
  ["Instagram", "https://www.instagram.com/dannybanfield", instagramIcon],
  ["YouTube", "https://www.youtube.com/user/DannyBanfield", youtubeIcon],
  ["SoundCloud", "https://soundcloud.com/banfieldd", soundcloudIcon],
];
import { venues, mapsUrl, formatGigDate } from "~/data/gigs";

const NAV = [
  ["Home", "/"],
  ["Live", "/#live"],
  ["About", "/#about"],
  ["Media", "/media"],
  ["Beaver & Tails", "/beaver-and-tails"],
  ["Book Danny", "/contact"],
];

export function SiteNav(props) {
  return (
    <header class="sticky top-0 z-40 bg-black/85 backdrop-blur border-b border-[#d8a441]/30">
      <div class="mx-auto max-w-6xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <a href="/" class="font-display text-lg sm:text-xl tracking-wide text-[#d8a441]">
          DANNY BANFIELD
        </a>
        <nav class="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:text-base font-semibold">
          <For each={NAV}>
            {([label, href]) => (
              <a
                href={href}
                class={
                  props.current === label
                    ? "text-[#d8a441] border-b-2 border-[#c62828] pb-0.5"
                    : "text-[#f5f0e6] hover:text-[#d8a441] pb-0.5"
                }
              >
                {label}
              </a>
            )}
          </For>
        </nav>
      </div>
    </header>
  );
}

export const vinylBackgroundStyle = {
  "background-image": `linear-gradient(rgba(8,5,3,0.28), rgba(8,5,3,0.45)), url(${vinylBg})`,
  "background-size": "max(1300px, 100vw) auto",
  "background-position": "center top",
  "background-repeat": "repeat-y",
  "background-color": "#0a0705",
};

export function PageShell(props) {
  return (
    <div class="min-h-dvh text-[#f5f0e6]" style={vinylBackgroundStyle}>
      <SiteNav current={props.current} />
      <main class="mx-auto max-w-6xl px-4">{props.children}</main>
      <TipJar />
      <SocialsRow />
      <SiteFooter />
    </div>
  );
}

export function TipJar() {
  return (
    <section class="mx-auto max-w-6xl px-4 pb-2 text-center">
      <a
        href="https://www.paypal.com/ncp/payment/45M5A6A3C93JW"
        target="_blank"
        rel="noreferrer"
        class="inline-flex flex-col items-center text-[#f5f0e6] hover:text-[#d8a441] transition-colors"
      >
        <span class="bg-white p-2 rounded-xl shadow-lg inline-block">
          <img src={tipJarQr} alt="Tip Danny QR Code" class="w-24 h-24 sm:w-28 sm:h-28" />
        </span>
        <span class="mt-2 font-semibold">Danny's Tip Jar at PayPal</span>
        <span class="text-sm text-[#d8c8af]">Scan or tap — thank you! ✌️❤️🎶</span>
      </a>
    </section>
  );
}

export function SocialsRow() {
  return (
    <section class="mx-auto max-w-6xl px-4 pt-6 pb-2 text-center">
      <div class="flex flex-wrap justify-center gap-3 sm:gap-4">
        <For each={SOCIALS}>
          {([label, href, icon]) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              class="flex items-center gap-2 rounded-full border border-[#d8a441]/50 bg-[#140e0a]/90 py-2 pl-2 pr-4 font-semibold text-[#f5f0e6] hover:text-[#d8a441] hover:border-[#d8a441] transition-colors"
            >
              <span class="bg-[#faf3e3] rounded-full p-1.5 inline-flex">
                <img src={icon} alt="" class="w-5 h-5" />
              </span>
              {label}
            </a>
          )}
        </For>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer class="mx-auto max-w-6xl px-4 pb-10 pt-4 text-center text-[#d8c8af]">
      <p>
        <a class="hover:text-[#d8a441]" href="mailto:danny@dannybanfield.com">
          danny@dannybanfield.com
        </a>
        {"  ·  "}
        <a class="hover:text-[#d8a441]" href="https://www.dannybanfield.com">
          www.dannybanfield.com
        </a>
      </p>
      <p class="mt-2 text-sm">Sing ya there ✌️❤️🎶</p>
    </footer>
  );
}

export function GigCard(props) {
  const venue = () => venues[props.gig.venue];
  return (
    <article class="flex gap-4 rounded-2xl border border-[#d8a441]/40 bg-[#140e0a]/90 p-4 sm:p-5 shadow-lg">
      <img
        src={venue().logo}
        alt={`${venue().name} logo`}
        class="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-xl object-cover bg-[#faf3e3]"
        loading="lazy"
      />
      <div class="min-w-0 flex-1">
        <p class="text-xs sm:text-sm font-bold tracking-widest text-[#d8a441]">
          {formatGigDate(props.gig.date)}
        </p>
        <h3 class="font-display text-xl sm:text-2xl leading-tight">
          {props.gig.title} — {venue().name}
        </h3>
        <p class="text-[#d8c8af]">
          {venue().town} · {props.gig.time}
        </p>
        <p class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <span class="text-[#d8c8af]/90">{venue().address}</span>
          <a
            class="font-semibold text-[#d8a441] hover:underline"
            href={mapsUrl(venue())}
            target="_blank"
            rel="noreferrer"
          >
            📍 Map &amp; directions
          </a>
          {props.gig.facebookGroup && (
            <a
              class="font-semibold text-[#d8a441] hover:underline"
              href={props.gig.facebookGroup}
              target="_blank"
              rel="noreferrer"
            >
              Dan's Jam Facebook group
            </a>
          )}
          {props.gig.facebook && (
            <a
              class="font-semibold text-[#d8a441] hover:underline"
              href={props.gig.facebook}
              target="_blank"
              rel="noreferrer"
            >
              Facebook event
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

export function BookingStrip(props) {
  return (
    <section class="my-10 rounded-3xl bg-[#c62828] px-6 py-8 text-center shadow-xl">
      <h2 class="font-display text-3xl sm:text-4xl">{props.heading}</h2>
      <p class="mt-2 font-semibold text-[#faf3e3]">{props.sub}</p>
      <a
        href="mailto:danny@dannybanfield.com"
        class="mt-5 inline-block rounded-full bg-[#faf3e3] px-6 py-2.5 font-bold text-[#8e1414] hover:bg-white"
      >
        danny@dannybanfield.com
      </a>
    </section>
  );
}
