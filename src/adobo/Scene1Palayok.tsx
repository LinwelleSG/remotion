import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const OUTLINE = "#23140c";

const PORK_CHUNKS = [
  { x: -138, y: -22, w: 132, h: 72, rot: -16, phase: 0.3 },
  { x: 18, y: -52, w: 148, h: 78, rot: 12, phase: 1.5 },
  { x: 145, y: -12, w: 124, h: 68, rot: 22, phase: 2.7 },
  { x: -48, y: 34, w: 136, h: 70, rot: -8, phase: 3.9 },
];

const GARLIC_CLOVES = [
  { cx: -195, cy: 26, rx: 28, ry: 20, rot: -24, phase: 0.7 },
  { cx: 68, cy: 48, rx: 26, ry: 19, rot: 18, phase: 1.9 },
  { cx: -12, cy: -96, rx: 25, ry: 18, rot: -10, phase: 3.1 },
  { cx: 185, cy: -68, rx: 24, ry: 17, rot: 28, phase: 4.3 },
];

const FLAMES = [
  { x: 350, y: 1235, scale: 0.9, speed: 0.42, phase: 0.2 },
  { x: 455, y: 1245, scale: 1.15, speed: 0.37, phase: 1.4 },
  { x: 540, y: 1230, scale: 1.25, speed: 0.45, phase: 2.6 },
  { x: 635, y: 1245, scale: 1.1, speed: 0.39, phase: 3.8 },
  { x: 730, y: 1235, scale: 0.88, speed: 0.44, phase: 5.0 },
];

const STEAM_CURLS = [
  { x: 380, baseY: 810, speed: 0.95, drift: 26, start: 0, flip: 1 },
  { x: 540, baseY: 775, speed: 0.82, drift: -30, start: 22, flip: -1 },
  { x: 695, baseY: 815, speed: 1.05, drift: 24, start: 45, flip: 1 },
];

const BAMBOO_POSTS = [80, 235, 845, 1000];

