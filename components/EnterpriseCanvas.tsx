'use client';
import { useEffect, useRef } from 'react';

interface Props { onComplete?: () => void }

/* ─── helpers ─────────────────────────────────────────── */
const clamp  = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp   = (a: number, b: number, t: number)   => a + (b - a) * t;
const easeIO = (t: number) => t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
const easeO  = (t: number) => 1 - (1 - t) ** 2;

const G   = (a: number) => `rgba(201,168,76,${a})`;
const GF  = (a: number) => `rgba(240,208,128,${a})`;
const RD  = (a: number) => `rgba(210,55,55,${a})`;
const SG  = (a: number) => `rgba(0,200,155,${a})`;
const SGF = (a: number) => `rgba(80,240,200,${a})`;

/* ─── timing (~39 % faster than baseline — further 15 % trim) ──── */
const T_INTRO    = 0.540;
const T_SCAN     = 0.400;
const T_PROBLEM  = 0.857;
const T_SOLUTION = 0.796;
const T_CONNECT  = 0.306;
const T_PAUSE    = 0.337;
const T_CONVERGE = 1.591;
const T_REVEAL   = 0.673;
const T_HOLD     = 2.326;
const T_FADE     = 0.520;

/* ─── logo ────────────────────────────────────────────── */
const LXF = 0.19;
const LYF = 0.50;
const LSF = 0.22;

/* ─── 6 oval nodes ────────────────────────────────────── */
const NODE_DEFS = [
  { xf: 0.43, yf: 0.22, problem: ['UNSTRUCTURED', 'DATA'],      solution: 'AI + ML'         },
  { xf: 0.67, yf: 0.17, problem: ['KNOWLEDGE',    'GAPS'],      solution: 'GENAI + RAG'      },
  { xf: 0.55, yf: 0.48, problem: ['BROKEN',       'WORKFLOWS'], solution: 'AGENTIC AI'       },
  { xf: 0.41, yf: 0.76, problem: ['SUPPORT',      'OVERLOAD'],  solution: 'AI AGENTS'        },
  { xf: 0.69, yf: 0.77, problem: ['DATA',         'SILOS'],     solution: 'KNOWLEDGE GRAPH'  },
  { xf: 0.85, yf: 0.48, problem: ['BLIND',        'FORECASTS'], solution: 'PREDICTIVE AI'    },
] as const;

const CONNECTS: number[][] = [[], [0], [0, 1], [2], [2, 3], [1, 2, 4]];

/* ─── types ───────────────────────────────────────────── */
type Phase =
  | 'intro' | 'scan' | 'problem' | 'solution'
  | 'connect' | 'pause' | 'converge' | 'reveal' | 'hold' | 'fade';

interface NodeSt {
  cx: number; cy: number;
  rx: number; ry: number;
  solved:        boolean;
  glow:          number;
  colorT:        number;
  problemAlpha:  number;
  solutionAlpha: number;
  bodyAlpha:     number;
  convergeT:     number;
}

interface Conn  { from: number; to: number; t: number }
interface Star  { x: number; y: number; r: number; a: number; ph: number }
interface MEdge { ax: number; ay: number; bx: number; by: number }

interface S {
  phase: Phase; nodeIdx: number; pt: number; gt: number; shimmer: number;
  beamAng: number; beamTgt: number;
  nodes: NodeSt[]; conns: Conn[];
  revAlpha: number; blackA: number; logoAlpha: number;
  stars: Star[]; mesh: MEdge[];
  w: number; h: number;
  img: HTMLImageElement | null; fired: boolean;
}

/* ─── init ────────────────────────────────────────────── */
function buildStars(w: number, h: number): Star[] {
  return Array.from({ length: 55 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * .7 + .2,
    a: Math.random() * .10 + .02,
    ph: Math.random() * Math.PI * 2,
  }));
}

function buildMesh(w: number, h: number): MEdge[] {
  const pts = Array.from({ length: 24 }, () => ({
    x: w * .33 + Math.random() * w * .62,
    y: h * .05 + Math.random() * h * .90,
  }));
  const edges: MEdge[] = [];
  for (let i = 0; i < pts.length; i++) {
    const dists = pts
      .map((p, j) => ({ j, d: (p.x - pts[i].x) ** 2 + (p.y - pts[i].y) ** 2 }))
      .sort((a, b) => a.d - b.d);
    for (let k = 1; k <= 2; k++) {
      const j = dists[k].j;
      if (!edges.find(e =>
        (e.ax === pts[j].x && e.bx === pts[i].x) ||
        (e.ax === pts[i].x && e.bx === pts[j].x)
      )) edges.push({ ax: pts[i].x, ay: pts[i].y, bx: pts[j].x, by: pts[j].y });
    }
  }
  return edges;
}

