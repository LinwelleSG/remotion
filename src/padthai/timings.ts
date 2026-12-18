/**
 * ============================================================================
 * PAD THAI TIMINGS, PALETTE & WORD-BY-WORD CAPTIONS
 * ============================================================================
 * Locked Voiceover: public/padthai_voiceover.mp3 (raw duration 56.35s)
 *
 * CRITICAL SEAMLESS LOOP TRIM:
 * The raw ElevenLabs voiceover ends with "...just remember that Pad Thai" so
 * the vocal inflection stays up. Sample-accurate waveform analysis from t=0 shows:
 *   - "just remember that" finishes at 55.41s (frame 1662.3)
 *   - Silence gap at 55.43s–55.49s (frame 1663–1664.7)
 *   - Trailing "P" of "Pad Thai" starts sharply at 55.50s (frame 1665.0)
 *
 * Setting VO_LOOP_CUT_FRAME = 1662 (55.40s) + a 2-frame volume fade-to-0 on <Audio>
 * guarantees a full 100ms safety buffer before the "P" plosive so ZERO "P" ever
 * bleeds through in Studio preview or rendered MP4!
 */

export const VO_LOOP_CUT_FRAME = 1662; // 55.40s -> zero "P" bleed, instant seamless loop into Frame 0!

export const PADTHAI_VIDEO_CONFIG = {
  id: "padthai",
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: VO_LOOP_CUT_FRAME,
} as const;

export const PADTHAI_PALETTE = {
  crimson: "#B91C1C",
  deepCrimson: "#7F1D1D",
  royalNavy: "#1E3A8A",
  darkNavy: "#0F172A",
  cream: "#FEF3C7",
  tamarind: "#D97706",
  tamarindDark: "#92400E",
  limeGreen: "#65A30D",
  wokCharcoal: "#1F2937",
  wokIron: "#374151",
  gold: "#FACC15",
  outline: "#1B110D",
} as const;

export interface SceneTiming {
  from: number;
  duration: number;
}

/**
 * Exact scene frames synced directly to silence boundaries of public/padthai_voiceover.mp3:
 *  - Scene 01 (0–82):      "Pad Thai wasn't invented by a chef—" (0.00–2.42s)
 *  - Scene 02 (82–208):    "—it was engineered by a Prime Minister as government propaganda." (2.76–6.42s)
 *  - Scene 03 (208–582):   "In 1939, the kingdom of Siam changed its name to Thailand. Prime Minister
 *                           Plaek Phibunsongkhram needed a way to unite the country—and solve a
 *                           looming rice crisis at the same time." (7.01–18.88s)
 *  - Scene 04 (582–936):   "Noodles could be made from cheap, broken rice and stretched twice as far
 *                           as plain steamed rice. So the government took Chinese stir-fried rice
 *                           noodles and gave them a distinctly Thai makeover." (19.51–30.77s)
 *  - Scene 05 (936–1106):  "They packed the wok with tamarind, palm sugar, fish sauce, dried shrimp,
 *                           and peanuts." (31.35–36.44s)
 *  - Scene 06 (1106–1338): "Then, the government distributed the recipe, supplied street carts to
 *                           vendors, and urged citizens to eat it for the good of the nation." (36.95–44.10s)
 *  - Scene 07 (1338–1586): "Originally called kway teow phat thai—meaning 'Thai-style stir-fried
 *                           noodles'—it became an overnight street-food sensation." (44.74–52.39s)
 *  - Scene 08 (1586–1663): "So next time you take a bite, just remember that—" (53.01–55.43s, loops to f0!)
 */
export const SCENES = {
  s01: { from: 0, duration: 82 },
  s02: { from: 82, duration: 126 },
  s03: { from: 208, duration: 374 },
  s04: { from: 582, duration: 354 },
  s05: { from: 936, duration: 170 },
  s06: { from: 1106, duration: 232 },
  s07: { from: 1338, duration: 248 },
  s08: { from: 1586, duration: VO_LOOP_CUT_FRAME - 1586 },
} as const satisfies Record<string, SceneTiming>;

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  words: string[];
}

