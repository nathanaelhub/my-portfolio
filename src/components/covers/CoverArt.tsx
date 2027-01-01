/**
 * Per-project cover artwork — pure SVG, no state, no props.
 * Ported from the design handoff (prototypes/cover-art.jsx).
 * Each component fills its container; wrap it in ProjectCover for the
 * 4:3 tinted frame. See ./index.tsx for the slug → component map.
 */
import type { CSSProperties } from "react";

const fill: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
};

// 01 — Mental Health LLM: paired prompts → unequal responses.
export function MentalHealth() {
  const cols = 18,
    rows = 10;
  const flagged = new Set([
    "3-2", "4-2", "5-2", "9-5", "10-5", "11-5", "13-7", "14-7", "15-7",
  ]);
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <defs>
        <radialGradient id="mh-fade" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#f6f4ef" stopOpacity="1" />
        </radialGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((t, i) => (
        <line
          key={i}
          x1="20"
          x2="380"
          y1={40 + t * 220}
          y2={40 + t * 220}
          stroke="#1c1b18"
          strokeOpacity="0.06"
          strokeDasharray="2 4"
        />
      ))}
      {[...Array(rows)].map((_, r) =>
        [...Array(cols)].map((_, c) => {
          const isFlag = flagged.has(`${c}-${r}`);
          return (
            <circle
              key={`${r}-${c}`}
              cx={28 + c * 19}
              cy={36 + r * 24}
              r={isFlag ? 3.5 : 1.6}
              fill={isFlag ? "#d97757" : "#1c1b18"}
              opacity={isFlag ? 1 : 0.32}
            />
          );
        }),
      )}
      <rect x="0" y="0" width="400" height="300" fill="url(#mh-fade)" opacity="0.5" />
      <g stroke="#d97757" strokeWidth="1.2" fill="none">
        <path d="M22 130 L18 130 L18 178 L22 178" />
        <path d="M378 130 L382 130 L382 178 L378 178" />
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        PAIRED-PROMPT FAIRNESS · 6 MODELS × 12 DEMOGRAPHIC AXES
      </text>
    </svg>
  );
}

// 02 — Airline: seat map from above + price curve.
export function Airline() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x="40" y="60" width="320" height="180" rx="90" fill="none" stroke="#c98a00" strokeOpacity="0.35" strokeWidth="1.2" />
      {[...Array(10)].map((_, c) => {
        const x = 70 + c * 28;
        return (
          <g key={c}>
            {[0, 1, 2, 3, 4, 5].map((r) => {
              const y = 90 + r * 24;
              const cls = r < 2 ? "first" : r < 4 ? "biz" : "econ";
              const f = cls === "first" ? "#c98a00" : "#1c1b18";
              const o = cls === "first" ? 0.85 : cls === "biz" ? 0.55 : 0.18;
              if (r === 2) return null;
              return <rect key={r} x={x} y={y} width={20} height={14} rx={2} fill={f} opacity={o} />;
            })}
          </g>
        );
      })}
      <path d="M40 220 C 120 200, 180 170, 230 140 S 340 70, 380 50" fill="none" stroke="#c98a00" strokeWidth="2" />
      <circle cx="380" cy="50" r="3.5" fill="#c98a00" />
      <text x="384" y="48" fontFamily="Geist Mono, monospace" fontSize="9" fill="#c98a00">+6.4%</text>
      <text x="200" y="280" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        DYNAMIC SEAT-CLASS ALLOCATION
      </text>
    </svg>
  );
}

// 03 — F1: track silhouette + sector lap line.
export function F1() {
  const track =
    "M50 200 C 50 120, 130 60, 220 80 S 360 140, 350 200 C 340 250, 240 260, 180 240 S 60 250, 50 200 Z";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <path d={track} fill="none" stroke="#3a3a3a" strokeWidth="22" strokeLinejoin="round" />
      <path d={track} fill="none" stroke="#e84a4a" strokeWidth="2" strokeDasharray="6 8" />
      {([[110, 80], [220, 76], [330, 130], [350, 215], [240, 252], [120, 248]] as const).map(
        ([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4" fill="#e84a4a" />
            <text x={x + 8} y={y + 4} fontFamily="Geist Mono, monospace" fontSize="9" fill="#e84a4a">
              S{i + 1}
            </text>
          </g>
        ),
      )}
      <rect x="46" y="190" width="8" height="20" fill="#fff" />
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a" letterSpacing="0.18em">
        FINISHING POSITION · MAE 1.8
      </text>
    </svg>
  );
}

// 33 — World Cup 2026: the Dixon-Coles score-probability matrix.
export function WorldCup() {
  const lh = 1.5,
    la = 1.2;
  const fact = [1, 1, 2, 6, 24, 120];
  const pois = (k: number, l: number) => (Math.exp(-l) * Math.pow(l, k)) / fact[k];
  const n = 6,
    x0 = 104,
    y0 = 48,
    step = 32,
    size = 28;
  const cells: { i: number; j: number; p: number }[] = [];
  let max = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const p = pois(i, lh) * pois(j, la);
      cells.push({ i, j, p });
      if (p > max) max = p;
    }
  const mid = y0 + (n * step) / 2;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {Array.from({ length: n }).map((_, k) => (
        <text key={`ax${k}`} x={x0 + k * step + size / 2} y={y0 - 10} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#4a6b62">
          {k}
        </text>
      ))}
      {Array.from({ length: n }).map((_, k) => (
        <text key={`ay${k}`} x={x0 - 13} y={y0 + k * step + size / 2 + 3} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#4a6b62">
          {k}
        </text>
      ))}
      {cells.map(({ i, j, p }) => (
        <rect key={`${i}-${j}`} x={x0 + j * step} y={y0 + i * step} width={size} height={size} rx="3" fill="#2ee6a6" fillOpacity={0.05 + 0.93 * (p / max)} />
      ))}
      <rect x={x0 + step} y={y0 + step} width={size} height={size} rx="3" fill="none" stroke="#0b1322" strokeWidth="1.5" />
      <text x={x0 + (n * step) / 2} y={y0 + n * step + 18} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#4a6b62" letterSpacing="0.12em">
        AWAY GOALS
      </text>
      <text x="80" y={mid} textAnchor="middle" transform={`rotate(-90 80 ${mid})`} fontFamily="Geist Mono, monospace" fontSize="8" fill="#4a6b62" letterSpacing="0.12em">
        HOME GOALS
      </text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#7e89a3" letterSpacing="0.16em">
        DIXON–COLES · 62% OUT-OF-SAMPLE
      </text>
    </svg>
  );
}

// 04 — Nashville: river through neighborhood grid, hotspots.
export function Nashville() {
  const river =
    "M40 40 C 120 90, 100 140, 170 160 S 280 200, 260 260 L 270 280";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[...Array(12)].map((_, i) => (
        <line key={`v${i}`} x1={20 + i * 32} x2={20 + i * 32} y1="30" y2="270" stroke="#3a8a4a" strokeOpacity="0.12" strokeWidth="1" />
      ))}
      {[...Array(8)].map((_, i) => (
        <line key={`h${i}`} x1="20" x2="400" y1={30 + i * 32} y2={30 + i * 32} stroke="#3a8a4a" strokeOpacity="0.12" strokeWidth="1" />
      ))}
      <path d={river} fill="none" stroke="#3a8a4a" strokeWidth="9" strokeOpacity="0.18" strokeLinecap="round" />
      <path d={river} fill="none" stroke="#3a8a4a" strokeWidth="1.5" strokeOpacity="0.6" />
      {([[80, 80, 12, 0.45], [120, 130, 22, 0.85], [210, 110, 16, 0.65], [280, 160, 28, 1], [240, 220, 14, 0.55], [330, 90, 10, 0.4]] as const).map(
        ([x, y, r, o], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#3a8a4a" opacity={o * 0.25} />
            <circle cx={x} cy={y} r="2.6" fill="#3a8a4a" />
          </g>
        ),
      )}
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a8a5e" letterSpacing="0.18em">
        12 NEIGHBORHOODS · 2.3× SPREAD
      </text>
    </svg>
  );
}

// 05 — Portfolio Optimization: efficient frontier + optimal point.
export function Portfolio() {
  const scatter: [number, number][] = [
    [80, 210], [100, 200], [120, 180], [110, 220], [140, 170], [160, 160],
    [150, 200], [180, 150], [200, 140], [220, 130], [195, 170], [230, 160],
    [250, 120], [270, 110], [290, 130], [280, 160], [300, 150], [260, 180],
    [210, 190], [170, 210], [130, 210], [320, 140], [340, 170], [300, 200],
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="50" y1="240" x2="370" y2="240" stroke="#1c1b18" strokeOpacity="0.25" />
      <line x1="50" y1="40" x2="50" y2="240" stroke="#1c1b18" strokeOpacity="0.25" />
      {scatter.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="#1c1b18" opacity="0.35" />
      ))}
      <path d="M70 230 Q 130 170, 200 120 T 360 70" fill="none" stroke="#2a4dbd" strokeWidth="2" />
      <circle cx="230" cy="100" r="8" fill="#2a4dbd" opacity="0.18" />
      <circle cx="230" cy="100" r="3.5" fill="#2a4dbd" />
      <text x="240" y="98" fontFamily="Geist Mono, monospace" fontSize="9" fill="#2a4dbd">tangency</text>
      <text x="370" y="258" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18" opacity="0.55">σ (risk) →</text>
      <text x="56" y="48" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18" opacity="0.55">↑ μ (return)</text>
      <text x="200" y="285" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        MEAN-VARIANCE · BLACK-LITTERMAN
      </text>
    </svg>
  );
}

// 06 — Restaurant reviews: token bars + stars.
export function Restaurant() {
  const tokens = ["service", "salt", "atmosphere", "wait", "view", "price", "portion", "music"];
  const widths = [0.85, 0.42, 0.78, 0.28, 0.66, 0.36, 0.74, 0.5];
  const sentiment = [1, -1, 1, -1, 1, -1, 1, 0];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(50,32)">
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon
            key={i}
            points="0,-7 2,-2 7.5,-2 3,1 5,7 0,3 -5,7 -3,1 -7.5,-2 -2,-2"
            transform={`translate(${i * 22}, 8)`}
            fill="#a4622a"
            opacity={i < 4 ? 1 : 0.2}
          />
        ))}
        <text x="120" y="14" fontFamily="Geist Mono, monospace" fontSize="11" fill="#a4622a">4.1 / 5 · n=2,148</text>
      </g>
      {tokens.map((tok, i) => (
        <g key={tok} transform={`translate(50, ${75 + i * 22})`}>
          <text x="0" y="10" fontFamily="Geist Mono, monospace" fontSize="11" fill="#1c1b18" opacity="0.75">{tok}</text>
          <rect
            x="90"
            y="2"
            width={widths[i] * 240}
            height="9"
            rx="1"
            fill={sentiment[i] > 0 ? "#a4622a" : sentiment[i] < 0 ? "#1c1b18" : "#a8a395"}
            opacity={sentiment[i] !== 0 ? 0.85 : 0.5}
          />
          <text x={94 + widths[i] * 240} y="10" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">
            {sentiment[i] > 0 ? "+" : sentiment[i] < 0 ? "−" : "·"}
          </text>
        </g>
      ))}
    </svg>
  );
}

// 07 — Attrition: org dots + Sankey flow leaving.
export function Attrition() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[...Array(8)].map((_, r) =>
        [...Array(10)].map((_, c) => {
          const x = 36 + c * 24,
            y = 40 + r * 22;
          const isLeaving = c === 9 && (r === 1 || r === 3 || r === 5 || r === 6);
          return (
            <circle
              key={`${r}-${c}`}
              cx={x}
              cy={y}
              r={isLeaving ? 4 : 3}
              fill={isLeaving ? "#6e4ba8" : "#1c1b18"}
              opacity={isLeaving ? 1 : 0.25}
            />
          );
        }),
      )}
      {[62, 106, 150, 172].map((y, i) => (
        <path
          key={i}
          d={`M280 ${y} C 320 ${y}, 340 220, 380 ${230 + i * 10}`}
          fill="none"
          stroke="#6e4ba8"
          strokeWidth="2.2"
          strokeOpacity="0.6"
        />
      ))}
      <rect x="370" y="218" width="22" height="62" rx="2" fill="#6e4ba8" opacity="0.85" />
      <text x="368" y="212" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill="#6e4ba8">14.2% / yr →</text>
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SHAP-EXPLAINED CHURN MODEL
      </text>
    </svg>
  );
}

// 08 — Car sales: silhouettes + price-vs-volume curve.
export function Cars() {
  const Car = ({ x, y, scale = 1, opacity = 1 }: { x: number; y: number; scale?: number; opacity?: number }) => (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M0 16 L8 4 L26 4 L36 0 L60 0 L72 8 L88 8 L92 16 L92 22 L78 22 A6 6 0 0 0 66 22 L26 22 A6 6 0 0 0 14 22 L0 22 Z"
        fill="#1c1b18"
      />
      <circle cx="20" cy="22" r="5" fill="#1c1b18" />
      <circle cx="72" cy="22" r="5" fill="#1c1b18" />
      <circle cx="20" cy="22" r="2" fill="#f6f4ef" />
      <circle cx="72" cy="22" r="2" fill="#f6f4ef" />
    </g>
  );
  const cars: [number, number, number, number][] = [
    [40, 140, 0.55, 0.18], [120, 130, 0.7, 0.32], [70, 180, 0.6, 0.25],
    [180, 168, 0.85, 0.55], [260, 150, 0.95, 0.85], [260, 210, 0.55, 0.2],
    [340, 180, 0.75, 0.45], [40, 220, 0.6, 0.22], [180, 230, 0.8, 0.55],
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <path d="M30 80 C 100 60, 160 100, 220 70 S 360 50, 380 80" fill="none" stroke="#1c1b18" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="3 4" />
      {cars.map(([x, y, s, o], i) => (
        <Car key={i} x={x} y={y} scale={s} opacity={o} />
      ))}
      <rect x="248" y="142" width="92" height="36" fill="none" stroke="#1c1b18" strokeWidth="1" strokeDasharray="2 3" />
      <text x="294" y="138" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18">premium SUVs</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        SEGMENT × PRICE × VOLUME
      </text>
    </svg>
  );
}

