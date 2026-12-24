import { Title, Meta } from "@solidjs/meta";
import { For } from "solid-js";
import { PageShell, GigCard, BookingStrip } from "~/components/SiteChrome";
import { upcomingGigs } from "~/data/gigs";
import BeaverLogo from "~/assets/beaver-tails-logo.png";
import BeaverPoster from "~/assets/beaver-tails-poster.jpg";
import BeaverFivePromo from "~/assets/beaver-tails-five-promo.jpg";
import BeaverSixPromo from "~/assets/beaver-tails-six-promo.jpg";

const LINEUP = [
  ["Gerry Albert", "Lead Guitar, Vocals"],
  ["Danny Banfield", "Guitar, Lead Vocals"],
  ["Bob Landry", "Bass, Vocals"],
  ["Darlene Guité", "Percussion, Vocals"],
  ["Mike MacKinnon", "Drums, Vocals"],
  ["Rus Winham", "Tech, Multi-instrumentalist (not pictured)"],
];

export function BeaverAndTailsPage() {
  const shows = () => upcomingGigs("Beaver & Tails");
  return (
    <>
      <Title>Beaver &amp; Tails - Classic Canadian Content | Danny Banfield</Title>
      <Meta
        name="description"
        content="Beaver & Tails featuring Danny Banfield — All Classic Canadian Content Party band. Upcoming shows and booking."
      />
      <PageShell current="Beaver & Tails">
        <section class="py-10 text-center">
          <div class="mx-auto max-w-3xl rounded-3xl border-2 border-[#d8a441]/70 bg-[#faf3e3] px-6 py-6 shadow-2xl">
            <img
              src={BeaverLogo}
              alt="Beaver & Tails — Classic Canadian Content, featuring Danny Banfield"
              class="mx-auto w-full max-w-2xl"
            />
          </div>
          <h1 class="font-display mt-10 text-4xl sm:text-5xl">
            All Classic Canadian Content. All party.
          </h1>
          <p class="mx-auto mt-5 max-w-3xl text-lg text-[#d8c8af]">
            Beaver &amp; Tails is Danny Banfield's five-piece celebration of
            the songs Canada grew up on — big choruses, familiar faces, and a
            dance floor that doesn't stand a chance. Perfect for legions,
            taverns, festivals and community halls.
          </p>
          <div class="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#shows"
              class="rounded-full bg-[#c62828] px-6 py-3 font-bold text-white hover:bg-[#a81f1f]"
            >
              See upcoming shows
            </a>
            <a
              href="mailto:danny@dannybanfield.com"
              class="rounded-full border-2 border-[#d8a441] px-6 py-3 font-bold text-[#d8a441] hover:bg-[#d8a441]/10"
            >
              Book the band
            </a>
          </div>
        </section>

        <section class="grid items-start gap-8 py-6 md:grid-cols-2">
          <div class="rounded-3xl border-2 border-[#d8a441]/70 bg-[#faf3e3] p-2 shadow-2xl">
            <img
              src={BeaverPoster}
              alt="Beaver & Tails cartoon band poster — Classic Canadian Content, featuring Danny Banfield"
              class="w-full rounded-2xl"
              loading="lazy"
            />
          </div>
          <div>
            <h2 class="font-display text-4xl text-[#d8a441]">Meet the band (L–R)</h2>
            <ul class="mt-6 space-y-5">
              <For each={LINEUP}>
                {([name, role]) => (
                  <li class="flex gap-3">
                    <span class="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#c62828]" />
                    <span>
                      <span class="block text-xl font-bold">{name}</span>
                      <span class="text-[#d8c8af]">{role}</span>
                    </span>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </section>

        <section class="py-6">
          <h2 class="font-display text-4xl text-[#d8a441]">Promo photos</h2>
          <p class="mt-3 text-[#d8c8af]">
            Booking us or promoting a show? Feel free to save these photos for
            promotional use.
          </p>
          <div class="mt-6 grid items-start gap-8 md:grid-cols-2">
            <figure>
              <a href={BeaverFivePromo} download="beaver-tails-five-promo.jpg">
                <img
                  src={BeaverFivePromo}
                  alt="Beaver & Tails — the five-piece band in Canada gear in front of Canadian flags, instruments and beavers"
                  class="w-full rounded-3xl border-2 border-[#d8a441]/70 shadow-2xl"
                  loading="lazy"
                />
              </a>
              <figcaption class="mt-3 text-sm text-[#d8c8af]">
                Beaver &amp; Tails (L–R: Mike MacKinnon, Danny Banfield,
                Darlene Guité, Bob Landry, Gerry Albert).{" "}
                <a
                  href={BeaverFivePromo}
                  download="beaver-tails-five-promo.jpg"
                  class="font-semibold text-[#d8a441] hover:underline"
                >
                  Download hi-res
                </a>
              </figcaption>
            </figure>
            <figure>
              <a href={BeaverSixPromo} download="beaver-tails-six-promo.jpg">
                <img
                  src={BeaverSixPromo}
                  alt="Beaver & Tails with tech and multi-instrumentalist Rus Winham, in front of Canadian flags, instruments and beavers"
                  class="w-full rounded-3xl border-2 border-[#d8a441]/70 shadow-2xl"
                  loading="lazy"
                />
              </a>
              <figcaption class="mt-3 text-sm text-[#d8c8af]">
                Beaver &amp; Tails with Rus Winham (L–R: Mike MacKinnon,
                Darlene Guité, Bob Landry, Gerry Albert, Rus Winham, Danny
                Banfield).{" "}
                <a
                  href={BeaverSixPromo}
                  download="beaver-tails-six-promo.jpg"
                  class="font-semibold text-[#d8a441] hover:underline"
                >
                  Download hi-res
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="shows" class="scroll-mt-24 py-8">
          <h2 class="font-display text-4xl text-[#d8a441]">Upcoming shows</h2>
          <div class="mt-5 grid gap-4">
            <For each={shows()}>{(gig) => <GigCard gig={gig} />}</For>
          </div>
        </section>

        <BookingStrip
          heading="Bring Beaver & Tails to your room"
          sub="All Classic Canadian Content Party band"
        />

        <p class="pb-6 text-center">
          <a href="/" class="font-semibold text-[#d8c8af] hover:text-[#d8a441]">
            ← Back to Danny Banfield
          </a>
        </p>
      </PageShell>
    </>
  );
}
