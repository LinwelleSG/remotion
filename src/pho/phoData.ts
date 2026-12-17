export const PHO_VIDEO_CONFIG = {
  id: "TrueOriginOfPho",
  fps: 30,
  width: 1080,
  height: 1920,
  /** Synced to locked /public/pho_voiceover.mp3 (44.43s) + seamless loop tail. */
  durationInFrames: 1350,
} as const;

export const OUTLINE = "#23140c";

export const SCENES = {
  s01: { from: 0, duration: 133 }, // 0:00.00–0:04.43 | Colonial kitchen scraps hook
  s02: { from: 133, duration: 165 }, // 0:04.43–0:09.93 | Born ~1900 in Northern Vietnam
  s03: { from: 298, duration: 60 }, // 0:09.93–0:11.93 | In Nam Dinh and Hanoi
  s04: { from: 358, duration: 160 }, // 0:11.93–0:17.27 | Cattle plowed fields, not filled bowls
  s05: { from: 518, duration: 115 }, // 0:17.27–0:21.10 | French colonizers, steaks
  s06: { from: 633, duration: 52 }, // 0:21.10–0:22.83 | And tossing the bones
  s07: { from: 685, duration: 79 }, // 0:22.83–0:25.47 | Street vendors rescued those scraps
  s08: { from: 764, duration: 148 }, // 0:25.47–0:30.40 | Charred ginger, onions, star anise
  s09: { from: 912, duration: 74 }, // 0:30.40–0:32.87 | Even the name Phở sparks debate
  s10: { from: 986, duration: 102 }, // 0:32.87–0:36.27 | Cantonese noodles vs. French pot-au-feu
  s11: { from: 1088, duration: 120 }, // 0:36.27–0:40.27 | 1954 migration south to Saigon
  s12: { from: 1208, duration: 142 }, // 0:40.27–0:45.00 | Fresh herbs -> Vietnam's national icon
} as const;

export interface CaptionWord {
  text: string;
  start: number;
  end: number;
}

export interface CaptionPhrase {
  start: number;
  end: number;
  words: CaptionWord[];
}