// 09 — Birds: migration arc made of dots + bird silhouette.
export function Birds() {
  const dots: [number, number, number][] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    dots.push([40 + t * 320, 200 - Math.sin(t * Math.PI) * 110, t]);
  }
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {dots.map(([x, y, t], i) => (
        <circle key={i} cx={x} cy={y} r={1.5 + t * 1.8} fill="#2a8a8a" opacity={0.25 + t * 0.6} />
      ))}
      <g transform="translate(195, 85) scale(1.2)">
        <path
          d="M0 0 C -10 -8, -22 -8, -30 -2 C -22 -4, -14 -3, -8 0 C -14 1, -20 5, -22 10 C -16 6, -10 5, -4 6 C -1 4, 1 4, 4 6 C 10 5, 16 6, 22 10 C 20 5, 14 1, 8 0 C 14 -3, 22 -4, 30 -2 C 22 -8, 10 -8, 0 0 Z"
          fill="#1c1b18"
        />
      </g>
      <circle cx="40" cy="200" r="4" fill="#2a8a8a" />
      <circle cx="360" cy="200" r="4" fill="#2a8a8a" />
      <text x="40" y="220" fontFamily="Geist Mono, monospace" fontSize="9" fill="#2a8a8a">winter</text>
      <text x="360" y="220" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill="#2a8a8a">summer</text>
      <text x="200" y="280" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a8a5e" letterSpacing="0.18em">
        eBIRD · 48 SPECIES · 6 YR
      </text>
    </svg>
  );
}

// 10 — Internet usage: world dot-map + adoption curves.
export function Internet() {
  const dotMap: [number, number][] = [];
  const blobs: [number, number, number, number][] = [
    [80, 80, 50, 30], [110, 180, 28, 50], [200, 70, 30, 22],
    [220, 140, 36, 50], [280, 90, 70, 40], [320, 200, 30, 18],
  ];
  const land = (x: number, y: number) =>
    blobs.some(([bx, by, rx, ry]) => (x - bx) ** 2 / (rx * rx) + (y - by) ** 2 / (ry * ry) < 1);
  for (let y = 30; y < 220; y += 9) {
    for (let x = 20; x < 380; x += 9) {
      if (land(x, y)) dotMap.push([x, y]);
    }
  }
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {dotMap.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#5ec8c2" opacity={0.45 + (i % 5) * 0.08} />
      ))}
      <g transform="translate(0, 230)">
        <path d="M20 40 C 80 38, 120 30, 180 18 S 320 4, 380 2" fill="none" stroke="#5ec8c2" strokeWidth="1.6" />
        <path d="M20 46 C 80 44, 120 38, 180 28 S 320 14, 380 10" fill="none" stroke="#5ec8c2" strokeWidth="1.4" opacity="0.6" />
        <path d="M20 52 C 80 50, 120 46, 180 38 S 320 26, 380 20" fill="none" stroke="#5ec8c2" strokeWidth="1.2" opacity="0.35" />
      </g>
      <text x="200" y="294" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5ec8c2" letterSpacing="0.18em">
        ADOPTION · 1990 → 2022
      </text>
    </svg>
  );
}

// 11 — Lyft: block plan with pickup density heat.
export function Lyft() {
  const pins: [number, number][] = [
    [170, 90], [200, 110], [220, 80], [180, 130], [240, 140],
    [200, 160], [160, 110], [230, 110], [190, 100],
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[...Array(8)].map((_, r) =>
        [...Array(11)].map((_, c) => {
          const dx = c * 32 + 28,
            dy = r * 28 + 24;
          const dist = Math.sqrt((c - 5) ** 2 + (r - 3) ** 2);
          const heat = Math.max(0, 1 - dist / 4);
          return (
            <rect key={`${r}-${c}`} x={dx} y={dy} width={22} height={18} rx={1.5} fill="#e0457b" opacity={0.07 + heat * 0.55} />
          );
        }),
      )}
      {pins.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3.2" fill="#e0457b" />
          <circle cx={x} cy={y} r="9" fill="#e0457b" opacity="0.18" />
        </g>
      ))}
      <path d="M70 220 Q 180 200, 240 140 T 360 60" fill="none" stroke="#1c1b18" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="70" cy="220" r="4" fill="#1c1b18" />
      <circle cx="360" cy="60" r="4" fill="#e0457b" />
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        PICKUP DENSITY · MARKET STUDY
      </text>
    </svg>
  );
}

// 12 — PT-Assist: pose skeleton with YOLO keypoints, knee angle, rep counter.
export function PTAssist() {
  const joints: Record<string, [number, number]> = {
    head: [200, 70], nose: [200, 75],
    lsh: [180, 105], rsh: [220, 105],
    lel: [165, 140], rel: [235, 140],
    lwr: [155, 175], rwr: [245, 175],
    hip: [200, 160], lhip: [188, 162], rhip: [212, 162],
    lkn: [175, 215], rkn: [225, 215],
    lan: [170, 260], ran: [230, 260],
  };
  const skel: [string, string][] = [
    ["lsh", "rsh"], ["lsh", "lel"], ["lel", "lwr"], ["rsh", "rel"], ["rel", "rwr"],
    ["lsh", "lhip"], ["rsh", "rhip"], ["lhip", "rhip"],
    ["lhip", "lkn"], ["lkn", "lan"], ["rhip", "rkn"], ["rkn", "ran"],
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[0.25, 0.5, 0.75].map((t, i) => (
        <line key={`v${i}`} x1={400 * t} x2={400 * t} y1="0" y2="300" stroke="#2a6fc4" strokeOpacity="0.06" />
      ))}
      {[0.25, 0.5, 0.75].map((t, i) => (
        <line key={`h${i}`} x1="0" x2="400" y1={300 * t} y2={300 * t} stroke="#2a6fc4" strokeOpacity="0.06" />
      ))}
      {([[18, 18, 1, 1], [382, 18, -1, 1], [18, 282, 1, -1], [382, 282, -1, -1]] as const).map(
        ([x, y, dx, dy], i) => (
          <g key={i} stroke="#2a6fc4" strokeWidth="1.5" strokeOpacity="0.7" fill="none">
            <line x1={x} y1={y} x2={x + 14 * dx} y2={y} />
            <line x1={x} y1={y} x2={x} y2={y + 14 * dy} />
          </g>
        ),
      )}
      {skel.map(([a, b], i) => (
        <line key={i} x1={joints[a][0]} y1={joints[a][1]} x2={joints[b][0]} y2={joints[b][1]} stroke="#1c1b18" strokeWidth="2" />
      ))}
      <circle cx={joints.head[0]} cy={joints.head[1]} r="14" fill="none" stroke="#1c1b18" strokeWidth="2" />
      {Object.values(joints).map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#2a6fc4" opacity="0.18" />
          <circle cx={x} cy={y} r="2.6" fill="#2a6fc4" />
        </g>
      ))}
      <path
        d={`M ${joints.lhip[0]} ${joints.lhip[1]} L ${joints.lkn[0]} ${joints.lkn[1]} L ${joints.lan[0]} ${joints.lan[1]}`}
        fill="none"
        stroke="#2a6fc4"
        strokeWidth="3"
        strokeOpacity="0.4"
      />
      <text x={joints.lkn[0] - 26} y={joints.lkn[1] + 4} fontFamily="Geist Mono, monospace" fontSize="10" fill="#2a6fc4">94°</text>
      <g transform="translate(290, 32)">
        <rect x="0" y="0" width="86" height="36" rx="4" fill="#1c1b18" />
        <text x="10" y="14" fontFamily="Geist Mono, monospace" fontSize="8" fill="#9c9889" letterSpacing="0.12em">REP · FORM</text>
        <text x="10" y="30" fontFamily="Geist Mono, monospace" fontSize="14" fill="#fff">07 · OK</text>
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#2a6fc4" letterSpacing="0.18em">
        YOLO11 POSE · REAL-TIME FORM CHECK
      </text>
    </svg>
  );
}

// 13 — Saban Realty: Saba island silhouette + Mt. Scenery + property pin.
export function Saba() {
  const island =
    "M 80 200 C 100 195, 110 190, 130 188 C 150 186, 165 165, 180 130 C 195 90, 210 70, 220 80 C 232 95, 240 130, 255 155 C 270 178, 290 188, 310 192 C 330 195, 340 200, 320 205";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[...Array(7)].map((_, i) => (
        <path
          key={i}
          d={`M 0 ${190 + i * 14} Q 50 ${186 + i * 14}, 100 ${190 + i * 14} T 200 ${190 + i * 14} T 300 ${190 + i * 14} T 400 ${190 + i * 14}`}
          fill="none"
          stroke="#0f6b5e"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      ))}
      <path d={`${island} L 320 205 L 80 205 Z`} fill="#0f6b5e" opacity="0.18" />
      <path d={island} fill="none" stroke="#0f6b5e" strokeWidth="1.8" />
      <line x1="220" y1="80" x2="280" y2="50" stroke="#0f6b5e" strokeWidth="1" strokeDasharray="2 3" />
      <text x="284" y="48" fontFamily="Geist Mono, monospace" fontSize="9" fill="#0f6b5e">Mt. Scenery · 877m</text>
      <g transform="translate(160, 175)">
        <path d="M 0 0 C -8 -8, -8 -20, 0 -22 C 8 -20, 8 -8, 0 0 Z" fill="#0f6b5e" />
        <circle cx="0" cy="-14" r="3.5" fill="#fff" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#0f6b5e" strokeWidth="1" strokeDasharray="1 2" />
      </g>
      <text x="170" y="184" fontFamily="Geist Mono, monospace" fontSize="9" fill="#0f6b5e">Windwardside</text>
      <text x="20" y="42" fontFamily="Geist Mono, monospace" fontSize="10" fill="#0f6b5e" opacity="0.7">17.63°N</text>
      <text x="20" y="56" fontFamily="Geist Mono, monospace" fontSize="10" fill="#0f6b5e" opacity="0.7">63.23°W</text>
      <g transform="translate(355, 50)">
        <circle r="14" fill="none" stroke="#0f6b5e" strokeWidth="0.8" opacity="0.6" />
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#0f6b5e" strokeWidth="0.8" opacity="0.6" />
        <line x1="-12" y1="0" x2="12" y2="0" stroke="#0f6b5e" strokeWidth="0.8" opacity="0.6" />
        <text x="0" y="-16" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#0f6b5e">N</text>
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#0f6b5e" letterSpacing="0.18em">
        SABA · 5 SQ MI · NETHERLANDS ANTILLES
      </text>
    </svg>
  );
}

// 14 — Letterboxd random: film card flipper.
export function Letterboxd() {
  const Card = ({
    x, y, rot, cardFill, opacity, dot1, dot2, dot3,
  }: {
    x: number; y: number; rot: number; cardFill: string; opacity: number;
    dot1: string; dot2: string; dot3: string;
  }) => (
    <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={opacity}>
      <rect x="-32" y="-46" width="64" height="92" rx="4" fill={cardFill} />
      <rect x="-32" y="-46" width="64" height="92" rx="4" fill="none" stroke="#5ec8c2" strokeOpacity="0.15" />
      <rect x="-22" y="-36" width="44" height="48" rx="2" fill="#5ec8c2" opacity="0.08" />
      <circle cx="-14" cy="22" r="2" fill={dot1} />
      <circle cx="-7" cy="22" r="2" fill={dot2} />
      <circle cx="0" cy="22" r="2" fill={dot3} />
      <circle cx="7" cy="22" r="2" fill="#3a3a3a" />
      <circle cx="14" cy="22" r="2" fill="#3a3a3a" />
      <rect x="-22" y="32" width="34" height="2" rx="1" fill="#fff" opacity="0.4" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <path d="M 80 60 Q 140 30, 220 60" fill="none" stroke="#ff8000" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
      <path d="M 200 240 Q 280 270, 340 240" fill="none" stroke="#ff8000" strokeWidth="1" strokeDasharray="2 3" opacity="0.5" />
      <Card x={120} y={150} rot={-14} cardFill="#2a2a2a" opacity={0.55} dot1="#3a3a3a" dot2="#3a3a3a" dot3="#3a3a3a" />
      <Card x={280} y={150} rot={11} cardFill="#2a2a2a" opacity={0.6} dot1="#3a3a3a" dot2="#3a3a3a" dot3="#3a3a3a" />
      <g>
        <Card x={200} y={150} rot={-2} cardFill="#262625" opacity={1} dot1="#ff8000" dot2="#ff8000" dot3="#ff8000" />
        <rect x="166" y="100" width="68" height="96" rx="5" fill="none" stroke="#ff8000" strokeWidth="1.5" transform="rotate(-2 200 150)" />
      </g>
      <g transform="translate(40, 252)">
        <rect width="24" height="24" rx="5" fill="none" stroke="#ff8000" strokeWidth="1.5" />
        <circle cx="7" cy="7" r="1.8" fill="#ff8000" />
        <circle cx="17" cy="7" r="1.8" fill="#ff8000" />
        <circle cx="12" cy="12" r="1.8" fill="#ff8000" />
        <circle cx="7" cy="17" r="1.8" fill="#ff8000" />
        <circle cx="17" cy="17" r="1.8" fill="#ff8000" />
      </g>
      <text x="74" y="269" fontFamily="Geist Mono, monospace" fontSize="11" fill="#ff8000">→ pick one</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#9c9889" letterSpacing="0.18em">
        CLOUDFLARE WORKER · LIVE TOOL
      </text>
    </svg>
  );
}

