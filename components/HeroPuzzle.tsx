'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════
   Cinematic hero — premium consulting motion.

   Story: business problems start as scattered puzzle pieces on the
   right. Illuminati's eye casts one elegant golden beam that
   inspects each problem; as it lands, the problem glides into the
   4×4 puzzle and its matching gold solution lights up and follows.
   The completed puzzle glows, the light sweeps it once, then the
   whole puzzle fades and the Illuminati logo reveal plays.

   Timeline (s):
     0.0  intro text types in · pieces appear together · gentle float
     1.0  eye emits one beam — begins weaving through the problems
     1.0–4.0  beam inspects 8 problems; each triggers its problem +
              matching solution to travel (overlapping, continuous)
     ~5.2 puzzle locked · "Every problem has a best-fit solution."
     ~5.7 brief pause → soft golden glow → one final light sweep
     ~7.7 puzzle slowly fades
     ~8.4 logo glides to centre, rotating light, name reveal
═══════════════════════════════════════════════════════════════ */

/* ── jigsaw path generator (SVG) ─────────────────────────────── */
const r = (n: number) => n.toFixed(2);

function edgeH(x0: number, x1: number, y: number, out: number, tab: number, k: number) {
  if (!tab) return `L ${r(x1)} ${r(y)} `;
  const dir = x1 > x0 ? 1 : -1;
  const len = Math.abs(x1 - x0);
  const oy = out * tab * k;
  const n1 = x0 + dir * len * 0.38, n2 = x0 + dir * len * 0.62, mid = x0 + dir * len * 0.5;
  return (
    `L ${r(n1)} ${r(y)} ` +
    `C ${r(n1 - dir * len * 0.06)} ${r(y + oy * 1.15)} ${r(mid - dir * len * 0.12)} ${r(y + oy * 1.3)} ${r(mid)} ${r(y + oy * 1.15)} ` +
    `C ${r(mid + dir * len * 0.12)} ${r(y + oy * 1.3)} ${r(n2 + dir * len * 0.06)} ${r(y + oy * 1.15)} ${r(n2)} ${r(y)} ` +
    `L ${r(x1)} ${r(y)} `
  );
}
function edgeV(y0: number, y1: number, x: number, out: number, tab: number, k: number) {
  if (!tab) return `L ${r(x)} ${r(y1)} `;
  const dir = y1 > y0 ? 1 : -1;
  const len = Math.abs(y1 - y0);
  const ox = out * tab * k;
  const n1 = y0 + dir * len * 0.38, n2 = y0 + dir * len * 0.62, mid = y0 + dir * len * 0.5;
  return (
    `L ${r(x)} ${r(n1)} ` +
    `C ${r(x + ox * 1.15)} ${r(n1 - dir * len * 0.06)} ${r(x + ox * 1.3)} ${r(mid - dir * len * 0.12)} ${r(x + ox * 1.15)} ${r(mid)} ` +
    `C ${r(x + ox * 1.3)} ${r(mid + dir * len * 0.12)} ${r(x + ox * 1.15)} ${r(n2 + dir * len * 0.06)} ${r(x)} ${r(n2)} ` +
    `L ${r(x)} ${r(y1)} `
  );
}
function piecePath(s: number, tabs: number[]) {
  const k = s * 0.2;
  const [t, ri, b, l] = tabs;
  return `M 0 0 ` + edgeH(0, s, 0, -1, t, k) + edgeV(0, s, s, 1, ri, k) + edgeH(s, 0, s, 1, b, k) + edgeV(s, 0, 0, -1, l, k) + `Z`;
}

/* ── interlocking tabs from a grid cell ──────────────────────── */
const sR = (c: number, rr: number) => ((c + rr) % 2 === 0 ? 1 : -1);   // vertical edges
const sB = (c: number, rr: number) => ((c + rr) % 2 === 0 ? -1 : 1);   // horizontal edges
function cellTabs(c: number, rr: number): number[] {
  return [
    rr === 0 ? 0 : -sB(c, rr - 1),  // top
    c === 3 ? 0 : sR(c, rr),        // right
    rr === 3 ? 0 : sB(c, rr),       // bottom
    c === 0 ? 0 : -sR(c - 1, rr),   // left
  ];
}

/* ── geometry ───────────────────────────────────────────────── */
const PAD = 22;
const VIEW = 100 + PAD * 2;
const BODY_VMIN = 8.1 * 1.15 * 1.18 * 1.38;   // larger pieces (room for on-piece labels)
const PIECE_VMIN = (BODY_VMIN * VIEW) / 100;
const GROW = 1.24;                            // puzzle scales up once fully formed

const LOGO_X = 0.18, LOGO_Y = 0.56, LOGO_VMIN = 0.2;
const EYE_FX = 0.84, EYE_FY = 0.38;

const GRID_CX = 0.6, GRID_CY = 0.5;           // centre-right block centre (room for the card)