export const CAPTION_PHRASES: CaptionPhrase[] = [
  // Scene 01: "Vietnam's most famous soup started as colonial kitchen scraps."
  {
    start: 2,
    end: 53,
    words: [
      { text: "VIETNAM'S", start: 2, end: 22 },
      { text: "MOST", start: 22, end: 32 },
      { text: "FAMOUS", start: 32, end: 43 },
      { text: "SOUP", start: 43, end: 53 },
    ],
  },
  {
    start: 55,
    end: 124,
    words: [
      { text: "STARTED", start: 55, end: 68 },
      { text: "AS", start: 68, end: 76 },
      { text: "COLONIAL", start: 76, end: 94 },
      { text: "KITCHEN", start: 94, end: 110 },
      { text: "SCRAPS.", start: 110, end: 124 },
    ],
  },
  // Scene 02: "Phở isn't an ancient recipe—it was born around 1900 in Northern Vietnam,"
  {
    start: 136,
    end: 193,
    words: [
      { text: "PHỞ", start: 136, end: 151 },
      { text: "ISN'T", start: 151, end: 161 },
      { text: "AN", start: 161, end: 165 },
      { text: "ANCIENT", start: 165, end: 177 },
      { text: "RECIPE—", start: 177, end: 193 },
    ],
  },
  {
    start: 205,
    end: 257,
    words: [
      { text: "IT", start: 205, end: 210 },
      { text: "WAS", start: 210, end: 215 },
      { text: "BORN", start: 215, end: 224 },
      { text: "AROUND", start: 224, end: 236 },
      { text: "1900", start: 236, end: 257 },
    ],
  },
  {
    start: 257,
    end: 290,
    words: [
      { text: "IN", start: 257, end: 262 },
      { text: "NORTHERN", start: 262, end: 274 },
      { text: "VIETNAM,", start: 274, end: 290 },
    ],
  },
  // Scene 03: "in Nam Dinh and Hanoi."
  {
    start: 302,
    end: 344,
    words: [
      { text: "IN", start: 302, end: 308 },
      { text: "NAM", start: 308, end: 316 },
      { text: "DINH", start: 316, end: 327 },
      { text: "AND", start: 327, end: 332 },
      { text: "HANOI.", start: 332, end: 344 },
    ],
  },
  // Scene 04: "Back then, Vietnamese farmers used cattle to plow fields, not fill bowls."
  {
    start: 365,
    end: 426,
    words: [
      { text: "BACK", start: 365, end: 373 },
      { text: "THEN,", start: 373, end: 386 },
      { text: "VIETNAMESE", start: 386, end: 406 },
      { text: "FARMERS", start: 406, end: 426 },
    ],
  },
  {
    start: 427,
    end: 472,
    words: [
      { text: "USED", start: 427, end: 436 },
      { text: "CATTLE", start: 436, end: 444 },
      { text: "TO", start: 444, end: 449 },
      { text: "PLOW", start: 449, end: 459 },
      { text: "FIELDS,", start: 459, end: 472 },
    ],
  },
  {
    start: 476,
    end: 508,
    words: [
      { text: "NOT", start: 476, end: 485 },
      { text: "FILL", start: 485, end: 493 },
      { text: "BOWLS.", start: 493, end: 508 },
    ],
  },
  // Scene 05: "Then French colonizers arrived, slaughtering cows for steaks"
  {
    start: 525,
    end: 586,
    words: [
      { text: "THEN", start: 525, end: 536 },
      { text: "FRENCH", start: 536, end: 546 },
      { text: "COLONIZERS", start: 546, end: 568 },
      { text: "ARRIVED,", start: 568, end: 586 },
    ],
  },
  {
    start: 589,
    end: 634,
    words: [
      { text: "SLAUGHTERING", start: 589, end: 607 },
      { text: "COWS", start: 607, end: 620 },
      { text: "FOR", start: 620, end: 627 },
      { text: "STEAKS", start: 627, end: 634 },
    ],
  },
  // Scene 06: "and tossing the bones."
  {
    start: 634,
    end: 678,
    words: [
      { text: "AND", start: 634, end: 641 },
      { text: "TOSSING", start: 641, end: 655 },
      { text: "THE", start: 655, end: 659 },
      { text: "BONES.", start: 659, end: 678 },
    ],
  },
  // Scene 07: "Clever street vendors rescued those scraps,"
  {
    start: 691,
    end: 762,
    words: [
      { text: "CLEVER", start: 691, end: 704 },
      { text: "STREET", start: 704, end: 712 },
      { text: "VENDORS", start: 712, end: 727 },
      { text: "RESCUED", start: 727, end: 738 },
      { text: "THOSE", start: 738, end: 748 },
      { text: "SCRAPS,", start: 748, end: 762 },
    ],
  },
  // Scene 08: "evolving local buffalo soup with charred ginger, onions, and star anise."
  {
    start: 767,
    end: 818,
    words: [
      { text: "EVOLVING", start: 767, end: 782 },
      { text: "LOCAL", start: 782, end: 790 },
      { text: "BUFFALO", start: 790, end: 801 },
      { text: "SOUP", start: 801, end: 811 },
      { text: "WITH", start: 811, end: 818 },
    ],
  },
  {
    start: 820,
    end: 906,
    words: [
      { text: "CHARRED", start: 820, end: 833 },
      { text: "GINGER,", start: 833, end: 853 },
      { text: "ONIONS,", start: 857, end: 874 },
      { text: "AND", start: 874, end: 881 },
      { text: "STAR", start: 881, end: 891 },
      { text: "ANISE.", start: 891, end: 906 },
    ],
  },
  // Scene 09: "Even the name Phở sparks debate—"
  {
    start: 919,
    end: 980,
    words: [
      { text: "EVEN", start: 919, end: 928 },
      { text: "THE", start: 928, end: 932 },
      { text: "NAME", start: 932, end: 940 },
      { text: "PHỞ", start: 940, end: 951 },
      { text: "SPARKS", start: 951, end: 965 },
      { text: "DEBATE—", start: 965, end: 980 },
    ],
  },
  // Scene 10: "borrowed from Cantonese noodles or French pot-au-feu."
  {
    start: 991,
    end: 1042,
    words: [
      { text: "BORROWED", start: 991, end: 1003 },
      { text: "FROM", start: 1003, end: 1010 },
      { text: "CANTONESE", start: 1010, end: 1028 },
      { text: "NOODLES", start: 1028, end: 1042 },
    ],
  },
  {
    start: 1042,
    end: 1080,
    words: [
      { text: "OR", start: 1042, end: 1048 },
      { text: "FRENCH", start: 1048, end: 1059 },
      { text: "POT-AU-FEU.", start: 1059, end: 1080 },
    ],
  },
  // Scene 11: "In 1954, migration carried it south to Saigon,"
  {
    start: 1095,
    end: 1136,
    words: [
      { text: "IN", start: 1095, end: 1102 },
      { text: "1954,", start: 1102, end: 1136 },
    ],
  },
  {
    start: 1136,
    end: 1204,
    words: [
      { text: "MIGRATION", start: 1136, end: 1156 },
      { text: "CARRIED", start: 1156, end: 1169 },
      { text: "IT", start: 1169, end: 1174 },
      { text: "SOUTH", start: 1174, end: 1182 },
      { text: "TO", start: 1182, end: 1187 },
      { text: "SAIGON,", start: 1187, end: 1204 },
    ],
  },
  // Scene 12: "adding fresh herbs—creating Vietnam's national icon."
  {
    start: 1212,
    end: 1250,
    words: [
      { text: "ADDING", start: 1212, end: 1225 },
      { text: "FRESH", start: 1225, end: 1235 },
      { text: "HERBS—", start: 1235, end: 1250 },
    ],
  },
  {
    start: 1258,
    end: 1328,
    words: [
      { text: "CREATING", start: 1258, end: 1279 },
      { text: "VIETNAM'S", start: 1279, end: 1297 },
      { text: "NATIONAL", start: 1297, end: 1311 },
      { text: "ICON.", start: 1311, end: 1328 },
    ],
  },
];
