import type { CommunityPhoto } from "@/lib/data/newHomePhotos";

export type BuilderHomePhoto = CommunityPhoto & {
  creditName: string;
  creditUrl: string;
};

/**
 * One home photo per builder, only where a clean source photo exists.
 * Keyed by community slug, then the builder name used on that community.
 */
const builderHomePhotos: Record<string, Record<string, BuilderHomePhoto>> = {
  colton: {
    "Beazer Homes": {
      src: "/new-homes/colton/builders/beazer-vanderbilt.webp",
      alt: "Front of the Beazer home at 1951 Langford Street in Todd Mission, with 1951 beside the garage.",
      width: 1600,
      height: 1066,
      creditName: "Beazer Homes",
      creditUrl: "https://www.beazer.com/houston-TX/todd-mission/colton/vanderbilt",
    },
    "Coventry Homes": {
      src: "/new-homes/colton/builders/coventry-lajitas.webp",
      alt: "Front of the Coventry home at 42022 Lajitas Way, with 42022 beside the door.",
      width: 1600,
      height: 1067,
      creditName: "Coventry Homes",
      creditUrl: "https://www.coventryhomes.com/new-homes/tx/todd-mission/colton/",
    },
    "David Weekley Homes": {
      src: "/new-homes/colton/builders/david-weekley-reserve.webp",
      alt: "Front of a David Weekley home published for the COLTON Reserve Collection.",
      width: 1600,
      height: 1067,
      creditName: "David Weekley Homes",
      creditUrl: "https://www.davidweekleyhomes.com/new-homes/tx/houston/todd-mission/colton-45",
    },
    "Drees Homes": {
      src: "/new-homes/colton/builders/drees-exterior.webp",
      alt: "Front of a Drees home at dusk, published on the Drees Homes page at COLTON.",
      width: 1080,
      height: 720,
      creditName: "Drees Homes",
      creditUrl: "https://coltontx.com/builders/drees-homes/",
    },
    "Highland Homes": {
      src: "/new-homes/colton/builders/highland-vargas.webp",
      alt: "Front of the Highland home at 2244 Vargas Street in Todd Mission, with 2244 on the garage.",
      width: 1279,
      height: 850,
      creditName: "Highland Homes",
      creditUrl: "https://www.highlandhomes.com/houston/todd-mission/colton/5003-033",
    },
    "J. Patrick Homes": {
      src: "/new-homes/colton/builders/jpatrick-elevation.webp",
      alt: "Front of a J. Patrick home published on the J. Patrick Homes page at COLTON.",
      width: 1600,
      height: 1098,
      creditName: "J. Patrick Homes",
      creditUrl: "https://coltontx.com/builders/j-patrick-homes/",
    },
    "Fedrick Harris Estate Homes": {
      src: "/new-homes/colton/builders/fedrick-harris-barrow.webp",
      alt: "Angled front of the Fedrick Harris home at 1938 Barrow Way.",
      width: 1181,
      height: 787,
      creditName: "Fedrick Harris Estate Homes",
      creditUrl: "https://newmarkhomes.com/new-homes/houston/montgomery/fedrick-harris-estate-homes-colton",
    },
    "Partners in Building": {
      src: "/new-homes/colton/builders/partners-barrow.webp",
      alt: "Front of the Partners in Building home at 1934 Barrow Way, with 1934 on the house.",
      width: 1600,
      height: 899,
      creditName: "Partners in Building",
      creditUrl: "https://partnersinbuilding.com/greater-houston/colton",
    },
    "Perry Homes": {
      src: "/new-homes/colton/builders/perry-nokona.webp",
      alt: "Front of the Perry home at 42119 Nokona Way, with 42119 beside the door.",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/colton",
    },
    "Village Builders": {
      src: "/new-homes/colton/builders/village-dining.webp",
      alt: "Dining area in a Village Builders home, published on the COLTON Village Builders page.",
      width: 1600,
      height: 1068,
      creditName: "Village Builders",
      creditUrl: "https://coltontx.com/builders/village-builders/",
    },
    "Westin Homes": {
      src: "/new-homes/colton/builders/westin-elevation.webp",
      alt: "Side of the Westin home at 1910 Barrow Way, with 1910 on the address plaque.",
      width: 1600,
      height: 1068,
      creditName: "Westin Homes",
      creditUrl: "https://coltontx.com/builders/westin-homes/",
    },
  },
};

