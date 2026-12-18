/**
 * ============================================================================
 * PAD THAI SFX MANIFEST (public/audio/padthai-sfx/)
 * ============================================================================
 * Every clip below is synthesized cleanly in public/audio/padthai-sfx/ and can
 * be swapped with custom foley .mp3 files anytime using the exact filenames:
 *
 *  1. whoosh-fast.mp3              -> Frame 2     (Scene 01: steaming Pad Thai plate bursts in)
 *  2. pop-ui.mp3                   -> Frame 26    (Scene 01: chef's hat drops onto plate)
 *  3. stamp-thud.mp3               -> Frame 50    (Scene 01: giant red "NOPE" stamp slams hat away)
 *  4. record-scratch.mp3           -> Frame 52    (Scene 01: chef hat knocked off-screen)
 *  5. dramatic-hit.mp3             -> Frame 84    (Scene 02: PM Phibun propaganda poster hard cut)
 *  6. paper-snap.mp3               -> Frame 126   (Scene 02: "GOVERNMENT PROPAGANDA" banner snaps)
 *  7. calendar-flip.mp3            -> Frame 212   (Scene 03: vintage 1939 calendar flip)
 *  8. sign-flip-whoosh.mp3         -> Frame 272   (Scene 03: SIAM flips into THAILAND)
 *  9. alarm-beep-low.mp3           -> Frame 492   (Scene 03: "LOW RICE" warning meter flashes)
 * 10. grains-pour.mp3              -> Frame 600   (Scene 04: cheap broken rice pours into press)
 * 11. ding-double.mp3              -> Frame 684   (Scene 04: "2X FURTHER" double bowls chime)
 * 12. wok-whoosh.mp3               -> Frame 795   (Scene 04: Chinese wok hit by Thai makeover wave)
 * 13. wok-sizzle-loop.mp3          -> Frame 940–1104 (Scene 05: warm subtle wok sear bed)
 * 14. plop-1.mp3                   -> Frame 972   (Scene 05: Tamarind drops into wok)
 * 15. plop-2.mp3                   -> Frame 998   (Scene 05: Palm Sugar drops into wok)
 * 16. liquid-splash.mp3            -> Frame 1024  (Scene 05: Fish Sauce splashes in)
 * 17. shrimp-tumble.mp3            -> Frame 1049  (Scene 05: Dried Shrimp tumbles in)
 * 18. crunch-sprinkle.mp3          -> Frame 1074  (Scene 05: Crushed Peanuts sprinkle in)
 * 19. scroll-toss.mp3              -> Frames 1120, 1136, 1154 (Scene 06: official tosses recipe to each vendor)
 * 20. scroll-catch.mp3             -> Frames 1132, 1150, 1170 (Scene 06: each vendor catches recipe scroll)
 * 21. wooden-cart-roll.mp3         -> Frame 1184  (Scene 06: wooden Thai street carts roll in)
 * 21. megaphone-feedback-pop.mp3   -> Frame 1278  (Scene 06: megaphone blasts "EAT FOR THE NATION!")
 * 22. neon-buzz-on.mp3             -> Frame 1348  (Scene 07: KWAY TEOW PHAT THAI sign lights up)
 * 23. crowd-chatter-rise.mp3       -> Frame 1420–1576 (Scene 07: warm bustling Bangkok street crowd)
 * 24. slurp-cartoon.mp3            -> Frame 1505  (Scene 07: happy local slurps noodles)
 * 25. chopstick-click.mp3          -> Frame 1592  (Scene 08: bamboo chopsticks lift steaming Pad Thai)
 * 26. whoosh-loop-riser.mp3        -> Frame 1630–1663 (Scene 08: silky riser into seamless Frame 0 loop)
 *
 * Plus smooth director transition swishes (tr-swish-soft/crisp/warm.mp3) across cuts.
 * ============================================================================
 */

import { SCENES, VO_LOOP_CUT_FRAME } from "./timings";

export interface SfxCue {
  id: string;
  file: string;
  from: number;
  durationInFrames: number;
  volume: number;
}

const SFX_ROOT = "audio/padthai-sfx";

