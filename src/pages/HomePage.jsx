import { Title, Meta } from "@solidjs/meta";
import { For, createSignal } from "solid-js";
import { PageShell, GigCard, BookingStrip } from "~/components/SiteChrome";
import { upcomingGigs, venues, mapsUrl, formatGigDate } from "~/data/gigs";
import DanBar from "~/assets/DanBar.webp";
import BeaverLogo from "~/assets/beaver-tails-logo.png";

function CompactGigRow(props) {
  const venue = () => venues[props.gig.venue];
  return (
    <li class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b border-[#d8a441]/20 py-2.5 text-sm sm:text-base">
      <span class="font-bold tracking-wide text-[#d8a441] whitespace-nowrap">
        {formatGigDate(props.gig.date)}
      </span>
      <span class="font-semibold">
        {props.gig.title} — {venue().name}, {venue().town}
      </span>
      <span class="text-[#d8c8af]">{props.gig.time}</span>
      <span class="ml-auto flex gap-3 whitespace-nowrap">
        <a class="font-semibold text-[#d8a441] hover:underline" href={mapsUrl(venue())} target="_blank" rel="noreferrer">
          📍 Map
        </a>
        {props.gig.facebookGroup && (
          <a class="font-semibold text-[#d8a441] hover:underline" href={props.gig.facebookGroup} target="_blank" rel="noreferrer">
            Dan's Jam Facebook group
          </a>
        )}
        {props.gig.facebook && (
          <a class="font-semibold text-[#d8a441] hover:underline" href={props.gig.facebook} target="_blank" rel="noreferrer">
            Facebook event
          </a>
        )}
      </span>
    </li>
  );
}

export function HomePage() {
  const [showAll, setShowAll] = createSignal(false);
  const [showBio, setShowBio] = createSignal(false);
  const next = () => upcomingGigs().slice(0, 3);
  const withinMonth = () => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() + 31);
    return upcomingGigs().filter((g) => new Date(`${g.date}T12:00:00`) <= cutoff);
  };
  const furtherOut = () => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() + 31);
    return upcomingGigs().filter((g) => new Date(`${g.date}T12:00:00`) > cutoff);
  };
  return (
    <>
      <Title>Danny Banfield - Classic Songs You Forgot You Loved</Title>
      <Meta
        name="description"
        content="Danny Banfield — Classic Songs You Forgot You Loved. Live dates, Dan's Jam open mic, Kitchen Party, Beaver & Tails, and booking for solo, duo, trio or full band with production."
      />
      <PageShell current="Home">
        {/* ---------- HERO ---------- */}
        <section class="grid items-center gap-8 py-10 md:grid-cols-2 md:py-14">
          <div>
            <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl leading-none">
              DANNY
              <br />
              <span class="text-[#d8a441]">BANFIELD</span>
            </h1>
            <div class="my-5 h-1.5 w-32 bg-[#c62828]" />
            <p class="font-display text-3xl sm:text-4xl leading-tight text-[#faf3e3]">
              Classic Songs You
              <br />
              Forgot You Loved
            </p>
            <p class="mt-5 max-w-xl text-base sm:text-lg text-[#d8c8af]">
              An engaging entertainer with a golden voice, and a HUGE repertoire
              of songs you forgot you loved, songs you've always loved, and
              songs you will grow to love...originals and covers. Solo, Duo,
              Trio or Full band with production. Requests and musical guests
              welcome!!
            </p>
            <div class="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("live")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                class="rounded-full bg-[#c62828] px-6 py-3 font-bold text-white hover:bg-[#a81f1f]"
              >
                See live dates
              </button>
              <a
                href="/contact"
                class="rounded-full border-2 border-[#d8a441] px-6 py-3 font-bold text-[#d8a441] hover:bg-[#d8a441]/10"
              >
                Book Danny
              </a>
            </div>
          </div>
          <div class="rounded-3xl border-2 border-[#d8a441]/70 bg-[#faf3e3] p-2 shadow-2xl">
            <img
              src={DanBar}
              alt="Danny Banfield smiling in a bar"
              class="h-[420px] w-full rounded-2xl object-cover sm:h-[520px]"
              style={{ "object-position": "78% center" }}
            />
          </div>
        </section>

        {/* ---------- NEXT UP / LIVE ---------- */}
        <section id="live" class="scroll-mt-24 py-6">
          <h2 class="font-display text-4xl text-[#d8a441]">Next up</h2>
          <div class="mt-5 grid gap-4">
            <For each={next()}>{(gig) => <GigCard gig={gig} />}</For>
          </div>

          <p class="mt-6">
            <button
              type="button"
              onClick={() => setShowAll(!showAll())}
              class="font-bold text-[#d8a441] underline decoration-[#c62828] decoration-2 underline-offset-4 hover:text-[#faf3e3]"
              aria-expanded={showAll()}
            >
              {showAll() ? "Hide the full list ▴" : "See all upcoming gigs ▾"}
            </button>
          </p>
          {showAll() && (
            <div class="mt-4 rounded-2xl border border-[#d8a441]/40 bg-[#140e0a]/90 px-5 py-3 shadow-lg">
              <h3 class="font-display pt-2 text-2xl text-[#d8a441]">The next month of gigs</h3>
              <ul>
                <For each={withinMonth()}>{(gig) => <CompactGigRow gig={gig} />}</For>
              </ul>
              {furtherOut().length > 0 && (
                <>
                  <h4 class="font-display pt-4 text-xl text-[#d8a441]">Further out</h4>
                  <ul>
                    <For each={furtherOut()}>{(gig) => <CompactGigRow gig={gig} />}</For>
                  </ul>
                </>
              )}
            </div>
          )}
          <p class="mt-5 text-[#d8c8af]">
            Recurring: <strong class="text-[#f5f0e6]">Dan's Jam open mic</strong> —
            every other Thursday, 6–9 p.m., at The Mug &amp; Anchor in Mahone
            Bay. DM Danny or Darlene to do a set!{" "}
            <strong class="text-[#f5f0e6]">Kitchen Party</strong> every second
            Friday, 8:30 p.m., at Shipwright Brewery in Lunenburg.
          </p>
        </section>

        {/* ---------- THREE WAYS ---------- */}
        <section class="py-8">
          <h2 class="font-display text-4xl text-[#d8a441]">Three ways to sing along</h2>
          <div class="mt-6 grid gap-5 md:grid-cols-3">
            <article class="rounded-2xl border border-[#d8a441]/40 border-t-4 border-t-[#d8a441] bg-[#140e0a]/90 p-6">
              <h3 class="font-display text-2xl">Dan's Jam — Open Mic</h3>
              <p class="mt-3 text-[#d8c8af]">
                Every other Thursday, 6–9 p.m., at The Mug &amp; Anchor in
                Mahone Bay. The grooviest musical community in the South Shore.
              </p>
            </article>
            <article class="rounded-2xl border border-[#d8a441]/40 border-t-4 border-t-[#d8a441] bg-[#140e0a]/90 p-6">
              <h3 class="font-display text-2xl">Kitchen Party</h3>
              <p class="mt-3 text-[#d8c8af]">
                Every second Friday at Shipwright Brewery, Lunenburg. Guests
                &amp; requests welcome!
              </p>
            </article>
            <article class="rounded-2xl border border-[#d8a441]/40 border-t-4 border-t-[#c62828] bg-[#140e0a]/90 p-6">
              <h3 class="font-display text-2xl">Beaver &amp; Tails</h3>
              <p class="mt-3 text-[#d8c8af]">
                All Classic Canadian Content Party band
              </p>
              <a href="/beaver-and-tails" class="mt-4 block rounded-xl bg-[#faf3e3] p-2 hover:opacity-90">
                <img
                  src={BeaverLogo}
                  alt="Beaver & Tails — Classic Canadian Content, featuring Danny Banfield"
                  class="w-full"
                  loading="lazy"
                />
              </a>
            </article>
          </div>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section id="about" class="scroll-mt-24 py-6">
          <h2 class="font-display text-4xl text-[#d8a441]">About Danny</h2>
          <ul class="mt-5 grid max-w-3xl gap-3 text-lg text-[#d8c8af]">
            <li>
              🎙️ Entertaining since childhood — voice, ukulele, and a box of
              rice for percussion on the Stampeders' “Sweet City Woman,” the
              first offering in the Songversation that continues to this day.
            </li>
            <li>
              📻 Radio in the '80s (CJCH 920 AM), professional music career
              from the '90s — The Luv Handles, then fronting The Laughing
              Freemen, plus management, recording, publicity, tech, teaching,
              and consulting.
            </li>
            <li>
              🎸 Host of the Dan's Jam open mic and
              the Shipwright Kitchen Party; fronts Beaver &amp; Tails. Ten years at Long &amp;
              McQuade widened the network of friends, fans, and jammers.
            </li>
            <li>
              🎶 Solo, with an accompanist, or with the full band — an uncanny
              ability to field requests for classic tracks, and a rich,
              strong, expressive voice. Expect singalongs, laughter, and new
              memories with new friends.
            </li>
          </ul>
          <p class="mt-6">
            <button
              type="button"
              onClick={() => setShowBio(!showBio())}
              class="font-bold text-[#d8a441] underline decoration-[#c62828] decoration-2 underline-offset-4 hover:text-[#faf3e3]"
              aria-expanded={showBio()}
            >
              {showBio() ? "Hide the complete bio ▴" : "Read Danny's complete bio ▾"}
            </button>
          </p>
          {showBio() && (
            <div class="mt-4 max-w-3xl rounded-2xl border border-[#d8a441]/40 bg-[#140e0a]/90 px-6 py-5 text-lg leading-relaxed text-[#d8c8af] shadow-lg">
              <p>
                Danny Banfield has been entertaining since childhood, when he
                used his voice, a ukulele, and a box of rice for percussion to
                deliver a rockin' rendition of the Stampeders' "Sweet City
                Woman." It was his first offering in the Songversation that
                continues to this day. Countless house parties and basement
                jams in the North End of Halifax were a training ground for
                the young songster.
              </p>
              <p class="mt-4">
                His work in radio (CJCH 920 AM) in the '80s encouraged the
                start of his professional music career in the '90s. Initially
                performing with The Luv Handles and then fronting The Laughing
                Freemen, his passion has also extended into management,
                recording, publicity, tech, teaching, and consulting with many
                musical artists. He enjoys sharing his extensive industry
                experience with a new generation of performers.
              </p>
              <p class="mt-4">
                Danny has started and maintained many musical relationships,
                largely due to his pure enjoyment of music: the songs, the
                artists, the history, and, in particular, the camaraderie and
                joy. He has been known to create parties from groups of
                strangers, encouraging an interactive, communal musical
                experience. Hosting numerous local jams - including currently
                the Dan's Jam open mic at The Mug & Anchor in Mahone Bay,
                and the Kitchen Party at Shipwright Brewery in Lunenburg - and
                fronting Beaver &amp; Tails, his all Classic Canadian Content
                party band, plus a 10-year stint at Long &amp; McQuade further
                widened
                Danny's network of friends, fans, and jammers.
              </p>
              <p class="mt-4">
                Whether solo, with an accompanist, or with the full band, Danny
                connects with an audience as if they were lifelong friends
                hanging in his living room. He has an uncanny ability to field
                requests for classic tracks...forever the spontaneous, witty,
                and professional showman with that uniquely identifiable rich,
                strong, expressive voice.
              </p>
              <p class="mt-4">
                If you've booked Danny Banfield, be prepared to sing along with
                songs you forgot you loved. Get ready to dance about, goof
                around, and maybe even join in the musical fun! You can expect
                reminiscences, laughter, and new memories with new friends.
              </p>
              <p class="mt-5 font-display text-2xl text-[#d8a441]">SING YA THERE!!</p>
            </div>
          )}
        </section>

        <BookingStrip
          heading="Bring the Songversation to your room"
          sub="Solo, Duo, Trio or Full band with production"
        />
      </PageShell>
    </>
  );
}