function initState(w: number, h: number): S {
  const md = Math.min(w, h);
  const rx = md * 0.139;
  const ry = md * 0.064;
  const lx = w * LXF, ly = h * LYF;
  const nodes: NodeSt[] = (NODE_DEFS as readonly (typeof NODE_DEFS[number])[]).map(d => ({
    cx: w * d.xf, cy: h * d.yf, rx, ry,
    solved: false, glow: 0, colorT: 0,
    problemAlpha: 0, solutionAlpha: 0, bodyAlpha: 0, convergeT: 0,
  }));
  const ang0 = Math.atan2(nodes[0].cy - ly, nodes[0].cx - lx);
  return {
    phase: 'intro', nodeIdx: 0, pt: 0, gt: 0, shimmer: 0,
    beamAng: ang0 - .5, beamTgt: ang0,
    nodes, conns: [],
    revAlpha: 0, blackA: 1, logoAlpha: 0,
    stars: buildStars(w, h), mesh: buildMesh(w, h),
    w, h, img: null, fired: false,
  };
}

/* ─── colour helpers ──────────────────────────────────── */
function nAccent(n: NodeSt, a: number): string {
  if (n.colorT > .5 || n.solved)                      return SG(a);
  if (n.problemAlpha > .05 || n.solutionAlpha > .05)  return RD(a);
  return SG(a);
}
function nGlowStop(n: NodeSt): string {
  if (n.colorT > .5 || n.solved)                      return 'rgba(0,200,155,';
  if (n.problemAlpha > .05 || n.solutionAlpha > .05)  return 'rgba(210,55,55,';
  return 'rgba(0,200,155,';
}
function nScan(n: NodeSt, g: number): string {
  if (n.colorT > .5 || n.solved) return `rgba(0,230,175,${.08 * g})`;
  if (n.problemAlpha > .05)       return `rgba(220,70,70,${.07 * g})`;
  return `rgba(0,220,170,${.07 * g})`;
}

/* ═══════════════════════════════════════════════════════
   DRAW
═══════════════════════════════════════════════════════ */

function drawBg(c: CanvasRenderingContext2D, s: S) {
  c.fillStyle = '#030F0C';
  c.fillRect(0, 0, s.w, s.h);
  for (const st of s.stars) {
    const tw = Math.sin(s.gt * 1.1 + st.ph) * .3 + .7;
    c.beginPath(); c.arc(st.x, st.y, st.r * .42, 0, Math.PI * 2);
    c.fillStyle = `rgba(185,200,242,${st.a * tw * .14})`; c.fill();
  }
  if (s.phase !== 'intro') {
    const fi = clamp(s.gt - .9, 0, 1);
    const pulse = .68 + Math.sin(s.gt * .55) * .32;
    for (const e of s.mesh) {
      c.beginPath(); c.moveTo(e.ax, e.ay); c.lineTo(e.bx, e.by);
      c.strokeStyle = SG(.040 * fi * pulse); c.lineWidth = .6; c.stroke();
    }
    const seen = new Set<string>();
    for (const e of s.mesh) {
      for (const [px, py] of [[e.ax, e.ay], [e.bx, e.by]] as [number, number][]) {
        const key = `${Math.round(px)},${Math.round(py)}`;
        if (!seen.has(key)) {
          seen.add(key);
          c.beginPath(); c.arc(px, py, 1.8, 0, Math.PI * 2);
          c.fillStyle = SG(.14 * fi); c.fill();
        }
      }
    }
  }
}