/** Word-by-word kinetic captions matched precisely to public/padthai_voiceover.mp3 */
export const PADTHAI_CAPTIONS: CaptionSegment[] = [
  // Scene 01
  {
    startSec: 0.0,
    endSec: 2.55,
    words: ["PAD", "THAI", "WASN'T", "INVENTED", "BY", "A", "CHEF—"],
  },
  // Scene 02
  {
    startSec: 2.74,
    endSec: 6.55,
    words: ["IT", "WAS", "ENGINEERED", "BY", "A", "PRIME", "MINISTER", "AS", "GOVERNMENT", "PROPAGANDA."],
  },
  // Scene 03
  {
    startSec: 7.0,
    endSec: 11.45,
    words: ["IN", "1939,", "THE", "KINGDOM", "OF", "SIAM", "CHANGED", "ITS", "NAME", "TO", "THAILAND."],
  },
  {
    startSec: 11.88,
    endSec: 15.9,
    words: ["PRIME", "MINISTER", "PLAEK", "PHIBUNSONGKHRAM", "NEEDED", "A", "WAY", "TO", "UNITE", "THE", "COUNTRY—"],
  },
  {
    startSec: 16.08,
    endSec: 19.0,
    words: ["AND", "SOLVE", "A", "LOOMING", "RICE", "CRISIS", "AT", "THE", "SAME", "TIME."],
  },
  // Scene 04
  {
    startSec: 19.48,
    endSec: 24.92,
    words: ["NOODLES", "COULD", "BE", "MADE", "FROM", "CHEAP,", "BROKEN", "RICE", "AND", "STRETCHED", "TWICE", "AS", "FAR", "AS", "PLAIN", "STEAMED", "RICE."],
  },
  {
    startSec: 25.32,
    endSec: 30.88,
    words: ["SO", "THE", "GOVERNMENT", "TOOK", "CHINESE", "STIR-FRIED", "RICE", "NOODLES", "AND", "GAVE", "THEM", "A", "DISTINCTLY", "THAI", "MAKEOVER."],
  },
  // Scene 05
  {
    startSec: 31.32,
    endSec: 36.55,
    words: ["THEY", "PACKED", "THE", "WOK", "WITH", "TAMARIND,", "PALM", "SUGAR,", "FISH", "SAUCE,", "DRIED", "SHRIMP,", "AND", "PEANUTS."],
  },
  // Scene 06
  {
    startSec: 36.92,
    endSec: 42.55,
    words: ["THEN,", "THE", "GOVERNMENT", "DISTRIBUTED", "THE", "RECIPE,", "SUPPLIED", "STREET", "CARTS", "TO", "VENDORS,"],
  },
  {
    startSec: 42.56,
    endSec: 44.25,
    words: ["AND", "URGED", "CITIZENS", "TO", "EAT", "IT", "FOR", "THE", "GOOD", "OF", "THE", "NATION."],
  },
  // Scene 07
  {
    startSec: 44.7,
    endSec: 49.55,
    words: ["ORIGINALLY", "CALLED", "KWAY", "TEOW", "PHAT", "THAI—", "MEANING", "\"THAI-STYLE", "STIR-FRIED", "NOODLES\"—"],
  },
  {
    startSec: 49.68,
    endSec: 52.55,
    words: ["IT", "BECAME", "AN", "OVERNIGHT", "STREET-FOOD", "SENSATION."],
  },
  // Scene 08 (cuts cleanly right after "THAT—" at 55.40s for seamless audio loop back to Frame 0!)
  {
    startSec: 52.98,
    endSec: 55.4,
    words: ["SO", "NEXT", "TIME", "YOU", "TAKE", "A", "BITE,", "JUST", "REMEMBER", "THAT—"],
  },
];