// 15 — AI Sports Commentary: stadium + speech bubble + waveform.
export function Commentary() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <ellipse cx="200" cy="270" rx="180" ry="36" fill="#8a3a00" opacity="0.08" />
      <ellipse cx="200" cy="270" rx="140" ry="26" fill="#8a3a00" opacity="0.1" />
      <ellipse cx="200" cy="270" rx="96" ry="18" fill="#8a3a00" opacity="0.12" />
      <ellipse cx="200" cy="270" rx="50" ry="10" fill="none" stroke="#8a3a00" strokeWidth="1" strokeOpacity="0.45" />
      <line x1="200" y1="262" x2="200" y2="278" stroke="#8a3a00" strokeOpacity="0.45" />
      <g transform="translate(60, 50)">
        <rect x="0" y="0" width="200" height="60" rx="6" fill="#fff" stroke="#8a3a00" strokeOpacity="0.4" />
        <text x="14" y="22" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a3a00" letterSpacing="0.12em">▎AI COMMENTATOR</text>
        <text x="14" y="40" fontFamily="Inter, sans-serif" fontSize="11" fill="#1c1b18">&quot;Third down, two yards.</text>
        <text x="14" y="54" fontFamily="Inter, sans-serif" fontSize="11" fill="#1c1b18">Shotgun. He&apos;s looking deep—&quot;</text>
        <path d="M30 60 L 38 70 L 50 60 Z" fill="#fff" stroke="#8a3a00" strokeOpacity="0.4" />
      </g>
      <g transform="translate(40, 150)">
        {Array.from({ length: 60 }).map((_, i) => {
          const h = 4 + Math.abs(Math.sin(i * 0.4) * 18 + Math.cos(i * 0.7) * 8);
          return (
            <rect key={i} x={i * 5.5} y={20 - h / 2} width="2" height={h} rx="1" fill="#8a3a00" opacity={0.6 + Math.sin(i * 0.3) * 0.3} />
          );
        })}
      </g>
      <text x="50" y="200" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a3a00" letterSpacing="0.12em">▎HUME TTS · 1.2s LATENCY</text>
      <g transform="translate(280, 130)">
        <rect width="92" height="22" rx="3" fill="#8a3a00" opacity="0.12" />
        <text x="10" y="15" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a3a00">RAG · 18K plays</text>
      </g>
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a3a00" letterSpacing="0.18em">
        LLM · TTS · RAG PIPELINE
      </text>
    </svg>
  );
}

// 16 — FraudGuard-AI: transaction stream + score gauge.
export function FraudGuard() {
  const txns = [
    { v: 24.5, ok: true }, { v: 187.2, ok: true }, { v: 3.99, ok: true },
    { v: 9842.0, ok: false }, { v: 56.3, ok: true }, { v: 412.8, ok: true },
    { v: 19.99, ok: true }, { v: 78.45, ok: true },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(80, 100)">
        <path d="M -50 0 A 50 50 0 0 1 50 0" fill="none" stroke="#e5e1d6" strokeWidth="10" strokeLinecap="round" />
        <path d="M -50 0 A 50 50 0 0 1 38 -32" fill="none" stroke="#c43838" strokeWidth="10" strokeLinecap="round" />
        <line x1="0" y1="0" x2="32" y2="-38" stroke="#1c1b18" strokeWidth="2.5" strokeLinecap="round" />
        <circle r="4" fill="#1c1b18" />
        <text x="0" y="22" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c1b18" letterSpacing="0.12em">RISK SCORE</text>
        <text x="0" y="40" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="22" fill="#c43838">0.94</text>
      </g>
      <g transform="translate(180, 50)">
        <text x="0" y="0" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.12em">▎LIVE STREAM</text>
        {txns.map((t, i) => {
          const y = 12 + i * 24;
          return (
            <g key={i} opacity={t.ok ? 0.5 : 1}>
              <rect
                x="0" y={y} width="180" height="18" rx="3"
                fill={t.ok ? "#fff" : "#fde8e8"}
                stroke={t.ok ? "#e5e1d6" : "#c43838"}
                strokeOpacity={t.ok ? 1 : 0.7}
              />
              <circle cx="10" cy={y + 9} r="3" fill={t.ok ? "#3a8a4a" : "#c43838"} />
              <text x="22" y={y + 13} fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c1b18">
                txn_{(7461 + i).toString(16)}
              </text>
              <text x="170" y={y + 13} textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="10" fill={t.ok ? "#5a554a" : "#c43838"}>
                ${t.v.toFixed(2)}
              </text>
              {!t.ok && (
                <text x="186" y={y + 13} fontFamily="Geist Mono, monospace" fontSize="9" fill="#c43838">⚑</text>
              )}
            </g>
          );
        })}
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        XGBOOST · FASTAPI · LIVE DASHBOARD
      </text>
    </svg>
  );
}

// 17 — Hume Voice Demo: radial waveform + two model chips.
export function HumeVoice() {
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(200, 150)">
        {Array.from({ length: 64 }).map((_, i) => {
          const angle = (i / 64) * Math.PI * 2 - Math.PI / 2;
          const len = 18 + Math.abs(Math.sin(i * 0.5) * 28 + Math.cos(i * 0.31) * 14);
          return (
            <line
              key={i}
              x1={Math.cos(angle) * 64}
              y1={Math.sin(angle) * 64}
              x2={Math.cos(angle) * (64 + len)}
              y2={Math.sin(angle) * (64 + len)}
              stroke="#6e4ba8"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity={0.4 + Math.sin(i * 0.4) * 0.3}
            />
          );
        })}
        <circle r="56" fill="none" stroke="#6e4ba8" strokeWidth="0.8" opacity="0.4" />
        <circle r="48" fill="#6e4ba8" opacity="0.08" />
        <circle r="6" fill="#6e4ba8" />
      </g>
      <g transform="translate(36, 36)">
        <rect width="80" height="26" rx="13" fill="#6e4ba8" />
        <text x="14" y="17" fontFamily="Geist Mono, monospace" fontSize="10" fill="#fff">● Claude</text>
      </g>
      <g transform="translate(120, 36)">
        <rect width="80" height="26" rx="13" fill="none" stroke="#6e4ba8" strokeWidth="1" />
        <text x="14" y="17" fontFamily="Geist Mono, monospace" fontSize="10" fill="#6e4ba8">○ GPT-4</text>
      </g>
      <text x="208" y="50" fontFamily="Geist Mono, monospace" fontSize="14" fill="#6e4ba8">⇄</text>
      <text x="232" y="50" fontFamily="Geist Mono, monospace" fontSize="11" fill="#6e4ba8">live swap</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#6e4ba8" letterSpacing="0.18em">
        VOICE AGENT · STREAMLIT
      </text>
    </svg>
  );
}

// 18 — Marvel Rivals Assistant: hex grid of heroes, optimal team highlighted.
export function MarvelRivals() {
  const cols = 7,
    rows = 5,
    r = 17;
  const dx = r * Math.sqrt(3);
  const dy = r * 1.5;
  const suggested = new Set(["2-1", "3-2", "4-1"]);
  const hexes: { x: number; y: number; key: string; suggested: boolean }[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      hexes.push({
        x: 50 + col * dx + (row % 2 === 1 ? dx / 2 : 0),
        y: 60 + row * dy,
        key: `${col}-${row}`,
        suggested: suggested.has(`${col}-${row}`),
      });
    }
  }
  const hexPath = (cx: number, cy: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
    }
    return "M " + pts.join(" L ") + " Z";
  };
  const at = (key: string) => hexes.find((h) => h.key === key)!;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {hexes.map((h) => (
        <g key={h.key}>
          <path
            d={hexPath(h.x, h.y)}
            fill={h.suggested ? "#e0457b" : "#1c1b18"}
            fillOpacity={h.suggested ? 0.85 : 0.08}
            stroke={h.suggested ? "#e0457b" : "#1c1b18"}
            strokeWidth="1"
            strokeOpacity={h.suggested ? 1 : 0.25}
          />
          {h.suggested && <circle cx={h.x} cy={h.y} r="4" fill="#fff" />}
        </g>
      ))}
      <g stroke="#e0457b" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" fill="none">
        <line x1={at("2-1").x} y1={at("2-1").y} x2={at("3-2").x} y2={at("3-2").y} />
        <line x1={at("3-2").x} y1={at("3-2").y} x2={at("4-1").x} y2={at("4-1").y} />
      </g>
      <g transform="translate(40, 250)">
        <rect width="180" height="28" rx="14" fill="#1c1b18" />
        <circle cx="14" cy="14" r="4" fill="#e0457b" />
        <text x="26" y="18" fontFamily="Geist Mono, monospace" fontSize="11" fill="#fff">SUGGESTED · 92% synergy</text>
      </g>
      <text x="360" y="290" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        TEAM COMP · LLM ADVISOR
      </text>
    </svg>
  );
}

// 19 — Bison Chat: LLM router diagram, prompt fans out to 3 models.
export function BisonChat() {
  const models = [
    { label: "haiku", y: 80, selected: false },
    { label: "sonnet", y: 140, selected: true },
    { label: "opus", y: 200, selected: false },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(40, 140)">
        <rect width="80" height="28" rx="4" fill="#1c2b5e" />
        <text x="40" y="18" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#fff">prompt</text>
      </g>
      <g transform="translate(170, 140)">
        <rect width="60" height="28" rx="4" fill="none" stroke="#1c2b5e" strokeWidth="1.5" />
        <text x="30" y="18" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#1c2b5e">router</text>
        <g transform="translate(30, -12)">
          <ellipse cx="0" cy="0" rx="14" ry="7" fill="#1c2b5e" />
          <ellipse cx="-9" cy="-3" rx="6" ry="5" fill="#1c2b5e" />
          <line x1="-12" y1="-7" x2="-15" y2="-12" stroke="#1c2b5e" strokeWidth="1.6" />
          <line x1="-7" y1="-7" x2="-9" y2="-12" stroke="#1c2b5e" strokeWidth="1.6" />
        </g>
      </g>
      {models.map((m) => (
        <g key={m.label}>
          <line
            x1="230" y1="154" x2="290" y2={m.y + 14}
            stroke="#1c2b5e"
            strokeWidth={m.selected ? 2.5 : 1}
            strokeOpacity={m.selected ? 0.9 : 0.3}
            strokeDasharray={m.selected ? "0" : "3 4"}
          />
          <g transform={`translate(290, ${m.y})`}>
            <rect width="90" height="28" rx="4" fill={m.selected ? "#1c2b5e" : "#fff"} stroke="#1c2b5e" strokeWidth="1.2" />
            <text x="45" y="18" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill={m.selected ? "#fff" : "#1c2b5e"}>
              {m.label}
            </text>
          </g>
          {m.selected && (
            <text x="385" y="158" fontFamily="Geist Mono, monospace" fontSize="14" fill="#1c2b5e">✓</text>
          )}
        </g>
      ))}
      <line x1="120" y1="154" x2="168" y2="154" stroke="#1c2b5e" strokeWidth="1.5" />
      <polygon points="166,154 162,151 162,157" fill="#1c2b5e" />
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#1c2b5e" letterSpacing="0.18em">
        LLM PROXY · LIPSCOMB TEACHING DEMO
      </text>
    </svg>
  );
}

// 20 — Physics Museum: parabolic trajectory on a faint physics grid + equation
// label, with a tiny ramp + ball corner motif.
export function PhysicsMuseum() {
  const accent = "#7ba4ff";
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 60; i++) {
    const x = 40 + i * 5.5;
    const t = i;
    const yPhys = -0.0035 * t * t + 0.21 * t;
    const y = 230 - yPhys * 110;
    pts.push([x, y]);
  }
  const path = "M " + pts.map((p) => p.join(",")).join(" L ");
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {Array.from({ length: 11 }).map((_, i) => (
        <line
          key={`v${i}`}
          x1={40 + i * 32}
          x2={40 + i * 32}
          y1="20"
          y2="240"
          stroke={accent}
          strokeOpacity="0.08"
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <line
          key={`h${i}`}
          x1="40"
          x2="360"
          y1={20 + i * 36}
          y2={20 + i * 36}
          stroke={accent}
          strokeOpacity="0.08"
        />
      ))}
      <line x1="40" y1="230" x2="360" y2="230" stroke={accent} strokeOpacity="0.45" />
      <line x1="40" y1="20" x2="40" y2="230" stroke={accent} strokeOpacity="0.45" />
      {pts
        .filter((_, i) => i % 3 === 0)
        .map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill={accent} opacity="0.5" />
        ))}
      <path d={path} fill="none" stroke={accent} strokeWidth="2.5" />
      <circle cx="40" cy="230" r="4" fill={accent} />
      <g>
        <circle cx={pts[30][0]} cy={pts[30][1]} r="5" fill={accent} />
        <circle cx={pts[30][0]} cy={pts[30][1]} r="11" fill={accent} opacity="0.2" />
        <line
          x1={pts[30][0]}
          y1={pts[30][1] - 14}
          x2={pts[30][0]}
          y2={pts[30][1] - 28}
          stroke={accent}
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <text
          x={pts[30][0]}
          y={pts[30][1] - 32}
          textAnchor="middle"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill={accent}
        >
          apex
        </text>
      </g>
      <g transform="translate(310, 220)">
        <path d="M 0 18 L 36 0 L 36 18 Z" fill={accent} opacity="0.25" />
        <line x1="0" y1="18" x2="36" y2="18" stroke={accent} strokeOpacity="0.5" />
        <circle cx="32" cy="3" r="3" fill={accent} />
      </g>
      <g transform="translate(50, 38)">
        <rect width="172" height="22" rx="3" fill={accent} opacity="0.12" />
        <text x="10" y="15" fontFamily="Geist Mono, monospace" fontSize="11" fill={accent}>
          x = ½at² + v₀t + x₀
        </text>
      </g>
      <text
        x="40"
        y="270"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        EXHIBIT 01 · PROJECTILE
      </text>
      <text
        x="360"
        y="270"
        textAnchor="end"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        opacity="0.55"
        letterSpacing="0.18em"
      >
        UNITY 6 · WEBGL
      </text>
    </svg>
  );
}