/* ── pieces ─────────────────────────────────────────────────────
   even index = grey problem, odd index = matching gold solution.
   Scatter kept to the right half (sx 0.5–0.95). */
type Role = 'P' | 'S';
type Raw = { col: number; row: number; role: Role; sx: number; sy: number; srot: number; dur: number; fdelay: number };
const RAW: Raw[] = [
  { col: 0, row: 0, role: 'P', sx: 0.53, sy: 0.23, srot: -17, dur: 6.4, fdelay: 0.0 },
  { col: 1, row: 0, role: 'S', sx: 0.69, sy: 0.28, srot: 12,  dur: 7.1, fdelay: 0.5 },
  { col: 2, row: 0, role: 'P', sx: 0.87, sy: 0.21, srot: 15,  dur: 6.8, fdelay: 0.2 },
  { col: 3, row: 0, role: 'S', sx: 0.61, sy: 0.41, srot: -9,  dur: 7.4, fdelay: 0.8 },
  { col: 1, row: 1, role: 'P', sx: 0.47, sy: 0.35, srot: 13,  dur: 6.6, fdelay: 0.3 },
  { col: 2, row: 1, role: 'S', sx: 0.79, sy: 0.37, srot: -15, dur: 7.2, fdelay: 0.9 },
  { col: 3, row: 1, role: 'P', sx: 0.93, sy: 0.47, srot: 7,   dur: 6.9, fdelay: 0.15 },
  { col: 3, row: 2, role: 'S', sx: 0.67, sy: 0.55, srot: -12, dur: 7.5, fdelay: 0.6 },
  { col: 0, row: 2, role: 'P', sx: 0.50, sy: 0.60, srot: -8,  dur: 6.3, fdelay: 0.45 },
  { col: 0, row: 1, role: 'S', sx: 0.85, sy: 0.62, srot: 16,  dur: 7.0, fdelay: 1.0 },
  { col: 2, row: 2, role: 'P', sx: 0.72, sy: 0.70, srot: 14,  dur: 6.7, fdelay: 0.25 },
  { col: 1, row: 2, role: 'S', sx: 0.92, sy: 0.76, srot: -7,  dur: 7.3, fdelay: 0.7 },
  { col: 1, row: 3, role: 'P', sx: 0.56, sy: 0.78, srot: 10,  dur: 6.5, fdelay: 0.35 },
  { col: 0, row: 3, role: 'S', sx: 0.46, sy: 0.73, srot: -17, dur: 7.6, fdelay: 0.55 },
  { col: 3, row: 3, role: 'P', sx: 0.81, sy: 0.88, srot: -10, dur: 6.2, fdelay: 0.1 },
  { col: 2, row: 3, role: 'S', sx: 0.63, sy: 0.90, srot: 9,   dur: 7.1, fdelay: 0.85 },
];
const PIECES = RAW.map((p) => ({ ...p, gold: p.role === 'S', tabs: cellTabs(p.col, p.row) }));
const PROB_IDX = PIECES.map((p, i) => (p.role === 'P' ? i : -1)).filter((i) => i >= 0);

/* ── business mappings ───────────────────────────────────────────
   Pieces come in problem/solution couples: piece 2p is the grey
   challenge, piece 2p+1 the gold use-case — together they're pair p,
   and they always land on adjacent grid cells. BUSINESS[p] is the
   story shown when that pair is featured. */
type Biz = { challenge: string; useCase: string; toolkit: string; value: string };
const BUSINESS: Biz[] = [
  { challenge: 'Fragmented Sales Efforts',           useCase: 'AI-Led Sales Planning',                       toolkit: 'ML + GenAI',       value: '+4% Topline Growth' },
  { challenge: 'Stockouts',                          useCase: 'Order Forecasting & Inventory Planning',      toolkit: 'ML + Agentic',     value: 'Better Customer Experience & Working Capital Unlock' },
  { challenge: 'Suboptimal Pricing & Promotions',    useCase: 'Dynamic Pricing & Promotion Optimization',    toolkit: 'ML',               value: '+3% Margin Unlock' },
  { challenge: 'Manual, Non-Standard Operations',    useCase: 'Multi-Agent Hubs as a Service',               toolkit: 'Agentic',          value: '40% Efficiency Gain' },
  { challenge: 'Subjective Performance Management',   useCase: 'Health Index & Action Board',                 toolkit: 'ML + Agentic',     value: '20% Productivity Gain' },
  { challenge: 'Siloed Insights',                    useCase: 'Enterprise Insights Factory',                 toolkit: 'GenAI + Agentic',  value: 'Better Decision Support' },
  { challenge: 'Lead Funnel Leakage',                useCase: 'AI-Led Lead Conversion',                      toolkit: 'ML + Agentic',     value: '2% Increase in Lead Conversion' },
  { challenge: 'Rigid Training Programs',            useCase: 'AI-Led On-Demand Tailored Content Delivery',  toolkit: 'Agentic',          value: 'Higher Employee Productivity' },
];
const PAIR_COUNT = BUSINESS.length;

