/**
 * Blog post cover artwork — pure SVG, no state, no props.
 * Ported from the handoff (prototypes/blog-cover-art.jsx).
 * Each cover fills its container; wrap in BlogCover for the 16:9 frame.
 */
import type { CSSProperties } from "react";

const fill: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
};

// 01 — AI Ethics Journey: a path forking, one branch glowing terracotta.
export function AIEthicsCover() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <defs>
        <radialGradient id="ae-fade" cx="60%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#f6f4ef" stopOpacity="1" />
        </radialGradient>
      </defs>
      {[...Array(8)].map((_, i) => (
        <line key={i} x1="0" x2="400" y1={30 + i * 32} y2={30 + i * 32} stroke="#1c1b18" strokeOpacity="0.04" />
      ))}
      <path d="M 60 250 C 110 230, 140 200, 170 180" fill="none" stroke="#1c1b18" strokeWidth="3" opacity="0.4" />
      <path d="M 170 180 C 200 170, 220 180, 240 230 L 260 270" fill="none" stroke="#1c1b18" strokeWidth="2" opacity="0.25" />
      <text x="262" y="278" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">profit-first</text>
      <path d="M 170 180 C 195 160, 230 140, 270 110 L 330 70" fill="none" stroke="#d97757" strokeWidth="3" />
      <text x="290" y="60" fontFamily="Geist Mono, monospace" fontSize="9" fill="#d97757">responsible</text>
      <circle cx="170" cy="180" r="6" fill="#fff" stroke="#d97757" strokeWidth="2" />
      <circle cx="170" cy="180" r="2" fill="#d97757" />
      <circle cx="330" cy="70" r="5" fill="#d97757" />
      <circle cx="330" cy="70" r="10" fill="#d97757" opacity="0.25" />
      <rect x="0" y="0" width="400" height="300" fill="url(#ae-fade)" opacity="0.3" />
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        WHICH PATH DOES THE FIELD TAKE?
      </text>
    </svg>
  );
}

// 02 — Beyond the P-Value: normal curve with tails shaded + effect-size CI.
export function BeyondPValueCover() {
  const N = 180;
  const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const x = 40 + (i / N) * 320;
    const t = (i / N - 0.5) * 6;
    const y = 220 - Math.exp((-t * t) / 2) * 130;
    pts.push([x, y]);
  }
  const curvePath = "M " + pts.map((p) => p.join(",")).join(" L ");
  const tailRight = pts.filter((p) => p[0] >= 310);
  const tailLeft = pts.filter((p) => p[0] <= 90);
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="40" y1="220" x2="360" y2="220" stroke="#1c1b18" strokeOpacity="0.3" />
      <path d={`${curvePath} L 360 220 L 40 220 Z`} fill="#1c1b18" opacity="0.06" />
      <path d={`M 310 220 ${tailRight.map((p) => `L ${p[0]} ${p[1]}`).join(" ")} L 360 220 Z`} fill="#a4622a" opacity="0.3" />
      <path d={`M 40 220 L 90 220 ${tailLeft.map((p) => `L ${p[0]} ${p[1]}`).join(" ")} Z`} fill="#a4622a" opacity="0.3" />
      <text x="320" y="240" fontFamily="Geist Mono, monospace" fontSize="9" fill="#a4622a">p &lt; 0.05</text>
      <path d={curvePath} fill="none" stroke="#1c1b18" strokeWidth="2" />
      <g transform="translate(0, 50)">
        <line x1="180" y1="0" x2="260" y2="0" stroke="#d97757" strokeWidth="2.5" />
        <line x1="180" y1="-6" x2="180" y2="6" stroke="#d97757" strokeWidth="2.5" />
        <line x1="260" y1="-6" x2="260" y2="6" stroke="#d97757" strokeWidth="2.5" />
        <circle cx="220" cy="0" r="4.5" fill="#d97757" />
        <text x="220" y="-12" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#d97757">
          effect size · 95% CI
        </text>
      </g>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SIGNIFICANCE ≠ MAGNITUDE
      </text>
    </svg>
  );
}

