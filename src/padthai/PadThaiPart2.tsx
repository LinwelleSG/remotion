import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PADTHAI_PALETTE, SCENES } from "./timings";
import {
  AuthenticWok,
  LowerSubtitleBand,
  PadThaiPlate,
  PrimeMinisterPhibun,
  SteamCurls,
  ThaiFlag,
  ThaiFlagBackdrop,
  VintageBadge,
  WokFlame,
} from "./components/PadThaiShared";

const OUTLINE = PADTHAI_PALETTE.outline;

// ============================================================================
// SCENE 05 (936–1106): PACKING THE AUTHENTIC CARBON-STEEL WOK WITH 5 INGREDIENTS
// Tamarind -> Palm Sugar -> Fish Sauce -> Dried Shrimp -> Crushed Peanuts
// ============================================================================

interface WokIngredientSpec {
  id: string;
  label: string;
  dropFrame: number;
  targetX: number;
  targetY: number;
  badgeColor: string;
}

const INGREDIENTS: WokIngredientSpec[] = [
  { id: "tamarind", label: "TAMARIND", dropFrame: 34, targetX: 375, targetY: 795, badgeColor: "#92400E" },
  { id: "sugar", label: "PALM SUGAR", dropFrame: 60, targetX: 695, targetY: 795, badgeColor: "#D97706" },
  { id: "fish", label: "FISH SAUCE", dropFrame: 86, targetX: 540, targetY: 880, badgeColor: "#B45309" },
  { id: "shrimp", label: "DRIED SHRIMP", dropFrame: 111, targetX: 390, targetY: 1015, badgeColor: "#E11D48" },
  { id: "peanuts", label: "PEANUTS", dropFrame: 136, targetX: 690, targetY: 1015, badgeColor: "#65A30D" },
];