// 21 — Apex Finance: balance card, 6-month spend bars, transaction rows.
export function ApexFinance() {
  const accent = "#1f7a4b";
  const months = ["J", "F", "M", "A", "M", "J"];
  const heights = [42, 56, 38, 64, 50, 72];
  const rows: Array<{ merchant: string; amt: string; pos: boolean; faint?: boolean }> = [
    { merchant: "ACH · Robinhood Transfer", amt: "+$1,200.00", pos: true },
    { merchant: "Brick House Coffee · Nash", amt: "−$6.40", pos: false },
    { merchant: "Plaid · Bank Link", amt: "+$0.01", pos: true, faint: true },
    { merchant: "Whole Foods · Nashville", amt: "−$84.22", pos: false },
    { merchant: "Lipscomb Bookstore", amt: "−$140.00", pos: false },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(30, 28)">
        <rect width="200" height="78" rx="6" fill={accent} />
        <text
          x="14"
          y="22"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill="#fff"
          opacity="0.7"
          letterSpacing="0.12em"
        >
          ▎AVAILABLE BALANCE
        </text>
        <text x="14" y="52" fontFamily="Geist Mono, monospace" fontSize="22" fill="#fff">
          $12,487.30
        </text>
        <text
          x="14"
          y="68"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill="#fff"
          opacity="0.7"
        >
          ▴ +$842 this month
        </text>
        <rect x="166" y="18" width="20" height="14" rx="2" fill="#fff" opacity="0.5" />
      </g>
      <g transform="translate(240, 28)">
        <text
          x="0"
          y="10"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill={accent}
          letterSpacing="0.1em"
        >
          ▎6-MO SPEND
        </text>
        {heights.map((h, i) => (
          <g key={i}>
            <rect
              x={i * 22}
              y={78 - h}
              width="14"
              height={h}
              rx="1.5"
              fill={accent}
              opacity={0.35 + i * 0.1}
            />
            <text
              x={i * 22 + 7}
              y="94"
              textAnchor="middle"
              fontFamily="Geist Mono, monospace"
              fontSize="9"
              fill={accent}
              opacity="0.5"
            >
              {months[i]}
            </text>
          </g>
        ))}
      </g>
      <g transform="translate(30, 132)">
        <text
          x="0"
          y="10"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill={accent}
          letterSpacing="0.1em"
        >
          ▎RECENT
        </text>
        {rows.map((t, i) => (
          <g key={i} transform={`translate(0, ${22 + i * 24})`}>
            <line x1="0" x2="340" y1="0" y2="0" stroke={accent} strokeOpacity="0.15" />
            <circle
              cx="8"
              cy="14"
              r="3"
              fill={t.pos ? accent : "#a4622a"}
              opacity={t.faint ? 0.4 : 1}
            />
            <text
              x="20"
              y="17"
              fontFamily="Inter, sans-serif"
              fontSize="11"
              fill="#1c1b18"
              opacity={t.faint ? 0.45 : 0.85}
            >
              {t.merchant}
            </text>
            <text
              x="340"
              y="17"
              textAnchor="end"
              fontFamily="Geist Mono, monospace"
              fontSize="11"
              fill={t.pos ? accent : "#a4622a"}
              opacity={t.faint ? 0.45 : 0.95}
            >
              {t.amt}
            </text>
          </g>
        ))}
      </g>
      <text
        x="200"
        y="290"
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        PLAID · DWOLLA · NEXT.JS 14
      </text>
    </svg>
  );
}

// 22 — LineUp: script page with one character's lines accented, spotlight cone,
// tiny play glyph at the bottom.
export function LineUp() {
  const accent = "#7853c4";
  const lines: Array<{ who: string; accent: boolean; width: number }> = [
    { who: "JULIET", accent: true, width: 160 },
    { who: "ROMEO", accent: false, width: 130 },
    { who: "ROMEO", accent: false, width: 174 },
    { who: "JULIET", accent: true, width: 142 },
    { who: "JULIET", accent: true, width: 196 },
    { who: "NURSE", accent: false, width: 120 },
    { who: "JULIET", accent: true, width: 156 },
    { who: "ROMEO", accent: false, width: 184 },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <defs>
        <linearGradient id="lu-spot" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M 200 0 L 80 280 L 320 280 Z" fill="url(#lu-spot)" />
      <line x1="180" y1="0" x2="180" y2="6" stroke={accent} strokeWidth="3" />
      <line x1="220" y1="0" x2="220" y2="6" stroke={accent} strokeWidth="3" />
      <g transform="translate(74, 28)">
        <rect width="252" height="244" rx="3" fill="#fff" stroke={accent} strokeOpacity="0.2" />
        <path d="M 240 0 L 252 0 L 252 12 Z" fill={accent} opacity="0.12" />
        {lines.map((line, i) => {
          const y = 32 + i * 24;
          const c = line.accent ? accent : "#1c1b18";
          const op = line.accent ? 1 : 0.18;
          return (
            <g key={i} transform={`translate(20, ${y})`}>
              <text
                x="0"
                y="0"
                fontFamily="Geist Mono, monospace"
                fontSize="9.5"
                fill={c}
                opacity={op * 0.9}
                letterSpacing="0.12em"
              >
                {line.who}
              </text>
              <rect x="0" y="6" width={line.width} height="3" rx="1.5" fill={c} opacity={op * 0.85} />
              <rect
                x="0"
                y="12"
                width={line.width - 30}
                height="3"
                rx="1.5"
                fill={c}
                opacity={op * 0.6}
              />
            </g>
          );
        })}
      </g>
      <g transform="translate(200, 270)">
        <circle r="14" fill="none" stroke={accent} strokeWidth="1.3" opacity="0.6" />
        <polygon points="-4,-6 6,0 -4,6" fill={accent} />
      </g>
    </svg>
  );
}

// 23 — Air Canvas: hand silhouette + dotted 3D stroke trail on a perspective grid.
export function AirCanvas() {
  const accent = "#2a6fc4";
  const horizLines = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    const y = 200 + t * 80;
    const stretchX = 200 - t * 160;
    return (
      <line
        key={`gh${i}`}
        x1={200 - stretchX}
        y1={y}
        x2={200 + stretchX}
        y2={y}
        stroke={accent}
        strokeOpacity={0.16 + t * 0.15}
      />
    );
  });
  const vertLines = Array.from({ length: 13 }, (_, idx) => {
    const i = idx - 6;
    const x = 200 + i * 26;
    return (
      <line
        key={`gv${i}`}
        x1={x}
        y1="200"
        x2={200 + i * 6}
        y2="280"
        stroke={accent}
        strokeOpacity="0.18"
      />
    );
  });
  const trail: Array<{ x: number; y: number; r: number; opacity: number }> = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26;
    const x = 110 + t * 220;
    const y = 170 - Math.sin(t * Math.PI) * 70 + Math.cos(t * Math.PI * 2) * 8;
    const depth = 0.4 + (1 - t) * 0.85;
    const r = 1.5 + depth * 4;
    trail.push({ x, y, r, opacity: depth });
  }
  const last = trail[trail.length - 1];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {horizLines}
      {vertLines}
      <g transform="translate(48, 120)">
        <path
          d="M 0 20 L 0 64 Q 0 76 12 76 L 50 76 Q 62 76 62 64 L 62 30 Z"
          fill="#1c1b18"
          opacity="0.85"
        />
        <path d="M 0 30 Q -10 26, -14 14 L -10 8 Q -2 12, 2 22 Z" fill="#1c1b18" opacity="0.85" />
        <path d="M 14 30 L 14 -8 Q 22 -10, 26 -8 L 26 30 Z" fill="#1c1b18" opacity="0.85" />
        <circle cx="20" cy="-6" r="6" fill={accent} opacity="0.35" />
        <circle cx="20" cy="-6" r="2.5" fill={accent} />
        <path d="M 30 30 L 30 4 Q 38 2, 42 4 L 42 30 Z" fill="#1c1b18" opacity="0.5" />
        <path d="M 46 30 L 46 8 Q 53 6, 56 8 L 56 30 Z" fill="#1c1b18" opacity="0.45" />
        <path d="M 58 30 L 58 14 Q 64 12, 66 14 L 66 30 Z" fill="#1c1b18" opacity="0.4" />
      </g>
      {trail.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={accent} opacity={d.opacity} />
      ))}
      <g>
        <circle cx={last.x} cy={last.y} r={11} fill={accent} opacity="0.2" />
        <circle cx={last.x} cy={last.y} r={3.5} fill={accent} />
      </g>
      <g transform="translate(40, 36)">
        <circle r="4" fill={accent} />
        <circle r="9" fill={accent} opacity="0.2" />
        <text x="14" y="4" fontFamily="Geist Mono, monospace" fontSize="9.5" fill={accent}>
          LIVE · 3 peers
        </text>
      </g>
      <text
        x="200"
        y="290"
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        MEDIAPIPE · THREE.JS · SOCKET.IO
      </text>
    </svg>
  );
}

// 24 — Audio Visualizer (dark): frequency bars across the bottom, sine waveform
// mid-frame, mic glyph + 44.1 kHz · LOCAL label.
export function AudioVisualizer() {
  const accent = "#5ec8c2";
  const bars: number[] = [];
  for (let i = 0; i < 36; i++) {
    const seed = Math.sin(i * 1.7 + 3.1) * 0.5 + Math.sin(i * 0.4) * 0.5;
    const env = Math.sin((i / 35) * Math.PI) * 0.6 + 0.3;
    const h = Math.max(6, (seed * 0.5 + env) * 110);
    bars.push(h);
  }
  const wavePts: Array<[number, number]> = [];
  for (let i = 0; i <= 80; i++) {
    const x = 30 + i * 4.4;
    const y = 110 + Math.sin(i * 0.32) * 28 + Math.sin(i * 0.11) * 8;
    wavePts.push([x, y]);
  }
  const wavePath = "M " + wavePts.map((p) => p.join(",")).join(" L ");
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <defs>
        <linearGradient id="av-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <line
        x1="20"
        y1="110"
        x2="380"
        y2="110"
        stroke={accent}
        strokeOpacity="0.18"
        strokeDasharray="2 3"
      />
      <path d={wavePath} fill="none" stroke={accent} strokeWidth="2" opacity="0.85" />
      <path d={wavePath} fill="none" stroke={accent} strokeWidth="6" opacity="0.18" />
      {bars.map((h, i) => {
        const x = 30 + i * 10;
        const y = 240 - h;
        return <rect key={i} x={x} y={y} width="6" height={h} rx="1.5" fill="url(#av-bar)" />;
      })}
      <line x1="20" y1="240" x2="380" y2="240" stroke={accent} strokeOpacity="0.4" />
      <g transform="translate(32, 32)">
        <rect x="0" y="0" width="14" height="20" rx="7" fill="none" stroke={accent} strokeWidth="1.5" />
        <path
          d="M -3 16 Q -3 26, 7 26 Q 17 26, 17 16"
          fill="none"
          stroke={accent}
          strokeWidth="1.2"
        />
        <line x1="7" y1="26" x2="7" y2="32" stroke={accent} strokeWidth="1.2" />
        <line x1="2" y1="32" x2="12" y2="32" stroke={accent} strokeWidth="1.2" />
        <text
          x="26"
          y="14"
          fontFamily="Geist Mono, monospace"
          fontSize="9.5"
          fill={accent}
          letterSpacing="0.08em"
        >
          44.1 kHz
        </text>
        <text
          x="26"
          y="26"
          fontFamily="Geist Mono, monospace"
          fontSize="9.5"
          fill={accent}
          opacity="0.55"
          letterSpacing="0.08em"
        >
          LOCAL
        </text>
      </g>
      <g transform="translate(348, 38)" opacity="0.8">
        <circle r="6" fill="none" stroke={accent} />
        <circle r="10" fill="none" stroke={accent} opacity="0.5" />
        <circle r="14" fill="none" stroke={accent} opacity="0.25" />
      </g>
      <text
        x="200"
        y="276"
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        SVELTEKIT · WEB AUDIO API
      </text>
    </svg>
  );
}

