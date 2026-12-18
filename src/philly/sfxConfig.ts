/**
 * ============================================================================
 * PHILLY CHEESESTEAK SFX MANIFEST (public/audio/philly-sfx/)
 * ============================================================================
 * Every clip below is synthesized cleanly in public/audio/philly-sfx/ and can
 * be swapped with custom foley .mp3 files anytime using the exact filenames:
 *
 *  1. brake-slam.mp3           -> Frame 8    (Scene 01: 1930s cab brake slam halt)
 *  2. whoosh-fast.mp3          -> Frame 44   (Scene 01: aroma waves & modern cheesesteak hook)
 *  3. sniff-cartoon.mp3        -> Frame 72   (Scene 01: cabbie leans out sniffing)
 *  4. slide-whistle-down.mp3   -> Frame 142  (Scene 02: yellow cheese drops from top)
 *  5. stamp-thud.mp3           -> Frame 172  (Scene 02: "NO CHEESE" red stamp slam)
 *  6. record-scratch.mp3       -> Frame 174  (Scene 02: slice knocked off-screen)
 *  7. pop-ui.mp3               -> Frame 218, 1796 (Scene 03 date badge & Scene 10 Pat badge)
 *  8. city-ambience-1930s.mp3  -> Frame 220–390 (Scene 03: warm subtle 1930s South Philly bed)
 *  9. boing-pile.mp3           -> Frame 425  (Scene 04: hot dogs stacking into pile)
 * 10. plate-slide-clatter.mp3  -> Frame 486  (Scene 04: Pat shoves hot dog plate off)
 * 11. grill-sizzle.mp3         -> Frame 618–690 (Scene 05: raw->cooked ribeye griddle sear)
 * 12. spatula-scrape.mp3       -> Frame 678  (Scene 05: metal spatula scoops into roll)
 * 13. car-horn-vintage.mp3     -> Frame 786, 1852 (Scene 06 cabbie bursts in & Scene 10 cabbie badge)
 * 14. comic-pop.mp3            -> Frame 906  (Scene 06: "FORGET THE HOT DOGS — SELL THESE!")
 * 15. neon-buzz-on.mp3         -> Frame 992  (Scene 07: PAT'S KING OF STEAKS neon lights up)
 * 16. crowd-chatter-rise.mp3   -> Frame 1045–1210 (Scene 07: subtle warm customer rush)
 * 17. coin-tick.mp3            -> Frames 1048, 1066, 1084, 1102, 1120 (Scene 07: +10¢ per catch)
 * 18. cash-register-ding.mp3   -> Frame 1138 (Scene 07: final 60¢ catch green enlargement ding)
 * 19. calendar-flip.mp3        -> Frame 1230 (Scene 08: calendar flips to 1940s)
 * 20. magical-chime.mp3        -> Frame 1392 (Scene 08: creamy white provolone melts)
 * 21. jar-pop.mp3              -> Frame 1492 (Scene 09: Kraft WHIZ jar pops open)
 * 22. clock-tick-tock.mp3      -> Frame 1550–1674 (Scene 09: slow melting clock tick-tock)
 * 23. liquid-pour-thick.mp3    -> Frame 1618 (Scene 09: thick golden Cheez Whiz ladle pour)
 * 24. ding-fast.mp3            -> Frame 1676 (Scene 09: fast lunch-rush green checkmark)
 * 25. whoosh-hero.mp3          -> Frame 1744 (Scene 10: hero finished Philly Cheesesteak reveal)
 *
 * Plus 9 brief, silky transition swishes (tr-swish-01.mp3 .. tr-swish-09.mp3)
 * placed smoothly across scene cuts.
 * ============================================================================
 */

import { SCENES } from "./timings";

export interface SfxCue {
  id: string;
  file: string;
  from: number;
  durationInFrames: number;
  volume: number;
}

const SFX_ROOT = "audio/philly-sfx";