// 03 — Database Conversion: two cylinders with schema mapping arrows.
export function DatabaseConvCover() {
  const Cyl = ({
    x, y, color, label, opacity = 1,
  }: { x: number; y: number; color: string; label: string; opacity?: number }) => (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <ellipse cx="0" cy="0" rx="36" ry="10" fill="none" stroke={color} strokeWidth="1.5" />
      <path d="M -36 0 L -36 60 A 36 10 0 0 0 36 60 L 36 0" fill="none" stroke={color} strokeWidth="1.5" />
      <ellipse cx="0" cy="20" rx="36" ry="10" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
      <ellipse cx="0" cy="40" rx="36" ry="10" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" />
      <text x="0" y="86" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill={color}>
        {label}
      </text>
    </g>
  );
  const rows: [number, number, number, number][] = [
    [116, 130, 284, 130],
    [116, 150, 284, 150],
    [116, 170, 284, 170],
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <Cyl x={80} y={110} color="#1c1b18" label="MySQL" opacity={0.7} />
      <Cyl x={320} y={110} color="#2a4dbd" label="PostgreSQL" />
      {rows.map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a4dbd" strokeWidth="1.2" strokeOpacity="0.5" strokeDasharray="3 3" />
          <polygon points={`${x2 - 1},${y2 - 3} ${x2 + 5},${y2} ${x2 - 1},${y2 + 3}`} fill="#2a4dbd" opacity="0.6" />
        </g>
      ))}
      <text x="200" y="124" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">users</text>
      <text x="200" y="144" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">orders</text>
      <text x="200" y="164" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">events</text>
      <path d="M 116 100 C 200 60, 200 60, 284 100" fill="none" stroke="#2a4dbd" strokeWidth="2" />
      <polygon points="280,98 290,100 280,104" fill="#2a4dbd" />
      <text x="200" y="50" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#2a4dbd">
        migrate · 2.4M rows
      </text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SCHEMA · MIGRATION · DOWNTIME
      </text>
    </svg>
  );
}

// 04 — Ethical Decision Making: decision tree, ship / stop branches.
export function EthicalDecisionCover() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(200, 50)">
        <rect x="-50" y="-14" width="100" height="28" rx="4" fill="#1c1b18" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#fff">decision?</text>
      </g>
      <line x1="200" y1="64" x2="110" y2="130" stroke="#1c1b18" strokeWidth="1.5" opacity="0.4" />
      <line x1="200" y1="64" x2="290" y2="130" stroke="#1c1b18" strokeWidth="1.5" opacity="0.4" />
      <g transform="translate(110, 144)">
        <rect x="-46" y="-14" width="92" height="28" rx="4" fill="none" stroke="#3a8a4a" strokeWidth="1.5" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#3a8a4a">consent ✓</text>
        <line x1="0" y1="14" x2="-30" y2="60" stroke="#3a8a4a" strokeWidth="1" />
        <line x1="0" y1="14" x2="30" y2="60" stroke="#3a8a4a" strokeWidth="1" />
        <circle cx="-30" cy="68" r="6" fill="#3a8a4a" />
        <circle cx="30" cy="68" r="6" fill="#3a8a4a" />
        <text x="0" y="92" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#3a8a4a">ship</text>
      </g>
      <g transform="translate(290, 144)">
        <rect x="-46" y="-14" width="92" height="28" rx="4" fill="none" stroke="#c43838" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="0" y="6" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#c43838">harm? ✕</text>
        <line x1="-6" y1="32" x2="6" y2="44" stroke="#c43838" strokeWidth="2" />
        <line x1="6" y1="32" x2="-6" y2="44" stroke="#c43838" strokeWidth="2" />
        <text x="0" y="92" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#c43838">stop</text>
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        FRAMEWORKS FOR HARDER QUESTIONS
      </text>
    </svg>
  );
}