/* random distinct pair indices — called only inside effects so the
   server render and first client render stay identical (no Math.random
   during render → no hydration mismatch). */
function pickPairs(n: number): number[] {
  const all = Array.from({ length: PAIR_COUNT }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, Math.min(n, PAIR_COUNT));
}

/* ── beam path: greedy nearest-neighbour through the problems ─── */
function beamOrder(): number[] {
  const eye = { x: LOGO_X + 0.34 * LOGO_VMIN, y: LOGO_Y - 0.12 * LOGO_VMIN };
  const left = [...PROB_IDX];
  const order: number[] = [];
  let cur = eye;
  while (left.length) {
    let best = 0, bd = Infinity;
    left.forEach((idx, j) => {
      const d = (PIECES[idx].sx - cur.x) ** 2 + (PIECES[idx].sy - cur.y) ** 2;
      if (d < bd) { bd = d; best = j; }
    });
    const idx = left.splice(best, 1)[0];
    order.push(idx);
    cur = { x: PIECES[idx].sx, y: PIECES[idx].sy };
  }
  return order;
}

/* ── timeline (s) ───────────────────────────────────────────── */
const T_LIGHT = 1.0;
const BEAM_DUR = 3.0;
const SEG = BEAM_DUR / 8;
const BEAM_END = T_LIGHT + BEAM_DUR + 0.3;
const PIECE_MOVE = 0.9;
const SOLU_DELAY = 0.22;
const arrival = (k: number) => T_LIGHT + ((k + 1) / 8) * BEAM_DUR;
const T_SOLVED = arrival(7) + SOLU_DELAY + PIECE_MOVE + 0.15;  // ≈ 5.2

/* stage 3 — automatic business showcase */
const SHOW_COUNT = 5;       // how many pairs to feature
const SHOW_HOLD = 2.0;      // seconds each featured pair holds
const SHOW_START = 0.7;     // settle after the glow before the first feature

/* ── easing ─────────────────────────────────────────────────── */
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const easeIO = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
const SNAP: [number, number, number, number] = [0.34, 1.42, 0.5, 1];   // magnetic overshoot
const GLIDE: [number, number, number, number] = [0.4, 0, 0.2, 1];