export const Scene1Palayok: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle camera push-in (0:00 to 0:03 = 90 frames at 30fps)
  const zoom = interpolate(frame, [0, 90], [1, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const brothRipple = Math.sin(frame * 0.32);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#382112",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 48%",
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            {/* Warm hand-painted nipa hut wall */}
            <linearGradient id="hutWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#694224" />
              <stop offset="55%" stopColor="#4c2e17" />
              <stop offset="100%" stopColor="#2c190c" />
            </linearGradient>

            {/* Warm anime-style hearth light */}
            <radialGradient id="hearthGlow" cx="50%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#ffd269" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#e87a24" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2c190c" stopOpacity="0" />
            </radialGradient>

            {/* Cel-shaded clay pot */}
            <linearGradient id="clayPotGrad" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#c45c31" />
              <stop offset="55%" stopColor="#9c421e" />
              <stop offset="100%" stopColor="#6b2910" />
            </linearGradient>

            {/* Clear, slightly yellowish vinegar broth */}
            <radialGradient id="vinegarBroth" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#fff6b8" stopOpacity="0.68" />
              <stop offset="70%" stopColor="#f3df76" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#cbb246" stopOpacity="0.62" />
            </radialGradient>

            {/* Pale boiled pork belly */}
            <linearGradient id="boiledPork" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7e6d2" />
              <stop offset="58%" stopColor="#e6cbb0" />
              <stop offset="100%" stopColor="#c9a889" />
            </linearGradient>
          </defs>

          {/* Rustic bamboo nipa hut kitchen background */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#hutWall)" />

          {/* Woven nipa / bamboo wall slats */}
          {Array.from({ length: 14 }).map((_, idx) => {
            const y = 70 + idx * 78;
            return (
              <g key={idx}>
                <rect
                  x={0}
                  y={y}
                  width={1080}
                  height={44}
                  fill={idx % 2 === 0 ? "#5a381d" : "#4f3018"}
                  stroke={OUTLINE}
                  strokeWidth={3}
                />
                <line
                  x1={0}
                  y1={y + 14}
                  x2={1080}
                  y2={y + 14}
                  stroke="#7b502c"
                  strokeWidth={2}
                  opacity={0.45}
                />
              </g>
            );
          })}

          {/* Vertical bamboo posts */}
          {BAMBOO_POSTS.map((px, i) => (
            <g key={i}>
              <rect
                x={px - 28}
                y={0}
                width={56}
                height={1380}
                fill="#8c6239"
                stroke={OUTLINE}
                strokeWidth={5}
              />
              {/* Cel highlight strip */}
              <rect
                x={px - 18}
                y={0}
                width={12}
                height={1380}
                fill="#ab7b4b"
                opacity={0.65}
              />
              {/* Bamboo node ring */}
              <rect
                x={px - 32}
                y={480 + i * 70}
                width={64}
                height={16}
                rx={5}
                fill="#694625"
                stroke={OUTLINE}
                strokeWidth={4}
              />
            </g>
          ))}

          {/* Warm hearth glow */}
          <ellipse cx={540} cy={1030} rx={520} ry={440} fill="url(#hearthGlow)" />

          {/* Crackling wood fire logs */}
          <g>
            {/* Back/left log */}
            <g transform="translate(540, 1265) rotate(-14)">
              <rect
                x={-250}
                y={-28}
                width={500}
                height={56}
                rx={26}
                fill="#5e3319"
                stroke={OUTLINE}
                strokeWidth={6}
              />
              <rect
                x={-230}
                y={-20}
                width={450}
                height={14}
                rx={7}
                fill="#7d4726"
              />
            </g>

            {/* Right log */}
            <g transform="translate(540, 1272) rotate(13)">
              <rect
                x={-240}
                y={-26}
                width={480}
                height={52}
                rx={24}
                fill="#4d2812"
                stroke={OUTLINE}
                strokeWidth={6}
              />
              <rect
                x={-215}
                y={-18}
                width={420}
                height={12}
                rx={6}
                fill="#6e3d20"
              />
            </g>
          </g>

          {/* Stylized cel-shaded flames */}
          <g>
            {FLAMES.map((fl, i) => {
              const flicker = 1 + Math.sin(frame * fl.speed + fl.phase) * 0.14;
              const sway = Math.cos(frame * (fl.speed * 0.8) + fl.phase) * 8;
              return (
                <g
                  key={i}
                  transform={`translate(${fl.x + sway}, ${fl.y}) scale(${fl.scale * flicker})`}
                >
                  {/* Outer orange flame */}
                  <path
                    d="M 0 -105 C 34 -62, 54 -22, 42 18 C 32 46, -32 46, -42 18 C -54 -22, -34 -62, 0 -105 Z"
                    fill="#ff7b1c"
                    stroke={OUTLINE}
                    strokeWidth={5}
                    strokeLinejoin="round"
                  />
                  {/* Inner bright yellow flame */}
                  <path
                    d="M 0 -64 C 18 -36, 28 -10, 20 16 C 14 32, -14 32, -20 16 C -28 -10, -18 -36, 0 -64 Z"
                    fill="#ffe05d"
                  />
                </g>
              );
            })}
          </g>

          {/* Overhead three-quarter traditional earthen clay pot (palayok) */}
          <g>
            {/* Clay pot body */}
            <path
              d="M 215 865 C 165 1045, 235 1235, 540 1255 C 845 1235, 915 1045, 865 865 Z"
              fill="url(#clayPotGrad)"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Cel shadow band on lower pot */}
            <path
              d="M 212 1035 C 245 1175, 365 1244, 540 1255 C 715 1244, 835 1175, 868 1035 C 795 1145, 680 1195, 540 1195 C 400 1195, 285 1145, 212 1035 Z"
              fill="#5c210b"
              opacity={0.55}
            />

            {/* Clay pot rim (three-quarter overhead) */}
            <ellipse
              cx={540}
              cy={865}
              rx={345}
              ry={128}
              fill="#b55229"
              stroke={OUTLINE}
              strokeWidth={7}
            />

            {/* Rim top highlight */}
            <path
              d="M 225 835 A 330 115 0 0 1 855 835"
              fill="none"
              stroke="#df7848"
              strokeWidth={10}
              strokeLinecap="round"
            />

            {/* Inner pot interior */}
            <ellipse
              cx={540}
              cy={872}
              rx={302}
              ry={104}
              fill="#6e3819"
              stroke={OUTLINE}
              strokeWidth={5}
            />

            {/* Pale boiled pork belly chunks & whole peeled garlic cloves */}
            <g transform="translate(540, 876)">
              {PORK_CHUNKS.map((chunk, i) => {
                const bob = Math.sin(frame * 0.24 + chunk.phase) * 3.5;
                const tilt = chunk.rot + Math.cos(frame * 0.18 + chunk.phase) * 2;
                return (
                  <g
                    key={i}
                    transform={`translate(${chunk.x}, ${chunk.y + bob}) rotate(${tilt})`}
                  >
                    <rect
                      x={-chunk.w / 2}
                      y={-chunk.h / 2}
                      width={chunk.w}
                      height={chunk.h}
                      rx={20}
                      fill="url(#boiledPork)"
                      stroke={OUTLINE}
                      strokeWidth={5}
                    />
                    {/* Pale fat layer cel highlight */}
                    <rect
                      x={-chunk.w / 2 + 8}
                      y={-chunk.h / 2 + 7}
                      width={chunk.w - 16}
                      height={15}
                      rx={7}
                      fill="#fffaf2"
                    />
                  </g>
                );
              })}

              {GARLIC_CLOVES.map((g, i) => {
                const bob = Math.cos(frame * 0.26 + g.phase) * 3;
                return (
                  <g
                    key={i}
                    transform={`translate(${g.cx}, ${g.cy + bob}) rotate(${g.rot})`}
                  >
                    <ellipse
                      cx={0}
                      cy={0}
                      rx={g.rx}
                      ry={g.ry}
                      fill="#fff6df"
                      stroke={OUTLINE}
                      strokeWidth={4.5}
                    />
                    <ellipse
                      cx={-5}
                      cy={-4}
                      rx={g.rx * 0.42}
                      ry={g.ry * 0.32}
                      fill="#ffffff"
                    />
                  </g>
                );
              })}
            </g>

            {/* Clear, slightly yellowish vinegar broth surface */}
            <ellipse
              cx={540}
              cy={878}
              rx={296 + brothRipple * 2}
              ry={100 + brothRipple * 1.2}
              fill="url(#vinegarBroth)"
              stroke="#fff4a3"
              strokeOpacity={0.45}
              strokeWidth={3}
            />
          </g>

          <g transform="translate(540, 1090) rotate(-8)">
            <path
              d="M -76 -76 L 76 76 M 76 -76 L -76 76"
              fill="none"
              stroke="#fff6df"
              strokeWidth={30}
              strokeLinecap="round"
            />
            <path
              d="M -76 -76 L 76 76 M 76 -76 L -76 76"
              fill="none"
              stroke="#b51d22"
              strokeWidth={17}
              strokeLinecap="round"
            />
          </g>

          {/* Stylized 2D white steam curls */}
          <g>
            {STEAM_CURLS.map((curl, i) => {
              const localFrame = (frame + curl.start) % 90;
              const progress = localFrame / 90;
              const y = curl.baseY - progress * 440;
              const x =
                curl.x + Math.sin(progress * Math.PI * 2 + i) * curl.drift;
              const opacity = interpolate(
                progress,
                [0, 0.15, 0.82, 1],
                [0, 0.92, 0.85, 0]
              );
              const scale = (0.75 + progress * 0.35) * curl.flip;

              return (
                <g
                  key={i}
                  transform={`translate(${x}, ${y}) scale(${scale}, ${0.75 + progress * 0.35})`}
                  opacity={opacity}
                >
                  <path
                    d="M 0 65 C -38 35, -36 -10, 4 -34 C 34 -52, 26 -96, -8 -108 C -26 -114, -22 -136, -2 -138 C 44 -142, 64 -82, 22 -42 C -6 -16, -8 24, 22 52 Z"
                    fill="#fffdf7"
                    stroke={OUTLINE}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </g>

          {/* Clean, uncluttered dark-warm lower band for subtitles */}
          <rect
            x={0}
            y={1490}
            width={1080}
            height={430}
            fill="#241309"
            opacity={0.72}
          />
        </svg>
      </div>
      <div
        style={{
          position: "absolute",
          top: 210,
          right: 90,
          width: 270,
          height: 190,
          filter: "drop-shadow(0 10px 12px rgba(0, 0, 0, 0.35))",
        }}
      >
        <svg viewBox="0 0 270 180" width="100%" height="100%">
          <rect width="270" height="180" fill="#AA151B" />
          <rect y="45" width="270" height="90" fill="#F1BF00" />
          <path
            d="M75 72h28v30H75z"
            fill="#AA151B"
            stroke="#8c1017"
            strokeWidth="3"
          />
          <path d="M72 72l17-14 17 14z" fill="#F1BF00" />
          <rect x="82" y="82" width="7" height="10" fill="#F1BF00" />
          <rect x="92" y="82" width="7" height="10" fill="#F1BF00" />
          <path d="M108 72h23v30h-23z" fill="#e8c34a" />
          <path d="M113 82h14v18h-14z" fill="#b81724" />
          <path d="M137 74h17v27h-17z" fill="#c69a35" />
          <path d="M141 78h9v18h-9z" fill="#a4171e" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};