// 05 — Nashville Airbnb (blog edition): skyline + neighborhood price markers.
export function NashvilleBlogCover() {
  const buildings = [
    { x: 30, w: 28, h: 70 },
    { x: 62, w: 22, h: 110, antenna: true },
    { x: 88, w: 34, h: 80 },
    { x: 126, w: 26, h: 130, antenna: true },
    { x: 156, w: 38, h: 100 },
    { x: 198, w: 22, h: 70 },
    { x: 224, w: 30, h: 120 },
    { x: 258, w: 26, h: 88 },
    { x: 288, w: 36, h: 76 },
    { x: 328, w: 24, h: 102 },
    { x: 356, w: 20, h: 64 },
  ];
  const baseline = 220;
  const markers = [
    { x: 80, val: "$ 92", label: "East" },
    { x: 180, val: "$ 218", label: "Gulch", hi: true },
    { x: 270, val: "$ 145", label: "12 South" },
    { x: 350, val: "$ 88", label: "Hermitage" },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <circle cx="330" cy="80" r="22" fill="#3a8a4a" opacity="0.08" />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={baseline - b.h} width={b.w} height={b.h} fill="#1c1b18" opacity={0.8 - (i % 3) * 0.1} />
          {b.antenna && (
            <line x1={b.x + b.w / 2} y1={baseline - b.h} x2={b.x + b.w / 2} y2={baseline - b.h - 14} stroke="#1c1b18" strokeWidth="1.2" />
          )}
          {[...Array(Math.floor(b.h / 14))].map((_, r) =>
            [...Array(Math.floor(b.w / 8))].map((_, c) =>
              (r + c) % 3 === 0 ? (
                <rect
                  key={`${r}-${c}`}
                  x={b.x + 4 + c * 8}
                  y={baseline - b.h + 10 + r * 14}
                  width="3"
                  height="4"
                  fill="#3a8a4a"
                  opacity={0.5 + ((r + c) % 4) * 0.12}
                />
              ) : null,
            ),
          )}
        </g>
      ))}
      <line x1="0" y1={baseline} x2="400" y2={baseline} stroke="#1c1b18" strokeOpacity="0.5" />
      {markers.map((m, i) => (
        <g key={i}>
          <circle cx={m.x} cy={baseline} r="4" fill={m.hi ? "#3a8a4a" : "#1c1b18"} opacity={m.hi ? 1 : 0.5} />
          <line
            x1={m.x}
            y1={baseline}
            x2={m.x}
            y2={baseline + 20}
            stroke={m.hi ? "#3a8a4a" : "#1c1b18"}
            strokeWidth={m.hi ? 1.5 : 0.8}
            strokeDasharray="2 2"
          />
          <text
            x={m.x}
            y={baseline + 36}
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="10"
            fill={m.hi ? "#3a8a4a" : "#8a8478"}
          >
            {m.val}
          </text>
          <text
            x={m.x}
            y={baseline + 50}
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="8"
            fill={m.hi ? "#3a8a4a" : "#8a8478"}
            opacity={m.hi ? 1 : 0.7}
          >
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

// 06 — Three IDs, One User: three labeled circles overlapping at a single
// user dot, with an idempotency-key transaction line crossing the cluster.
export function ThreeIdsCover() {
  const accent = "#2a6fc4";
  const ink = "#1c1b18";
  const cx = 200;
  const cy = 158;
  const r = 64;
  const c1 = { x: cx - 40, y: cy - 22, label: "APPWRITE" };
  const c2 = { x: cx + 40, y: cy - 22, label: "PLAID" };
  const c3 = { x: cx, y: cy + 42, label: "DWOLLA" };
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text
        x="32"
        y="44"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        IDEMPOTENCY · KEYS · STATE
      </text>
      {[c1, c2, c3].map((c, i) => (
        <circle
          key={i}
          cx={c.x}
          cy={c.y}
          r={r}
          fill={accent}
          fillOpacity="0.08"
          stroke={accent}
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
      ))}
      <text
        x={c1.x - r - 4}
        y={c1.y + 4}
        textAnchor="end"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={ink}
        opacity="0.7"
        letterSpacing="0.14em"
      >
        {c1.label}
      </text>
      <text
        x={c2.x + r + 4}
        y={c2.y + 4}
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={ink}
        opacity="0.7"
        letterSpacing="0.14em"
      >
        {c2.label}
      </text>
      <text
        x={c3.x}
        y={c3.y + r + 16}
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={ink}
        opacity="0.7"
        letterSpacing="0.14em"
      >
        {c3.label}
      </text>
      <circle cx={cx} cy={cy} r="11" fill={accent} opacity="0.22" />
      <circle cx={cx} cy={cy} r="4.5" fill={accent} />
      <text
        x={cx}
        y={cy - 18}
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="8"
        fill={accent}
        letterSpacing="0.16em"
      >
        ONE USER
      </text>
      <line
        x1="60"
        y1="240"
        x2="340"
        y2="240"
        stroke={accent}
        strokeOpacity="0.35"
        strokeDasharray="2 4"
      />
      <g transform="translate(60, 240)">
        <circle r="3.5" fill={accent} />
        <text
          x="0"
          y="14"
          fontFamily="Geist Mono, monospace"
          fontSize="8"
          fill={ink}
          opacity="0.55"
          letterSpacing="0.1em"
        >
          PENDING
        </text>
      </g>
      <g transform="translate(340, 240)">
        <circle r="3.5" fill={accent} />
        <text
          x="0"
          y="14"
          textAnchor="end"
          fontFamily="Geist Mono, monospace"
          fontSize="8"
          fill={ink}
          opacity="0.55"
          letterSpacing="0.1em"
        >
          PROCESSING
        </text>
      </g>
      <g transform="translate(160, 222)">
        <rect width="80" height="14" rx="3" fill={accent} opacity="0.14" />
        <text
          x="40"
          y="10"
          textAnchor="middle"
          fontFamily="Geist Mono, monospace"
          fontSize="8"
          fill={accent}
          letterSpacing="0.04em"
        >
          key=8f3a-ad21
        </text>
      </g>
    </svg>
  );
}

// 07 — What plain language costs: two rewrites of one letter; the plainer one loses lines.
export function PlainLanguageCover() {
  const Letter = ({ x, label, kept, lost }: { x: number; label: string; kept: string; lost: number[] }) => (
    <g transform={`translate(${x},48)`}>
      <rect x="0" y="0" width="120" height="160" rx="3" fill="#fffdf8" stroke="#1c1b18" strokeOpacity="0.25" />
      {Array.from({ length: 11 }, (_, i) => {
        const w = [88, 96, 72, 92, 80, 96, 64, 90, 84, 70, 52][i];
        const gone = lost.includes(i);
        return (
          <line key={i} x1="14" y1={20 + i * 12} x2={14 + w} y2={20 + i * 12}
            stroke={gone ? "#b5532a" : "#1c1b18"} strokeOpacity={gone ? 0.9 : 0.35}
            strokeWidth={gone ? 2 : 3} strokeDasharray={gone ? "3 3" : undefined} />
        );
      })}
      <text x="60" y="184" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">{label}</text>
      <text x="60" y="200" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#b5532a">{kept}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <Letter x={60} label="GRADE 6" kept="96.2% kept" lost={[7]} />
      <Letter x={220} label="GRADE 4" kept="90.2% kept" lost={[2, 5, 9]} />
      <path d="M 186 128 L 214 128 M 206 121 L 214 128 L 206 135" fill="none" stroke="#1c1b18" strokeOpacity="0.4" strokeWidth="1.5" />
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        CRITICAL FACTS KEPT
      </text>
    </svg>
  );
}

// 10k-diff: paragraphs from two filings matched by content, most links right, one templated pair wrong.
export function TenKDiffCover() {
  const left = [70, 92, 60, 84, 96, 76, 88];
  const right = [84, 70, 96, 62, 90, 78, 88];
  // [left row, right row, wrong?]
  const links: [number, number, boolean][] = [
    [0, 1, false], [1, 0, false], [2, 3, false], [3, 2, true], [4, 4, false], [5, 6, false], [6, 5, false],
  ];
  const y = (i: number) => 62 + i * 24;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="110" y="40" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">FY2024</text>
      <text x="290" y="40" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">FY2025</text>
      {left.map((w, i) => (
        <line key={`l${i}`} x1={150 - w} y1={y(i)} x2="150" y2={y(i)} stroke="#1c1b18" strokeOpacity="0.35" strokeWidth="3" />
      ))}
      {right.map((w, i) => (
        <line key={`r${i}`} x1="250" y1={y(i)} x2={250 + w} y2={y(i)} stroke="#1c1b18" strokeOpacity="0.35" strokeWidth="3" />
      ))}
      {links.map(([a, b, wrong], i) => (
        <path key={`k${i}`} d={`M 156 ${y(a)} C 200 ${y(a)}, 200 ${y(b)}, 244 ${y(b)}`} fill="none"
          stroke={wrong ? "#b5532a" : "#1c1b18"} strokeOpacity={wrong ? 0.9 : 0.3}
          strokeWidth={wrong ? 2 : 1.2} strokeDasharray={wrong ? "3 3" : undefined} />
      ))}
      <text x="200" y="250" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#b5532a">41 of 45 right (91%)</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        BORDERLINE MATCHES, CHECKED
      </text>
    </svg>
  );
}

// The 77 Level A/AA failures W3C documented on its demo pages, as a grid. axe flagged 20 of them.
export function AccessQuarterCover() {
  const cols = 11;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {Array.from({ length: 77 }, (_, i) => {
        const found = i < 20;
        const x = 82 + (i % cols) * 22;
        const y = 60 + Math.floor(i / cols) * 22;
        return (
          <rect key={i} x={x} y={y} width="14" height="14" rx="2"
            fill={found ? "#2f7a6b" : "#fffdf8"} fillOpacity={found ? 0.85 : 1}
            stroke={found ? "#2f7a6b" : "#1c1b18"} strokeOpacity={found ? 1 : 0.25}
            strokeDasharray={found ? undefined : "2 2"} />
        );
      })}
      <text x="82" y="44" fontFamily="Geist Mono, monospace" fontSize="10" fill="#2f7a6b">20 FLAGGED BY AXE</text>
      <text x="318" y="44" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">OF 77</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        DOCUMENTED BARRIERS FOUND: 26%
      </text>
    </svg>
  );
}