function drawSpotlight(c: CanvasRenderingContext2D, s: S) {
  if (['intro', 'converge', 'reveal', 'hold', 'fade'].includes(s.phase)) return;
  const lx = s.w * LXF, ly = s.h * LYF;
  const ang = s.beamAng, len = s.w * 1.2;

  const atm = c.createLinearGradient(lx, ly, lx + Math.cos(ang) * len, ly + Math.sin(ang) * len);
  atm.addColorStop(0, 'rgba(255,248,215,0.08)'); atm.addColorStop(.20, 'rgba(255,240,190,0.035)');
  atm.addColorStop(.65, 'rgba(255,228,130,0.01)'); atm.addColorStop(1, 'rgba(255,210,80,0)');
  c.beginPath(); c.moveTo(lx, ly);
  c.lineTo(lx + Math.cos(ang - .22) * len, ly + Math.sin(ang - .22) * len);
  c.lineTo(lx + Math.cos(ang + .22) * len, ly + Math.sin(ang + .22) * len);
  c.closePath(); c.fillStyle = atm; c.fill();

  const shaft = c.createLinearGradient(lx, ly, lx + Math.cos(ang) * len, ly + Math.sin(ang) * len);
  shaft.addColorStop(0, 'rgba(255,252,228,0.52)'); shaft.addColorStop(.07, 'rgba(255,248,210,0.24)');
  shaft.addColorStop(.30, 'rgba(255,238,170,0.08)'); shaft.addColorStop(.72, 'rgba(255,228,130,0.02)');
  shaft.addColorStop(1, 'rgba(255,210,80,0)');
  c.beginPath(); c.moveTo(lx, ly);
  c.lineTo(lx + Math.cos(ang - .048) * len, ly + Math.sin(ang - .048) * len);
  c.lineTo(lx + Math.cos(ang + .048) * len, ly + Math.sin(ang + .048) * len);
  c.closePath(); c.fillStyle = shaft; c.fill();

  if (s.phase === 'problem' || s.phase === 'solution') {
    const n = s.nodes[s.nodeIdx];
    const intensity = Math.max(n.glow, n.problemAlpha) * (1 - n.convergeT);
    if (intensity > 0) {
      const poolR = n.rx * 1.9;
      c.save(); c.translate(n.cx, n.cy); c.scale(1, .38);
      const pool = c.createRadialGradient(0, 0, 0, 0, 0, poolR);
      pool.addColorStop(0, `rgba(255,252,224,${intensity * .28})`);
      pool.addColorStop(.30, `rgba(255,244,190,${intensity * .11})`);
      pool.addColorStop(.65, `rgba(255,228,130,${intensity * .04})`);
      pool.addColorStop(1, 'rgba(255,210,80,0)');
      c.beginPath(); c.arc(0, 0, poolR, 0, Math.PI * 2); c.fillStyle = pool; c.fill(); c.restore();
    }
  }

  const hp = .5 + Math.sin(s.gt * 3.0) * .5;
  const hg = c.createRadialGradient(lx, ly, 0, lx, ly, 30);
  hg.addColorStop(0, `rgba(255,252,220,${hp * .88})`); hg.addColorStop(.4, `rgba(240,210,130,${hp * .36})`);
  hg.addColorStop(1, 'rgba(201,168,76,0)');
  c.beginPath(); c.arc(lx, ly, 30, 0, Math.PI * 2); c.fillStyle = hg; c.fill();
}

function drawLogo(c: CanvasRenderingContext2D, s: S) {
  if (['converge', 'reveal', 'hold', 'fade'].includes(s.phase)) return;
  if (!s.img || s.img.naturalWidth === 0 || s.logoAlpha <= 0) return;
  const lx = s.w * LXF, ly = s.h * LYF;
  const sz = Math.min(s.w, s.h) * LSF;
  const iw = sz, ih = iw * (s.img.naturalHeight / s.img.naturalWidth);
  const nSolved = s.nodes.filter(n => n.solved).length;
  const glowA   = s.logoAlpha * (.12 + nSolved / 6 * .32);
  const og = c.createRadialGradient(lx, ly, sz * .18, lx, ly, sz * 1.1);
  og.addColorStop(0, G(glowA * .92)); og.addColorStop(1, 'rgba(201,168,76,0)');
  c.beginPath(); c.arc(lx, ly, sz * 1.1, 0, Math.PI * 2); c.fillStyle = og; c.fill();
  c.save(); c.globalAlpha = s.logoAlpha;
  c.drawImage(s.img, lx - iw / 2, ly - ih / 2, iw, ih); c.restore();
}