const tollPerryBuilderPhotos: Record<string, Record<string, BuilderHomePhoto>> = {
  kresston: {
    "Perry Homes": {
      src: "/new-homes/kresston/builders/perry.webp",
      alt: "Perry Homes model at 26636 Boots Drive in Kresston",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/kresston",
    },
    "Toll Brothers": {
      src: "/new-homes/kresston/builders/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Kresston",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Kresston",
    },
  },
  wildtree: {
    "Perry Homes": {
      src: "/new-homes/wildtree/perry.webp",
      alt: "Perry Homes model at 4943 Pinestraw Valley Way in Wildtree",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/wildtree",
    },
    "Toll Brothers": {
      src: "/new-homes/wildtree/builders/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Wildtree",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Wildtree",
    },
  },
  woodhavyn: {
    "Perry Homes": {
      src: "/new-homes/woodhavyn/builders/perry.webp",
      alt: "Perry Homes model at 29910 Stony Forest Drive in Woodhavyn",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/woodhavyn",
    },
    "Toll Brothers": {
      src: "/new-homes/woodhavyn/builders/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Woodhavyn",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Woodhavyn",
    },
  },
  "dunham-pointe": {
    "Toll Brothers": {
      src: "/new-homes/dunham-pointe/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Dunham Pointe",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Dunham-Pointe",
    },
  },
  "pecan-ridge": {
    "Toll Brothers": {
      src: "/new-homes/pecan-ridge/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Pecan Ridge",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Pecan-Ridge",
    },
  },
  "regency-at-chambers-creek": {
    "Toll Brothers": {
      src: "/new-homes/regency-at-chambers-creek/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Regency at Chambers Creek",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Regency-at-Chambers-Creek",
    },
  },
  evergrove: {
    "Toll Brothers": {
      src: "/new-homes/evergrove/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Evergrove",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Evergrove",
    },
  },
  revera: {
    "Toll Brothers": {
      src: "/new-homes/revera/builders/toll.webp",
      alt: "Toll Brothers rendering of a home elevation at Revera",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Revera",
    },
    "Perry Homes": {
      src: "/new-homes/revera/perry.webp",
      alt: "Perry Homes model at 1607 Seaside Horizon Lane in Revera",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/revera",
    },
  },
  "stonecreek-estates": {
    "Toll Brothers": {
      src: "/new-homes/stonecreek-estates/builders/toll.webp",
      alt: "Toll Brothers rendering of a home elevation published for StoneCreek",
      width: 1920,
      height: 1080,
      creditName: "Toll Brothers rendering",
      creditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-StoneCreek",
    },
    "Perry Homes": {
      src: "/new-homes/stonecreek-estates/perry.webp",
      alt: "Perry Homes model at 5435 Violet Ridge Drive in StoneCreek Estates",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/stonecreek-estates",
    },
  },
  escondido: {
    "Perry Homes": {
      src: "/new-homes/escondido/perry.webp",
      alt: "Perry Homes model at 1192 Wandering Brook Street in Escondido",
      width: 1600,
      height: 911,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/escondido",
    },
  },
  "walden-creek": {
    "Perry Homes": {
      src: "/new-homes/walden-creek/perry.webp",
      alt: "Perry Homes model on Scarlet Paintbrush Drive in Walden Creek",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/walden-creek",
    },
  },
  jubilee: {
    "Perry Homes": {
      src: "/new-homes/jubilee/perry.webp",
      alt: "Perry Homes model at 26110 Happy Home Street in Jubilee",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/jubilee",
    },
  },
  "the-grand-prairie": {
    "Perry Homes": {
      src: "/new-homes/the-grand-prairie/perry.webp",
      alt: "Perry Homes model at 16427 Verbena Glen Drive in The Grand Prairie",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/the-grand-prairie",
    },
  },
  "fulshear-lakes": {
    "Perry Homes": {
      src: "/new-homes/fulshear-lakes/perry.webp",
      alt: "Perry Homes model at 32510 Lakeside Park Drive in Fulshear Lakes",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/fulshear-lakes",
    },
  },
  grange: {
    "Perry Homes": {
      src: "/new-homes/grange/perry.webp",
      alt: "Perry Homes model at 417 Dove Meadow Lane in Grange",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/grange",
    },
  },
  wildrye: {
    "Ashton Woods": {
      src: "/new-homes/wildrye/builders/ashton-woods.webp",
      alt: "Ashton Woods home published for Wildrye in Waller, TX",
      width: 960,
      height: 542,
      creditName: "Wildrye",
      creditUrl: "https://livewildrye.com/",
    },
    "Castlerock Communities": {
      src: "/new-homes/wildrye/builders/castlerock.webp",
      alt: "Castlerock Communities model home at Wildrye in Waller, TX",
      width: 1600,
      height: 1063,
      creditName: "Wildrye",
      creditUrl: "https://livewildrye.com/",
    },
    "Drees Custom Homes": {
      src: "/new-homes/wildrye/builders/drees.webp",
      alt: "Drees Custom Homes model published for Wildrye in Waller, TX",
      width: 960,
      height: 640,
      creditName: "Wildrye",
      creditUrl: "https://livewildrye.com/",
    },
    "David Weekley Homes": {
      src: "/new-homes/wildrye/builders/david-weekley.webp",
      alt: "David Weekley Homes model home at Wildrye in Waller, TX",
      width: 1600,
      height: 1066,
      creditName: "Wildrye",
      creditUrl: "https://livewildrye.com/",
    },
  },
  "legacy-prairie-at-katy-court": {
    "Perry Homes": {
      src: "/new-homes/legacy-prairie-at-katy-court/perry.webp",
      alt: "Perry Homes model at 3811 Blue Indigo Way in Legacy Prairie at Katy Court",
      width: 1600,
      height: 900,
      creditName: "Perry Homes",
      creditUrl: "https://www.perryhomes.com/new-homes/texas/houston/legacy-prairie-at-katy-court",
    },
  },
};

export function builderHomePhoto(communitySlug: string, builderName: string) {
  return builderHomePhotos[communitySlug]?.[builderName] ?? tollPerryBuilderPhotos[communitySlug]?.[builderName];
}