// Every fact checked, still wrong: 1,124 summaries that passed the code check, 14 the second reading flagged, 6 real errors.
export function FactCheckedCover() {
  const cols = 44;
  const flagged = [57, 141, 203, 266, 349, 418, 487, 560, 633, 702, 781, 858, 941, 1037];
  const real = [141, 349, 560, 702, 858, 1037];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x="38" y="30" width="324" height="196" rx="3" fill="#fffdf8" stroke="#1c1b18" strokeOpacity="0.15" />
      {Array.from({ length: 1124 }, (_, i) => {
        const cx = 50 + (i % cols) * 7;
        const cy = 42 + Math.floor(i / cols) * 7;
        if (real.includes(i)) return <circle key={i} cx={cx} cy={cy} r="3" fill="#2f5d8a" />;
        if (flagged.includes(i)) return <circle key={i} cx={cx} cy={cy} r="2.6" fill="none" stroke="#2f5d8a" strokeWidth="1.2" />;
        return <circle key={i} cx={cx} cy={cy} r="1.4" fill="#1c1b18" fillOpacity="0.22" />;
      })}
      <text x="200" y="248" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">
        1,124 PASSED · 14 FLAGGED · 6 REAL ERRORS
      </text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        EVERY FACT WAS IN THE TEXT
      </text>
    </svg>
  );
}