export const PADTHAI_SFX_CUES: SfxCue[] = [
  // Scene 01: Viral Chef-Nope Hook (0–82)
  { id: "pt01-whoosh", file: `${SFX_ROOT}/whoosh-fast.mp3`, from: 2, durationInFrames: 20, volume: 0.3 },
  { id: "pt01-pop", file: `${SFX_ROOT}/pop-ui.mp3`, from: 26, durationInFrames: 12, volume: 0.32 },
  { id: "pt01-stamp", file: `${SFX_ROOT}/stamp-thud.mp3`, from: 50, durationInFrames: 18, volume: 0.42 },
  { id: "pt01-scratch", file: `${SFX_ROOT}/record-scratch.mp3`, from: 52, durationInFrames: 15, volume: 0.28 },

  // Scene 02: Propaganda Twist (82–208)
  { id: "pt02-hit", file: `${SFX_ROOT}/dramatic-hit.mp3`, from: 84, durationInFrames: 34, volume: 0.36 },
  { id: "pt02-snap", file: `${SFX_ROOT}/paper-snap.mp3`, from: 126, durationInFrames: 14, volume: 0.32 },

  // Scene 03: 1939 Siam -> Thailand & Rice Crisis (208–582)
  { id: "pt03-cal", file: `${SFX_ROOT}/calendar-flip.mp3`, from: 212, durationInFrames: 30, volume: 0.3 },
  { id: "pt03-flip", file: `${SFX_ROOT}/sign-flip-whoosh.mp3`, from: 272, durationInFrames: 20, volume: 0.32 },
  { id: "pt03-alarm", file: `${SFX_ROOT}/alarm-beep-low.mp3`, from: 492, durationInFrames: 28, volume: 0.3 },

  // Scene 04: 2X Broken Rice Hack & Thai Makeover (582–936)
  { id: "pt04-pour", file: `${SFX_ROOT}/grains-pour.mp3`, from: 600, durationInFrames: 48, volume: 0.28 },
  { id: "pt04-double", file: `${SFX_ROOT}/ding-double.mp3`, from: 684, durationInFrames: 32, volume: 0.36 },
  { id: "pt04-wok", file: `${SFX_ROOT}/wok-whoosh.mp3`, from: 795, durationInFrames: 26, volume: 0.32 },

  // Scene 05: The Thai Makeover in the Wok (936–1106)
  { id: "pt05-sizzle", file: `${SFX_ROOT}/wok-sizzle-loop.mp3`, from: 940, durationInFrames: 164, volume: 0.26 },
  { id: "pt05-tamarind", file: `${SFX_ROOT}/plop-1.mp3`, from: 972, durationInFrames: 12, volume: 0.34 },
  { id: "pt05-sugar", file: `${SFX_ROOT}/plop-2.mp3`, from: 998, durationInFrames: 12, volume: 0.34 },
  { id: "pt05-fish", file: `${SFX_ROOT}/liquid-splash.mp3`, from: 1024, durationInFrames: 18, volume: 0.34 },
  { id: "pt05-shrimp", file: `${SFX_ROOT}/shrimp-tumble.mp3`, from: 1049, durationInFrames: 16, volume: 0.32 },
  { id: "pt05-peanuts", file: `${SFX_ROOT}/crunch-sprinkle.mp3`, from: 1074, durationInFrames: 20, volume: 0.34 },

  // Scene 06: Government Street-Cart Campaign (1106–1338)
  // 3 Individual Recipe Tosses (local f14, f30, f48 -> global 1120, 1136, 1154)
  // & 3 Exact Vendor Catches (local f26, f44, f64 -> global 1132, 1150, 1170)!
  { id: "pt06-toss-1", file: `${SFX_ROOT}/scroll-toss.mp3`, from: 1120, durationInFrames: 9, volume: 0.34 },
  { id: "pt06-catch-1", file: `${SFX_ROOT}/scroll-catch.mp3`, from: 1132, durationInFrames: 7, volume: 0.36 },
  { id: "pt06-toss-2", file: `${SFX_ROOT}/scroll-toss.mp3`, from: 1136, durationInFrames: 9, volume: 0.34 },
  { id: "pt06-catch-2", file: `${SFX_ROOT}/scroll-catch.mp3`, from: 1150, durationInFrames: 7, volume: 0.36 },
  { id: "pt06-toss-3", file: `${SFX_ROOT}/scroll-toss.mp3`, from: 1154, durationInFrames: 9, volume: 0.34 },
  { id: "pt06-catch-3", file: `${SFX_ROOT}/scroll-catch.mp3`, from: 1170, durationInFrames: 7, volume: 0.36 },
  { id: "pt06-carts", file: `${SFX_ROOT}/wooden-cart-roll.mp3`, from: 1184, durationInFrames: 54, volume: 0.28 },
  { id: "pt06-mega", file: `${SFX_ROOT}/megaphone-feedback-pop.mp3`, from: 1278, durationInFrames: 18, volume: 0.34 },

  // Scene 07: Kway Teow Phat Thai Street-Food Sensation (1338–1586)
  { id: "pt07-neon", file: `${SFX_ROOT}/neon-buzz-on.mp3`, from: 1348, durationInFrames: 26, volume: 0.3 },
  { id: "pt07-crowd", file: `${SFX_ROOT}/crowd-chatter-rise.mp3`, from: 1420, durationInFrames: 114, volume: 0.24 },
  { id: "pt07-slurp", file: `${SFX_ROOT}/slurp-cartoon.mp3`, from: 1505, durationInFrames: 16, volume: 0.34 },

  // Scene 08: Seamless Loop Outro (1586–1663)
  { id: "pt08-chop", file: `${SFX_ROOT}/chopstick-click.mp3`, from: 1592, durationInFrames: 12, volume: 0.34 },
  {
    id: "pt08-riser",
    file: `${SFX_ROOT}/whoosh-loop-riser.mp3`,
    from: VO_LOOP_CUT_FRAME - 33,
    durationInFrames: 33,
    volume: 0.3,
  },

  // Smooth Director Transition Swishes
  { id: "ptr-03", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s03.from - 3, durationInFrames: 12, volume: 0.22 },
  { id: "ptr-04", file: `${SFX_ROOT}/tr-swish-crisp.mp3`, from: SCENES.s04.from - 3, durationInFrames: 10, volume: 0.24 },
  { id: "ptr-05", file: `${SFX_ROOT}/tr-swish-warm.mp3`, from: SCENES.s05.from - 3, durationInFrames: 13, volume: 0.22 },
  { id: "ptr-06", file: `${SFX_ROOT}/tr-swish-crisp.mp3`, from: SCENES.s06.from - 3, durationInFrames: 10, volume: 0.24 },
  { id: "ptr-07", file: `${SFX_ROOT}/tr-swish-soft.mp3`, from: SCENES.s07.from - 3, durationInFrames: 12, volume: 0.22 },
  { id: "ptr-08", file: `${SFX_ROOT}/tr-swish-warm.mp3`, from: SCENES.s08.from - 3, durationInFrames: 13, volume: 0.24 },
];
