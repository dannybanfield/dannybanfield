// Built-in gig list — update this file to change what shows on the site.
// Maestro keeps this in sync with Danny's Gigs calendar (fees/private
// details are never published here). Dates are ISO (YYYY-MM-DD).
import eliTrixLogo from "~/assets/venues/eli-trix.jpg";
import shipwrightLogo from "~/assets/venues/shipwright.jpg";
import focsleLogo from "~/assets/venues/focsle.jpg";
import chesterLegionLogo from "~/assets/venues/chester-legion.jpg";
import trellisLogo from "~/assets/venues/trellis.jpg";
import mugAnchorLogo from "~/assets/venues/mug-anchor.jpg";

export const venues = {
  eliTrix: {
    name: "Eli + Trix",
    town: "Mahone Bay",
    address: "538 Main St, Mahone Bay, NS",
    logo: eliTrixLogo,
  },
  shipwright: {
    name: "Shipwright Brewery",
    town: "Lunenburg",
    address: "80 Montague St, Lunenburg, NS",
    logo: shipwrightLogo,
  },
  focsle: {
    name: "Fo'c'sle Tavern",
    town: "Chester",
    address: "42 Queen St, Chester, NS B0J 1J0",
    logo: focsleLogo,
  },
  chesterLegion: {
    name: "Chester Legion #44",
    town: "Chester",
    address: "14 Union St, Chester, NS B0J 1J0",
    logo: chesterLegionLogo,
  },
  mugAnchor: {
    name: "The Mug & Anchor",
    town: "Mahone Bay",
    address: "643 Main St, Mahone Bay, NS",
    logo: mugAnchorLogo,
  },
  trellis: {
    name: "The New Trellis Cafe",
    town: "Hubbards",
    address: "22 Highway 3, Hubbards, NS B0J 1T0",
    logo: trellisLogo,
  },
};

export const DANS_JAM_FACEBOOK_GROUP =
  "https://www.facebook.com/groups/2760153697717113";

export const gigs = [
  {
    date: "2026-12-17",
    title: "Dan's Jam (Open Mic)",
    act: "Danny Banfield",
    venue: "eliTrix",
    time: "6 p.m.",
    facebookGroup: DANS_JAM_FACEBOOK_GROUP,
  },
  {
    date: "2026-12-18",
    title: "Kitchen Party",
    act: "Danny Banfield",
    venue: "shipwright",
    time: "8:30 p.m.",
  },
  {
    date: "2026-12-19",
    title: "Beaver & Tails",
    act: "Beaver & Tails",
    venue: "focsle",
    time: "6:30 p.m.",
    facebook: "https://www.facebook.com/events/1569821827947675/",
  },
  {
    date: "2027-01-02",
    title: "Songversation",
    act: "Danny Banfield",
    venue: "trellis",
    time: "6:30–8:30 p.m.",
    facebook: "https://www.facebook.com/events/1417668196540289/",
  },
  {
    date: "2027-01-14",
    title: "Dan's Jam (Open Mic)",
    act: "Danny Banfield",
    venue: "mugAnchor",
    time: "6–9 p.m.",
    facebookGroup: DANS_JAM_FACEBOOK_GROUP,
  },
  {
    date: "2027-01-15",
    title: "Kitchen Party",
    act: "Danny Banfield",
    venue: "shipwright",
    time: "8:30 p.m.",
  },
  {
    date: "2027-01-23",
    title: "Beaver & Tails",
    act: "Beaver & Tails",
    venue: "chesterLegion",
    time: "8 p.m.–midnight",
    facebook: "https://www.facebook.com/events/1674169973820506/",
  },
  {
    date: "2027-01-28",
    title: "Dan's Jam (Open Mic)",
    act: "Danny Banfield",
    venue: "mugAnchor",
    time: "6–9 p.m.",
    facebookGroup: DANS_JAM_FACEBOOK_GROUP,
  },
  {
    date: "2027-01-29",
    title: "Kitchen Party",
    act: "Danny Banfield",
    venue: "shipwright",
    time: "8:30 p.m.",
  },
  {
    date: "2027-02-11",
    title: "Dan's Jam (Open Mic)",
    act: "Danny Banfield",
    venue: "mugAnchor",
    time: "6–9 p.m.",
    facebookGroup: DANS_JAM_FACEBOOK_GROUP,
  },
  {
    date: "2027-02-12",
    title: "Kitchen Party",
    act: "Danny Banfield",
    venue: "shipwright",
    time: "8:30 p.m.",
  },
  {
    date: "2027-02-25",
    title: "Dan's Jam (Open Mic)",
    act: "Danny Banfield",
    venue: "mugAnchor",
    time: "6–9 p.m.",
    facebookGroup: DANS_JAM_FACEBOOK_GROUP,
  },
];

export function mapsUrl(venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${venue.name}, ${venue.address}`
  )}`;
}

export function formatGigDate(iso) {
  const d = new Date(`${iso}T12:00:00`);
  const weekday = d.toLocaleDateString("en-CA", { weekday: "short" }).toUpperCase();
  const month = d.toLocaleDateString("en-CA", { month: "short" }).toUpperCase();
  return `${weekday} · ${month} ${d.getDate()}, ${d.getFullYear()}`;
}

// Upcoming gigs only, soonest first. Optional act filter (e.g. "Beaver & Tails").
export function upcomingGigs(act) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return gigs
    .filter((g) => new Date(`${g.date}T12:00:00`) >= today)
    .filter((g) => !act || g.act === act)
    .sort((a, b) => a.date.localeCompare(b.date));
}
