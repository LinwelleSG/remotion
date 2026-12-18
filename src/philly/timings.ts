export const PHILLY_VIDEO_CONFIG = {
  id: "TrueOriginOfPhilly",
  fps: 30,
  width: 1080,
  height: 1920,
  /** Synced to locked /public/cheesesteak_voiceover.mp3 (63.40s) + smooth loop tail. */
  durationInFrames: 1920,
} as const;

export const PALETTE = {
  outline: "#1f1410",
  brickRed: "#B91C1C",
  brickDark: "#7F1D1D",
  cream: "#FEF3C7",
  cabYellow: "#FACC15",
  whizOrange: "#F59E0B",
  charcoal: "#1F2937",
  griddleGray: "#374151",
  crustGold: "#D99B52",
  crustDark: "#9A6229",
  beefBrown: "#6B3820",
  beefSeared: "#4A2413",
  provoloneWhite: "#F9FAFB",
} as const;

/**
 * Centralized scene start & duration frames (30 fps), aligned directly to
 * /public/cheesesteak_voiceover.mp3 speech pauses for effortless fine-tuning.
 */
export const SCENES = {
  s01: { from: 0, duration: 136 }, // 0:00.00–0:04.53 | Viral Hook: Hungry cab driver
  s02: { from: 136, duration: 76 }, // 0:04.53–0:07.07 | Plot Twist: Original had NO CHEESE
  s03: { from: 212, duration: 188 }, // 0:07.07–0:13.33 | 1930 South Philly: Pat & Harry hot dog stand
  s04: { from: 400, duration: 130 }, // 0:13.33–0:17.67 | Sick of hot dogs for lunch
  s05: { from: 530, duration: 202 }, // 0:17.67–0:24.40 | Chopped beef & onions on griddle -> Italian roll
  s06: { from: 732, duration: 248 }, // 0:24.40–0:32.67 | Cabbie smells it: "Forget the hot dogs—sell these!"
  s07: { from: 980, duration: 242 }, // 0:32.67–0:40.73 | Pat's King of Steaks neon & customer rush
  s08: { from: 1222, duration: 208 }, // 0:40.73–0:47.67 | 1940s Joe Lorenza adds white provolone
  s09: { from: 1430, duration: 310 }, // 0:47.67–0:58.00 | 1952 Kraft Cheez Whiz speed split-screen
  s10: { from: 1740, duration: 180 }, // 0:58.00–1:04.00 | Outro callback: Pat + Cabbie + Hero Cheesesteak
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
  // Scene 01 (0–136)
  {
    start: 2,
    end: 54,
    words: [
      { text: "A", start: 2, end: 8 },
      { text: "HUNGRY", start: 8, end: 22 },
      { text: "CAB", start: 22, end: 34 },
      { text: "DRIVER", start: 34, end: 54 },
    ],
  },
  {
    start: 55,
    end: 130,
    words: [
      { text: "IS", start: 55, end: 62 },
      { text: "THE", start: 62, end: 68 },
      { text: "ONLY", start: 68, end: 78 },
      { text: "REASON", start: 78, end: 90 },
      { text: "THE", start: 90, end: 96 },
      { text: "PHILLY", start: 96, end: 106 },
      { text: "CHEESESTEAK", start: 106, end: 118 },
      { text: "EXISTS—", start: 118, end: 130 },
    ],
  },
  // Scene 02 (136–212)
  {
    start: 141,
    end: 204,
    words: [
      { text: "AND", start: 141, end: 148 },
      { text: "THE", start: 148, end: 154 },
      { text: "ORIGINAL", start: 154, end: 168 },
      { text: "DIDN'T", start: 168, end: 178 },
      { text: "EVEN", start: 178, end: 186 },
      { text: "HAVE", start: 186, end: 193 },
      { text: "CHEESE.", start: 193, end: 204 },
    ],
  },
  // Scene 03 (212–400)
  {
    start: 218,
    end: 254,
    words: [
      { text: "IN", start: 218, end: 226 },
      { text: "1930,", start: 226, end: 254 },
    ],
  },
  {
    start: 256,
    end: 318,
    words: [
      { text: "BROTHERS", start: 256, end: 270 },
      { text: "PAT", start: 270, end: 279 },
      { text: "AND", start: 279, end: 285 },
      { text: "HARRY", start: 285, end: 296 },
      { text: "OLIVIERI", start: 296, end: 318 },
    ],
  },
  {
    start: 318,
    end: 392,
    words: [
      { text: "WERE", start: 318, end: 325 },
      { text: "RUNNING", start: 325, end: 336 },
      { text: "A", start: 336, end: 340 },
      { text: "HOT", start: 340, end: 349 },
      { text: "DOG", start: 349, end: 358 },
      { text: "STAND", start: 358, end: 368 },
      { text: "IN", start: 368, end: 373 },
      { text: "SOUTH", start: 373, end: 381 },
      { text: "PHILADELPHIA.", start: 381, end: 392 },
    ],
  },
  // Scene 04 (400–530)
  {
    start: 410,
    end: 470,
    words: [
      { text: "ONE", start: 410, end: 418 },
      { text: "DAY,", start: 418, end: 430 },
      { text: "PAT", start: 432, end: 441 },
      { text: "GOT", start: 441, end: 448 },
      { text: "COMPLETELY", start: 448, end: 461 },
      { text: "SICK", start: 461, end: 470 },
    ],
  },
  {
    start: 470,
    end: 523,
    words: [
      { text: "OF", start: 470, end: 476 },
      { text: "EATING", start: 476, end: 486 },
      { text: "HOT", start: 486, end: 494 },
      { text: "DOGS", start: 494, end: 504 },
      { text: "FOR", start: 504, end: 511 },
      { text: "LUNCH.", start: 511, end: 523 },
    ],
  },
  // Scene 05 (530–732)
  {
    start: 537,
    end: 616,
    words: [
      { text: "SO", start: 537, end: 545 },
      { text: "HE", start: 545, end: 551 },
      { text: "GRABBED", start: 551, end: 562 },
      { text: "SOME", start: 562, end: 570 },
      { text: "CHOPPED", start: 570, end: 581 },
      { text: "BEEF", start: 581, end: 591 },
      { text: "FROM", start: 591, end: 597 },
      { text: "A", start: 597, end: 600 },
      { text: "NEARBY", start: 600, end: 608 },
      { text: "BUTCHER,", start: 608, end: 616 },
    ],
  },
  {
    start: 620,
    end: 672,
    words: [
      { text: "THREW", start: 620, end: 629 },
      { text: "IT", start: 629, end: 634 },
      { text: "ON", start: 634, end: 640 },
      { text: "THE", start: 640, end: 645 },
      { text: "GRILL", start: 645, end: 654 },
      { text: "WITH", start: 654, end: 660 },
      { text: "ONIONS,", start: 660, end: 672 },
    ],
  },
  {
    start: 672,
    end: 722,
    words: [
      { text: "AND", start: 672, end: 678 },
      { text: "STUFFED", start: 678, end: 688 },
      { text: "IT", start: 688, end: 693 },
      { text: "INTO", start: 693, end: 700 },
      { text: "AN", start: 700, end: 704 },
      { text: "ITALIAN", start: 704, end: 713 },
      { text: "ROLL.", start: 713, end: 722 },
    ],
  },
  // Scene 06 (732–980)
  {
    start: 742,
    end: 783,
    words: [
      { text: "JUST", start: 742, end: 749 },
      { text: "AS", start: 749, end: 754 },
      { text: "HE", start: 754, end: 759 },
      { text: "WENT", start: 759, end: 765 },
      { text: "TO", start: 765, end: 769 },
      { text: "TAKE", start: 769, end: 775 },
      { text: "A", start: 775, end: 778 },
      { text: "BITE,", start: 778, end: 783 },
    ],
  },
  {
    start: 790,
    end: 872,
    words: [
      { text: "THAT", start: 790, end: 797 },
      { text: "PASSING", start: 797, end: 809 },
      { text: "CABBIE", start: 809, end: 822 },
      { text: "SMELLED", start: 822, end: 832 },
      { text: "IT,", start: 832, end: 840 },
      { text: "DEMANDED", start: 844, end: 860 },
      { text: "ONE,", start: 860, end: 872 },
    ],
  },
  {
    start: 874,
    end: 975,
    words: [
      { text: "AND", start: 874, end: 880 },
      { text: "TOLD", start: 880, end: 888 },
      { text: "PAT:", start: 888, end: 898 },
      { text: "“FORGET", start: 907, end: 920 },
      { text: "THE", start: 920, end: 926 },
      { text: "HOT", start: 926, end: 933 },
      { text: "DOGS—", start: 933, end: 944 },
      { text: "SELL", start: 946, end: 958 },
      { text: "THESE.”", start: 958, end: 975 },
    ],
  },
  // Scene 07 (980–1222)
  {
    start: 988,
    end: 1030,
    words: [
      { text: "WORD", start: 988, end: 999 },
      { text: "SPREAD", start: 999, end: 1013 },
      { text: "FAST.", start: 1013, end: 1030 },
    ],
  },
  {
    start: 1038,
    end: 1118,
    words: [
      { text: "SOON,", start: 1038, end: 1050 },
      { text: "THE", start: 1050, end: 1056 },
      { text: "BROTHERS", start: 1056, end: 1070 },
      { text: "OPENED", start: 1070, end: 1081 },
      { text: "PAT'S", start: 1081, end: 1092 },
      { text: "KING", start: 1092, end: 1100 },
      { text: "OF", start: 1100, end: 1106 },
      { text: "STEAKS,", start: 1106, end: 1118 },
    ],
  },
  {
    start: 1122,
    end: 1168,
    words: [
      { text: "SERVING", start: 1122, end: 1134 },
      { text: "LINES", start: 1134, end: 1144 },
      { text: "OF", start: 1144, end: 1150 },
      { text: "CUSTOMERS", start: 1150, end: 1168 },
    ],
  },
  {
    start: 1168,
    end: 1216,
    words: [
      { text: "THEIR", start: 1168, end: 1176 },
      { text: "FAMOUS", start: 1176, end: 1188 },
      { text: "STEAK", start: 1188, end: 1199 },
      { text: "SANDWICHES.", start: 1199, end: 1216 },
    ],
  },
  // Scene 08 (1222–1430)
  {
    start: 1230,
    end: 1309,
    words: [
      { text: "CHEESE", start: 1230, end: 1242 },
      { text: "DIDN'T", start: 1242, end: 1252 },
      { text: "ENTER", start: 1252, end: 1261 },
      { text: "THE", start: 1261, end: 1266 },
      { text: "PICTURE", start: 1266, end: 1277 },
      { text: "UNTIL", start: 1277, end: 1286 },
      { text: "THE", start: 1286, end: 1291 },
      { text: "1940S,", start: 1291, end: 1309 },
    ],
  },
  {
    start: 1314,
    end: 1384,
    words: [
      { text: "WHEN", start: 1314, end: 1322 },
      { text: "A", start: 1322, end: 1326 },
      { text: "PAT'S", start: 1326, end: 1336 },
      { text: "MANAGER", start: 1336, end: 1350 },
      { text: "NAMED", start: 1350, end: 1360 },
      { text: "JOE", start: 1360, end: 1369 },
      { text: "LORENZA", start: 1369, end: 1384 },
    ],
  },
  {
    start: 1384,
    end: 1419,
    words: [
      { text: "FINALLY", start: 1384, end: 1396 },
      { text: "ADDED", start: 1396, end: 1405 },
      { text: "PROVOLONE.", start: 1405, end: 1419 },
    ],
  },
  // Scene 09 (1430–1740)
  {
    start: 1441,
    end: 1543,
    words: [
      { text: "THEN", start: 1441, end: 1451 },
      { text: "IN", start: 1451, end: 1458 },
      { text: "1952,", start: 1458, end: 1488 },
      { text: "KRAFT", start: 1494, end: 1506 },
      { text: "INVENTED", start: 1506, end: 1521 },
      { text: "CHEEZ", start: 1521, end: 1532 },
      { text: "WHIZ—", start: 1532, end: 1543 },
    ],
  },
  {
    start: 1548,
    end: 1618,
    words: [
      { text: "AND", start: 1548, end: 1555 },
      { text: "PHILLY", start: 1555, end: 1567 },
      { text: "SHOPS", start: 1567, end: 1579 },
      { text: "JUMPED", start: 1579, end: 1591 },
      { text: "ON", start: 1591, end: 1598 },
      { text: "IT", start: 1598, end: 1604 },
      { text: "BECAUSE", start: 1604, end: 1618 },
    ],
  },
  {
    start: 1618,
    end: 1689,
    words: [
      { text: "LADLING", start: 1618, end: 1636 },
      { text: "LIQUID", start: 1636, end: 1648 },
      { text: "CHEESE", start: 1648, end: 1660 },
      { text: "WAS", start: 1660, end: 1667 },
      { text: "WAY", start: 1667, end: 1676 },
      { text: "FASTER", start: 1676, end: 1689 },
    ],
  },
  {
    start: 1689,
    end: 1733,
    words: [
      { text: "THAN", start: 1689, end: 1696 },
      { text: "MELTING", start: 1696, end: 1707 },
      { text: "SLICES", start: 1707, end: 1716 },
      { text: "DURING", start: 1716, end: 1721 },
      { text: "A", start: 1721, end: 1723 },
      { text: "LUNCH", start: 1723, end: 1728 },
      { text: "RUSH.", start: 1728, end: 1733 },
    ],
  },
  // Scene 10 (1740–1920)
  {
    start: 1749,
    end: 1787,
    words: [
      { text: "SO", start: 1749, end: 1756 },
      { text: "NEXT", start: 1756, end: 1764 },
      { text: "TIME", start: 1764, end: 1772 },
      { text: "YOU", start: 1772, end: 1776 },
      { text: "ORDER", start: 1776, end: 1782 },
      { text: "ONE,", start: 1782, end: 1787 },
    ],
  },
  {
    start: 1794,
    end: 1840,
    words: [
      { text: "THANK", start: 1794, end: 1803 },
      { text: "A", start: 1803, end: 1806 },
      { text: "BORED", start: 1806, end: 1816 },
      { text: "HOT", start: 1816, end: 1823 },
      { text: "DOG", start: 1823, end: 1830 },
      { text: "VENDOR—", start: 1830, end: 1840 },
    ],
  },
  {
    start: 1849,
    end: 1900,
    words: [
      { text: "AND", start: 1849, end: 1856 },
      { text: "A", start: 1856, end: 1860 },
      { text: "VERY", start: 1860, end: 1872 },
      { text: "HUNGRY", start: 1872, end: 1885 },
      { text: "CABBIE.", start: 1885, end: 1900 },
    ],
  },
];