// GPT from Scratch: one float64 scalar constant upcasts everything downstream
// of a float32 model. Fixed, a training step went from 229 ms to 72 ms.
export function Float32Cover() {
  const steps = [
    { x: 30, label: "EMB", t: "f32" },
    { x: 100, label: "Q·Kᵀ", t: "f32" },
    { x: 210, label: "SOFTMAX", t: "f64" },
    { x: 280, label: "MLP", t: "f64" },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="30" y1="110" x2="370" y2="110" stroke="#1c1b18" strokeOpacity="0.25" strokeWidth="2" />
      {steps.map((s) => {
        const up = s.t === "f64";
        return (
          <g key={s.label} transform={`translate(${s.x},86)`}>
            <rect x="0" y="0" width="64" height="48" rx="3" fill="#fffdf8"
              stroke={up ? "#a8452f" : "#1c1b18"} strokeOpacity={up ? 0.9 : 0.3} strokeWidth={up ? 1.5 : 1} />
            <text x="32" y="21" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18">{s.label}</text>
            <text x="32" y="37" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10"
              fill={up ? "#a8452f" : "#8a8478"}>{s.t}</text>
          </g>
        );
      })}
      <circle cx="187" cy="110" r="13" fill="#a8452f" opacity="0.15" />
      <circle cx="187" cy="110" r="5" fill="#a8452f" />
      <text x="187" y="72" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#a8452f">1/√d</text>
      <line x1="187" y1="76" x2="187" y2="100" stroke="#a8452f" strokeOpacity="0.6" />
      <text x="200" y="200" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="14" fill="#1c1b18">
        229 ms → 72 ms
      </text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        ONE TRAINING STEP
      </text>
    </svg>
  );
}