export const PHILLY_SFX_CUES: SfxCue[] = [
  // Scene 01: Viral Cab Hook (0–136)
  { id: "s01-brake", file: `${SFX_ROOT}/brake-slam.mp3`, from: 8, durationInFrames: 28, volume: 0.36 },
  { id: "s01-whoosh", file: `${SFX_ROOT}/whoosh-fast.mp3`, from: 44, durationInFrames: 24, volume: 0.28 },
  { id: "s01-sniff", file: `${SFX_ROOT}/sniff-cartoon.mp3`, from: 72, durationInFrames: 28, volume: 0.34 },

  // Scene 02: Plot Twist — NO CHEESE (136–212)
  { id: "s02-whistle", file: `${SFX_ROOT}/slide-whistle-down.mp3`, from: 142, durationInFrames: 26, volume: 0.26 },
  { id: "s02-stamp", file: `${SFX_ROOT}/stamp-thud.mp3`, from: 172, durationInFrames: 22, volume: 0.42 },
  { id: "s02-scratch", file: `${SFX_ROOT}/record-scratch.mp3`, from: 174, durationInFrames: 18, volume: 0.28 },

  // Scene 03: 1930 South Philly Hot Dog Stand (212–400)
  { id: "s03-pop", file: `${SFX_ROOT}/pop-ui.mp3`, from: 218, durationInFrames: 16, volume: 0.3 },
  { id: "s03-city", file: `${SFX_ROOT}/city-ambience-1930s.mp3`, from: 220, durationInFrames: 170, volume: 0.2 },

  // Scene 04: Sick of Hot Dogs (400–530)
  { id: "s04-boing", file: `${SFX_ROOT}/boing-pile.mp3`, from: 425, durationInFrames: 42, volume: 0.3 },
  { id: "s04-plate", file: `${SFX_ROOT}/plate-slide-clatter.mp3`, from: 486, durationInFrames: 34, volume: 0.34 },

  // Scene 05: Accidental Invention — Butcher Dash -> Raw-to-Cooked Griddle (530–732)
  { id: "s05-grill", file: `${SFX_ROOT}/grill-sizzle.mp3`, from: 618, durationInFrames: 72, volume: 0.22 },
  { id: "s05-spatula", file: `${SFX_ROOT}/spatula-scrape.mp3`, from: 678, durationInFrames: 28, volume: 0.32 },

  // Scene 06: Cabbie's Demand (732–980)
  { id: "s06-horn", file: `${SFX_ROOT}/car-horn-vintage.mp3`, from: 786, durationInFrames: 32, volume: 0.32 },
  { id: "s06-comic", file: `${SFX_ROOT}/comic-pop.mp3`, from: 906, durationInFrames: 18, volume: 0.36 },

  // Scene 07: Pat's King of Steaks — Hand Catches & 10¢->60¢ Counter (980–1222)
  { id: "s07-neon", file: `${SFX_ROOT}/neon-buzz-on.mp3`, from: 992, durationInFrames: 32, volume: 0.28 },
  { id: "s07-crowd", file: `${SFX_ROOT}/crowd-chatter-rise.mp3`, from: 1045, durationInFrames: 165, volume: 0.2 },
  { id: "s07-coin-1", file: `${SFX_ROOT}/coin-tick.mp3`, from: 1048, durationInFrames: 12, volume: 0.28 },
  { id: "s07-coin-2", file: `${SFX_ROOT}/coin-tick.mp3`, from: 1066, durationInFrames: 12, volume: 0.28 },
  { id: "s07-coin-3", file: `${SFX_ROOT}/coin-tick.mp3`, from: 1084, durationInFrames: 12, volume: 0.28 },
  { id: "s07-coin-4", file: `${SFX_ROOT}/coin-tick.mp3`, from: 1102, durationInFrames: 12, volume: 0.28 },
  { id: "s07-coin-5", file: `${SFX_ROOT}/coin-tick.mp3`, from: 1120, durationInFrames: 12, volume: 0.28 },
  { id: "s07-ding", file: `${SFX_ROOT}/cash-register-ding.mp3`, from: 1138, durationInFrames: 36, volume: 0.38 },

  // Scene 08: 1940s Provolone Twist (1222–1430)
  { id: "s08-cal", file: `${SFX_ROOT}/calendar-flip.mp3`, from: 1230, durationInFrames: 34, volume: 0.3 },
  { id: "s08-chime", file: `${SFX_ROOT}/magical-chime.mp3`, from: 1392, durationInFrames: 42, volume: 0.32 },

  // Scene 09: 1952 Cheez Whiz & Speed (1430–1740)
  { id: "s09-jar", file: `${SFX_ROOT}/jar-pop.mp3`, from: 1492, durationInFrames: 20, volume: 0.34 },
  { id: "s09-tick", file: `${SFX_ROOT}/clock-tick-tock.mp3`, from: 1550, durationInFrames: 124, volume: 0.32 },
  { id: "s09-pour", file: `${SFX_ROOT}/liquid-pour-thick.mp3`, from: 1618, durationInFrames: 48, volume: 0.3 },
  { id: "s09-fast", file: `${SFX_ROOT}/ding-fast.mp3`, from: 1676, durationInFrames: 32, volume: 0.34 },

  // Scene 10: Outro Call-Back (1740–1920)
  { id: "s10-hero", file: `${SFX_ROOT}/whoosh-hero.mp3`, from: 1744, durationInFrames: 28, volume: 0.28 },
  { id: "s10-pop", file: `${SFX_ROOT}/pop-ui.mp3`, from: 1796, durationInFrames: 16, volume: 0.3 },
  { id: "s10-horn", file: `${SFX_ROOT}/car-horn-vintage.mp3`, from: 1852, durationInFrames: 32, volume: 0.3 },

  // Smooth Director Transition Swishes Across Cuts
  { id: "tr-02", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s03.from - 3, durationInFrames: 14, volume: 0.22 },
  { id: "tr-03", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s04.from - 3, durationInFrames: 14, volume: 0.2 },
  { id: "tr-04", file: `${SFX_ROOT}/tr-swish-crisp.mp3`, from: SCENES.s05.from - 3, durationInFrames: 12, volume: 0.24 },
  { id: "tr-05", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s06.from - 3, durationInFrames: 14, volume: 0.22 },
  { id: "tr-06", file: `${SFX_ROOT}/tr-swish-crisp.mp3`, from: SCENES.s07.from - 3, durationInFrames: 12, volume: 0.24 },
  { id: "tr-07", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s08.from - 3, durationInFrames: 14, volume: 0.22 },
  { id: "tr-08", file: `${SFX_ROOT}/tr-swish-crisp.mp3`, from: SCENES.s09.from - 3, durationInFrames: 12, volume: 0.24 },
  { id: "tr-09", file: `${SFX_ROOT}/tr-swish-warm.mp3`, from: SCENES.s10.from - 3, durationInFrames: 16, volume: 0.24 },
];