// 25 — Olist Warehouse: pipeline boxes (Source → Snowflake → Marts → Charts)
// with a small star-schema diagram tucked underneath.
export function OlistWarehouse() {
  const accent = "#2a6fc4";
  const ink = "#1c1b18";
  // pipeline node positions
  const nodes = [
    { x: 22, y: 60, label: "CSV", sub: "raw" },
    { x: 110, y: 60, label: "RAW", sub: "load" },
    { x: 198, y: 60, label: "STG", sub: "dbt" },
    { x: 286, y: 60, label: "MART", sub: "star" },
  ];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text
        x="22"
        y="36"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        WAREHOUSE · STAR SCHEMA
      </text>
      {nodes.map((n, i) => (
        <g key={i}>
          <rect
            x={n.x}
            y={n.y}
            width="76"
            height="46"
            rx="4"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <text
            x={n.x + 38}
            y={n.y + 22}
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="11"
            fill={ink}
            letterSpacing="0.06em"
          >
            {n.label}
          </text>
          <text
            x={n.x + 38}
            y={n.y + 36}
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="8"
            fill={accent}
            opacity="0.7"
            letterSpacing="0.1em"
          >
            {n.sub}
          </text>
          {i < nodes.length - 1 && (
            <g>
              <line
                x1={n.x + 76}
                y1={n.y + 23}
                x2={n.x + 82}
                y2={n.y + 23}
                stroke={accent}
                strokeWidth="1.4"
              />
              <polygon
                points={`${n.x + 82},${n.y + 19} ${n.x + 88},${n.y + 23} ${n.x + 82},${n.y + 27}`}
                fill={accent}
              />
            </g>
          )}
        </g>
      ))}
      {/* mini star schema below */}
      <g transform="translate(170, 180)">
        {/* center fact */}
        <rect x="-30" y="-14" width="60" height="28" rx="3" fill={accent} />
        <text
          x="0"
          y="4"
          textAnchor="middle"
          fontFamily="Geist Mono, monospace"
          fontSize="9"
          fill="#fff"
          letterSpacing="0.06em"
        >
          fact_orders
        </text>
        {/* 5 dimension orbits */}
        {[
          { x: -110, y: -50, label: "dim_date" },
          { x: 80, y: -50, label: "dim_seller" },
          { x: 110, y: 30, label: "dim_product" },
          { x: -80, y: 60, label: "dim_customer" },
          { x: 0, y: 80, label: "dim_geography" },
        ].map((d, i) => (
          <g key={i}>
            <line x1="0" y1="0" x2={d.x} y2={d.y} stroke={accent} strokeOpacity="0.4" />
            <rect
              x={d.x - 36}
              y={d.y - 9}
              width="72"
              height="18"
              rx="3"
              fill="none"
              stroke={accent}
              strokeOpacity="0.7"
              strokeWidth="1"
            />
            <text
              x={d.x}
              y={d.y + 4}
              textAnchor="middle"
              fontFamily="Geist Mono, monospace"
              fontSize="9"
              fill={ink}
              opacity="0.85"
            >
              {d.label}
            </text>
          </g>
        ))}
      </g>
      <text
        x="200"
        y="290"
        textAnchor="middle"
        fontFamily="Geist Mono, monospace"
        fontSize="9"
        fill={accent}
        letterSpacing="0.18em"
      >
        SNOWFLAKE · DBT · STAR SCHEMA
      </text>
    </svg>
  );
}

// 26 — Gravity Sim (dark): three bodies on dashed elliptical orbit trails with
// velocity vectors + F = G·m₁m₂/r² annotation.
export function GravitySim() {
  const A = "#e8b84a";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {/* barycenter cross */}
      <g stroke={A} strokeOpacity="0.3">
        <line x1="194" y1="150" x2="206" y2="150" />
        <line x1="200" y1="144" x2="200" y2="156" />
      </g>
      {/* elliptical orbit trails — dashed */}
      <ellipse cx="200" cy="150" rx="150" ry="92" fill="none" stroke={A} strokeOpacity="0.35" strokeDasharray="4 6" transform="rotate(-12 200 150)" />
      <ellipse cx="200" cy="150" rx="96" ry="62" fill="none" stroke={A} strokeOpacity="0.3" strokeDasharray="3 5" transform="rotate(24 200 150)" />
      <ellipse cx="200" cy="150" rx="52" ry="40" fill="none" stroke={A} strokeOpacity="0.25" strokeDasharray="2 4" transform="rotate(-40 200 150)" />
      {/* bodies + velocity vectors (tangent arrows) */}
      <circle cx="62" cy="120" r="9" fill={A} />
      <line x1="62" y1="120" x2="84" y2="92" stroke={A} strokeWidth="1.6" />
      <polygon points="84,92 76,96 81,101" fill={A} />
      <circle cx="286" cy="190" r="6.5" fill={A} opacity="0.85" />
      <line x1="286" y1="190" x2="312" y2="202" stroke={A} strokeWidth="1.4" opacity="0.85" />
      <polygon points="312,202 303,203 305,196" fill={A} opacity="0.85" />
      <circle cx="176" cy="116" r="4.5" fill={A} opacity="0.7" />
      <line x1="176" y1="116" x2="158" y2="104" stroke={A} strokeWidth="1.2" opacity="0.7" />
      <polygon points="158,104 166,104 163,110" fill={A} opacity="0.7" />
      {/* gravitational pull line between two bodies */}
      <line x1="70" y1="126" x2="170" y2="118" stroke={A} strokeOpacity="0.18" strokeDasharray="1 3" />
      <text x="36" y="46" fontFamily="Geist Mono, monospace" fontSize="12" fill={A} opacity="0.75">F = G·m₁m₂/r²</text>
      <text x="36" y="62" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.4">Δt = 0.016s · velocity verlet</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a" letterSpacing="0.18em">
        N-BODY GRAVITY · F = G·M₁M₂/R² · 60 FPS
      </text>
    </svg>
  );
}

// 27 — Rust TUI (dark): box-drawing terminal frame with CPU sparkline, memory
// bars, disk gauge, crate list, and key-hint footer.
export function RustTui() {
  const A = "#e57324";
  const spark = [22, 18, 26, 14, 20, 10, 16, 8, 14, 6, 12, 9, 5, 11, 7];
  const sparkPts = spark.map((v, i) => `${118 + i * 14},${158 - v * 2.4}`).join(" ");
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {/* outer terminal frame — box-drawing style: thin stroke + corner ticks */}
      <rect x="36" y="38" width="328" height="222" fill="none" stroke={A} strokeOpacity="0.55" strokeWidth="1.2" />
      {([[36, 38], [364, 38], [36, 260], [364, 260]] as const).map(([x, y], i) => (
        <rect key={i} x={x - 2.5} y={y - 2.5} width="5" height="5" fill={A} opacity="0.8" />
      ))}
      {/* header strip */}
      <line x1="36" y1="62" x2="364" y2="62" stroke={A} strokeOpacity="0.45" />
      <text x="50" y="54" fontFamily="Geist Mono, monospace" fontSize="11" fill={A}>▍sys-dash</text>
      <text x="350" y="54" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.5">tick 248ms</text>
      {/* main split: left panel (sparkline) / right panel (gauge) */}
      <line x1="260" y1="62" x2="260" y2="232" stroke={A} strokeOpacity="0.3" strokeDasharray="2 4" />
      <text x="50" y="80" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.6">┤ CPU % ├</text>
      <polyline points={sparkPts} fill="none" stroke={A} strokeWidth="1.8" />
      {spark.map((v, i) => (
        <circle key={i} cx={118 + i * 14} cy={158 - v * 2.4} r="1.4" fill={A} opacity="0.7" />
      ))}
      <line x1="50" y1="168" x2="246" y2="168" stroke={A} strokeOpacity="0.25" />
      {/* bars under sparkline (mem) */}
      <text x="50" y="190" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.6">┤ MEM ├</text>
      {[34, 58, 42, 70, 51, 64, 47, 38, 56, 44].map((h, i) => (
        <rect key={i} x={50 + i * 20} y={224 - h * 0.4} width="12" height={h * 0.4} fill={A} opacity={0.3 + (i % 4) * 0.12} />
      ))}
      {/* right panel: gauge + crate list */}
      <text x="274" y="80" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.6">┤ DISK ├</text>
      <rect x="274" y="92" width="76" height="12" fill="none" stroke={A} strokeOpacity="0.5" />
      <rect x="274" y="92" width="52" height="12" fill={A} opacity="0.75" />
      <text x="274" y="118" fontFamily="Geist Mono, monospace" fontSize="9" fill={A}>68%</text>
      {["tokio", "ratatui", "serde", "sysinfo"].map((s, i) => (
        <text key={s} x="274" y={142 + i * 18} fontFamily="Geist Mono, monospace" fontSize="9.5" fill={A} opacity={i === 1 ? 1 : 0.45}>
          {i === 1 ? "▸ " : "  "}{s}
        </text>
      ))}
      {/* footer strip */}
      <line x1="36" y1="232" x2="364" y2="232" stroke={A} strokeOpacity="0.45" />
      <text x="50" y="250" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.6">q: quit  ·  ↑/↓: select  ·  tab: panel</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a" letterSpacing="0.18em">
        RATATUI · CROSSTERM · PANIC-SAFE RESTORE
      </text>
    </svg>
  );
}

// 28 — Backprop: 2-3-2 network with faint forward edges, bold accent gradient
// arrows flowing backward, ∂L/∂w label, descending loss curve in the corner.
export function Backprop() {
  const A = "#c2563a";
  const L0 = [[110, 110], [110, 190]] as const;
  const L1 = [[210, 80], [210, 150], [210, 220]] as const;
  const L2 = [[310, 110], [310, 190]] as const;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <defs>
        <marker id="bp-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
          <polygon points="0 0, 7 3.5, 0 7" fill={A} />
        </marker>
      </defs>
      {/* forward edges — faint ink */}
      {L0.map(([x1, y1], i) =>
        L1.map(([x2, y2], j) => (
          <line key={`f0-${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1c1b18" strokeOpacity="0.13" />
        )),
      )}
      {L1.map(([x1, y1], i) =>
        L2.map(([x2, y2], j) => (
          <line key={`f1-${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1c1b18" strokeOpacity="0.13" />
        )),
      )}
      {/* backward gradient arrows — bold accent, flowing right→left, curved */}
      <path d="M 300 102 Q 255 84, 220 76" fill="none" stroke={A} strokeWidth="2.4" markerEnd="url(#bp-arrow)" />
      <path d="M 300 118 Q 258 134, 220 148" fill="none" stroke={A} strokeWidth="2" opacity="0.8" markerEnd="url(#bp-arrow)" />
      <path d="M 302 196 Q 258 212, 220 218" fill="none" stroke={A} strokeWidth="2" opacity="0.7" markerEnd="url(#bp-arrow)" />
      <path d="M 202 84 Q 160 92, 120 104" fill="none" stroke={A} strokeWidth="2.2" opacity="0.9" markerEnd="url(#bp-arrow)" />
      <path d="M 202 216 Q 160 206, 120 194" fill="none" stroke={A} strokeWidth="1.8" opacity="0.65" markerEnd="url(#bp-arrow)" />
      {/* nodes */}
      {[...L0, ...L1, ...L2].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill="#fdf0ea" stroke="#1c1b18" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx={x} cy={y} r="4" fill="#1c1b18" opacity="0.25" />
        </g>
      ))}
      {/* output node emphasized — where loss enters */}
      <circle cx={310} cy={110} r="13" fill="none" stroke={A} strokeWidth="2" />
      <text x="334" y="106" fontFamily="Geist Mono, monospace" fontSize="10" fill={A}>L</text>
      {/* ∂L/∂w label on a backward edge */}
      <g transform="translate(238, 100)">
        <rect x="-6" y="-14" width="58" height="20" rx="3" fill="#fdf0ea" stroke={A} strokeOpacity="0.4" />
        <text x="0" y="0" fontFamily="Geist Mono, monospace" fontSize="11" fill={A}>∂L/∂w</text>
      </g>
      {/* descending loss curve — corner */}
      <g transform="translate(38, 36)">
        <line x1="0" y1="0" x2="0" y2="44" stroke="#1c1b18" strokeOpacity="0.3" />
        <line x1="0" y1="44" x2="64" y2="44" stroke="#1c1b18" strokeOpacity="0.3" />
        <path d="M 2 4 Q 14 30, 30 36 T 62 41" fill="none" stroke={A} strokeWidth="1.6" />
        <text x="0" y="58" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478" letterSpacing="0.08em">loss ↓</text>
      </g>
      {/* faint dashed guide under the net */}
      <line x1="90" y1="252" x2="330" y2="252" stroke="#1c1b18" strokeOpacity="0.12" strokeDasharray="2 4" />
      <text x="110" y="266" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#8a8478">forward →</text>
      <text x="310" y="266" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="8.5" fill={A}>← backward</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        CHAIN RULE BY HAND · NO AUTOGRAD
      </text>
    </svg>
  );
}

// 29 — NumPy NN: pixelated MNIST "7" on a 28×28 grid fragment, arrow through
// Dense/ReLU/Softmax layer bars, 10-class probability strip with argmax callout.
export function NumpyNN() {
  const A = "#5b4ac4";
  const seven = [
    [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
    [7, 2], [6, 3], [5, 4], [5, 5], [4, 6], [4, 7], [3, 8],
  ] as const;
  const cell = 9;
  const probs = [0.02, 0.01, 0.05, 0.04, 0.02, 0.03, 0.01, 0.74, 0.05, 0.03];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {/* 28×28 grid fragment */}
      <g transform="translate(36, 60)">
        {[...Array(11)].map((_, i) => (
          <g key={i}>
            <line x1={i * cell} y1="0" x2={i * cell} y2={10 * cell} stroke={A} strokeOpacity="0.14" />
            <line x1="0" y1={i * cell} x2={10 * cell} y2={i * cell} stroke={A} strokeOpacity="0.14" />
          </g>
        ))}
        {/* fragment continues — dashed open edges */}
        <line x1={10 * cell} y1="0" x2={10 * cell + 14} y2="0" stroke={A} strokeOpacity="0.2" strokeDasharray="2 3" />
        <line x1="0" y1={10 * cell} x2="0" y2={10 * cell + 14} stroke={A} strokeOpacity="0.2" strokeDasharray="2 3" />
        {/* digit pixels */}
        {seven.map(([x, y], i) => (
          <rect key={i} x={x * cell + 0.8} y={y * cell + 0.8} width={cell - 1.6} height={cell - 1.6} fill="#1c1b18" opacity={0.55 + (i % 3) * 0.15} />
        ))}
        <text x="0" y="-10" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#8a8478" letterSpacing="0.08em">x ∈ ℝ²⁸ˣ²⁸</text>
      </g>
      {/* arrow through layer bars */}
      <g transform="translate(160, 92)">
        <line x1="0" y1="36" x2="22" y2="36" stroke={A} strokeWidth="1.6" />
        <polygon points="22,36 15,32 15,40" fill={A} />
        {[
          { label: "Dense 128", h: 72, op: 0.9 },
          { label: "ReLU", h: 54, op: 0.6 },
          { label: "Softmax", h: 38, op: 0.8 },
        ].map((l, i) => (
          <g key={l.label} transform={`translate(${30 + i * 52}, 0)`}>
            <rect x="0" y={36 - l.h / 2} width="16" height={l.h} rx="2" fill={A} opacity={l.op * 0.35} />
            <rect x="0" y={36 - l.h / 2} width="16" height={l.h} rx="2" fill="none" stroke={A} strokeOpacity="0.7" />
            <text x="8" y={36 + l.h / 2 + 14} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#5a554a">{l.label}</text>
            {i < 2 && (
              <line x1="22" y1="36" x2="46" y2="36" stroke={A} strokeWidth="1.4" strokeDasharray="3 3" opacity="0.6" />
            )}
          </g>
        ))}
        <line x1="190" y1="36" x2="212" y2="36" stroke={A} strokeWidth="1.6" />
        <polygon points="212,36 205,32 205,40" fill={A} />
      </g>
      {/* 10-class probability strip */}
      <g transform="translate(160, 196)">
        <text x="0" y="-8" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#8a8478" letterSpacing="0.08em">p(y | x)</text>
        {probs.map((p, i) => (
          <g key={i}>
            <rect x={i * 21} y={44 - p * 56} width="14" height={p * 56} fill={i === 7 ? A : "#1c1b18"} opacity={i === 7 ? 0.95 : 0.22} />
            <text x={i * 21 + 7} y="58" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill={i === 7 ? A : "#8a8478"}>{i}</text>
          </g>
        ))}
        {/* argmax callout */}
        <text x={7 * 21 + 7} y={44 - probs[7] * 56 - 6} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill={A}>.74</text>
      </g>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        MNIST · 784 → 128 → 10 · NUMPY ONLY
      </text>
    </svg>
  );
}