// Diffusion in NumPy: at t = 950 the ε-model's noise error is tiny,
// but its clean-digit error is worse than guessing the average digit.
export function NoiseBlobsCover() {
  const bars = [
    { y: 70, w: 0.03, label: "NOISE ERROR", value: "0.03", hot: false },
    { y: 130, w: 0.26, label: "AVERAGE DIGIT", value: "0.26", hot: false },
    { y: 190, w: 0.81, label: "DIGIT ERROR", value: "0.81", hot: true },
  ];
  const scale = 300; // px per unit of MSE
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="60" y1="50" x2="60" y2="230" stroke="#1c1b18" strokeOpacity="0.3" />
      {bars.map((b) => (
        <g key={b.label}>
          <text x="60" y={b.y - 8} fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.12em">
            {b.label}
          </text>
          <rect x="60" y={b.y} width={Math.max(3, b.w * scale)} height="22" rx="2"
            fill={b.hot ? "#3f5fa8" : "#1c1b18"} fillOpacity={b.hot ? 0.9 : 0.3} />
          <text x={66 + Math.max(3, b.w * scale)} y={b.y + 15} fontFamily="Geist Mono, monospace" fontSize="10"
            fill={b.hot ? "#3f5fa8" : "#1c1b18"}>
            {b.value}
          </text>
        </g>
      ))}
      <line x1={60 + 0.26 * scale} y1="130" x2={60 + 0.26 * scale} y2="222" stroke="#1c1b18" strokeOpacity="0.35" strokeDasharray="3 3" />
      <text x="292" y="182" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill="#3f5fa8">÷ 0.08</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        MSE AT t = 950, ε-PREDICTION
      </text>
    </svg>
  );
}

// rust-backtester: SPY out of sample, walk-forward against buy-and-hold. Holding ends higher.
export function HoldingStillWonCover() {
  const curve = (end: number, dips: number[], seed: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const wob = Math.sin(i * 0.9 + seed) * 4 + dips.reduce((s, d) => s + Math.max(0, 28 - Math.abs(i - d) * 6), 0);
      pts.push(`${50 + t * 300},${230 - t * end + wob}`);
    }
    return "M " + pts.join(" L ");
  };
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="50" y1="240" x2="350" y2="240" stroke="#1c1b18" strokeOpacity="0.2" />
      <path d={curve(170, [12, 40], 0)} fill="none" stroke="#1c1b18" strokeOpacity="0.45" strokeWidth="2" />
      <path d={curve(135, [], 2)} fill="none" stroke="#b5532a" strokeWidth="2.5" />
      <text x="356" y="66" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18">×9.03</text>
      <text x="356" y="100" fontFamily="Geist Mono, monospace" fontSize="9" fill="#b5532a">×6.57</text>
      <text x="60" y="44" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18">buy-and-hold</text>
      <text x="60" y="58" fontFamily="Geist Mono, monospace" fontSize="9" fill="#b5532a">walk-forward</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SPY, OUT OF SAMPLE
      </text>
    </svg>
  );
}

// Not asked is not zero: the same household form, v1 fills unasked facts with 0, v2 leaves them null and asks.
export function NotAskedCover() {
  const Form = ({ x, label, rows }: { x: number; label: string; rows: { k: string; v: string; flag: boolean }[] }) => (
    <g transform={`translate(${x},52)`}>
      <rect x="0" y="0" width="140" height="150" rx="3" fill="#fffdf8" stroke="#1c1b18" strokeOpacity="0.25" />
      {rows.map((r, i) => (
        <g key={r.k} transform={`translate(12,${22 + i * 30})`}>
          <text x="0" y="0" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">{r.k}</text>
          <rect x="0" y="6" width="116" height="14" rx="2" fill="none"
            stroke={r.flag ? "#2f6f5e" : "#1c1b18"} strokeOpacity={r.flag ? 0.9 : 0.2}
            strokeDasharray={r.flag ? "3 3" : undefined} />
          <text x="6" y="16" fontFamily="Geist Mono, monospace" fontSize="9" fill={r.flag ? "#2f6f5e" : "#1c1b18"}>{r.v}</text>
        </g>
      ))}
      <text x="70" y="172" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <Form x={40} label="V1" rows={[
        { k: "income", v: "asked", flag: false },
        { k: "rent", v: "0", flag: false },
        { k: "child care", v: "0", flag: false },
        { k: "medical", v: "0", flag: false },
      ]} />
      <Form x={220} label="V2" rows={[
        { k: "income", v: "asked", flag: false },
        { k: "rent", v: "null  ask first", flag: true },
        { k: "child care", v: "null  ask first", flag: true },
        { k: "medical", v: "null  ask first", flag: true },
      ]} />
      <path d="M 186 127 L 214 127 M 206 120 L 214 127 L 206 134" fill="none" stroke="#1c1b18" strokeOpacity="0.4" strokeWidth="1.5" />
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        NOT ASKED IS NOT ZERO
      </text>
    </svg>
  );
}