export const Scene05ThaiWokMakeover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sauceMix = interpolate(frame, [34, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activeIng = [...INGREDIENTS].reverse().find((ing) => frame >= ing.dropFrame);
  const labelPop = activeIng
    ? spring({
        frame: frame - activeIng.dropFrame,
        fps,
        config: { damping: 11, stiffness: 230, mass: 0.5 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#111827", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="pt5_fireGlow" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#B91C1C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#111827" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="#18181B" />
        <ellipse cx={540} cy={925} rx={520} ry={490} fill="url(#pt5_fireGlow)" />

        {/* Dancing Cartoon Flames Surrounding the Carbon-Steel Wok */}
        <WokFlame frame={frame} cx={540} baseY={1315} width={480} scale={1.15} />
        <g transform="translate(540, 910) rotate(180)">
          <WokFlame frame={frame + 11} cx={0} baseY={375} width={420} scale={0.78} />
        </g>

        {/* UPGRADED AUTHENTIC TOP-DOWN CARBON-STEEL WOK & FINE FLAT RICE NOODLES */}
        <AuthenticWok
          idPrefix="pt5_wok"
          frame={frame}
          x={520}
          y={910}
          scale={1.0}
          sauceProgress={sauceMix}
          topDown={true}
          showSpatula={true}
          showThaiGarnish={frame >= 111}
        />

        {/* ALL 5 REDESIGNED, DETAILED INGREDIENTS DROPPING IN RHYTHMICALLY! */}
        {INGREDIENTS.map((ing) => {
          if (frame < ing.dropFrame) return null;
          const drop = spring({
            frame: frame - ing.dropFrame,
            fps,
            config: { damping: 11, stiffness: 195, mass: 0.65 },
          });
          const curY = interpolate(drop, [0, 1], [320, ing.targetY]);
          const sc = interpolate(drop, [0, 1], [1.45, 1.04]);
          const age = frame - ing.dropFrame;

          return (
            <g key={ing.id}>
              {/* Sizzle Spark Burst */}
              {age >= 4 && age <= 24 && (
                <g opacity={interpolate(age, [4, 24], [0.95, 0])}>
                  {[0, 1, 2, 3, 4, 5].map((s) => {
                    const ang = (s * Math.PI * 2) / 6;
                    const dist = 28 + (age - 4) * 5.2;
                    return (
                      <circle
                        key={s}
                        cx={ing.targetX + Math.cos(ang) * dist}
                        cy={ing.targetY + Math.sin(ang) * dist}
                        r={8}
                        fill={PADTHAI_PALETTE.gold}
                      />
                    );
                  })}
                </g>
              )}

              <g transform={`translate(${ing.targetX}, ${curY}) scale(${sc})`}>
                {/* 1. AUTHENTIC SEGMENTED TAMARIND POD + GLOSSY DARK AMBER PASTE */}
                {ing.id === "tamarind" && (
                  <g>
                    {/* Rich glossy tamarind sauce puddle */}
                    <ellipse cx={0} cy={22} rx={58} ry={28} fill="#7C2D12" stroke={OUTLINE} strokeWidth={5} />
                    <ellipse cx={-8} cy={18} rx={36} ry={14} fill="#9A3412" opacity={0.85} />
                    {/* Curved bumpy tamarind pod */}
                    <path
                      d="M -72 4 C -74 -34, -36 -44, -18 -24 C -2 -44, 34 -44, 46 -22 C 74 -32, 82 2, 62 24 C 42 40, 14 28, 0 18 C -16 32, -52 36, -72 4 Z"
                      fill="#92400E"
                      stroke={OUTLINE}
                      strokeWidth={6}
                      strokeLinejoin="round"
                    />
                    {/* Cracked shell revealing sweet dark sticky pulp */}
                    <ellipse cx={-32} cy={-4} rx={18} ry={12} fill="#451A03" />
                    <ellipse cx={8} cy={-6} rx={18} ry={12} fill="#451A03" />
                    <ellipse cx={42} cy={4} rx={15} ry={11} fill="#451A03" />
                    <path d="M -42 -12 Q -28 -18, -18 -10 M 0 -14 Q 14 -20, 22 -12" stroke="#D97706" strokeWidth={3.5} strokeLinecap="round" fill="none" />
                  </g>
                )}

                {/* 2. AUTHENTIC GOLDEN THAI PALM SUGAR PUCKS (NAM TAN PEEP) */}
                {ing.id === "sugar" && (
                  <g>
                    {/* Melting golden caramel glaze */}
                    <ellipse cx={4} cy={26} rx={62} ry={26} fill="#D97706" stroke={OUTLINE} strokeWidth={5} />
                    {/* Two stacked creamy golden palm sugar dome pucks */}
                    <g transform="translate(-18, 6)">
                      <ellipse cx={0} cy={12} rx={42} ry={18} fill="#B45309" stroke={OUTLINE} strokeWidth={5} />
                      <path d="M -40 12 C -38 -30, 38 -30, 40 12 Z" fill="#FDE68A" stroke={OUTLINE} strokeWidth={5.5} />
                      <ellipse cx={-10} cy={-8} rx={12} ry={6} fill="#FFFBEB" opacity={0.8} />
                    </g>
                    <g transform="translate(26, 16)">
                      <ellipse cx={0} cy={12} rx={36} ry={16} fill="#B45309" stroke={OUTLINE} strokeWidth={5} />
                      <path d="M -34 12 C -32 -24, 32 -24, 34 12 Z" fill="#FCD34D" stroke={OUTLINE} strokeWidth={5} />
                    </g>
                  </g>
                )}

                {/* 3. AUTHENTIC THAI FISH SAUCE BOTTLE (NAM PLA) POURING AMBER STREAM */}
                {ing.id === "fish" && (
                  <g>
                    {/* Golden splash ring */}
                    <ellipse cx={16} cy={42} rx={48} ry={20} fill="#D97706" stroke={OUTLINE} strokeWidth={4.5} opacity={0.9} />
                    {/* Pouring liquid stream */}
                    <path d="M -4 8 C 8 24, 18 32, 16 44" fill="none" stroke="#F59E0B" strokeWidth={12} strokeLinecap="round" />
                    <circle cx={42} cy={36} r={7} fill="#F59E0B" stroke={OUTLINE} strokeWidth={2.5} />
                    <circle cx={-12} cy={46} r={6} fill="#F59E0B" stroke={OUTLINE} strokeWidth={2.5} />
                    {/* Tilted Vintage Glass Bottle */}
                    <g transform="translate(-32, -26) rotate(132)">
                      <rect x={-26} y={-44} width={52} height={78} rx={14} fill="#78350F" stroke={OUTLINE} strokeWidth={6} />
                      <rect x={-11} y={-78} width={22} height={38} rx={5} fill="#92400E" stroke={OUTLINE} strokeWidth={5} />
                      <rect x={-14} y={-84} width={28} height={12} rx={4} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={4} />
                      {/* Red & Gold Thai Fish Sauce Label */}
                      <rect x={-21} y={-24} width={42} height={36} rx={5} fill={PADTHAI_PALETTE.cream} stroke={PADTHAI_PALETTE.crimson} strokeWidth={3.5} />
                      <ellipse cx={0} cy={-6} rx={12} ry={6} fill={PADTHAI_PALETTE.royalNavy} />
                    </g>
                  </g>
                )}

                {/* 4. DETAILED CORAL-ORANGE DRIED SHRIMP (KUNG HAENG) CLUSTER */}
                {ing.id === "shrimp" && (
                  <g>
                    {[
                      [-34, -18, -24],
                      [28, -14, 36],
                      [-8, 20, 12],
                      [32, 22, -32],
                    ].map(([sx, sy, sr], idx) => (
                      <g key={idx} transform={`translate(${sx}, ${sy}) rotate(${sr})`}>
                        <path
                          d="M -22 12 C -32 -14, -4 -30, 18 -18 C 34 -10, 28 12, 12 14 C 0 14, -4 2, 4 -4 C -10 -8, -10 10, -22 12 Z"
                          fill="#FB7185"
                          stroke={OUTLINE}
                          strokeWidth={4.5}
                          strokeLinejoin="round"
                        />
                        <path d="M -12 -14 L -6 -4 M 8 -14 L 8 -4" stroke="#FFF1F2" strokeWidth={3} strokeLinecap="round" />
                      </g>
                    ))}
                  </g>
                )}

                {/* 5. DETAILED CRUSHED ROASTED PEANUT HALVES & CHUNKS */}
                {ing.id === "peanuts" && (
                  <g>
                    {[
                      [-36, -18, 16, 11],
                      [4, -26, 15, 10],
                      [38, -10, 16, 11],
                      [-24, 18, 15, 10],
                      [18, 22, 16, 11],
                      [0, 2, 14, 9],
                      [-42, 4, 10, 7],
                      [34, 14, 10, 8],
                    ].map(([px, py, rx, ry], idx) => (
                      <g key={idx} transform={`translate(${px}, ${py}) rotate(${idx * 37})`}>
                        <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={idx % 2 === 0 ? "#FDE68A" : "#D97706"} stroke={OUTLINE} strokeWidth={4} />
                        <line x1={-rx * 0.55} y1={0} x2={rx * 0.55} y2={0} stroke="#92400E" strokeWidth={2.5} opacity={0.65} />
                      </g>
                    ))}
                  </g>
                )}
              </g>
            </g>
          );
        })}

        <SteamCurls frame={frame} cx={540} baseY={690} spread={170} rise={260} opacityMult={0.78} />

        {/* Dynamic Pop-Up Ingredient Label Badge at Top Safe Zone */}
        {activeIng && (
          <g transform={`translate(540, 365) scale(${interpolate(labelPop, [0, 1], [0.5, 1.05])})`}>
            <VintageBadge
              text={`+ ${activeIng.label}`}
              x={0}
              y={0}
              bg={activeIng.badgeColor}
              border={PADTHAI_PALETTE.gold}
              textColor="#FFFFFF"
              fontSize={52}
            />
          </g>
        )}

        <LowerSubtitleBand id="pt5_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 06 (1106–1338): ACTIVELY ILLUSTRATING GOVERNMENT DISTRIBUTING RECIPES
// AND SUPPLYING STREET CARTS TO VENDORS + MEGAPHONE "EAT FOR THE NATION!"
// ============================================================================

const RecipeScrollProp: React.FC<{
  x?: number;
  y?: number;
  rot?: number;
  scale?: number;
}> = ({ x = 0, y = 0, rot = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-32} y={-24} width={64} height={48} rx={8} fill="#FFFDF5" stroke={OUTLINE} strokeWidth={4.5} />
    <rect x={-36} y={-28} width={72} height={10} rx={5} fill="#D97706" stroke={OUTLINE} strokeWidth={3.5} />
    <rect x={-36} y={18} width={72} height={10} rx={5} fill="#D97706" stroke={OUTLINE} strokeWidth={3.5} />
    <line x1={-20} y1={-8} x2={16} y2={-8} stroke="#9CA3AF" strokeWidth={3.5} strokeLinecap="round" />
    <line x1={-20} y1={4} x2={4} y2={4} stroke="#9CA3AF" strokeWidth={3.5} strokeLinecap="round" />
    <circle cx={14} cy={6} r={9} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={2.5} />
  </g>
);

const StreetVendorCharacter: React.FC<{
  x: number;
  y: number;
  shirt: string;
  holdingRecipe?: boolean;
  reachingForCatch?: boolean;
  catchBounce?: number;
  pushingCart?: boolean;
  scale?: number;
}> = ({
  x,
  y,
  shirt,
  holdingRecipe = false,
  reachingForCatch = false,
  catchBounce = 0,
  pushingCart = false,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y + catchBounce}) scale(${scale})`}>
    {/* Legs */}
    <rect x={-24} y={88} width={18} height={68} rx={8} fill="#1F2937" stroke={OUTLINE} strokeWidth={5} />
    <rect x={6} y={88} width={18} height={68} rx={8} fill="#1F2937" stroke={OUTLINE} strokeWidth={5} />
    {/* Traditional Vendor Tunic */}
    <path d="M -44 10 L 44 10 L 52 98 L -52 98 Z" fill={shirt} stroke={OUTLINE} strokeWidth={6} />
    {/* Head & Happy Smile */}
    <circle cx={0} cy={-30} r={34} fill="#EAB897" stroke={OUTLINE} strokeWidth={6} />
    <circle cx={-12} cy={-34} r={4.5} fill={OUTLINE} />
    <circle cx={8} cy={-34} r={4.5} fill={OUTLINE} />
    <path
      d={holdingRecipe ? "M -14 -16 Q -2 0, 10 -16 Z" : "M -14 -16 Q -2 -6, 10 -16"}
      fill={holdingRecipe ? "#FFFFFF" : "none"}
      stroke={OUTLINE}
      strokeWidth={4.5}
      strokeLinecap="round"
    />
    {/* Traditional Woven Thai Vendor Hat (Ngob) */}
    <path d="M -68 -48 Q 0 -98, 68 -48 Z" fill="#FDE68A" stroke={OUTLINE} strokeWidth={5.5} strokeLinejoin="round" />
    <line x1={-48} y1={-56} x2={48} y2={-56} stroke="#B45309" strokeWidth={4} />

    {/* Eagerly Reaching Up Toward Incoming Tossed Recipe Scroll! */}
    {reachingForCatch && !holdingRecipe && (
      <g>
        <path d="M -36 28 L -78 -18" stroke={OUTLINE} strokeWidth={24} strokeLinecap="round" />
        <path d="M -36 28 L -78 -18" stroke={shirt} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-82} cy={-22} r={13} fill="#EAB897" stroke={OUTLINE} strokeWidth={4} />
      </g>
    )}

    {/* Caught Recipe Scroll Held Proudly in Front of Vendor! */}
    {holdingRecipe && (
      <g>
        <path d="M -38 30 L -68 48" stroke={OUTLINE} strokeWidth={22} strokeLinecap="round" />
        <path d="M -38 30 L -68 48" stroke={shirt} strokeWidth={13} strokeLinecap="round" />
        <path d="M 38 30 L 62 48" stroke={OUTLINE} strokeWidth={22} strokeLinecap="round" />
        <path d="M 38 30 L 62 48" stroke={shirt} strokeWidth={13} strokeLinecap="round" />
        <RecipeScrollProp x={-4} y={48} rot={-6} scale={0.94} />
        <circle cx={-38} cy={52} r={12} fill="#EAB897" stroke={OUTLINE} strokeWidth={3.5} />
        <circle cx={30} cy={52} r={12} fill="#EAB897" stroke={OUTLINE} strokeWidth={3.5} />
      </g>
    )}

    {pushingCart && (
      <g>
        <path d="M 34 32 L 92 22" stroke={OUTLINE} strokeWidth={24} strokeLinecap="round" />
        <path d="M 34 32 L 92 22" stroke={shirt} strokeWidth={14} strokeLinecap="round" />
        <circle cx={96} cy={22} r={13} fill="#EAB897" stroke={OUTLINE} strokeWidth={4} />
      </g>
    )}
  </g>
);

const RECIPE_TOSSES = [
  { x: 555, shirt: "#059669", tossFrame: 14, catchFrame: 26, arcPeakY: 685 },
  { x: 745, shirt: "#D97706", tossFrame: 30, catchFrame: 44, arcPeakY: 620 },
  { x: 935, shirt: "#DC2626", tossFrame: 48, catchFrame: 64, arcPeakY: 555 },
];

export const Scene06StreetCartCampaign: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1 (f0–f74): Government Official actively TOSSES an official recipe scroll to EACH vendor one-by-one!
  // Beat 2 (f74–f166): Government supplies gleaming Wooden Thai Street Carts to the Vendors who roll them out!
  // Beat 3 (f166–f232): Official raises Megaphone blasting "EAT FOR THE NATION!"
  const isCartPhase = frame >= 74;

  // Dynamic throwing arm angle for the Government Official: winds back (-42deg) then flicks forward (+18deg) per toss!
  let armRot = -12;
  let holdingNextScroll = false;
  if (!isCartPhase) {
    for (const t of RECIPE_TOSSES) {
      if (frame >= t.tossFrame - 6 && frame < t.tossFrame) {
        // Wind-up holding the scroll
        armRot = interpolate(frame, [t.tossFrame - 6, t.tossFrame], [-10, -48]);
        holdingNextScroll = true;
      } else if (frame >= t.tossFrame && frame <= t.tossFrame + 8) {
        // Snappy follow-through toss flick!
        armRot = interpolate(frame, [t.tossFrame, t.tossFrame + 4, t.tossFrame + 8], [-48, 18, -10]);
      }
    }
  }
  const deskScrollsRemaining = RECIPE_TOSSES.filter((t) => frame < t.tossFrame - 6).length;

  // Carts roll briskly from the Government Depot (left) out to the Bangkok street (right) pushed by vendors!
  const cartProgress = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: { damping: 14, stiffness: 115, mass: 1.0 },
  });
  const cartX = interpolate(cartProgress, [0, 1], [310, 745]);
  const wheelSpin = cartX * 0.9;

  // Megaphone callout pops in at f164
  const megaPop = spring({
    frame: Math.max(0, frame - 164),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.6 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#FEF3C7", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="pt6_sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="58%" stopColor={PADTHAI_PALETTE.cream} />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#pt6_sky)" />

        {/* Top Official Government Program Header */}
        <VintageBadge
          text={isCartPhase ? "GOVT SUPPLIED CARTS" : "GOVT RECIPE DISTRIBUTION"}
          x={540}
          y={345}
          scale={0.92}
          bg={PADTHAI_PALETTE.royalNavy}
          border={PADTHAI_PALETTE.gold}
          fontSize={42}
        />

        {/* Bangkok Street Roadway */}
        <rect x={0} y={1195} width={1080} height={725} fill={PADTHAI_PALETTE.wokCharcoal} stroke={OUTLINE} strokeWidth={8} />
        <rect x={0} y={1165} width={1080} height={36} fill="#9CA3AF" stroke={OUTLINE} strokeWidth={5} />

        {/* LEFT: 1939 THAI GOVERNMENT DISTRIBUTION BOOTH & OFFICIAL TOSSING RECIPES! */}
        <g transform="translate(215, 860)">
          {/* Official Flagpole + Waving Thai Flag */}
          <rect x={-138} y={-295} width={12} height={485} fill="#4B5563" stroke={OUTLINE} strokeWidth={4} />
          <ThaiFlag frame={frame} idPrefix="pt6_flag" x={-48} y={-235} scale={0.78} />

          {/* Government Official Standing Behind Desk */}
          <PrimeMinisterPhibun x={-10} y={-24} scale={0.76} silhouette={false} holdingBowl={false} />

          {/* Official's Animated Throwing Arm Winding Up & Tossing Each Recipe Scroll! */}
          <g transform={`translate(76, 48) rotate(${armRot})`}>
            <path d="M 0 0 L 122 4" stroke={OUTLINE} strokeWidth={32} strokeLinecap="round" />
            <path d="M 0 0 L 122 4" stroke="#FFFFFF" strokeWidth={20} strokeLinecap="round" />
            <circle cx={128} cy={4} r={16} fill="#EAB897" stroke={OUTLINE} strokeWidth={4.5} />
            {holdingNextScroll && <RecipeScrollProp x={144} y={-14} rot={16} scale={0.96} />}
          </g>

          {/* Wooden Government Distribution Desk */}
          <rect x={-172} y={135} width={344} height={185} rx={12} fill={PADTHAI_PALETTE.royalNavy} stroke={OUTLINE} strokeWidth={8} />
          <rect x={-186} y={118} width={372} height={32} rx={8} fill="#D97706" stroke={OUTLINE} strokeWidth={7} />
          {/* Stack of Official Recipe Scrolls on Desk (Shrinks as Official Tosses Each One!) */}
          {Array.from({ length: deskScrollsRemaining }).map((_, i) => (
            <g key={i} transform={`translate(${-95 + i * 50}, 102)`}>
              <rect x={-22} y={-14} width={44} height={26} rx={6} fill="#FFFDF5" stroke={OUTLINE} strokeWidth={4} />
              <circle cx={8} cy={0} r={6} fill={PADTHAI_PALETTE.crimson} />
            </g>
          ))}
          <text x={0} y={214} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={32} letterSpacing="1.5">
            GOVT DESK
          </text>
          <text x={0} y={258} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={800} fontSize={24} letterSpacing="1">
            ★ 1939 ★
          </text>
        </g>

        {/* BEAT 1: THAI STREET VENDORS CATCHING INDIVIDUAL TOSSED RECIPE SCROLLS! */}
        {!isCartPhase && (
          <g>
            {RECIPE_TOSSES.map((v, idx) => {
              const vp = spring({
                frame: Math.max(0, frame - idx * 3),
                fps,
                config: { damping: 13, stiffness: 195, mass: 0.65 },
              });
              const vx = interpolate(vp, [0, 1], [1140, v.x]);
              const isFlying = frame >= v.tossFrame && frame < v.catchFrame;
              const hasCaught = frame >= v.catchFrame;
              const catchBounce = hasCaught
                ? -Math.sin(Math.min(frame - v.catchFrame, 10) * 0.62) * 14
                : 0;

              // Parabolic trajectory from Official's hand (390, 880) -> Vendor's hands (v.x, 1068)!
              const flyP = interpolate(frame, [v.tossFrame, v.catchFrame], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const scrollX = interpolate(flyP, [0, 1], [395, v.x]);
              // Quadratic Bezier arc height for crisp natural toss!
              const oneMinus = 1 - flyP;
              const startY = 865;
              const endY = 1065;
              const ctrlY = v.arcPeakY * 2 - 0.5 * (startY + endY);
              const scrollY = oneMinus * oneMinus * startY + 2 * oneMinus * flyP * ctrlY + flyP * flyP * endY;
              const scrollRot = interpolate(flyP, [0, 1], [-18, 345]);

              return (
                <React.Fragment key={idx}>
                  <StreetVendorCharacter
                    x={vx}
                    y={1020}
                    shirt={v.shirt}
                    holdingRecipe={hasCaught}
                    reachingForCatch={isFlying}
                    catchBounce={catchBounce}
                    scale={1.06}
                  />

                  {/* Flying Tossed Recipe Scroll with True Sampled Parabolic Motion Trail! */}
                  {isFlying && (
                    <g>
                      <path
                        d={Array.from({ length: 10 })
                          .map((_, ti) => {
                            const tp = (ti / 9) * flyP;
                            const om = 1 - tp;
                            const tx = interpolate(tp, [0, 1], [395, v.x]);
                            const ty = om * om * startY + 2 * om * tp * ctrlY + tp * tp * endY;
                            return `${ti === 0 ? "M" : "L"} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
                          })
                          .join(" ")}
                        fill="none"
                        stroke={PADTHAI_PALETTE.gold}
                        strokeWidth={6}
                        strokeDasharray="16 14"
                        strokeLinecap="round"
                        opacity={0.78}
                      />
                      <RecipeScrollProp x={scrollX} y={scrollY} rot={scrollRot} scale={1.04} />
                    </g>
                  )}

                  {/* Joyful Spark Pop Right When Vendor Catches Their Scroll! */}
                  {hasCaught && frame <= v.catchFrame + 10 && (
                    <g opacity={interpolate(frame, [v.catchFrame, v.catchFrame + 10], [0.95, 0])}>
                      {[0, 1, 2, 3, 4].map((sp) => {
                        const ang = -Math.PI + (sp * Math.PI) / 4;
                        const dist = 34 + (frame - v.catchFrame) * 6;
                        return (
                          <circle
                            key={sp}
                            cx={v.x + Math.cos(ang) * dist}
                            cy={1045 + Math.sin(ang) * dist}
                            r={7}
                            fill={PADTHAI_PALETTE.gold}
                            stroke={OUTLINE}
                            strokeWidth={2.5}
                          />
                        );
                      })}
                    </g>
                  )}
                </React.Fragment>
              );
            })}
          </g>
        )}

        {/* BEAT 2: GOVERNMENT SUPPLIES WOODEN THAI STREET CARTS TO VENDORS WHO ROLL THEM OUT! */}
        {isCartPhase && (
          <g>
            {/* Happy Street Vendor Pushing Their Newly Supplied Government Cart! */}
            <StreetVendorCharacter x={cartX - 242} y={1020} shirt="#059669" pushingCart={true} scale={1.05} />

            {/* Gleaming Wooden Thai Street-Food Noodle Cart Supplied by Government */}
            <g transform={`translate(${cartX}, 955)`}>
              {/* Wooden Canopy Poles */}
              <rect x={-168} y={-155} width={16} height={185} fill="#78350F" stroke={OUTLINE} strokeWidth={5} />
              <rect x={152} y={-155} width={16} height={185} fill="#78350F" stroke={OUTLINE} strokeWidth={5} />

              {/* Thai Tricolor Striped Street-Cart Awning */}
              {Array.from({ length: 6 }).map((_, si) => (
                <path
                  key={si}
                  d={`M ${-192 + si * 64} -190 L ${-128 + si * 64} -190 L ${-128 + si * 64} -128 A 32 18 0 0 1 ${-192 + si * 64} -128 Z`}
                  fill={si % 3 === 0 ? PADTHAI_PALETTE.crimson : si % 3 === 1 ? "#FFFFFF" : PADTHAI_PALETTE.royalNavy}
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              ))}

              {/* Glass Noodle Display Box & Steaming Wok */}
              <rect x={-142} y={-95} width={126} height={115} rx={8} fill="#E0F2FE" stroke={OUTLINE} strokeWidth={5} opacity={0.9} />
              <ellipse cx={-80} cy={-16} rx={42} ry={22} fill="#F59E0B" stroke={OUTLINE} strokeWidth={4} />
              <path d="M 18 -14 C 24 22, 128 22, 134 -14 Z" fill="#1F2937" stroke={OUTLINE} strokeWidth={6} />
              <SteamCurls frame={frame} cx={76} baseY={-25} spread={28} rise={95} opacityMult={0.8} />

              {/* Wooden Cart Body Stamped "GOVT ISSUE • PAD THAI" */}
              <rect x={-182} y={16} width={364} height={148} rx={12} fill="#B45309" stroke={OUTLINE} strokeWidth={7} />
              <line x1={-176} y1={66} x2={176} y2={66} stroke="#78350F" strokeWidth={6} />
              <line x1={-176} y1={116} x2={176} y2={116} stroke="#78350F" strokeWidth={6} />
              <rect x={-166} y={70} width={332} height={44} rx={8} fill={PADTHAI_PALETTE.royalNavy} stroke={OUTLINE} strokeWidth={4} />
              <text x={0} y={99} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={20} letterSpacing="1.2">
                GOVT ISSUE • PAD THAI
              </text>
              {/* Cart Push Handle Held by Vendor */}
              <path d="M -182 32 L -238 18" stroke="#78350F" strokeWidth={14} strokeLinecap="round" />

              {/* Spinning Wooden Spoked Wheels */}
              {[-112, 112].map((wx, wi) => (
                <g key={wi} transform={`translate(${wx}, 182) rotate(${wheelSpin})`}>
                  <circle cx={0} cy={0} r={58} fill="none" stroke="#78350F" strokeWidth={16} />
                  <circle cx={0} cy={0} r={58} fill="none" stroke={OUTLINE} strokeWidth={6} />
                  {[0, 45, 90, 135].map((deg) => (
                    <line key={deg} x1={-52} y1={0} x2={52} y2={0} stroke="#78350F" strokeWidth={8} transform={`rotate(${deg})`} />
                  ))}
                  <circle cx={0} cy={0} r={15} fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={5} />
                </g>
              ))}
            </g>
          </g>
        )}

        {/* BEAT 3: RETRO MEGAPHONE BLASTING SOUND WAVES & "EAT FOR THE NATION!" */}
        {frame >= 164 && (
          <g transform={`translate(540, 565) scale(${interpolate(megaPop, [0, 1], [0.35, 0.96])})`}>
            <rect x={-210} y={-90} width={650} height={180} rx={30} fill={PADTHAI_PALETTE.crimson} stroke={PADTHAI_PALETTE.gold} strokeWidth={9} />
            {[0, 1, 2].map((w) => {
              const p = (frame * 0.12 + w * 0.33) % 1;
              return (
                <path
                  key={w}
                  d={`M ${-225 + p * 45} ${-38 - p * 22} Q ${-200 + p * 45} 0, ${-225 + p * 45} ${38 + p * 22}`}
                  fill="none"
                  stroke={PADTHAI_PALETTE.gold}
                  strokeWidth={7}
                  strokeLinecap="round"
                  opacity={1 - p}
                />
              );
            })}
            <g transform="translate(-330, 0) rotate(-10)">
              <polygon points="-75,-24 85,-74 85,74 -75,24" fill={PADTHAI_PALETTE.cream} stroke={OUTLINE} strokeWidth={8} strokeLinejoin="round" />
              <ellipse cx={85} cy={0} rx={20} ry={74} fill={PADTHAI_PALETTE.royalNavy} stroke={OUTLINE} strokeWidth={7} />
              <rect x={-55} y={18} width={28} height={68} rx={10} fill="#374151" stroke={OUTLINE} strokeWidth={6} />
              <rect x={-94} y={-20} width={26} height={40} rx={8} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={6} />
            </g>
            <text x={115} y={-10} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={54} letterSpacing="2">
              EAT FOR
            </text>
            <text x={115} y={56} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={56} letterSpacing="2">
              THE NATION!
            </text>
          </g>
        )}

        <LowerSubtitleBand id="pt6_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (1338–1586): BRAND NEW UNIQUE DESIGN!