// 30 — C ML Library: flat malloc'd memory cells with i*cols + j index arithmetic
// pointing at the hot cell, small A×B=C matrix-multiply diagram, valgrind note.
export function CMlLibrary() {
  const A = "#0f6b5e";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {/* flat memory array */}
      <g transform="translate(34, 78)">
        <text x="0" y="-26" fontFamily="Geist Mono, monospace" fontSize="11" fill={A}>double* data</text>
        <text x="0" y="-12" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#8a8478">malloc(rows * cols * sizeof(double))</text>
        {[...Array(12)].map((_, i) => {
          const highlight = i === 7;
          return (
            <g key={i}>
              <rect x={i * 28} y="0" width="28" height="26" fill={highlight ? A : "#fff"} fillOpacity={highlight ? 0.9 : 0.6} stroke={A} strokeOpacity={highlight ? 1 : 0.4} />
              <text x={i * 28 + 14} y="40" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="7.5" fill={highlight ? A : "#8a8478"}>[{i}]</text>
            </g>
          );
        })}
        {/* continuation dashes */}
        <line x1={12 * 28 + 6} y1="13" x2={12 * 28 + 26} y2="13" stroke={A} strokeOpacity="0.4" strokeDasharray="2 3" />
      </g>
      {/* index arithmetic: 2D coordinate mapping down to flat cell */}
      <g transform="translate(34, 158)">
        <text x="0" y="0" fontFamily="Geist Mono, monospace" fontSize="11" fill="#1c1b18" opacity="0.8">m[1][3]</text>
        <text x="62" y="0" fontFamily="Geist Mono, monospace" fontSize="11" fill={A}>= data[i*cols + j]</text>
        <text x="62" y="16" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">= data[1*4 + 3] = data[7]</text>
      </g>
      {/* arrow from the arithmetic up to the highlighted cell */}
      <path d="M 160 148 Q 200 130, 238 110" fill="none" stroke={A} strokeWidth="1.4" strokeDasharray="3 3" />
      <polygon points="238,110 230,112 233,118" fill={A} />
      {/* small A×B=C matrix multiply diagram */}
      <g transform="translate(34, 196)">
        {[...Array(2)].map((_, r) =>
          [...Array(3)].map((_, c) => (
            <rect key={`a${r}${c}`} x={c * 16} y={r * 16} width="15" height="15" fill={r === 0 ? A : "#1c1b18"} opacity={r === 0 ? 0.5 : 0.15} />
          )),
        )}
        <text x="24" y="48" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#5a554a">A 2×3</text>
        <text x="62" y="22" fontFamily="Geist Mono, monospace" fontSize="12" fill="#1c1b18" opacity="0.6">×</text>
        <g transform="translate(80, -8)">
          {[...Array(3)].map((_, r) =>
            [...Array(2)].map((_, c) => (
              <rect key={`b${r}${c}`} x={c * 16} y={r * 16} width="15" height="15" fill={c === 1 ? A : "#1c1b18"} opacity={c === 1 ? 0.5 : 0.15} />
            )),
          )}
          <text x="16" y="64" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#5a554a">B 3×2</text>
        </g>
        <text x="126" y="22" fontFamily="Geist Mono, monospace" fontSize="12" fill="#1c1b18" opacity="0.6">=</text>
        <g transform="translate(142, 0)">
          {[...Array(2)].map((_, r) =>
            [...Array(2)].map((_, c) => (
              <rect key={`c${r}${c}`} x={c * 16} y={r * 16} width="15" height="15" fill={r === 0 && c === 1 ? A : "#1c1b18"} opacity={r === 0 && c === 1 ? 0.95 : 0.15} />
            )),
          )}
          <text x="16" y="48" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#5a554a">C 2×2</text>
        </g>
      </g>
      {/* valgrind note */}
      <text x="366" y="206" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.7">0 bytes leaked ✓</text>
      <text x="366" y="219" textAnchor="end" fontFamily="Geist Mono, monospace" fontSize="8" fill="#8a8478">valgrind --leak-check=full</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        MAT_MUL · MALLOC/FREE · ZERO LEAKS
      </text>
    </svg>
  );
}

// 31 — C++ Physics Engine: circle penetrating an AABB with collision normal,
// penetration depth marker, pre/post velocity vectors, impulse equations.
export function CppPhysics() {
  const A = "#d04545";
  const box = { x: 80, y: 110, w: 120, h: 110 };
  const circ = { x: 214, y: 158, r: 34 }; // overlaps box right edge by ~14
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {/* faint guide grid */}
      {[...Array(5)].map((_, i) => (
        <line key={i} x1="30" x2="370" y1={60 + i * 48} y2={60 + i * 48} stroke="#1c1b18" strokeOpacity="0.05" strokeDasharray="2 4" />
      ))}
      {/* AABB */}
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#1c1b18" opacity="0.12" />
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="none" stroke="#1c1b18" strokeOpacity="0.6" strokeWidth="1.5" />
      <text x={box.x + 10} y={box.y + 20} fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a">AABB</text>
      {/* circle */}
      <circle cx={circ.x} cy={circ.y} r={circ.r} fill={A} opacity="0.14" />
      <circle cx={circ.x} cy={circ.y} r={circ.r} fill="none" stroke={A} strokeWidth="2" />
      <circle cx={circ.x} cy={circ.y} r="2.5" fill={A} />
      {/* penetration depth marker — between box right edge and circle's leftmost point */}
      <g>
        <line x1={box.x + box.w} y1={circ.y + 52} x2={circ.x - circ.r} y2={circ.y + 52} stroke="#1c1b18" strokeWidth="1" />
        <line x1={box.x + box.w} y1={circ.y + 46} x2={box.x + box.w} y2={circ.y + 58} stroke="#1c1b18" strokeWidth="1" />
        <line x1={circ.x - circ.r} y1={circ.y + 46} x2={circ.x - circ.r} y2={circ.y + 58} stroke="#1c1b18" strokeWidth="1" />
        <text x={(box.x + box.w + circ.x - circ.r) / 2} y={circ.y + 70} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a">d</text>
      </g>
      {/* collision normal — bold accent arrow from contact point, pointing +x */}
      <line x1={box.x + box.w} y1={circ.y} x2={box.x + box.w + 64} y2={circ.y} stroke={A} strokeWidth="3" />
      <polygon points={`${box.x + box.w + 72},${circ.y} ${box.x + box.w + 58},${circ.y - 7} ${box.x + box.w + 58},${circ.y + 7}`} fill={A} />
      <text x={box.x + box.w + 36} y={circ.y - 12} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill={A}>n̂</text>
      {/* pre velocity — dashed, coming in toward the box */}
      <line x1={circ.x + 78} y1={circ.y - 78} x2={circ.x + 18} y2={circ.y - 22} stroke="#1c1b18" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="5 4" />
      <polygon points={`${circ.x + 15},${circ.y - 19} ${circ.x + 26},${circ.y - 22} ${circ.x + 20},${circ.y - 30}`} fill="#1c1b18" opacity="0.5" />
      <text x={circ.x + 84} y={circ.y - 84} fontFamily="Geist Mono, monospace" fontSize="9" fill="#5a554a">v₀</text>
      {/* post velocity — dashed accent, reflected away */}
      <line x1={circ.x + 24} y1={circ.y + 18} x2={circ.x + 88} y2={circ.y + 70} stroke={A} strokeWidth="1.6" strokeDasharray="5 4" opacity="0.85" />
      <polygon points={`${circ.x + 92},${circ.y + 73} ${circ.x + 81},${circ.y + 70} ${circ.x + 87},${circ.y + 62}`} fill={A} opacity="0.85" />
      <text x={circ.x + 96} y={circ.y + 86} fontFamily="Geist Mono, monospace" fontSize="9" fill={A}>v₁</text>
      {/* impulse notes — top-left free area */}
      <text x="80" y="62" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478">j = −(1+e)(v·n̂) / (1/mₐ + 1/m_b)</text>
      <text x="80" y="76" fontFamily="Geist Mono, monospace" fontSize="9" fill={A} opacity="0.8">v₁ = v₀ − (1+e)(v₀·n̂)n̂</text>
      <text x="200" y="288" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill="#8a8478" letterSpacing="0.18em">
        IMPULSE RESOLUTION · CIRCLE VS AABB
      </text>
    </svg>
  );
}

// 32 — Medicare Cost & Quality: two fact boxes joined to a shared provider
// node, with a flat cost-vs-quality line underneath.
export function MedicareCostQuality() {
  const accent = "#1f7a6b";
  const ink = "#1c1b18";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="22" y="34" fontFamily="Geist Mono, monospace" fontSize="9" fill={accent} letterSpacing="0.18em">
        TWO-FACT · COST × QUALITY
      </text>
      {/* two fact boxes */}
      <g>
        <rect x="24" y="54" width="150" height="40" rx="4" fill="none" stroke={accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <text x="99" y="72" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill={ink}>fact_charges</text>
        <text x="99" y="85" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="7.5" fill={accent} opacity="0.75">hospital × DRG</text>
      </g>
      <g>
        <rect x="226" y="54" width="150" height="40" rx="4" fill="none" stroke={accent} strokeWidth="1.2" strokeOpacity="0.7" />
        <text x="301" y="72" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill={ink}>fact_readmit</text>
        <text x="301" y="85" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="7.5" fill={accent} opacity="0.75">hospital × cond.</text>
      </g>
      {/* shared provider node */}
      <g>
        <rect x="150" y="128" width="100" height="30" rx="4" fill={accent} />
        <text x="200" y="147" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8.5" fill="#fff">dim_provider·CCN</text>
      </g>
      <line x1="99" y1="94" x2="180" y2="128" stroke={accent} strokeOpacity="0.5" />
      <line x1="301" y1="94" x2="220" y2="128" stroke={accent} strokeOpacity="0.5" />
      {/* flat cost-vs-quality line */}
      <g transform="translate(0, 12)">
        <line x1="40" y1="240" x2="360" y2="240" stroke={ink} strokeOpacity="0.25" />
        <line x1="40" y1="200" x2="360" y2="200" stroke={accent} strokeOpacity="0.3" strokeDasharray="2 3" />
        <text x="364" y="203" fontFamily="Geist Mono, monospace" fontSize="7" fill={accent} opacity="0.7">1.0</text>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 70 + i * 65;
          const y = 200 + (i % 2 === 0 ? 1.5 : -1.5);
          return <circle key={i} cx={x} cy={y} r="4" fill={accent} />;
        })}
        <polyline points="70,201.5 135,198.5 200,201.5 265,198.5 330,201.5" fill="none" stroke={accent} strokeWidth="1.4" strokeOpacity="0.5" />
        <text x="200" y="262" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="8" fill="#605b50" letterSpacing="0.06em">
          PAY QUINTILE → readmit ratio (flat)
        </text>
      </g>
      <text x="200" y="290" textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="9" fill={accent} letterSpacing="0.18em">
        SNOWFLAKE · DBT · CMS DATA
      </text>
    </svg>
  );
}

const MONO = "Geist Mono, monospace";