// Public records I left out: a permit note with the phone number removed and the 10-digit permit number kept.
export function PublicRecordsCover() {
  const mono = "Geist Mono, monospace";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x="60" y="40" width="280" height="180" rx="3" fill="#fffdf8" stroke="#1c1b18" strokeOpacity="0.25" />
      <text x="80" y="66" fontFamily={mono} fontSize="9" fill="#8a8478" letterSpacing="0.14em">PERMIT NOTE</text>
      {[200, 230, 170].map((w, i) => (
        <line key={i} x1="80" y1={88 + i * 14} x2={80 + w} y2={88 + i * 14} stroke="#1c1b18" strokeOpacity="0.3" strokeWidth="3" />
      ))}
      <text x="80" y="148" fontFamily={mono} fontSize="10" fill="#1c1b18">POC:</text>
      <rect x="112" y="138" width="132" height="14" rx="2" fill="#1c1b18" fillOpacity="0.85" />
      <text x="178" y="148" textAnchor="middle" fontFamily={mono} fontSize="8" fill="#fffdf8">phone removed</text>
      <text x="80" y="178" fontFamily={mono} fontSize="10" fill="#1c1b18">permit</text>
      <rect x="126" y="166" width="94" height="17" rx="2" fill="none" stroke="#3d7a5a" strokeWidth="1.5" />
      <text x="173" y="178" textAnchor="middle" fontFamily={mono} fontSize="10" fill="#3d7a5a">2023089357</text>
      <text x="230" y="178" fontFamily={mono} fontSize="9" fill="#3d7a5a">kept</text>
      <text x="200" y="285" textAnchor="middle" fontFamily={mono} fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        PUBLIC ISN&apos;T THE SAME AS SHOWN
      </text>
    </svg>
  );
}