// Illustrated Equality: KWAY TEOW PHAT THAI  =  "THAI-STYLE STIR-FRIED NOODLES"
// + Authentic Bustling Bangkok Night-Market Street-Food Sensation (NO Philly layout!)
// ============================================================================

export const Scene07KwayTeowSensation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftCardPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.65 },
  });
  const equalsPop = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.55 },
  });
  const rightCardPop = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.65 },
  });
  const breakdownPop = spring({
    frame: Math.max(0, frame - 78),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.7 },
  });
  const marketPop = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 13, stiffness: 160, mass: 0.8 },
  });

  const equalsPulse = 1 + Math.sin(frame * 0.24) * 0.06;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F172A", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="pt7_nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#090D16" />
            <stop offset="48%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <radialGradient id="pt7_marketGlow" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#B91C1C" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#pt7_nightSky)" />
        <ellipse cx={540} cy={1040} rx={560} ry={420} fill="url(#pt7_marketGlow)" />

        {/* FESTIVE BANGKOK NIGHT-MARKET STRING LIGHTS ARCHING ACROSS TOP */}
        <path d="M -20 230 Q 540 315, 1100 230" fill="none" stroke="#475569" strokeWidth={5} />
        {Array.from({ length: 11 }).map((_, i) => {
          const t = i / 10;
          const lx = 40 + t * 1000;
          const ly = 238 + Math.sin(t * Math.PI) * 38;
          const warm = (i + Math.floor(frame / 6)) % 2 === 0;
          return (
            <g key={i} transform={`translate(${lx}, ${ly})`}>
              <circle cx={0} cy={12} r={22} fill={warm ? "#FDE047" : "#FB923C"} opacity={0.25} />
              <circle cx={0} cy={12} r={10} fill={warm ? "#FEF9C3" : "#F59E0B"} stroke={OUTLINE} strokeWidth={3} />
            </g>
          );
        })}

        {/* ============================================================ */}
        {/* ILLUSTRATED EQUALITY EQUATION: KWAY TEOW PHAT THAI  ===  THAI-STYLE STIR-FRIED NOODLES */}
        {/* ============================================================ */}
        <g transform="translate(540, 480)">
          {/* LEFT CARD: KWAY TEOW PHAT THAI (with authentic Thai script above!) */}
          <g transform={`translate(-265, 0) scale(${interpolate(leftCardPop, [0, 1], [0.4, 1])})`}>
            <rect x={-215} y={-112} width={430} height={224} rx={26} fill={PADTHAI_PALETTE.crimson} stroke={PADTHAI_PALETTE.gold} strokeWidth={8} />
            <rect x={-198} y={-95} width={396} height={190} rx={18} fill="#7F1D1D" stroke={PADTHAI_PALETTE.cream} strokeWidth={3.5} opacity={0.9} />
            <text x={0} y={-44} textAnchor="middle" fill={PADTHAI_PALETTE.cream} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={800} fontSize={28} opacity={0.9}>
              ก๋วยเตี๋ยวผัดไทย
            </text>
            <text x={0} y={14} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={44} letterSpacing="1.5">
              KWAY TEOW
            </text>
            <text x={0} y={66} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={48} letterSpacing="2">
              PHAT THAI
            </text>
          </g>

          {/* RIGHT CARD: "THAI-STYLE STIR-FRIED NOODLES" */}
          {frame >= 56 && (
            <g transform={`translate(265, 0) scale(${interpolate(rightCardPop, [0, 1], [0.4, 1])})`}>
              <rect x={-215} y={-112} width={430} height={224} rx={26} fill={PADTHAI_PALETTE.royalNavy} stroke={PADTHAI_PALETTE.gold} strokeWidth={8} />
              <rect x={-198} y={-95} width={396} height={190} rx={18} fill="#172554" stroke={PADTHAI_PALETTE.cream} strokeWidth={3.5} opacity={0.92} />
              <text x={0} y={-36} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={40} letterSpacing="1">
                THAI-STYLE
              </text>
              <text x={0} y={18} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={42} letterSpacing="1">
                STIR-FRIED
              </text>
              <text x={0} y={70} textAnchor="middle" fill="#BEF264" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={44} letterSpacing="1.5">
                NOODLES
              </text>
            </g>
          )}

          {/* GIANT PULSING GOLDEN EQUALS SIGN ("=") RIGHT AT THE CENTER LINKING BOTH CARDS! */}
          {frame >= 46 && (
            <g transform={`translate(0, 0) scale(${interpolate(equalsPop, [0, 1], [2.4, 1]) * equalsPulse})`}>
              <circle cx={0} cy={0} r={68} fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={9} />
              <rect x={-36} y={-22} width={72} height={16} rx={7} fill={OUTLINE} />
              <rect x={-36} y={6} width={72} height={16} rx={7} fill={OUTLINE} />
            </g>
          )}
        </g>

        {/* 3 COLOR-CODED WORD-BY-WORD EQUALITY CHIPS REINFORCING THE EXACT TRANSLATION! */}
        {frame >= 78 && (
          <g transform={`translate(540, 668) scale(${interpolate(breakdownPop, [0, 1], [0.75, 1])})`} opacity={Math.min(1, breakdownPop * 1.5)}>
            {[
              { x: -320, th: "KWAY TEOW", en: "= NOODLES", bg: "#15803D" },
              { x: 0, th: "PHAT", en: "= STIR-FRIED", bg: "#D97706" },
              { x: 320, th: "THAI", en: "= THAI-STYLE", bg: PADTHAI_PALETTE.crimson },
            ].map((chip, i) => (
              <g key={i} transform={`translate(${chip.x}, 0)`}>
                <rect x={-148} y={-44} width={296} height={88} rx={18} fill={chip.bg} stroke={PADTHAI_PALETTE.cream} strokeWidth={5} />
                <text x={0} y={-6} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={26}>
                  {chip.th}
                </text>
                <text x={0} y={28} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={26}>
                  {chip.en}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* ============================================================ */}
        {/* BOTTOM HALF: AUTHENTIC BANGKOK NIGHT-MARKET STREET-FOOD SENSATION! */}
        {/* ============================================================ */}
        {frame >= 120 && (
          <g transform={`translate(0, ${interpolate(marketPop, [0, 1], [340, 0])})`} opacity={Math.min(1, marketPop * 1.4)}>
            {/* Warm Night-Market Pavement */}
            <rect x={0} y={1180} width={1080} height={740} fill="#1E293B" stroke={OUTLINE} strokeWidth={7} />

            {/* LEFT: Live Wok-Tossing Bangkok Street Vendor with Fiery Wok-Hei Flames! */}
            <g transform="translate(220, 995)">
              {/* Vendor behind steaming wok cart */}
              <circle cx={0} cy={-85} r={42} fill="#EAB897" stroke={OUTLINE} strokeWidth={6} />
              <path d="M -46 -98 Q 0 -142, 46 -98 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={5} />
              <circle cx={-12} cy={-88} r={5} fill={OUTLINE} />
              <circle cx={14} cy={-88} r={5} fill={OUTLINE} />
              <path d="M -12 -68 Q 2 -54, 16 -68" fill="none" stroke={OUTLINE} strokeWidth={4.5} strokeLinecap="round" />
              <path d="M -52 -36 L 52 -36 L 62 72 L -62 72 Z" fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={6} />

              {/* Flaming Wok & Dancing Wok-Hei Burst */}
              <WokFlame frame={frame} cx={52} baseY={68} width={120} scale={0.48} />
              <path d="M -14 38 C -4 88, 108 88, 118 38 Z" fill="#1F2937" stroke={OUTLINE} strokeWidth={6} />
              <SteamCurls frame={frame} cx={52} baseY={10} spread={36} rise={115} opacityMult={0.85} />

              {/* Compact Night-Market Cart Base */}
              <rect x={-145} y={72} width={290} height={116} rx={12} fill="#92400E" stroke={OUTLINE} strokeWidth={7} />
              <ThaiFlag frame={frame} idPrefix="pt7_cartFlag" x={-48} y={130} scale={0.54} />
            </g>

            {/* RIGHT: Lively Bangkok Locals Seated at Iconic Street-Food Table & Stools Slurping Pad Thai! */}
            <g transform="translate(725, 1030)">
              {/* Iconic Street-Food Stainless Table */}
              <rect x={-230} y={52} width={460} height={24} rx={8} fill="#CBD5E1" stroke={OUTLINE} strokeWidth={6} />
              <line x1={-185} y1={76} x2={-185} y2={155} stroke="#94A3B8" strokeWidth={12} />
              <line x1={185} y1={76} x2={185} y2={155} stroke="#94A3B8" strokeWidth={12} />

              {/* 3 Distinct, Happy Bangkok Diners Enjoying Steaming Bowls with Chopsticks! */}
              {[
                { x: -145, shirt: "#2563EB", hair: "#111827", bun: true },
                { x: 0, shirt: "#059669", hair: "#292524", bun: false },
                { x: 145, shirt: "#E11D48", hair: "#1F2937", bun: true },
              ].map((diner, idx) => {
                const slurpBob = Math.sin(frame * 0.28 + idx * 1.8) * 5;
                const floatP = ((frame + idx * 16) % 44) / 44;
                return (
                  <g key={idx}>
                    {/* Floating Hearts / Stars */}
                    <g
                      transform={`translate(${diner.x}, ${-125 - floatP * 75})`}
                      opacity={interpolate(floatP, [0, 0.25, 0.8, 1], [0, 1, 0.9, 0])}
                    >
                      {idx === 1 ? (
                        <polygon points="0,-20 6,-6 20,-6 8,3 12,18 0,9 -12,18 -8,3 -20,-6 -6,-6" fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={3} />
                      ) : (
                        <path d="M 0 14 C -20 -4, -20 -20, -8 -20 C -2 -20, 0 -14, 0 -10 C 0 -14, 2 -20, 8 -20 C 20 -20, 20 -4, 0 14 Z" fill="#F43F5E" stroke={OUTLINE} strokeWidth={3} />
                      )}
                    </g>

                    {/* Diner Body & Happy Slurping Face */}
                    <g transform={`translate(${diner.x}, ${slurpBob})`}>
                      {diner.bun && <circle cx={0} cy={-114} r={18} fill={diner.hair} stroke={OUTLINE} strokeWidth={4} />}
                      <path d="M -48 -18 L 48 -18 L 56 54 L -56 54 Z" fill={diner.shirt} stroke={OUTLINE} strokeWidth={6} />
                      <circle cx={0} cy={-64} r={36} fill="#EAB897" stroke={OUTLINE} strokeWidth={6} />
                      <path d="M -36 -70 C -34 -108, 34 -108, 36 -70 C 16 -82, -16 -82, -36 -70 Z" fill={diner.hair} stroke={OUTLINE} strokeWidth={4} />
                      <path d="M -18 -64 Q -12 -72, -6 -64 M 6 -64 Q 12 -72, 18 -64" fill="none" stroke={OUTLINE} strokeWidth={4} strokeLinecap="round" />
                      <circle cx={0} cy={-48} r={7} fill="#991B1B" stroke={OUTLINE} strokeWidth={3} />
                      {/* Chopsticks lifting golden noodles from table bowl */}
                      <line x1={18} y1={-46} x2={52} y2={-62} stroke="#D97706" strokeWidth={5} strokeLinecap="round" />
                      <line x1={18} y1={-40} x2={52} y2={-52} stroke="#B45309" strokeWidth={5} strokeLinecap="round" />
                      <path d="M 10 -42 C 14 -16, 4 6, 12 24" fill="none" stroke="#F59E0B" strokeWidth={6} strokeLinecap="round" />
                    </g>

                    {/* Steaming Pad Thai Bowl on Table */}
                    <g transform={`translate(${diner.x}, 40)`}>
                      <ellipse cx={0} cy={-6} rx={42} ry={14} fill="#EA580C" stroke={OUTLINE} strokeWidth={4} />
                      <path d="M -46 -4 C -42 20, -20 26, 0 26 C 20 26, 42 20, 46 -4 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={4.5} />
                    </g>
                  </g>
                );
              })}
            </g>
          </g>
        )}

        <LowerSubtitleBand id="pt7_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (1586–1662): 1000% SEAMLESS LOOP OUTRO
// Authentic Pad Thai on Thai Flag Tricolor Backdrop — Chopsticks lift glossy
// sen lek noodles, then glide away so final frame matches Frame 0 PIXEL-FOR-PIXEL!
// ============================================================================

export const Scene08SeamlessLoopOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalDur = SCENES.s08.duration; // 76 frames -> ends exactly matching Frame 0!

  const liftPop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 175, mass: 0.7 },
  });
  // Finishes morphing cleanly 10 full frames BEFORE the cut so the loop into Frame 0 is butter-smooth!
  const loopBack = interpolate(frame, [38, totalDur - 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Settles into EXACT Frame 0 coordinates: x=540, y=960, scale=1.08!
  const plateScale = interpolate(loopBack, [0, 1], [1.26, 1.08]);
  const plateY = interpolate(loopBack, [0, 1], [1025, 960]);

  const chopstickLiftY =
    interpolate(liftPop, [0, 1], [85, -135]) -
    interpolate(loopBack, [0, 1], [0, 660]);
  const chopstickOpacity = interpolate(loopBack, [0.42, 0.88], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PADTHAI_PALETTE.royalNavy, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* EXACT SAME THAI FLAG COLORS BACKDROP AS SCENE 01 FOR 100% SEAMLESS LOOP! */}
        <ThaiFlagBackdrop idPrefix="pt8_bg" />

        {/* Steam Curls Phase-Locked to Scene 01 Frame 0 (frame - totalDur -> 0 at cut!) */}
        <SteamCurls frame={frame - totalDur} cx={540} baseY={805} spread={145} rise={260} opacityMult={0.85} />
        <PadThaiPlate idPrefix="pt8_hero" x={540} y={plateY} scale={plateScale} />

        {/* BAMBOO CHOPSTICKS LIFTING GLOSSY TAMARIND SEN LEK NOODLES, SHRIMP & PEANUTS */}
        {chopstickOpacity > 0.01 && (
          <g transform={`translate(540, ${820 + chopstickLiftY})`} opacity={chopstickOpacity}>
            {/* Fine Dangling Glossy Sen Lek Flat Rice Noodle Ribbons */}
            {[
              "M -64 24 C -74 96, -46 164, -56 220",
              "M -38 22 C -28 102, -48 168, -32 236",
              "M -12 20 C -2 98, -18 168, -4 244",
              "M 16 20 C 28 96, 8 166, 22 238",
              "M 42 22 C 58 98, 36 162, 48 224",
              "M 62 26 C 76 92, 54 152, 66 205",
            ].map((d, i) => (
              <React.Fragment key={i}>
                <path d={d} fill="none" stroke={OUTLINE} strokeWidth={16} strokeLinecap="round" />
                <path d={d} fill="none" stroke={i % 2 === 0 ? "#EA580C" : "#F59E0B"} strokeWidth={9.5} strokeLinecap="round" />
                <path d={d} fill="none" stroke="#FEF3C7" strokeWidth={2.4} strokeLinecap="round" opacity={0.55} />
              </React.Fragment>
            ))}

            {/* Tangled Noodle Bite Clamped Between Chopsticks */}
            <ellipse cx={0} cy={14} rx={88} ry={44} fill="#C2410C" stroke={OUTLINE} strokeWidth={6} />
            <path d="M -64 4 Q 0 -32, 64 6 M -52 20 Q 0 -8, 52 22 M -40 -10 Q 0 -36, 42 -6" fill="none" stroke="#F59E0B" strokeWidth={9} strokeLinecap="round" />
            {/* Grilled Prawn, Green Chives & Crushed Peanuts Clinging to the Bite */}
            <path d="M -26 2 C -34 -24, 6 -36, 26 -18 C 36 -8, 28 16, 10 14 Z" fill="#FB7185" stroke={OUTLINE} strokeWidth={4.5} />
            <rect x={-52} y={8} width={28} height={7} rx={3.5} fill="#65A30D" stroke={OUTLINE} strokeWidth={2.5} transform="rotate(-22, -38, 11)" />
            <rect x={26} y={14} width={28} height={7} rx={3.5} fill="#65A30D" stroke={OUTLINE} strokeWidth={2.5} transform="rotate(20, 40, 17)" />
            {[-40, -14, 22, 44].map((px, i) => (
              <circle key={i} cx={px} cy={22 + (i % 2) * 14} r={6} fill="#FDE68A" stroke={OUTLINE} strokeWidth={2.5} />
            ))}

            {/* Twin Tapered Bamboo Chopsticks */}
            <g>
              <polygon points="-92,-16 475,-215 490,-182 -86,8" fill="#D97706" stroke={OUTLINE} strokeWidth={7} strokeLinejoin="round" />
              <polygon points="-86,28 500,-128 512,-96 -80,50" fill="#B45309" stroke={OUTLINE} strokeWidth={7} strokeLinejoin="round" />
            </g>
          </g>
        )}

        <LowerSubtitleBand id="pt8_sub" />
      </svg>
    </AbsoluteFill>
  );
};