/* ── one piece ──────────────────────────────────────────────── */
function Piece({
  p, i, moved, lit, faded, active, dim, raise, explore, pairIdx, onEnter, label, delta,
}: {
  p: (typeof PIECES)[number]; i: number; moved: boolean; lit: boolean; faded: boolean;
  active: boolean; dim: boolean; raise: number; explore: boolean; pairIdx: number; onEnter: (p: number) => void;
  label: string; delta: { dx: number; dy: number };
}) {
  const d = piecePath(100, p.tabs);
  const gold = p.gold;
  const gid = `pg-${i}`, hid = `ph-${i}`, cid = `pc-${i}`;
  const glowing = gold && (lit || moved);

  let opacity = 1;
  if (gold && !lit && !moved) opacity = 0.45;
  if (dim && !active) opacity *= 0.42;   // recede while another pair is featured
  if (active) opacity = 1;
  if (faded) opacity = 0;

  const filter = active
    ? 'drop-shadow(0 12px 20px rgba(0,0,0,0.5)) drop-shadow(0 0 28px rgba(245,212,135,0.95)) drop-shadow(0 0 12px rgba(255,242,200,0.85))'
    : gold
      ? glowing
        ? 'drop-shadow(0 6px 12px rgba(0,0,0,0.45)) drop-shadow(0 0 16px rgba(201,168,76,0.8))'
        : 'drop-shadow(0 5px 9px rgba(0,0,0,0.4))'
      : 'drop-shadow(0 7px 13px rgba(0,0,0,0.5))';

  return (
    <div
      onMouseEnter={explore ? () => onEnter(pairIdx) : undefined}
      style={{ position: 'absolute', left: `${p.sx * 100}%`, top: `${p.sy * 100}%`, transform: 'translate(-50%, -50%)', pointerEvents: explore ? 'auto' : 'none', cursor: explore ? 'pointer' : 'default' }}
    >
      {/* layer A — appear + magnetic move to grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 0, y: 0 }}
        animate={{ opacity, scale: 1, x: moved ? delta.dx : 0, y: moved ? delta.dy : 0 }}
        transition={{
          opacity: { duration: faded ? 0.9 : 0.55, ease: 'easeOut' },
          scale: { duration: 0.55, ease: 'easeOut' },
          x: { duration: PIECE_MOVE, ease: SNAP },
          y: { duration: PIECE_MOVE, ease: SNAP },
        }}
      >
        {/* layer B — subtle float, then settle + click */}
        <motion.div
          animate={moved
            ? { x: 0, y: 0, rotate: 0, scale: gold ? [1, 1.16, 1] : [1, 1.05, 1] }
            : { x: 0, y: [0, -4, 0], rotate: [p.srot, p.srot + 1.5, p.srot], scale: 1 }}
          transition={moved
            ? { x: { duration: PIECE_MOVE, ease: SNAP }, y: { duration: PIECE_MOVE, ease: SNAP }, rotate: { duration: PIECE_MOVE, ease: SNAP }, scale: { duration: 0.55, times: [0, 0.45, 1] } }
            : { duration: p.dur, repeat: Infinity, ease: 'easeInOut', delay: p.fdelay }}
        >
          {/* layer C — featured lift + glow (auto showcase or hover) */}
          <motion.div
            animate={{ y: active ? -raise : 0, scale: active ? 1.06 : 1 }}
            transition={{ duration: 0.5, ease: GLIDE }}
            style={{ filter, position: 'relative' }}
          >
          <svg width={`${PIECE_VMIN}vmin`} height={`${PIECE_VMIN}vmin`} viewBox={`${-PAD} ${-PAD} ${VIEW} ${VIEW}`} style={{ display: 'block', overflow: 'visible' }}>
            <defs>
              {gold ? (
                <linearGradient id={gid} x1="0" y1="0" x2="0.35" y2="1">
                  <stop offset="0%" stopColor="#f7e6ad" />
                  <stop offset="22%" stopColor="#e8c974" />
                  <stop offset="50%" stopColor="#c9a64a" />
                  <stop offset="74%" stopColor="#a8812e" />
                  <stop offset="100%" stopColor="#d8b558" />
                </linearGradient>
              ) : (
                <linearGradient id={gid} x1="0" y1="0" x2="0.3" y2="1">
                  <stop offset="0%" stopColor="#7b818b" />
                  <stop offset="48%" stopColor="#565b63" />
                  <stop offset="100%" stopColor="#383c43" />
                </linearGradient>
              )}
              <radialGradient id={hid} cx="0.32" cy="0.26" r="0.8">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={gold ? 0.5 : 0.2} />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
              <clipPath id={cid}><path d={d} /></clipPath>
            </defs>
            <path d={d} fill={`url(#${gid})`} stroke={gold ? 'rgba(247,228,170,0.9)' : 'rgba(150,158,170,0.5)'} strokeWidth={gold ? 1.6 : 1.2} />
            <g clipPath={`url(#${cid})`}><rect x={-PAD} y={-PAD} width={VIEW} height={VIEW} fill={`url(#${hid})`} /></g>
            <path d={d} fill="none" stroke={gold ? 'rgba(120,86,20,0.35)' : 'rgba(18,20,24,0.4)'} strokeWidth="0.6" transform="translate(1.4 1.6)" clipPath={`url(#${cid})`} />
            {/* on-piece label — rendered inside the SVG, centred in the flat
                middle of the body. Each word sits on its own line (stacked
                vertically) so the full phrase always shows and never spills
                sideways into a neighbour. Challenge on grey, use case on gold. */}
            <foreignObject x={4} y={4} width={92} height={92} style={{ pointerEvents: 'none', overflow: 'visible' }}>
              <div
                style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
              >
                {label.split(' ').map((word, wi) => (
                  <span
                    key={wi}
                    style={{
                      display: 'block', textAlign: 'center', lineHeight: 1.16,
                      fontSize: '9.5px', fontWeight: 800, letterSpacing: '0.02px',
                      color: gold ? '#1c1402' : '#ffffff',
                      textShadow: gold
                        ? '0 0.4px 0.8px rgba(255,246,214,0.55), 0 0 0.4px rgba(255,246,214,0.8)'
                        : '0 0.4px 1px rgba(0,0,0,0.85), 0 0 0.6px rgba(0,0,0,0.7)',
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </foreignObject>
          </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── intro typewriter ───────────────────────────────────────── */
function Typewriter() {
  const L1 = 'A lot to solve?';
  const L2 = "";
  const total = L1.length + L2.length;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= total) return;
    const id = setTimeout(() => setN((c) => c + 1), 24);
    return () => clearTimeout(id);
  }, [n, total]);
  const s1 = L1.slice(0, Math.min(L1.length, n));
  const s2 = L2.slice(0, Math.max(0, Math.min(L2.length, n - L1.length)));
  return (
    <>
      <h1 className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.6rem)' }}>
        {s1}
        {n < L1.length && <span className="inline-block w-[2px] h-[0.9em] align-middle ml-1 bg-gold-400 animate-pulse" />}
      </h1>
      <p className="mt-1.5 font-bold text-gold-300" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.5rem)' }}>
        {s2}
        {n >= L1.length && n < total && <span className="inline-block w-[2px] h-[0.9em] align-middle ml-1 bg-gold-400 animate-pulse" />}
      </p>
    </>
  );
}

/* ── featured business card ─────────────────────────────────── */
function InfoField({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[0.6rem] font-bold tracking-[0.22em] uppercase" style={{ color: accent ? '#e8c974' : 'rgba(232,207,138,0.55)' }}>
        {label}
      </div>
      <div className="mt-0.5 leading-snug" style={{ fontSize: accent ? '0.95rem' : '0.85rem', fontWeight: accent ? 700 : 500, color: accent ? '#f4e3b0' : '#eef0f1' }}>
        {value}
      </div>
    </div>
  );
}

function InfoCard({ data }: { data: Biz }) {
  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: 'linear-gradient(155deg, rgba(12,28,24,0.95) 0%, rgba(6,16,13,0.95) 100%)',
        border: '1px solid rgba(201,168,76,0.32)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.06) inset, 0 0 40px rgba(201,168,76,0.10)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span style={{ width: 6, height: 6, borderRadius: 9, background: '#e8c974', boxShadow: '0 0 8px rgba(232,201,116,0.9)' }} />
        <span className="text-[0.55rem] font-bold tracking-[0.24em] uppercase" style={{ color: 'rgba(232,207,138,0.7)' }}>
          Problem → AI Solution
        </span>
      </div>
      <div className="space-y-2.5">
        <InfoField label="Business Challenge" value={data.challenge} />
        <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(201,168,76,0.32), transparent)' }} />
        <InfoField label="AI Use Case" value={data.useCase} accent />
        <InfoField label="AI Toolkit" value={data.toolkit} />
        <InfoField label="Business Value" value={data.value} accent />
      </div>
    </div>
  );
}