// The baseline never searched: bank multiples, first run (no transcripts) 1.00 vs 0.33, withdrawn; re-run with transcripts 1.00 vs 1.00.
export function BaselineSearchedCover() {
  const Pair = ({ x, label, without, struck }: { x: number; label: string; without: number; struck: boolean }) => {
    const h = 130;
    return (
      <g transform={`translate(${x},70)`}>
        <rect x="0" y={h - h * 1.0} width="34" height={h * 1.0} fill="#1c1b18" fillOpacity="0.35" />
        <rect x="44" y={h - h * without} width="34" height={h * without}
          fill={struck ? "none" : "#1c1b18"} fillOpacity={struck ? 0 : 0.15}
          stroke={struck ? "#a8611b" : "none"} strokeDasharray={struck ? "3 3" : undefined} strokeWidth="1.5" />
        <line x1="-6" x2="84" y1={h} y2={h} stroke="#1c1b18" strokeOpacity="0.3" />
        <text x="17" y={-6} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18">1.00</text>
        <text x="61" y={h - h * without - 6} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9"
          fill={struck ? "#a8611b" : "#1c1b18"} textDecoration={struck ? "line-through" : undefined}>
          {without.toFixed(2)}
        </text>
        <text x="17" y={h + 14} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">with</text>
        <text x="61" y={h + 14} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">without</text>
        <text x="39" y={h + 32} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill={struck ? "#a8611b" : "#1c1b18"}>{label}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <Pair x={70} label="NO TRANSCRIPTS" without={0.33} struck />
      <Pair x={250} label="WITH TRANSCRIPTS" without={1.0} struck={false} />
      <path d="M 176 135 L 224 135 M 216 128 L 224 135 L 216 142" fill="none" stroke="#1c1b18" strokeOpacity="0.4" strokeWidth="1.5" />
      <text x="200" y="38" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">bank multiples</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        BASELINE SEARCHED IN 27 OF 30 RUNS
      </text>
    </svg>
  );
}

// Five votes per item, one row per item. Errors stick to items: one row is wrong on all five votes.
export function JudgeVotesCover() {
  const rows: { label: string; wrong: number[] }[] = [
    { label: "item a", wrong: [] },
    { label: "item b", wrong: [] },
    { label: "item c", wrong: [0, 1, 2, 3, 4] },
    { label: "item d", wrong: [] },
    { label: "item e", wrong: [3] },
    { label: "item f", wrong: [] },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {rows.map((r, i) => (
        <g key={r.label} transform={`translate(70,${44 + i * 30})`}>
          <text x="0" y="4" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">{r.label}</text>
          {Array.from({ length: 5 }, (_, v) => {
            const bad = r.wrong.includes(v);
            return (
              <circle key={v} cx={80 + v * 26} cy="0" r="8"
                fill={bad ? "#7a4fb0" : "#fffdf8"} fillOpacity={bad ? 0.9 : 1}
                stroke={bad ? "#7a4fb0" : "#1c1b18"} strokeOpacity={bad ? 1 : 0.3} strokeWidth="1.5" />
            );
          })}
        </g>
      ))}
      <rect x="138" y="96" width="132" height="16" rx="8" fill="none" stroke="#7a4fb0" strokeWidth="1" strokeDasharray="3 3" />
      <text x="292" y="98" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">ICC 0.80</text>
      <text x="292" y="112" fontFamily="Geist Mono, monospace" fontSize="9" fill="#7a4fb0">3 votes = 1.2</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        WRONG TOGETHER, NOT AT RANDOM
      </text>
    </svg>
  );
}

// Cached-price coverage: dates with a price per month (Dec, Jan, Feb, Mar, May). Dot area follows the count.
export function EmptyRoutesCover() {
  const rows: { label: string; n: number[]; home?: boolean }[] = [
    { label: "JFK-LHR", n: [29, 17, 9, 2, 2] },
    { label: "JFK-LAX", n: [26, 10, 5, 3, 2] },
    { label: "BNA-JFK", n: [8, 0, 1, 0, 0], home: true },
    { label: "BNA-LAX", n: [1, 0, 1, 0, 0], home: true },
    { label: "BNA-ORD", n: [0, 0, 0, 0, 0], home: true },
  ];
  const months = ["DEC", "JAN", "FEB", "MAR", "MAY"];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {months.map((m, i) => (
        <text key={m} x={150 + i * 46} y="50" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">{m}</text>
      ))}
      {rows.map((r, j) => (
        <g key={r.label} transform={`translate(0,${80 + j * 36})`}>
          <text x="58" y="3" fontFamily="Geist Mono, monospace" fontSize="10" fill={r.home ? "#2f6f8f" : "#1c1b18"}>{r.label}</text>
          {r.n.map((n, i) =>
            n > 0 ? (
              <circle key={months[i]} cx={150 + i * 46} cy="0" r={Math.sqrt(n) * 3} fill="#2f6f8f" fillOpacity="0.85" />
            ) : (
              <circle key={months[i]} cx={150 + i * 46} cy="0" r="4" fill="none" stroke="#1c1b18" strokeOpacity="0.3" strokeDasharray="2 2" />
            ),
          )}
        </g>
      ))}
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        DATES WITH A FREE PRICE
      </text>
    </svg>
  );
}

// WeGo On Time: coverage of scheduled trips before and after the 42 lost shifts were re-scored.
export function LostShiftsCover() {
  const bars: { label: string; pct: number; accent?: boolean; ghost?: boolean }[] = [
    { label: "NOV 10-DEC 10, LOST", pct: 39, ghost: true },
    { label: "NOV 10-DEC 10, RECOVERED", pct: 61, accent: true },
    { label: "DEC 12-29", pct: 64 },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="50" y="58" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SCHEDULED TRIPS OBSERVED
      </text>
      {bars.map((b, i) => (
        <g key={b.label} transform={`translate(50,${92 + i * 58})`}>
          <text x="0" y="-8" fontFamily="Geist Mono, monospace" fontSize="9" fill={b.accent ? "#2f6f5e" : "#1c1b18"}>{b.label}</text>
          <rect x="0" y="0" width="300" height="20" fill="#1c1b18" fillOpacity="0.06" />
          <rect x="0" y="0" width={b.pct * 3} height="20" fill={b.accent ? "#2f6f5e" : "#1c1b18"} fillOpacity={b.ghost ? 0.25 : b.accent ? 0.9 : 0.55} />
          <text x={b.pct * 3 + 6} y="14" fontFamily="Geist Mono, monospace" fontSize="10" fill={b.accent ? "#2f6f5e" : "#1c1b18"}>{b.pct}%</text>
        </g>
      ))}
      <text x="200" y="280" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        42 SHIFTS RE-SCORED
      </text>
    </svg>
  );
}