/* ── oval node ────────────────────────────────────────── */
function drawOneNode(c: CanvasRenderingContext2D, n: NodeSt, def: typeof NODE_DEFS[number], s: S) {
  const vis = n.bodyAlpha * (1 - n.convergeT);
  if (vis <= 0) return;

  const sc  = 1 - n.convergeT * 0.88;
  const rx  = n.rx * sc;
  const ry  = n.ry * sc;
  const { cx, cy } = n;
  const acA  = (.32 + n.glow * .68) * vis;
  const stop = nGlowStop(n);

  // outer glow
  if (n.glow > 0 || n.bodyAlpha < .95) {
    c.save(); c.translate(cx, cy); c.scale(1, ry / rx);
    const hg = c.createRadialGradient(0, 0, 0, 0, 0, rx * 2.0);
    hg.addColorStop(0,  `${stop}${n.glow * vis * .22})`);
    hg.addColorStop(.5, `${stop}${n.glow * vis * .07})`);
    hg.addColorStop(1,  `${stop}0)`);
    c.beginPath(); c.arc(0, 0, rx * 2.0, 0, Math.PI * 2); c.fillStyle = hg; c.fill(); c.restore();
  }

  // outer echo ring
  c.beginPath(); c.ellipse(cx, cy, rx + 3, ry + 3, 0, 0, Math.PI * 2);
  c.strokeStyle = `${stop}${n.glow * vis * .12})`; c.lineWidth = .6; c.stroke();

  // body fill — radial gradient, slightly lighter centre
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  const topA = vis * .97;
  const bg = c.createRadialGradient(cx, cy - ry * .2, 0, cx, cy, rx * .9);
  if (n.colorT > .5 || n.solved) {
    bg.addColorStop(0, `rgba(3,26,20,${topA})`); bg.addColorStop(1, `rgba(1,12,9,${topA})`);
  } else if (n.problemAlpha > .05) {
    bg.addColorStop(0, `rgba(30,6,6,${topA})`);  bg.addColorStop(1, `rgba(10,2,2,${topA})`);
  } else {
    bg.addColorStop(0, `rgba(4,22,18,${topA})`); bg.addColorStop(1, `rgba(2,12,10,${topA})`);
  }
  c.fillStyle = bg; c.fill();

  // border with glow shadow
  c.save();
  if (n.glow > 0) { c.shadowColor = `${stop}${n.glow * .50})`; c.shadowBlur = 18; }
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  c.strokeStyle = nAccent(n, acA); c.lineWidth = 1.3; c.stroke();
  c.shadowBlur = 0; c.restore();

  // inner activation ring
  c.beginPath(); c.ellipse(cx, cy, rx * .72, ry * .72, 0, 0, Math.PI * 2);
  c.strokeStyle = `${stop}${(.06 + n.glow * .08) * vis})`; c.lineWidth = .5; c.stroke();

  // scan line
  if (n.glow > .15 && n.convergeT < .5) {
    c.save();
    c.beginPath(); c.ellipse(cx, cy, rx - 1, ry - 1, 0, 0, Math.PI * 2); c.clip();
    const scan = ((s.gt * 56 * sc) % (ry * 2 + 4)) - ry - 2;
    c.beginPath(); c.moveTo(cx - rx, cy + scan); c.lineTo(cx + rx, cy + scan);
    c.strokeStyle = nScan(n, n.glow); c.lineWidth = 1.8; c.stroke(); c.restore();
  }

  // corner brackets
  const bL = Math.min(rx * .18, ry * .50);
  const bA = (.15 + n.glow * .22) * vis;
  c.strokeStyle = nAccent(n, bA); c.lineWidth = .9;
  for (const [sx, sy, dx, dy] of [
    [cx - rx, cy - ry,  1,  1], [cx + rx, cy - ry, -1,  1],
    [cx - rx, cy + ry,  1, -1], [cx + rx, cy + ry, -1, -1],
  ] as [number, number, number, number][]) {
    c.beginPath(); c.moveTo(sx + dx * bL, sy); c.lineTo(sx, sy); c.lineTo(sx, sy + dy * bL); c.stroke();
  }

  // port connectors
  const portR = Math.max(2.5, ry * .10) * sc;
  for (const ox of [cx - rx, cx + rx]) {
    c.beginPath(); c.arc(ox, cy, portR + 2.2, 0, Math.PI * 2);
    c.strokeStyle = nAccent(n, vis * acA * .40); c.lineWidth = .7; c.stroke();
    c.beginPath(); c.arc(ox, cy, portR, 0, Math.PI * 2);
    c.fillStyle = nAccent(n, vis * .62); c.fill();
  }

  // solved LED
  if (n.solved && n.convergeT < .4) {
    const blink = Math.sin(s.gt * 4.5) > 0 ? 1 : .35;
    const lR = Math.max(2, ry * .11) * sc;
    c.beginPath(); c.arc(cx + rx * .72, cy - ry * .50, lR, 0, Math.PI * 2);
    c.fillStyle = `rgba(55,225,90,${vis * blink * .9})`; c.fill();
  }

  // TEXT
  const pa = n.problemAlpha  * (1 - n.convergeT);
  const sa = n.solutionAlpha * (1 - n.convergeT);
  if (pa <= 0 && sa <= 0) return;

  const fLg  = Math.max(10, ry * .46);
  const fSm  = Math.max(5,  ry * .21);
  const tagY = cy - ry * .36;
  const w1Y  = cy + ry * .02;
  const w2Y  = cy + ry * .02 + fLg * 1.14;
  const solY = cy + ry * .22;

  c.save();
  c.textAlign = 'center'; c.textBaseline = 'middle';
  (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.12em';

  if (pa > 0) {
    c.font = `500 ${fSm}px "Inter",sans-serif`;
    c.fillStyle = RD(pa * vis * .50); c.fillText('▸  PROBLEM', cx, tagY);
    c.font = `800 ${fLg}px "Inter",sans-serif`;
    (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.06em';
    c.fillStyle = `rgba(230,70,70,${pa * vis})`; c.fillText(def.problem[0], cx, w1Y);
    if (def.problem[1]) {
      c.fillStyle = `rgba(200,50,50,${pa * vis * .80})`; c.fillText(def.problem[1], cx, w2Y);
    }
  }

  if (sa > 0) {
    c.font = `500 ${fSm}px "Inter",sans-serif`;
    (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.12em';
    c.fillStyle = SG(sa * vis * .50); c.fillText('✓  SOLUTION', cx, tagY);
    c.font = `800 ${fLg}px "Inter",sans-serif`;
    (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.06em';
    const stg = c.createLinearGradient(cx - rx * .7, solY, cx + rx * .7, solY);
    stg.addColorStop(0, SGF(sa * vis * .88));
    stg.addColorStop(.45, `rgba(200,255,238,${sa * vis})`);
    stg.addColorStop(1, SGF(sa * vis * .82));
    c.fillStyle = stg; c.fillText(def.solution, cx, solY);
  }
  c.restore();
}

function drawNodes(c: CanvasRenderingContext2D, s: S) {
  for (let i = 0; i < s.nodes.length; i++) drawOneNode(c, s.nodes[i], NODE_DEFS[i], s);
}

/* ── connections ──────────────────────────────────────── */
function drawConnections(c: CanvasRenderingContext2D, s: S) {
  for (const conn of s.conns) {
    if (conn.t <= 0) continue;
    const from = s.nodes[conn.from], to = s.nodes[conn.to];
    const fade = 1 - (from.convergeT + to.convergeT) / 2;
    if (fade <= 0) continue;

    const dx = to.cx - from.cx, dy = to.cy - from.cy;
    const d  = Math.sqrt(dx * dx + dy * dy) || 1;
    const cpx = (from.cx + to.cx) / 2 - (dy / d) * d * .09;
    const cpy = (from.cy + to.cy) / 2 + (dx / d) * d * .09;
    const t   = conn.t;
    const q1x = lerp(from.cx, cpx, t), q1y = lerp(from.cy, cpy, t);
    const q2x = (1-t)*(1-t)*from.cx + 2*(1-t)*t*cpx + t*t*to.cx;
    const q2y = (1-t)*(1-t)*from.cy + 2*(1-t)*t*cpy + t*t*to.cy;

    c.beginPath(); c.moveTo(from.cx, from.cy); c.quadraticCurveTo(q1x, q1y, q2x, q2y);
    c.strokeStyle = SG(.055 * fade); c.lineWidth = 6; c.stroke();

    c.save(); c.shadowColor = SGF(.40); c.shadowBlur = 10;
    c.beginPath(); c.moveTo(from.cx, from.cy); c.quadraticCurveTo(q1x, q1y, q2x, q2y);
    c.strokeStyle = SG(.50 * fade); c.lineWidth = 1.1; c.stroke();
    c.shadowBlur = 0; c.restore();

    if (conn.t >= 1) {
      for (let k = 0; k < 2; k++) {
        const pt  = ((s.gt * .55 + k * .50 + conn.from * .27 + conn.to * .16) % 1);
        const px  = (1-pt)*(1-pt)*from.cx + 2*(1-pt)*pt*cpx + pt*pt*to.cx;
        const py  = (1-pt)*(1-pt)*from.cy + 2*(1-pt)*pt*cpy + pt*pt*to.cy;
        const halo = c.createRadialGradient(px, py, 0, px, py, 8);
        halo.addColorStop(0, SGF(.78 * fade)); halo.addColorStop(1, 'rgba(80,240,200,0)');
        c.beginPath(); c.arc(px, py, 8, 0, Math.PI * 2); c.fillStyle = halo; c.fill();
        c.beginPath(); c.arc(px, py, 2.2, 0, Math.PI * 2); c.fillStyle = SGF(.95 * fade); c.fill();
      }
    }
  }
}

/* ── converge finale: ovals gone, twin beams orbit the centred logo ── */
function drawLogoSweep(c: CanvasRenderingContext2D, s: S) {
  if (s.phase !== 'converge') return;
  if (!s.img || s.img.naturalWidth === 0) return;
  const { w, h, gt } = s;
  const md = Math.min(w, h);
  const lx = w * LXF, ly = h * LYF;
  const cx = w * .50, cy = h * .44;
  const f  = clamp(s.pt / T_CONVERGE, 0, 1);

  // logo glides left → centre over the first 40 %, then holds
  const mt   = easeIO(clamp(f / .40, 0, 1));
  const curX = lerp(lx, cx, mt), curY = lerp(ly, cy, mt);
  const sz   = lerp(md * LSF, md * .27, mt);
  const iw   = sz, ih = iw * (s.img.naturalHeight / s.img.naturalWidth);

  // twin beams revolve once the logo is roughly seated
  const bf      = clamp((f - .28) / .66, 0, 1);   // 0→1 sweep window
  const sweep   = easeIO(bf) * Math.PI * 2;        // full 360°
  const fade    = clamp((1 - bf) / .20, 0, 1);     // beams dim out at the end
  const beamLen = md * .52;

  // soft spotlight pool beneath the logo
  const pool = c.createRadialGradient(curX, curY, 0, curX, curY, sz * 1.25);
  pool.addColorStop(0, GF(.10)); pool.addColorStop(.5, G(.05)); pool.addColorStop(1, 'rgba(201,168,76,0)');
  c.beginPath(); c.arc(curX, curY, sz * 1.25, 0, Math.PI * 2); c.fillStyle = pool; c.fill();

  // two beams — one clockwise, one counter-clockwise — wrapping the logo from both sides
  for (const dir of [1, -1] as const) {
    const ang  = -Math.PI / 2 + dir * sweep;
    const half = .12;
    const ex = curX + Math.cos(ang) * beamLen, ey = curY + Math.sin(ang) * beamLen;

    const grd = c.createLinearGradient(curX, curY, ex, ey);
    grd.addColorStop(0,   `rgba(255,252,228,${.42 * fade})`);
    grd.addColorStop(.18, `rgba(255,244,190,${.16 * fade})`);
    grd.addColorStop(.6,  `rgba(255,228,130,${.04 * fade})`);
    grd.addColorStop(1,   'rgba(255,210,80,0)');
    c.beginPath(); c.moveTo(curX, curY);
    c.lineTo(curX + Math.cos(ang - half) * beamLen, curY + Math.sin(ang - half) * beamLen);
    c.lineTo(curX + Math.cos(ang + half) * beamLen, curY + Math.sin(ang + half) * beamLen);
    c.closePath(); c.fillStyle = grd; c.fill();

    const ray = c.createLinearGradient(curX, curY, ex, ey);
    ray.addColorStop(0, `rgba(255,252,228,${.6 * fade})`);
    ray.addColorStop(.4, `rgba(255,240,180,${.14 * fade})`);
    ray.addColorStop(1, 'rgba(255,225,110,0)');
    c.beginPath(); c.moveTo(curX, curY); c.lineTo(ex, ey);
    c.strokeStyle = ray; c.lineWidth = 2; c.stroke();
  }

  // pulsing gold aura ring
  const gp   = .55 + Math.sin(gt * 4) * .45;
  const aura = c.createRadialGradient(curX, curY, sz * .42, curX, curY, sz * .98);
  aura.addColorStop(0, G(gp * .28)); aura.addColorStop(1, 'rgba(201,168,76,0)');
  c.beginPath(); c.arc(curX, curY, sz * .98, 0, Math.PI * 2); c.fillStyle = aura; c.fill();

  // the logo itself, centred and bright
  c.save(); c.globalAlpha = 1; c.drawImage(s.img, curX - iw / 2, curY - ih / 2, iw, ih); c.restore();
}

function drawReveal(c: CanvasRenderingContext2D, s: S) {
  if (s.revAlpha <= 0) return;
  const { w, h, gt, shimmer } = s;
  const cx = w * .50, cy = h * .44;
  const md = Math.min(w, h), ra = s.revAlpha;

  c.fillStyle = `rgba(3,15,12,${clamp(ra * 1.85, 0, .97)})`; c.fillRect(0, 0, w, h);
  for (const st of s.stars) {
    const tw = Math.sin(gt * 1.1 + st.ph) * .3 + .7;
    c.beginPath(); c.arc(st.x, st.y, st.r * .4, 0, Math.PI * 2);
    c.fillStyle = `rgba(100,230,190,${st.a * tw * ra * .18})`; c.fill();
  }

  // centred logo — carries straight over from the sweep, fades out only as black rises
  const la = clamp(1 - s.blackA, 0, 1);
  if (s.img && s.img.naturalWidth > 0) {
    const sz = md * .27, iw = sz, ih = iw * (s.img.naturalHeight / s.img.naturalWidth);
    const gp = .55 + Math.sin(gt * 1.8) * .45;
    const lg = c.createRadialGradient(cx, cy, 0, cx, cy, sz * .9);
    lg.addColorStop(0, G(la * gp * .62)); lg.addColorStop(.5, G(la * gp * .22)); lg.addColorStop(1, 'rgba(201,168,76,0)');
    c.beginPath(); c.arc(cx, cy, sz * .9, 0, Math.PI * 2); c.fillStyle = lg; c.fill();
    const og = c.createRadialGradient(cx, cy, sz * .5, cx, cy, sz * 1.3);
    og.addColorStop(0, GF(la * gp * .12)); og.addColorStop(1, 'rgba(240,208,128,0)');
    c.beginPath(); c.arc(cx, cy, sz * 1.3, 0, Math.PI * 2); c.fillStyle = og; c.fill();
    c.save(); c.globalAlpha = la; c.drawImage(s.img, cx - iw / 2, cy - ih / 2, iw, ih); c.restore();
  }

  const ca = clamp((ra - .20) * 4.2, 0, 1); if (ca <= 0) return;

  const nameSz = Math.max(14, Math.min(w * .036, h * .050));
  const tgSz   = Math.max(8,  Math.min(w * .013, h * .018));
  const sub2Sz = tgSz * .88;
  const nameY  = cy + md * .158, divY = nameY + nameSz * .65 + 7;
  const tag1Y  = divY + tgSz + 13, tag2Y = tag1Y + sub2Sz + 9;

  c.save();
  c.font = `bold ${nameSz}px "Playfair Display",serif`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.10em';
  c.shadowColor = `rgba(255,252,230,${ca * .88})`; c.shadowBlur = nameSz * 1.1;
  c.fillStyle = `rgba(255,255,255,${ca * .07})`; c.fillText('ILLUMINATI CONSULTING', cx, nameY);
  c.shadowColor = `rgba(255,250,210,${ca * .96})`; c.shadowBlur = nameSz * .44;
  const ntg = c.createLinearGradient(cx - w * .23, nameY, cx + w * .23, nameY);
  ntg.addColorStop(0, `rgba(228,192,106,${ca * .90})`);
  ntg.addColorStop(clamp(shimmer * .75, 0, 1), `rgba(255,255,245,${ca})`);
  ntg.addColorStop(clamp(shimmer + .14, 0, 1), `rgba(255,255,255,${ca})`);
  ntg.addColorStop(clamp(shimmer + .28, 0, 1), `rgba(255,240,190,${ca * .95})`);
  ntg.addColorStop(1, `rgba(212,175,72,${ca * .86})`);
  c.fillStyle = ntg; c.fillText('ILLUMINATI CONSULTING', cx, nameY);
  c.shadowBlur = 0; c.restore();

  const dw = Math.min(w * .26, 300);
  const dg = c.createLinearGradient(cx - dw/2, divY, cx + dw/2, divY);
  dg.addColorStop(0, 'rgba(255,248,220,0)'); dg.addColorStop(.3, `rgba(255,250,225,${ca * .70})`);
  dg.addColorStop(.5, `rgba(255,255,240,${ca * .85})`); dg.addColorStop(.7, `rgba(255,250,225,${ca * .70})`);
  dg.addColorStop(1, 'rgba(255,248,220,0)');
  c.save(); c.shadowColor = `rgba(255,252,220,${ca * .45})`; c.shadowBlur = 5;
  c.beginPath(); c.moveTo(cx - dw/2, divY); c.lineTo(cx + dw/2, divY);
  c.strokeStyle = dg; c.lineWidth = 1.1; c.stroke(); c.shadowBlur = 0; c.restore();

  c.save();
  c.font = `500 ${tgSz}px "Inter",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.28em';
  c.shadowColor = `rgba(255,252,225,${ca * .75})`; c.shadowBlur = tgSz;
  c.fillStyle = `rgba(252,238,175,${ca * .88})`; c.fillText('INSIGHTS  ·  ACTION  ·  IMPACT', cx, tag1Y);
  c.shadowBlur = 0; c.restore();

  c.save();
  c.font = `300 ${sub2Sz}px "Inter",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  (c as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '0.14em';
  c.fillStyle = `rgba(195,172,110,${ca * .55})`;
  c.fillText('', cx, tag2Y);
  c.restore();
}

function drawBlack(c: CanvasRenderingContext2D, s: S) {
  if (s.blackA <= 0) return;
  c.fillStyle = `rgba(3,15,12,${s.blackA})`; c.fillRect(0, 0, s.w, s.h);
}

function render(c: CanvasRenderingContext2D, s: S) {
  drawBg(c, s); drawSpotlight(c, s); drawConnections(c, s);
  drawNodes(c, s); drawLogo(c, s); drawLogoSweep(c, s);
  drawReveal(c, s); drawBlack(c, s);
}

/* ═══════════════════════════════════════════════════════
   UPDATE
═══════════════════════════════════════════════════════ */
function angleToNode(s: S, idx: number) {
  return Math.atan2(s.nodes[idx].cy - s.h * LYF, s.nodes[idx].cx - s.w * LXF);
}
function update(s: S, dt: number, onDone: () => void) {
  s.gt += dt; s.pt += dt; s.shimmer = (s.shimmer + dt * .42) % 1;

  if (['scan','problem','solution','connect'].includes(s.phase)) {
    const diff = ((s.beamTgt - s.beamAng + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    s.beamAng += diff * Math.min(1, dt * 9);
  }
  for (const conn of s.conns) if (conn.t < 1) conn.t = clamp(conn.t + dt / .38, 0, 1);

  const n = s.nodes[s.nodeIdx];

  switch (s.phase) {
    case 'intro':
      s.blackA    = clamp(1 - (s.pt / T_INTRO) * 1.3, 0, 1);
      s.logoAlpha = clamp(s.pt / T_INTRO * 1.1, 0, 1);
      if (s.pt >= T_INTRO) { s.phase = 'scan'; s.pt = 0; s.beamTgt = angleToNode(s, 0); }
      break;
    case 'scan': {
      s.beamTgt   = angleToNode(s, s.nodeIdx);
      n.bodyAlpha = 0;   // fully invisible during scan — no sea-green flash
      n.glow      = 0;
      if (s.pt >= T_SCAN) { s.phase = 'problem'; s.pt = 0; }
      break;
    }
    case 'problem': {
      const f = clamp(s.pt / T_PROBLEM, 0, 1);
      // Snap visible immediately as red — no sea-green precursor
      n.bodyAlpha = clamp(f * 6, 0, 1);
      n.problemAlpha = clamp(f * 2.4, 0, 1);
      n.glow = clamp(f * 1.7, 0, 1); n.colorT = 0;
      if (s.pt >= T_PROBLEM) { s.phase = 'solution'; s.pt = 0; }
      break;
    }
    case 'solution': {
      const f = clamp(s.pt / T_SOLUTION, 0, 1);
      n.colorT        = easeIO(f);
      n.problemAlpha  = clamp(1 - f * 2.8, 0, 1);
      n.solutionAlpha = clamp((f - .22) * 1.8, 0, 1);
      n.glow          = 1;
      if (s.pt >= T_SOLUTION) {
        n.solved = true; n.colorT = 1; n.problemAlpha = 0; n.solutionAlpha = 1;
        for (const ti of CONNECTS[s.nodeIdx]) {
          const exists = s.conns.some(cc =>
            (cc.from === s.nodeIdx && cc.to === ti) || (cc.from === ti && cc.to === s.nodeIdx));
          if (!exists) s.conns.push({ from: s.nodeIdx, to: ti, t: 0 });
        }
        s.phase = 'connect'; s.pt = 0;
      }
      break;
    }
    case 'connect':
      if (s.pt >= T_CONNECT) {
        s.nodeIdx++;
        if (s.nodeIdx >= NODE_DEFS.length) { s.phase = 'pause'; s.pt = 0; }
        else { s.phase = 'scan'; s.pt = 0; s.beamTgt = angleToNode(s, s.nodeIdx); }
      }
      break;
    case 'pause':
      if (s.pt >= T_PAUSE) { s.phase = 'converge'; s.pt = 0; }
      break;
    case 'converge': {
      const f = clamp(s.pt / T_CONVERGE, 0, 1);
      // ovals shrink away in the first ~55 % so the stage is clear for the logo sweep
      for (const nd of s.nodes) nd.convergeT = easeIO(clamp(f / .55, 0, 1));
      if (s.pt >= T_CONVERGE) { s.phase = 'reveal'; s.pt = 0; }
      break;
    }
    case 'reveal':
      s.revAlpha = clamp(s.pt / T_REVEAL, 0, 1);
      if (!s.fired && s.revAlpha >= 1) { s.fired = true; onDone(); }
      if (s.pt >= T_REVEAL) { s.phase = 'hold'; s.pt = 0; }
      break;
    case 'hold':
      s.revAlpha = 1;
      if (s.pt >= T_HOLD) { s.phase = 'fade'; s.pt = 0; }
      break;
    case 'fade': {
      const f = clamp(s.pt / T_FADE, 0, 1);
      s.revAlpha = 1 - f; s.blackA = easeO(f);
      if (s.pt >= T_FADE) {
        const { img, stars, mesh, gt: gg, shimmer: sh, w, h } = s;
        const ns = initState(w, h); Object.assign(s, ns);
        s.img = img; s.stars = stars; s.mesh = mesh;
        s.gt = gg; s.shimmer = sh; s.fired = true;
      }
      break;
    }
  }
  for (const nd of s.nodes)
    if (nd.solved && nd.convergeT < .5) nd.glow = clamp(nd.glow + dt * .5, .8, 1);
}

/* ─── COMPONENT ───────────────────────────────────────── */
export default function EnterpriseCanvas({ onComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sRef      = useRef<S | null>(null);
  const rafRef    = useRef<number>(0);
  const lastT     = useRef<number>(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const img = new Image(); img.src = '/logo.png';
    img.onload = () => { if (sRef.current) sRef.current.img = img; };

    function resize() {
      if (!canvas) return;
      canvas.width  = canvas.offsetWidth  * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }
    resize();
    sRef.current = initState(canvas.offsetWidth, canvas.offsetHeight);
    if (img.complete && img.naturalWidth > 0) sRef.current.img = img;

    function onResize() {
      resize();
      if (!canvas || !sRef.current) return;
      const ns = initState(canvas.offsetWidth, canvas.offsetHeight);
      ns.img = sRef.current.img; Object.assign(sRef.current, ns);
    }
    window.addEventListener('resize', onResize);

    function loop(ts: number) {
      const dt = Math.min((ts - lastT.current) / 1000, .05);
      lastT.current = ts;
      const st = sRef.current;
      if (st && ctx) { update(st, dt, () => onCompleteRef.current?.()); render(ctx, st); }
      rafRef.current = requestAnimationFrame(loop);
    }
    lastT.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', onResize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', background: '#030F0C' }}
    />
  );
}