/* ── component ──────────────────────────────────────────────── */
export default function HeroPuzzle() {
  const ref = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const dimsRef = useRef({ w: 0, h: 0 });

  const [moved, setMoved] = useState<Set<number>>(() => new Set());
  const [lit, setLit] = useState<Set<number>>(() => new Set());
  const [stage, setStage] = useState<'intro' | 'solved' | 'final'>('intro');
  const [solvedText, setSolvedText] = useState(false);   // headline fades in 0.5s before the puzzle locks
  const [glow, setGlow] = useState(false);
  const [faded, setFaded] = useState(false);
  const [finale, setFinale] = useState(false);
  const [grown, setGrown] = useState(false);
  const [activePair, setActivePair] = useState<number | null>(null);   // featured problem→solution pair
  const [paused, setPaused] = useState(false);                         // user paused the auto showcase
  const [exiting, setExiting] = useState(false);                       // final transition has begun
  const [playVideo, setPlayVideo] = useState(false);                   // landing video loop after the reveal

  const order = useMemo(() => beamOrder(), []);

  /* beam refs */
  const beamG = useRef<SVGGElement>(null);
  const coneOuter = useRef<SVGPolygonElement>(null);
  const coneInner = useRef<SVGPolygonElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const trailRefs = useRef<(SVGCircleElement | null)[]>([]);
  const TRAIL = 16;

  /* logo refs (driven per-frame for finale glide) */
  const logoWrap = useRef<HTMLDivElement>(null);

  /* measure */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const upd = () => { const w = el.clientWidth, h = el.clientHeight; dimsRef.current = { w, h }; setDims({ w, h }); };
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* phase timers */
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (s: number, fn: () => void) => timers.push(setTimeout(fn, s * 1000));

    order.forEach((pi, k) => {
      at(arrival(k), () => { setMoved((p) => new Set(p).add(pi)); setLit((p) => new Set(p).add(pi + 1)); });
      at(arrival(k) + SOLU_DELAY, () => setMoved((p) => new Set(p).add(pi + 1)));
    });
    at(Math.max(0, T_SOLVED - 0.5), () => setSolvedText(true));
    at(T_SOLVED, () => { setStage('solved'); setGlow(true); setGrown(true); });
    return () => timers.forEach(clearTimeout);
  }, [order]);

  /* stage 3 — auto showcase: feature a few problem→solution pairs in turn,
     then hand off to the final transition. Pausing (or having begun the
     exit) cancels the remaining timers. */
  useEffect(() => {
    if (stage !== 'solved' || paused || exiting) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seq = pickPairs(SHOW_COUNT);
    let t = SHOW_START;
    seq.forEach((pi) => {
      timers.push(setTimeout(() => setActivePair(pi), t * 1000));
      t += SHOW_HOLD;
    });
    timers.push(setTimeout(() => setActivePair(null), t * 1000));
    timers.push(setTimeout(() => setExiting(true), (t + 0.5) * 1000));
    return () => timers.forEach(clearTimeout);
  }, [stage, paused, exiting]);

  /* final transition — let any featured pair settle back down first (so a
     resumed hover card glides away cleanly), then fade the completed puzzle
     (no scatter) and play the logo reveal. */
  useEffect(() => {
    if (!exiting) return;
    setActivePair(null);
    const timers = [
      setTimeout(() => { setFaded(true); setGlow(false); }, 380),
      setTimeout(() => setFinale(true), 380 + 800),
      setTimeout(() => setStage('final'), 380 + 1900),
    ];
    return () => timers.forEach(clearTimeout);
  }, [exiting]);

  /* once the name has settled, hold on the name + slogan for 4s, then loop the landing video */
  useEffect(() => {
    if (stage !== 'final') return;
    const id = setTimeout(() => setPlayVideo(true), 4000);
    return () => clearTimeout(id);
  }, [stage]);

  /* beam rAF */
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const eyePx = () => {
      const { w, h } = dimsRef.current; const m = Math.min(w, h); const ls = LOGO_VMIN * m;
      return { x: LOGO_X * w + (EYE_FX - 0.5) * ls, y: LOGO_Y * h + (EYE_FY - 0.5) * ls };
    };
    const anchor = (pi: number) => ({ x: PIECES[pi].sx * dimsRef.current.w, y: PIECES[pi].sy * dimsRef.current.h });
    const trail: { x: number; y: number }[] = [];

    const loop = (now: number) => {
      const e = (now - t0) / 1000;
      const g = beamG.current;
      if (g) {
        if (e < T_LIGHT) g.style.opacity = '0';
        else if (e <= BEAM_END) g.style.opacity = '1';
        else g.style.opacity = String(clamp(1 - (e - BEAM_END) / 0.5, 0, 1));
      }
      if (e >= T_LIGHT && e <= BEAM_END + 0.5) {
        const eye = eyePx();
        let fx: { x: number; y: number };
        const tt = e - T_LIGHT;
        const k = Math.floor(tt / SEG);
        if (k >= 8) fx = anchor(order[7]);
        else {
          const fr = easeIO(clamp((tt - k * SEG) / SEG, 0, 1));
          const a = k === 0 ? eye : anchor(order[k - 1]);
          const b = anchor(order[k]);
          fx = { x: a.x + (b.x - a.x) * fr, y: a.y + (b.y - a.y) * fr };
        }
        // torch cone — narrow at the eye, widening to the lit spot
        const mm = Math.min(dimsRef.current.w, dimsRef.current.h) || 1;
        const dx = fx.x - eye.x, dy = fx.y - eye.y;
        const len = Math.hypot(dx, dy) || 1;
        const px = -dy / len, py = dx / len;             // unit perpendicular
        const Wo = mm * 0.072;                            // outer base half-width
        const Wi = Wo * 0.55;                             // inner base half-width
        const Wa = Wo * 0.16;                             // apex half-width at the eye
        const over = mm * 0.02;                          // overshoot past the spot
        const bx = fx.x + (dx / len) * over, by = fx.y + (dy / len) * over;
        const cone = (W: number) =>
          `${eye.x + px * Wa},${eye.y + py * Wa} ${bx + px * W},${by + py * W} ${bx - px * W},${by - py * W} ${eye.x - px * Wa},${eye.y - py * Wa}`;
        if (coneOuter.current) coneOuter.current.setAttribute('points', cone(Wo));
        if (coneInner.current) coneInner.current.setAttribute('points', cone(Wi));
        if (head.current) { head.current.setAttribute('cx', `${fx.x}`); head.current.setAttribute('cy', `${fx.y}`); }
        trail.unshift({ x: fx.x, y: fx.y });
        if (trail.length > TRAIL) trail.length = TRAIL;
        trailRefs.current.forEach((c, j) => {
          const pt = trail[j];
          if (!c) return;
          if (!pt) { c.setAttribute('opacity', '0'); return; }
          const f = 1 - j / TRAIL;
          c.setAttribute('cx', `${pt.x}`); c.setAttribute('cy', `${pt.y}`);
          c.setAttribute('r', `${3 + f * 6}`); c.setAttribute('opacity', `${f * 0.32}`);
        });
      }
      if (e < BEAM_END + 0.6) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [order]);

  /* derived px */
  const { w, h } = dims;
  const m = Math.min(w, h) || 1;
  const pitch = (BODY_VMIN / 100) * m;
  const half = 2 * pitch;
  const margin = half * GROW;                 // keep the grown puzzle on-screen
  const NAV_SAFE = 130;                       // keep the puzzle (and lifted pieces) below the fixed navbar
  // left bound clears the heading column; the natural GRID_CX keeps the puzzle
  // off the right edge so the card has a gutter to its right.
  const cx = clamp(GRID_CX * w, 0.39 * w + margin, w - margin - 0.02 * w);
  const cy = clamp(GRID_CY * h, margin + NAV_SAFE, h - margin - 0.04 * h);
  const gridPx = (c: number, rr: number) => ({ x: cx + (c - 1.5) * pitch, y: cy + (rr - 1.5) * pitch });
  const logoFinaleDelta = { dx: 0.5 * w - LOGO_X * w, dy: 0.46 * h - LOGO_Y * h };

  /* showcase interaction state */
  const explore = stage === 'solved' && paused && !exiting;   // hover-to-feature enabled
  const dim = activePair !== null;                            // a pair is in the spotlight
  const raise = pitch * 0.5;                                  // how far a featured pair lifts
  const onEnter = (pi: number) => { if (explore) setActivePair(pi); };

  return (
    <div
      ref={ref}
      className="relative w-full h-full overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 22% 52%, rgba(201,168,76,0.10), transparent 46%),' +
          'radial-gradient(ellipse at 72% 46%, rgba(0,90,68,0.12), transparent 55%),' +
          '#030F0C',
      }}
    >
      {/* puzzle layer — scales up once fully formed */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{ scale: grown ? GROW : 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      >
        {/* soft glow under the completed puzzle */}
        <motion.div
          initial={false}
          animate={{ opacity: glow ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute"
          style={{
            left: cx, top: cy, width: half * 2.6, height: half * 2.6, transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(201,168,76,0.28) 0%, rgba(201,168,76,0.08) 45%, rgba(201,168,76,0) 70%)',
            mixBlendMode: 'screen',
          }}
        />

        {/* pieces */}
        {PIECES.map((p, i) => {
          const gp = gridPx(p.col, p.row);
          const delta = { dx: gp.x - p.sx * w, dy: gp.y - p.sy * h };
          const pairIdx = Math.floor(i / 2);
          const label = p.gold ? BUSINESS[pairIdx].useCase : BUSINESS[pairIdx].challenge;
          return (
            <Piece
              key={i} p={p} i={i}
              moved={moved.has(i)} lit={lit.has(i)} faded={faded}
              active={activePair === pairIdx} dim={dim} raise={raise}
              explore={explore} pairIdx={pairIdx} onEnter={onEnter}
              label={label} delta={delta}
            />
          );
        })}
      </motion.div>

      {/* the single golden beam */}
      {w > 0 && (
        <svg className="pointer-events-none absolute inset-0" width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: 'visible', zIndex: 5 }}>
          <defs>
            <filter id="beamGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="beamSoft" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
            <radialGradient id="headG"><stop offset="0%" stopColor="rgba(255,250,225,0.95)" /><stop offset="45%" stopColor="rgba(245,212,135,0.6)" /><stop offset="100%" stopColor="rgba(201,168,76,0)" /></radialGradient>
            <radialGradient id="trailG"><stop offset="0%" stopColor="rgba(255,236,170,0.8)" /><stop offset="100%" stopColor="rgba(255,220,130,0)" /></radialGradient>
          </defs>
          <g ref={beamG} style={{ opacity: 0 }}>
            <polygon ref={coneOuter} fill="rgba(255,238,180,0.07)" filter="url(#beamSoft)" />
            <polygon ref={coneInner} fill="rgba(255,246,205,0.16)" filter="url(#beamGlow)" />
            {Array.from({ length: TRAIL }).map((_, j) => (
              <circle key={j} ref={(el) => { trailRefs.current[j] = el; }} r={3} fill="url(#trailG)" opacity={0} />
            ))}
            <circle ref={head} r={14} fill="url(#headG)" />
          </g>
        </svg>
      )}

      {/* logo — beam source, then finale reveal */}
      <div
        ref={logoWrap}
        style={{ position: 'absolute', left: `${LOGO_X * 100}%`, top: `${LOGO_Y * 100}%`, width: `${LOGO_VMIN * 100}vmin`, height: `${LOGO_VMIN * 100}vmin`, transform: 'translate(-50%, -50%)', zIndex: 7 }}
      >
       <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: finale ? 1.5 : 1, x: finale ? logoFinaleDelta.dx : 0, y: finale ? logoFinaleDelta.dy : 0 }}
        transition={{ opacity: { duration: 1 }, scale: { duration: 1.4, ease: GLIDE }, x: { duration: 1.4, ease: GLIDE }, y: { duration: 1.4, ease: GLIDE } }}
        style={{ position: 'relative', width: '100%', height: '100%' }}
       >
        {/* twin-ray light (finale) — an elegant horizontal flare with two
            glints sweeping in opposite directions; no windmill spin */}
        <AnimatePresence>
          {finale && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
              className="absolute inset-0 pointer-events-none"
              style={{ position: 'absolute', left: '50%', top: '50%', width: '460%', height: '460%', transform: 'translate(-50%, -50%)' }}
            >
              {/* soft horizontal ray (left + right) */}
              <motion.div
                animate={{ opacity: [0.45, 0.85, 0.45], scaleX: [0.94, 1.05, 0.94] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute', left: '50%', top: '50%', width: '100%', height: '7%', transform: 'translate(-50%, -50%)',
                  background: 'linear-gradient(90deg, rgba(255,236,170,0) 0%, rgba(255,244,205,0.5) 50%, rgba(255,236,170,0) 100%)',
                  filter: 'blur(6px)',
                }}
              />
              {/* crisp core line */}
              <motion.div
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute', left: '50%', top: '50%', width: '100%', height: '1.4%', transform: 'translate(-50%, -50%)',
                  background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,252,236,0.9) 50%, rgba(255,255,255,0) 100%)',
                  filter: 'blur(1.4px)',
                }}
              />
              {/* glint sweeping left → right */}
              <motion.div
                animate={{ left: ['16%', '84%'] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                style={{
                  position: 'absolute', top: '50%', width: '9%', height: '9%', transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle, rgba(255,255,244,0.95) 0%, rgba(255,236,170,0) 70%)', filter: 'blur(2px)',
                }}
              />
              {/* glint sweeping right → left */}
              <motion.div
                animate={{ left: ['84%', '16%'] }}
                transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                style={{
                  position: 'absolute', top: '50%', width: '7%', height: '7%', transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle, rgba(255,250,225,0.8) 0%, rgba(255,228,150,0) 70%)', filter: 'blur(2px)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* gold backlight — pulsing halo behind the logo */}
        <motion.div
          animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.06, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', inset: '-45%', pointerEvents: 'none', background: 'radial-gradient(circle, rgba(245,212,135,0.6) 0%, rgba(201,168,76,0.3) 38%, rgba(201,168,76,0.08) 60%, rgba(201,168,76,0) 74%)', filter: 'blur(3px)' }}
        />
        <img
          src="/logo.png"
          alt="Illuminati Consulting"
          style={{
            position: 'relative', width: '100%', height: '100%', objectFit: 'contain',
            /* golden light tracing the logo's border + outer glow */
            filter:
              'drop-shadow(0 0 4px rgba(255,246,214,0.95)) ' +
              'drop-shadow(0 0 10px rgba(245,212,135,0.9)) ' +
              'drop-shadow(0 0 22px rgba(201,168,76,0.75)) ' +
              'drop-shadow(0 0 40px rgba(201,168,76,0.5))',
          }}
        />
       </motion.div>
      </div>

      {/* left messaging — pinned just below the fixed navbar, clear of the logo */}
      <div className="absolute" style={{ left: '6%', top: '92px', width: '40%', zIndex: 8 }}>
        <AnimatePresence mode="wait">
          {stage === 'intro' && !solvedText && (
            <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
              <Typewriter />
            </motion.div>
          )}
          {solvedText && !faded && (
            <motion.div key="solved" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
              <h2 className="font-[family-name:var(--font-playfair)] font-bold text-white leading-tight" style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.9rem)', maxWidth: '27vw' }}>
                Every business problem has a <span className="gold-shimmer">best-fit AI solution.</span>
              </h2>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* featured business card — anchored just to the right of the puzzle edge */}
      <div className="absolute" style={{ left: cx + margin + 14, top: '50%', transform: 'translateY(-50%)', width: 'min(17vw, 210px)', zIndex: 8 }}>
        <AnimatePresence mode="wait">
          {stage === 'solved' && activePair !== null && (
            <motion.div
              key={activePair}
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -16, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <InfoCard data={BUSINESS[activePair]} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* pause / resume control */}
      {stage === 'solved' && !exiting && (
        <button
          onClick={() => { if (paused) { setActivePair(null); setExiting(true); } else setPaused(true); }}
          className="absolute flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors hover:bg-[rgba(201,168,76,0.16)]"
          style={{
            bottom: '1.5rem', right: '1.5rem', zIndex: 12,
            color: '#f0d488',
            background: 'rgba(8,20,16,0.72)',
            border: '1px solid rgba(201,168,76,0.4)',
            backdropFilter: 'blur(6px)',
          }}
        >
          {paused ? '▸ Resume' : '❚❚ Pause & Explore'}
        </button>
      )}

      {/* finale name */}
      <AnimatePresence>
        {stage === 'final' && (
          <motion.div
            key="final" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute text-center" style={{ left: 0, right: 0, top: '60%', zIndex: 8 }}
          >
            <h2 className="font-[family-name:var(--font-ibm-plex-sans)] font-semibold tracking-wide" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.8rem)', color: '#e8cf8a' }}>
              Illuminati Consulting
            </h2>
            <div className="mx-auto mt-3 mb-3" style={{ width: 180, height: 1, background: 'linear-gradient(90deg, transparent, rgba(232,207,138,0.8), transparent)' }} />
            <p className="text-gold-300/80 tracking-[0.28em] uppercase" style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.95rem)' }}>
              Action&nbsp;·&nbsp;Value&nbsp;·&nbsp;Insights
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* landing video — fades in ~3s after the name settles, then loops */}
      <AnimatePresence>
        {playVideo && (
          <motion.div
            key="bgvid" className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, ease: 'easeInOut' }}
            style={{ zIndex: 11, background: '#030F0C' }}
          >
            <video
              autoPlay loop muted playsInline
              src="/hero-loop.mp4"
              onError={() => {
                /* no video asset yet → loop the hero animation instead of freezing */
                setPlayVideo(false);
                window.dispatchEvent(new Event('illuminati:replay-intro'));
              }}
              className="w-full h-full"
              style={{ display: 'block', objectFit: 'cover' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,0.45) 100%)', zIndex: 9 }} />

    </div>
  );
}