/** Deterministic pseudo-random numbers, so server and client render the same art. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// 36 — TN Benefits Screener: a chat bubble feeds a code bracket, which returns
// cited results for three programs.
export function TnScreener() {
  const A = "#2f7d5b";
  const rows = [
    ["SNAP", "likely", 1],
    ["WIC", "possibly", 0.65],
    ["TennCare", "unlikely", 0.4],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x="34" y="70" width="120" height="62" rx="12" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.25" />
      <path d="M 56 132 L 50 146 L 70 132" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.25" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="48" y={84 + i * 13} width={[88, 74, 60][i]} height="5" rx="2.5" fill="#1c1b18" opacity="0.22" />
      ))}
      <text x="40" y="60" fontFamily={MONO} fontSize="9" fill="#1c1b18" opacity="0.55">{"\u201cwe\u2019re a family of four\u2026\u201d"}</text>
      <path d="M 160 100 L 188 100" stroke={A} strokeWidth="1.6" strokeDasharray="3 3" />
      <text x="196" y="96" fontFamily={MONO} fontSize="22" fill={A}>{"{ }"}</text>
      <text x="195" y="118" fontFamily={MONO} fontSize="8" fill={A} opacity="0.75">rules.json</text>
      <path d="M 236 100 L 254 100" stroke={A} strokeWidth="1.6" strokeDasharray="3 3" />
      {rows.map(([name, status, o], i) => (
        <g key={name} transform={`translate(260, ${66 + i * 40})`}>
          <rect width="112" height="30" rx="5" fill="#ffffff" stroke={A} strokeOpacity={0.25 + o * 0.5} />
          <circle cx="13" cy="15" r="4" fill={A} opacity={o} />
          <text x="24" y="13" fontFamily={MONO} fontSize="9" fill="#1c1b18">{name}</text>
          <text x="24" y="24" fontFamily={MONO} fontSize="8" fill={A}>{status}</text>
          <text x="104" y="12" textAnchor="end" fontFamily={MONO} fontSize="8" fill="#8a8478">[{i + 1}]</text>
        </g>
      ))}
      <line x1="40" y1="214" x2="372" y2="214" stroke="#1c1b18" strokeOpacity="0.12" />
      {["[1] USDA FNS · FY2027 limits", "[2] 7 CFR 246.7", "[3] TennCare reference guide"].map((t, i) => (
        <text key={t} x="40" y={230 + i * 12} fontFamily={MONO} fontSize="8" fill="#8a8478">{t}</text>
      ))}
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#5a7a68" letterSpacing="0.18em">
        CLAUDE TALKS · CODE DOES THE MATH
      </text>
    </svg>
  );
}

// 37 — Nashville Council Digest: an agenda list where each item passes two checks,
// one held back, beside a district grid with a few districts lit.
export function CouncilDigest() {
  const A = "#2b4c7e";
  const items = [
    [true, true], [true, true], [true, false], [true, true], [false, true], [true, true],
  ] as const;
  const lit = new Set([3, 9, 10, 17, 22]);
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="36" y="52" fontFamily={MONO} fontSize="9" fill={A} opacity="0.7">AGENDA · OCT 20</text>
      <text x="196" y="52" textAnchor="end" fontFamily={MONO} fontSize="8" fill="#8a8478">facts · meaning</text>
      {items.map(([fact, meaning], i) => {
        const shown = fact && meaning;
        return (
          <g key={i} transform={`translate(36, ${64 + i * 26})`}>
            <rect width="122" height="18" rx="3" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.15" />
            <rect x="8" y="7" width={shown ? 80 + (i % 3) * 10 : 60} height="4" rx="2" fill={shown ? A : "#1c1b18"} opacity={shown ? 0.55 : 0.18} />
            {[fact, meaning].map((ok, k) => (
              <text key={k} x={140 + k * 26} y="13" fontFamily={MONO} fontSize="11" fill={ok ? A : "#c0452f"}>
                {ok ? "✓" : "✕"}
              </text>
            ))}
          </g>
        );
      })}
      {[...Array(35)].map((_, i) => {
        const x = 236 + (i % 5) * 26;
        const y = 64 + Math.floor(i / 5) * 22;
        return (
          <rect key={i} x={x} y={y} width="22" height="18" rx="3"
            fill={lit.has(i) ? A : "#1c1b18"} opacity={lit.has(i) ? 0.75 : 0.08} />
        );
      })}
      <text x="301" y="228" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#8a8478">35 council districts</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#5a6a86" letterSpacing="0.18em">
        1,125 ITEMS · TWO CHECKS
      </text>
    </svg>
  );
}

// 38 — Nonprofit workshop: four habit cards around a one-hour clock face.
export function NonprofitWorkshop() {
  const A = "#a0661a";
  const habits = ["ask well", "check it", "protect clients", "know when not"];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <circle cx="200" cy="140" r="44" fill="#ffffff" stroke={A} strokeOpacity="0.5" strokeWidth="1.4" />
      {[...Array(12)].map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={200 + Math.sin(a) * 38} y1={140 - Math.cos(a) * 38} x2={200 + Math.sin(a) * 42} y2={140 - Math.cos(a) * 42} stroke={A} strokeOpacity="0.6" />;
      })}
      <circle cx="200" cy="140" r="44" fill={A} opacity="0.12" />
      <line x1="200" y1="140" x2="200" y2="108" stroke={A} strokeWidth="2" />
      <text x="200" y="200" textAnchor="middle" fontFamily={MONO} fontSize="9" fill={A}>60 min</text>
      {habits.map((h, i) => {
        const x = i % 2 === 0 ? 36 : 268;
        const y = i < 2 ? 70 : 168;
        return (
          <g key={h} transform={`translate(${x}, ${y})`}>
            <rect width="96" height="54" rx="6" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.18" />
            <text x="10" y="20" fontFamily={MONO} fontSize="14" fill={A}>{i + 1}</text>
            <text x="10" y="40" fontFamily={MONO} fontSize="9" fill="#1c1b18">{h}</text>
          </g>
        );
      })}
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#8a7458" letterSpacing="0.18em">
        ONE HOUR · FOUR HABITS · NO CLIENT DATA
      </text>
    </svg>
  );
}

// 39 — Public-interest overview: three project nodes, each figure traced by a line
// to a source document with a check mark.
export function PublicInterest() {
  const A = "#1d5c63";
  const projects = [[90, 80], [90, 150], [90, 220]] as const;
  const facts = [62, 96, 130, 164, 198, 232];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {projects.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="20" fill="#ffffff" stroke={A} strokeWidth="1.6" />
          <text x={x} y={y + 4} textAnchor="middle" fontFamily={MONO} fontSize="10" fill={A}>{["SNAP", "MTC", "1hr"][i]}</text>
        </g>
      ))}
      {facts.map((y, i) => {
        const [px, py] = projects[Math.floor(i / 2)];
        return (
          <g key={y}>
            <path d={`M ${px + 20} ${py} C 180 ${py}, 190 ${y}, 236 ${y}`} fill="none" stroke={A} strokeOpacity="0.35" />
            <rect x="236" y={y - 9} width="104" height="18" rx="3" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.15" />
            <rect x="244" y={y - 2} width={44 + (i % 3) * 12} height="4" rx="2" fill="#1c1b18" opacity="0.25" />
            <text x="352" y={y + 4} fontFamily={MONO} fontSize="11" fill={A}>✓</text>
          </g>
        );
      })}
      <text x="288" y="40" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#8a8478">facts.json → source README</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#4a7a7e" letterSpacing="0.18em">
        EVERY FIGURE TRACED TO ITS SOURCE
      </text>
    </svg>
  );
}

// 40 — Open Finance MCP: a comps table whose numbers each carry a citation mark.
export function OpenFinance() {
  const A = "#1f5fa8";
  const rows = [["KO", "26.2", "27.3"], ["PEP", "12.6", "16.8"], ["KDP", "18.5", "29.6"], ["MNST", "—", "19.2"]];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x="50" y="52" width="300" height="168" rx="6" fill="#ffffff" stroke="#1c1b18" strokeOpacity="0.15" />
      {["ticker", "EV/EBITDA", "P/E"].map((h, i) => (
        <text key={h} x={70 + i * 110} y="76" fontFamily={MONO} fontSize="9" fill="#8a8478">{h}</text>
      ))}
      <line x1="62" y1="86" x2="338" y2="86" stroke="#1c1b18" strokeOpacity="0.15" />
      {rows.map((r, i) => (
        <g key={r[0]}>
          {r.map((c, k) => (
            <text key={k} x={70 + k * 110} y={110 + i * 28} fontFamily={MONO} fontSize="12" fill={k === 0 ? "#1c1b18" : A}>
              {c}
              {k > 0 && c !== "—" && <tspan fontSize="7" dy="-6" fill="#8a8478">{` ${i * 2 + k}`}</tspan>}
            </text>
          ))}
        </g>
      ))}
      <text x="62" y="240" fontFamily={MONO} fontSize="8" fill="#8a8478">1 us-gaap:OperatingIncomeLoss · 0000021344-26-…</text>
      <text x="62" y="252" fontFamily={MONO} fontSize="8" fill="#8a8478">EV left empty when no debt is reported</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#5a6f8a" letterSpacing="0.18em">
        SEC XBRL · FRED · EVERY NUMBER CITED
      </text>
    </svg>
  );
}

// 41 — Judge Audit: items × five votes; scattered stray errors, and one row wrong
// on every vote (an item-locked error).
export function JudgeAudit() {
  const A = "#a33a5b";
  const rnd = seeded(41);
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="70" y="50" fontFamily={MONO} fontSize="8" fill="#8a8478">vote 1 … 5</text>
      {[...Array(8)].map((_, r) =>
        [...Array(5)].map((_, c) => {
          const locked = r === 5;
          const wrong = locked || (r === 2 && c === 3) || (r === 7 && c === 1) || rnd() < 0.02;
          return (
            <rect key={`${r}-${c}`} x={70 + c * 22} y={60 + r * 24} width="16" height="16" rx="3"
              fill={wrong ? A : "#1c1b18"} opacity={wrong ? 0.85 : 0.12} />
          );
        }),
      )}
      <path d="M 186 188 L 214 188" stroke={A} strokeWidth="1.4" />
      <text x="220" y="184" fontFamily={MONO} fontSize="10" fill={A}>wrong on 5/5</text>
      <text x="220" y="198" fontFamily={MONO} fontSize="9" fill="#1c1b18" opacity="0.6">→ check the item</text>
      <text x="220" y="92" fontFamily={MONO} fontSize="9" fill="#1c1b18" opacity="0.6">error ICC 0.80</text>
      <text x="220" y="108" fontFamily={MONO} fontSize="9" fill="#1c1b18" opacity="0.6">3 votes ≈ 1.2 independent</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#8a5a6a" letterSpacing="0.18em">
        ERRORS LOCKED TO ITEMS
      </text>
    </svg>
  );
}

// 42 — 10-K Diff: last year's and this year's paragraphs side by side, aligned by
// content (crossing lines), with one removed and one added.
export function TenKDiff() {
  const A = "#7a4fb3";
  const left = [70, 100, 130, 160, 190];
  const right = [70, 100, 130, 160, 190, 220];
  const pairs = [[0, 0], [1, 2], [2, 1], [4, 3]] as const;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <text x="60" y="54" fontFamily={MONO} fontSize="9" fill="#8a8478">FY2024</text>
      <text x="260" y="54" fontFamily={MONO} fontSize="9" fill="#8a8478">FY2025</text>
      {pairs.map(([l, r]) => (
        <path key={`${l}-${r}`} d={`M 150 ${left[l] + 8} C 200 ${left[l] + 8}, 210 ${right[r] + 8}, 258 ${right[r] + 8}`}
          fill="none" stroke={A} strokeOpacity="0.4" strokeWidth="1.4" />
      ))}
      {left.map((y, i) => (
        <g key={y}>
          <rect x="60" y={y} width="90" height="16" rx="3" fill="#ffffff" stroke="#1c1b18" strokeOpacity={i === 3 ? 0.35 : 0.15} strokeDasharray={i === 3 ? "3 2" : undefined} />
          <rect x="68" y={y + 6} width="64" height="4" rx="2" fill="#1c1b18" opacity={i === 3 ? 0.12 : 0.25} />
          {i === 3 && <line x1="66" y1={y + 8} x2="144" y2={y + 8} stroke="#c0452f" strokeWidth="1.4" />}
        </g>
      ))}
      {right.map((y, i) => (
        <g key={y}>
          <rect x="258" y={y} width="90" height="16" rx="3" fill={i === 4 || i === 5 ? "#f2eef8" : "#ffffff"} stroke={i >= 4 ? A : "#1c1b18"} strokeOpacity={i >= 4 ? 0.7 : 0.15} />
          <rect x="266" y={y + 6} width={i === 2 ? 40 : 64} height="4" rx="2" fill={i >= 4 ? A : "#1c1b18"} opacity={i >= 4 ? 0.6 : 0.25} />
          {i === 2 && <rect x="308" y={y + 5} width="24" height="6" rx="2" fill={A} opacity="0.45" />}
        </g>
      ))}
      <text x="352" y="240" textAnchor="end" fontFamily={MONO} fontSize="8" fill={A}>+ added</text>
      <text x="60" y="226" fontFamily={MONO} fontSize="8" fill="#c0452f">− removed</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#7a6a8a" letterSpacing="0.18em">
        ALIGN BY CONTENT, NOT POSITION
      </text>
    </svg>
  );
}

// 43 — Diffusion: six 14×14 frames going from noise to a clean "7" as t → 0.
export function Diffusion() {
  const A = "#7fd1ff";
  const seven = (x: number, y: number) =>
    (y >= 3 && y <= 4 && x >= 3 && x <= 10) || (y >= 5 && y <= 11 && Math.abs(x - (10 - (y - 4) * 0.55)) < 1.2);
  const frames = [1, 0.8, 0.6, 0.4, 0.2, 0];
  const rnd = seeded(43);
  const cell = 3.6;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {frames.map((noise, f) => {
        const ox = 22 + f * 62;
        return (
          <g key={f}>
            {[...Array(14)].map((_, y) =>
              [...Array(14)].map((_, x) => {
                const v = (seven(x, y) ? 1 : 0) * (1 - noise) + rnd() * noise;
                return <rect key={`${x}-${y}`} x={ox + x * cell} y={104 + y * cell} width={cell} height={cell} fill={A} opacity={Math.max(0.04, Math.min(1, v))} />;
              }),
            )}
            <text x={ox + 25} y="172" textAnchor="middle" fontFamily={MONO} fontSize="8" fill={A} opacity="0.7">
              t={Math.round(noise * 999)}
            </text>
          </g>
        );
      })}
      <text x="22" y="82" fontFamily={MONO} fontSize="9" fill={A} opacity="0.75">DDIM · 50 steps · v-prediction</text>
      <text x="22" y="214" fontFamily={MONO} fontSize="9" fill={A} opacity="0.55">U-Net 152k params · gradient-checked</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#6f8a9a" letterSpacing="0.18em">
        NOISE → DIGIT · NO AUTOGRAD
      </text>
    </svg>
  );
}

// 44 — Rust Backtester: strategy vs buy-and-hold on a log axis, with the
// drawdowns underneath (holding falls further).
export function RustBacktester() {
  const A = "#b4532a";
  const hold = "M 50 180 C 90 160, 110 150, 140 140 S 170 175, 190 165 S 230 120, 260 110 S 280 140, 300 100 S 340 60, 360 52";
  const strat = "M 50 180 C 90 165, 110 158, 140 150 S 170 155, 190 152 S 230 128, 260 120 S 280 122, 300 108 S 340 82, 360 76";
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="50" y1="40" x2="50" y2="190" stroke="#1c1b18" strokeOpacity="0.25" />
      <line x1="50" y1="190" x2="360" y2="190" stroke="#1c1b18" strokeOpacity="0.25" />
      <path d={hold} fill="none" stroke="#1c1b18" strokeOpacity="0.45" strokeWidth="1.6" />
      <path d={strat} fill="none" stroke={A} strokeWidth="2" />
      <text x="364" y="52" fontFamily={MONO} fontSize="8" fill="#1c1b18" opacity="0.6">hold</text>
      <text x="364" y="78" fontFamily={MONO} fontSize="8" fill={A}>sma</text>
      <path d="M 50 206 L 140 206 L 175 246 L 205 210 L 290 210 L 300 236 L 315 206 L 360 206" fill="#1c1b18" opacity="0.1" />
      <path d="M 50 206 L 140 206 L 175 228 L 205 208 L 290 208 L 300 222 L 315 206 L 360 206" fill={A} opacity="0.3" />
      <text x="56" y="256" fontFamily={MONO} fontSize="8" fill="#8a8478">drawdown: −55% hold · −32% walk-forward</text>
      <text x="56" y="48" fontFamily={MONO} fontSize="8" fill="#8a8478">growth of 1 (log)</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#8a7a6a" letterSpacing="0.18em">
        NEXT-OPEN FILLS · COSTS · WALK-FORWARD
      </text>
    </svg>
  );
}

// 45 — Nashville Near Me: a pin on a parcel grid, rings around it, and the
// records found nearby tagged by kind.
export function NearMe() {
  const A = "#4d7c0f";
  const rnd = seeded(45);
  const found = [
    [118, 92, "rezoning"],
    [262, 104, "permit"],
    [236, 196, "BZA"],
    [150, 210, "permit"],
  ] as const;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      {[...Array(60)].map((_, i) => {
        const x = 40 + (i % 10) * 33 + rnd() * 4;
        const y = 40 + Math.floor(i / 10) * 33 + rnd() * 4;
        return (
          <rect key={i} x={x} y={y} width="27" height="27" rx="2" fill="#1c1b18" opacity="0.06" />
        );
      })}
      {[46, 84, 122].map((r, i) => (
        <circle
          key={r}
          cx="196"
          cy="150"
          r={r}
          fill="none"
          stroke={A}
          strokeOpacity={0.5 - i * 0.13}
          strokeDasharray="3 4"
        />
      ))}
      {found.map(([x, y, label]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 6} y={y - 6} width="12" height="12" rx="2" fill={A} opacity="0.7" />
          <rect
            x={x + 10}
            y={y - 9}
            width={label.length * 6 + 10}
            height="17"
            rx="3"
            fill="#ffffff"
            stroke="#1c1b18"
            strokeOpacity="0.15"
          />
          <text x={x + 15} y={y + 3} fontFamily={MONO} fontSize="9" fill="#1c1b18">
            {label}
          </text>
        </g>
      ))}
      <path
        d="M 196 152 C 184 136, 182 126, 182 120 A 14 14 0 1 1 210 120 C 210 126, 208 136, 196 152 Z"
        fill={A}
      />
      <circle cx="196" cy="120" r="5" fill="#ffffff" />
      <text
        x="200"
        y="288"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        fill="#5f7a3a"
        letterSpacing="0.18em"
      >
        ONE ADDRESS · METRO&apos;S OWN RECORDS
      </text>
    </svg>
  );
}

// 46 — WeGo On Time: departures along four routes, each dot placed by its delay;
// the band from 59 seconds early to 5:59 late (drawn as -1 to +6) is "on time".
export function WegoOnTime() {
  const A = "#c2571a";
  const rnd = seeded(46);
  const x0 = 120;
  const perMin = 18; // px per minute of delay
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect x={x0 - perMin} y="50" width={perMin * 7} height="190" fill={A} opacity="0.1" />
      <line
        x1={x0}
        y1="46"
        x2={x0}
        y2="244"
        stroke="#1c1b18"
        strokeOpacity="0.3"
        strokeDasharray="2 3"
      />
      <text x={x0 - perMin} y="40" fontFamily={MONO} fontSize="8" fill="#8a8478">
        −1
      </text>
      <text x={x0 - 4} y="40" fontFamily={MONO} fontSize="8" fill="#8a8478">
        0
      </text>
      <text x={x0 + perMin * 6 - 4} y="40" fontFamily={MONO} fontSize="8" fill="#8a8478">
        +6 min
      </text>
      {["A", "B", "C", "D"].map((route, r) => (
        <g key={route}>
          <text x="40" y={84 + r * 46} fontFamily={MONO} fontSize="10" fill="#1c1b18">
            route {route}
          </text>
          <line
            x1={x0 - perMin * 3}
            y1={80 + r * 46}
            x2="372"
            y2={80 + r * 46}
            stroke="#1c1b18"
            strokeOpacity="0.08"
          />
          {[...Array(14)].map((_, i) => {
            const delay = -1.5 + rnd() * (4 + r * 2.2);
            const on = delay > -1 && delay < 6;
            return (
              <circle
                key={i}
                cx={x0 + delay * perMin}
                cy={80 + r * 46 + (rnd() - 0.5) * 14}
                r="4"
                fill={on ? A : "#1c1b18"}
                opacity={on ? 0.75 : 0.3}
              />
            );
          })}
        </g>
      ))}
      <text
        x="200"
        y="288"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        fill="#9a6a4a"
        letterSpacing="0.18em"
      >
        GPS EVERY 30 S · SCHEDULE VS ACTUAL
      </text>
    </svg>
  );
}

// 47 — access-check: a web page with flagged elements, each finding turned into
// a plain-language card, and a hand-check list below.
export function AccessCheck() {
  const A = "#1e6091";
  const flags = [
    [56, 78, 120, 14],
    [56, 128, 60, 44],
    [56, 196, 90, 12],
  ] as const;
  const cards = ["Image has no description", "Text is hard to read", "Link says only “click”"];
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <rect
        x="40"
        y="44"
        width="160"
        height="186"
        rx="6"
        fill="#ffffff"
        stroke="#1c1b18"
        strokeOpacity="0.2"
      />
      <rect x="40" y="44" width="160" height="16" rx="6" fill="#1c1b18" opacity="0.07" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={50 + i * 8} cy="52" r="2.4" fill="#1c1b18" opacity="0.25" />
      ))}
      {[100, 108, 180, 214].map((y, i) => (
        <rect
          key={y}
          x={56}
          y={y}
          width={[128, 100, 110, 70][i]}
          height="4"
          rx="2"
          fill="#1c1b18"
          opacity="0.15"
        />
      ))}
      <rect x="126" y="128" width="58" height="44" rx="2" fill="#1c1b18" opacity="0.08" />
      {flags.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect
            x={x - 3}
            y={y - 3}
            width={w + 6}
            height={h + 6}
            rx="3"
            fill="none"
            stroke={A}
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <circle cx={x + w + 3} cy={y - 3} r="7" fill={A} />
          <text
            x={x + w + 3}
            y={y}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize="8"
            fill="#ffffff"
          >
            {i + 1}
          </text>
        </g>
      ))}
      {cards.map((c, i) => (
        <g key={c} transform={`translate(218, ${52 + i * 44})`}>
          <rect width="150" height="34" rx="5" fill="#ffffff" stroke={A} strokeOpacity="0.35" />
          <text x="10" y="14" fontFamily={MONO} fontSize="8" fill={A}>
            {i + 1}
          </text>
          <text x="22" y="14" fontFamily={MONO} fontSize="8" fill="#1c1b18">
            {c}
          </text>
          <rect x="22" y="21" width={90 - i * 14} height="4" rx="2" fill="#1c1b18" opacity="0.15" />
        </g>
      ))}
      {["keyboard only", "focus visible", "page titles"].map((t, i) => (
        <g key={t} transform={`translate(218, ${196 + i * 13})`}>
          <rect width="8" height="8" rx="1.5" fill="none" stroke="#1c1b18" strokeOpacity="0.4" />
          <text x="14" y="7.5" fontFamily={MONO} fontSize="8" fill="#8a8478">
            {t}
          </text>
        </g>
      ))}
      <text
        x="200"
        y="288"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        fill="#4a6a86"
        letterSpacing="0.18em"
      >
        AXE FINDS · CLAUDE EXPLAINS · CODE CHECKS
      </text>
    </svg>
  );
}

// 48 — Plain Language Bench: the original letter with its facts marked, beside
// the rewrite, each fact traced across; one is lost.
export function PlainBench() {
  const A = "#44559c";
  const rows = [70, 96, 122, 148, 174, 200];
  const lost = 3;
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <g transform="translate(0, 14)">
        <rect
          x="36"
          y="44"
          width="128"
          height="184"
          rx="4"
          fill="#ffffff"
          stroke="#1c1b18"
          strokeOpacity="0.2"
        />
        <rect
          x="236"
          y="44"
          width="128"
          height="184"
          rx="4"
          fill="#ffffff"
          stroke="#1c1b18"
          strokeOpacity="0.2"
        />
        <text x="100" y="38" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#8a8478">
          letter · grade 8.7
        </text>
        <text x="300" y="38" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#8a8478">
          rewrite · grade 6
        </text>
        {rows.map((y, i) => (
          <g key={y}>
            <rect
              x="48"
              y={y - 3}
              width={[96, 84, 104, 72, 92, 80][i]}
              height="6"
              rx="2"
              fill={A}
              opacity="0.45"
            />
            {i !== lost && (
              <rect
                x="248"
                y={y - 3}
                width={[70, 64, 80, 0, 66, 58][i]}
                height="6"
                rx="2"
                fill={A}
                opacity="0.45"
              />
            )}
            <path
              d={`M 166 ${y} C 196 ${y}, 206 ${y}, ${i === lost ? 214 : 234} ${y}`}
              fill="none"
              stroke={i === lost ? "#c0452f" : A}
              strokeOpacity={i === lost ? 0.8 : 0.35}
              strokeDasharray={i === lost ? "3 3" : undefined}
            />
            <text
              x="356"
              y={y + 4}
              textAnchor="end"
              fontFamily={MONO}
              fontSize="10"
              fill={i === lost ? "#c0452f" : A}
            >
              {i === lost ? "✕" : "✓"}
            </text>
          </g>
        ))}
        <text x="200" y="248" textAnchor="middle" fontFamily={MONO} fontSize="8" fill="#c0452f">
          appeal within 60 days “in writing” — lost
        </text>
      </g>
      <text
        x="200"
        y="288"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="9"
        fill="#5a6488"
        letterSpacing="0.18em"
      >
        18 NOTICES · 448 CRITICAL FACTS · CHECKED
      </text>
    </svg>
  );
}

export function Farewatch() {
  const A = "#2f6f8f";
  // Lowest live round-trip price per day for one real watch, BNA→JFK, Nov 25 – Dec 20 2026.
  const prices = [
    307, 307, 307, 307, 307, 307, 223, 223, 237, 266, 266, 307, 307, 307, 307, 307, 290, 290,
    290, 290, 290, 290, 290, 290, 290, 290,
  ];
  const x = (i: number) => 44 + (i * 312) / (prices.length - 1);
  const y = (p: number) => 220 - ((p - 200) * 150) / 130;
  const line = prices
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${i === 0 ? y(p) : y(prices[i - 1])} L ${x(i).toFixed(1)} ${y(p)}`)
    .join(" ");
  return (
    <svg viewBox="0 0 400 300" style={fill} aria-hidden="true">
      <line x1="44" y1={y(250)} x2="356" y2={y(250)} stroke="#c0452f" strokeOpacity="0.7" strokeDasharray="4 4" />
      <text x="356" y={y(250) - 6} textAnchor="end" fontFamily={MONO} fontSize="8" fill="#c0452f">
        target $250
      </text>
      <line x1="44" y1="226" x2="356" y2="226" stroke="#1c1b18" strokeOpacity="0.15" />
      <path d={line} fill="none" stroke={A} strokeWidth="2" strokeLinejoin="round" />
      <circle cx={x(6)} cy={y(223)} r="5" fill={A} stroke="#eaf2f5" strokeWidth="2" />
      <text x={x(6) + 10} y={y(223) + 18} fontFamily={MONO} fontSize="9" fill={A}>
        $223 · alert sent
      </text>
      <text x="44" y="242" fontFamily={MONO} fontSize="8" fill="#8a8478">Nov 25</text>
      <text x="356" y="242" textAnchor="end" fontFamily={MONO} fontSize="8" fill="#8a8478">Dec 20</text>
      <text x="44" y={y(307) - 8} fontFamily={MONO} fontSize="8" fill="#8a8478">BNA → JFK · live price</text>
      <text x="200" y="288" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="#4f6f80" letterSpacing="0.18em">
        WATCH · VERIFY · ALERT
      </text>
    </svg>
  );
}
