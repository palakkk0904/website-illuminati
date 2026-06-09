'use client';
import { useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────────────────────
   6 SEPARATE BROKEN MINI-WEBS  |  LOGO MID-LEFT  |  SPIDER FROM TOP-LEFT
   ───────────────────────────────────────────────────────────── */

interface Props { onComplete?: () => void }
type Phase = 'intro' | 'repairs' | 'assemble' | 'reveal' | 'fade';
type RSub  = 'travel' | 'fix' | 'label';

// ── tunables ────────────────────────────────────────────────
const SPIDER_SPD  = 600;          // px / s
const WEB_SPOKES  = 9;
const WEB_RINGS   = 4;
const T_FIX       = 0.4;
const T_LABEL     = 0.50;
const T_ASSEMBLE  = 1.0;
const T_REVEAL    = 0.70;
const T_HOLD      = 3.00;
const T_FADE      = 0.80;

// Logo position: mid-left
const LOGO_XF = 0.20;
const LOGO_YF = 0.50;
const LOGO_SF = 0.20;   // fraction of min(w,h)

// Spider entry: top-left corner
const SPIDER_X0F = 0.07;
const SPIDER_Y0F = 0.03;

// 6 web positions across centre-right
const WEB_DEFS = [
  { xf:0.43, yf:0.27, label:'AI & ML',            brk:[1,4,7]   },
  { xf:0.68, yf:0.22, label:'Generative AI',       brk:[0,3,6]   },
  { xf:0.56, yf:0.50, label:'Agentic AI',          brk:[2,5,8]   },
  { xf:0.41, yf:0.79, label:'Automation',          brk:[1,4,7]   },
  { xf:0.69, yf:0.79, label:'Analytics',           brk:[3,6]     },
  { xf:0.83, yf:0.50, label:'Knowledge Systems',   brk:[0,2,5,8] },
] as const;

// ── colour helpers ───────────────────────────────────────────
const G  = (a:number) => `rgba(201,168,76,${a})`;
const GF = (a:number) => `rgba(240,208,128,${a})`;
const BL = (a:number) => `rgba(55,195,255,${a})`;
const WH = (a:number) => `rgba(255,255,255,${a})`;

// ── types ────────────────────────────────────────────────────
interface MiniWeb {
  id:number; cx:number; cy:number; r:number; label:string;
  brokenSpk:boolean[];    // spoke index → broken?
  brokenSeg:boolean[][];  // [ring][spoke] segment broken?
  repProg:number;         // 0-1 during fix
  fixed:boolean;
  labelAlpha:number;
  glow:number;
}

interface Coin {
  x:number;y:number;vx:number;vy:number;
  life:number;r:number;ang:number;spin:number;kind:'coin'|'spark'|'debris';
}

interface Frag {
  webId:number; ox:number; oy:number;
  tx:number;    ty:number;
  t:number;     done:boolean;
}

interface Star { x:number;y:number;r:number;a:number;ph:number }

interface S {
  phase:Phase; gt:number; pt:number;
  // logo
  lx:number; ly:number; logoSz:number;
  // beam
  beamAng:number; beamTgt:number;
  // spider
  sx:number; sy:number; sa:number; sl:number; armT:number;
  // repair state
  ni:number; rsub:RSub; rst:number;
  // scene objects
  webs:MiniWeb[]; coins:Coin[]; frags:Frag[]; stars:Star[];
  logoT:number;   // 0-1 logo travel left → centre
  // reveal
  revA:number; shimmer:number;
  w:number; h:number; img:HTMLImageElement|null; fired:boolean;
}

// ── helpers ──────────────────────────────────────────────────
const clamp = (v:number,a:number,b:number) => Math.max(a,Math.min(b,v));
const lerp  = (a:number,b:number,t:number) => a+(b-a)*t;
const easeIO= (t:number) => t<.5 ? 2*t*t : -1+(4-2*t)*t;
const easeO = (t:number) => 1-(1-t)*(1-t);

function rrect(c:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){
  c.beginPath();
  c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
  c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
  c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
}

// ── build a mini-web ─────────────────────────────────────────
function buildWeb(id:number,cx:number,cy:number,r:number,label:string,brk:readonly number[]):MiniWeb {
  const brokenSpk = Array(WEB_SPOKES).fill(false);
  for(const b of brk) if(b < WEB_SPOKES) brokenSpk[b] = true;
  const brokenSeg:boolean[][] = Array.from({length:WEB_RINGS},(_,ring)=>
    Array.from({length:WEB_SPOKES},(_,sp)=>{
      const sp2=(sp+1)%WEB_SPOKES;
      return (brokenSpk[sp]||brokenSpk[sp2]) && Math.abs(Math.sin(id*4.1+ring*2.9+sp*1.3))>.38;
    })
  );
  return {id,cx,cy,r,label,brokenSpk,brokenSeg,repProg:0,fixed:false,labelAlpha:0,glow:0};
}

function buildStars(w:number,h:number):Star[] {
  return Array.from({length:80},()=>({
    x:Math.random()*w, y:Math.random()*h,
    r:Math.random()*.9+.2, a:Math.random()*.22+.04, ph:Math.random()*Math.PI*2,
  }));
}

function initState(w:number,h:number):S {
  const lx=w*LOGO_XF, ly=h*LOGO_YF, logoSz=Math.min(w,h)*LOGO_SF;
  const webR = Math.min(w,h)*0.082;
  const webs = WEB_DEFS.map((d,i)=>buildWeb(i,w*d.xf,h*d.yf,webR,d.label,d.brk));
  const firstAng = Math.atan2(webs[0].cy-ly, webs[0].cx-lx);
  return {
    phase:'intro', gt:0, pt:0,
    lx, ly, logoSz,
    beamAng: firstAng-.5, beamTgt: firstAng,
    sx: w*SPIDER_X0F, sy: h*SPIDER_Y0F, sa:0, sl:0, armT:0,
    ni:0, rsub:'travel', rst:0,
    webs, coins:[], frags:[], stars:buildStars(w,h),
    revA:0, shimmer:0, logoT:0,
    w, h, img:null, fired:false,
  };
}

/* ═══════════════════════════════════════════════════════════
   DRAW HELPERS
═══════════════════════════════════════════════════════════ */

// Spoke endpoint for a web

// Ring segment quadratic control point (slight inward bow)
function segCP(p1x:number,p1y:number,p2x:number,p2y:number,cx:number,cy:number) {
  const mx=(p1x+p2x)/2, my=(p1y+p2y)/2;
  return { x:lerp(mx,cx,.12), y:lerp(my,cy,.12) };
}

/* ── draw one mini-web ──────────────────────────────────────── */
function drawWeb(c:CanvasRenderingContext2D, web:MiniWeb, s:S) {
  const {cx,cy,r,brokenSpk,brokenSeg,repProg,fixed,glow,id} = web;
  const isActive = s.phase==='repairs' && s.ni===id;

  // Visibility: illuminated web is bright, others very dim
  let alpha = 0.12;
  if (isActive)    alpha = 0.88 + glow*0.12;
  else if (fixed)  alpha = 0.72 + glow*0.28;
  else if (s.phase==='repairs') alpha = 0.07;

  // ── Spokes ──
  for(let sp=0; sp<WEB_SPOKES; sp++) {
    const ang = (sp/WEB_SPOKES)*Math.PI*2 - Math.PI/2;
    const ox=cx+Math.cos(ang)*r, oy=cy+Math.sin(ang)*r;
    if(brokenSpk[sp]) {
      // Dangling stub (broken)
      const stubFrac = fixed ? 1.0 : lerp(.38,.90,repProg);
      const sx2=cx+Math.cos(ang)*r*stubFrac, sy2=cy+Math.sin(ang)*r*stubFrac;
      c.beginPath(); c.moveTo(cx,cy); c.lineTo(sx2,sy2);
      c.strokeStyle=`rgba(195,175,110,${alpha*.65})`; c.lineWidth=.85; c.setLineDash([3,4]); c.stroke(); c.setLineDash([]);
      // Repair weave growing from stub tip to full length
      if(repProg>.22 && !fixed) {
        const t = easeO(clamp((repProg-.22)/.78,0,1));
        c.beginPath(); c.moveTo(sx2,sy2); c.lineTo(lerp(sx2,ox,t),lerp(sy2,oy,t));
        c.strokeStyle=BL(alpha*.95); c.lineWidth=1.3; c.stroke();
      }
      if(fixed) {
        c.beginPath(); c.moveTo(cx,cy); c.lineTo(ox,oy);
        c.strokeStyle=G(alpha*.90); c.lineWidth=1.1; c.stroke();
      }
    } else {
      c.beginPath(); c.moveTo(cx,cy); c.lineTo(ox,oy);
      c.strokeStyle = fixed ? G(alpha*.92) : `rgba(200,218,245,${alpha*.80})`;
      c.lineWidth = fixed ? 1.1 : .9; c.stroke();
    }
  }

  // ── Ring segments ──
  for(let ring=0; ring<WEB_RINGS; ring++) {
    const rr = r*((ring+1)/WEB_RINGS);
    for(let sp=0; sp<WEB_SPOKES; sp++) {
      const sp2=(sp+1)%WEB_SPOKES;
      const a1=(sp/WEB_SPOKES)*Math.PI*2-Math.PI/2, a2=(sp2/WEB_SPOKES)*Math.PI*2-Math.PI/2;
      const p1x=cx+Math.cos(a1)*rr, p1y=cy+Math.sin(a1)*rr;
      const p2x=cx+Math.cos(a2)*rr, p2y=cy+Math.sin(a2)*rr;
      const {x:cpx,y:cpy} = segCP(p1x,p1y,p2x,p2y,cx,cy);

      if(brokenSeg[ring][sp] && !fixed) {
        if(repProg>.45) {
          // Growing repair strand
          const t = easeO(clamp((repProg-.45)/.55,0,1));
          c.beginPath(); c.moveTo(p1x,p1y);
          c.lineTo(lerp(p1x,p2x,t*.6),lerp(p1y,p2y,t*.6));
          c.strokeStyle=BL(alpha*.90); c.lineWidth=1.1; c.stroke();
        } else {
          // Gap dot
          c.beginPath(); c.arc((p1x+p2x)/2,(p1y+p2y)/2,2,0,Math.PI*2);
          c.fillStyle=`rgba(220,168,72,${alpha*.70})`; c.fill();
        }
      } else {
        c.beginPath(); c.moveTo(p1x,p1y); c.quadraticCurveTo(cpx,cpy,p2x,p2y);
        c.strokeStyle = fixed ? G(alpha*.88) : `rgba(200,220,245,${alpha*.72})`;
        c.lineWidth = fixed ? 1.2 : .88; c.stroke();
      }
    }
  }

  // ── Hub dot ──
  c.beginPath(); c.arc(cx,cy,3.5,0,Math.PI*2);
  c.fillStyle = fixed ? G(alpha) : `rgba(215,232,255,${alpha*.85})`; c.fill();

  // ── Gold glow when fixed ──
  if(glow>0) {
    const gl=c.createRadialGradient(cx,cy,0,cx,cy,r*.88);
    gl.addColorStop(0,G(glow*.10)); gl.addColorStop(1,'rgba(201,168,76,0)');
    c.beginPath(); c.arc(cx,cy,r*.88,0,Math.PI*2); c.fillStyle=gl; c.fill();
    const pulse = .55+Math.sin(s.gt*2.6)*.45;
    c.beginPath(); c.arc(cx,cy,r*.97,0,Math.PI*2);
    c.strokeStyle=G(glow*pulse*.38); c.lineWidth=1.8; c.stroke();
  }
}

/* ── label tag ──────────────────────────────────────────────── */
function drawLabel(c:CanvasRenderingContext2D, web:MiniWeb, s:S) {
  if(web.labelAlpha<=0) return;
  const {cx,cy,r,label,labelAlpha:a} = web;
  const fSz = Math.max(9, Math.min(s.w,s.h)*.017);
  c.font=`600 ${fSz}px "Inter",sans-serif`;
  const tw=c.measureText(label).width, pad=6;
  const bw=tw+pad*2, bh=fSz+pad*1.6;
  const bx=cx-bw/2, by=cy-r-bh-12;

  // Connector
  c.beginPath(); c.moveTo(cx,cy-r); c.lineTo(cx,by+bh);
  c.strokeStyle=G(a*.35); c.lineWidth=.7; c.setLineDash([2,3]); c.stroke(); c.setLineDash([]);

  rrect(c,bx,by,bw,bh,4);
  c.fillStyle=`rgba(4,2,0,${a*.95})`; c.fill();
  c.strokeStyle=G(a*.85); c.lineWidth=1; c.stroke();
  c.fillStyle=GF(a); c.textAlign='center'; c.textBaseline='middle';
  c.fillText(label, cx, by+bh/2);
}

/* ── all webs (hidden during assemble/reveal) ──────────────── */
function drawAllWebs(c:CanvasRenderingContext2D, s:S) {
  if(s.phase==='assemble'||s.phase==='reveal'||s.phase==='fade') return;
  for(const w of s.webs) { drawWeb(c,w,s); drawLabel(c,w,s); }
}

/* ── eye beam from logo ─────────────────────────────────────── */
function drawBeam(c:CanvasRenderingContext2D, s:S) {
  if(s.phase==='intro'||s.phase==='reveal'||s.phase==='fade') return;

  const {lx,ly,logoSz,w,gt} = s;

  // During assemble: eye travels with the logo, beam sweeps wide like a lighthouse
  let eyeX:number, eyeY:number, beamAng:number, half:number, intensity:number;
  if(s.phase==='assemble') {
    const t = easeIO(s.logoT);
    const cx=w*.50, cy=s.h*.44;
    const curX=lerp(lx,cx,t), curY=lerp(ly,cy,t);
    const sz=lerp(logoSz, Math.min(w,s.h)*.24, t);
    eyeX=curX+sz*.14; eyeY=curY-sz*.04;
    beamAng=gt*2.8;          // fast sweeping lighthouse rotation
    half=.22;                 // very wide flashlight cone
    intensity=1.0;
  } else {
    eyeX=lx+logoSz*.14; eyeY=ly-logoSz*.04;
    beamAng=s.beamAng; half=.052; intensity=1.0;
  }

  const len=w*1.15;
  c.save();

  // Wide cone fill
  const grd=c.createLinearGradient(eyeX,eyeY, eyeX+Math.cos(beamAng)*len, eyeY+Math.sin(beamAng)*len);
  if(s.phase==='assemble'){
    grd.addColorStop(0,'rgba(255,252,220,0.32)'); grd.addColorStop(.15,'rgba(255,240,170,0.14)');
    grd.addColorStop(.55,'rgba(255,228,120,0.05)'); grd.addColorStop(1,'rgba(255,210,80,0)');
  } else {
    grd.addColorStop(0,'rgba(255,248,215,0.26)'); grd.addColorStop(.20,'rgba(255,238,165,0.11)');
    grd.addColorStop(.65,'rgba(255,228,120,0.04)'); grd.addColorStop(1,'rgba(255,210,80,0)');
  }
  c.beginPath();
  c.moveTo(eyeX,eyeY);
  c.lineTo(eyeX+Math.cos(beamAng-half)*len, eyeY+Math.sin(beamAng-half)*len);
  c.lineTo(eyeX+Math.cos(beamAng+half)*len, eyeY+Math.sin(beamAng+half)*len);
  c.closePath(); c.fillStyle=grd; c.fill();

  // Second beam offset during assemble for multi-ray flashlight effect
  if(s.phase==='assemble') {
    const ang2=beamAng+Math.PI*.55;
    const g2=c.createLinearGradient(eyeX,eyeY,eyeX+Math.cos(ang2)*len,eyeY+Math.sin(ang2)*len);
    g2.addColorStop(0,'rgba(255,248,210,0.18)'); g2.addColorStop(.25,'rgba(255,235,150,0.07)'); g2.addColorStop(1,'rgba(255,210,80,0)');
    c.beginPath(); c.moveTo(eyeX,eyeY);
    c.lineTo(eyeX+Math.cos(ang2-.14)*len,eyeY+Math.sin(ang2-.14)*len);
    c.lineTo(eyeX+Math.cos(ang2+.14)*len,eyeY+Math.sin(ang2+.14)*len);
    c.closePath(); c.fillStyle=g2; c.fill();
  }

  // Bright centre ray
  const ray=c.createLinearGradient(eyeX,eyeY, eyeX+Math.cos(beamAng)*len, eyeY+Math.sin(beamAng)*len);
  ray.addColorStop(0,`rgba(255,252,225,${intensity*.55})`); ray.addColorStop(.30,'rgba(255,244,190,0.18)'); ray.addColorStop(1,'rgba(255,225,110,0)');
  c.beginPath(); c.moveTo(eyeX,eyeY); c.lineTo(eyeX+Math.cos(beamAng)*len, eyeY+Math.sin(beamAng)*len);
  c.strokeStyle=ray; c.lineWidth=s.phase==='assemble'?2.5:1.6; c.stroke();

  // Eye halo — bigger + pulsing during assemble
  const hp=.55+Math.sin(gt*3.2)*.45;
  const haloR=s.phase==='assemble'?32:18;
  const hg=c.createRadialGradient(eyeX,eyeY,0,eyeX,eyeY,haloR);
  hg.addColorStop(0,GF(hp*.88)); hg.addColorStop(1,'rgba(240,208,128,0)');
  c.beginPath(); c.arc(eyeX,eyeY,haloR,0,Math.PI*2); c.fillStyle=hg; c.fill();
  c.restore();
}

/* ── logo on left side ──────────────────────────────────────── */
function drawLogo(c:CanvasRenderingContext2D, s:S) {
  if(s.phase==='assemble'||s.phase==='reveal'||s.phase==='fade') return;
  const {lx,ly,logoSz,img} = s;
  if(!img||img.naturalWidth===0) return;
  const iw=logoSz, ih=iw*(img.naturalHeight/img.naturalWidth);
  const repaired = s.webs.filter(w=>w.fixed).length / s.webs.length;
  if(repaired>0) {
    const gl=c.createRadialGradient(lx,ly,0,lx,ly,logoSz*.82);
    gl.addColorStop(0,G(repaired*.20)); gl.addColorStop(1,'rgba(201,168,76,0)');
    c.beginPath(); c.arc(lx,ly,logoSz*.82,0,Math.PI*2); c.fillStyle=gl; c.fill();
  }
  c.save(); c.globalAlpha=1; c.drawImage(img,lx-iw/2,ly-ih/2,iw,ih); c.restore();
}

/* ── coin & spark particles ─────────────────────────────────── */
function drawCoins(c:CanvasRenderingContext2D, s:S) {
  for(const p of s.coins) {
    const a=p.life;
    c.save(); c.translate(p.x,p.y); c.rotate(p.ang);
    if(p.kind==='coin') {
      const cg=c.createRadialGradient(0,-p.r*.2,0,0,0,p.r*2);
      cg.addColorStop(0,`rgba(255,238,140,${a})`);
      cg.addColorStop(.5,G(a*.88)); cg.addColorStop(1,'rgba(140,105,35,0)');
      c.beginPath(); c.ellipse(0,0,p.r,p.r*.55,0,0,Math.PI*2); c.fillStyle=cg; c.fill();
    } else if(p.kind==='spark') {
      c.fillStyle=BL(a*.85); c.fillRect(-p.r*3,-.7,p.r*6,1.4);
    } else {
      c.beginPath(); c.arc(0,0,p.r,0,Math.PI*2); c.fillStyle=`rgba(155,175,210,${a*.55})`; c.fill();
    }
    c.restore();
  }
}

/* ── logo flies from left → centre with flashlight trail ──────── */
function drawLogoFly(c:CanvasRenderingContext2D, s:S) {
  if(s.phase!=='assemble') return;
  const {img,lx,ly,logoSz,w,h,gt} = s;
  if(!img||img.naturalWidth===0) return;

  const md=Math.min(w,h);
  const t=easeIO(clamp(s.logoT,0,1));
  const destX=w*.50, destY=h*.44;
  const currX=lerp(lx,destX,t), currY=lerp(ly,destY,t);
  const sz=lerp(logoSz, md*.24, t);
  const iw=sz, ih=iw*(img.naturalHeight/img.naturalWidth);

  // ── Gold light trail along the path ──
  const steps=12;
  for(let i=steps;i>=1;i--) {
    const tt=easeIO(clamp(s.logoT-(i/steps)*.35,0,1));
    const tx=lerp(lx,destX,tt), ty2=lerp(ly,destY,tt);
    const tr=(1-(i/steps))*.18*(1-t*.5);
    const tsz=lerp(logoSz,md*.24,tt)*.55;
    const tg=c.createRadialGradient(tx,ty2,0,tx,ty2,tsz);
    tg.addColorStop(0,G(tr)); tg.addColorStop(1,'rgba(201,168,76,0)');
    c.beginPath(); c.arc(tx,ty2,tsz,0,Math.PI*2); c.fillStyle=tg; c.fill();
  }

  // ── Warm spotlight pool on canvas behind logo ──
  const pool=c.createRadialGradient(currX,currY,0,currX,currY,sz*1.6);
  pool.addColorStop(0,`rgba(255,248,210,${.18*t})`);
  pool.addColorStop(.4,GF(.10*t));
  pool.addColorStop(1,'rgba(240,208,128,0)');
  c.beginPath(); c.arc(currX,currY,sz*1.6,0,Math.PI*2); c.fillStyle=pool; c.fill();

  // ── Gold aura ring (pulsing) ──
  const pulse=.55+Math.sin(gt*4)*.45;
  const aura=c.createRadialGradient(currX,currY,sz*.4,currX,currY,sz*.95);
  aura.addColorStop(0,G(t*pulse*.30)); aura.addColorStop(1,'rgba(201,168,76,0)');
  c.beginPath(); c.arc(currX,currY,sz*.95,0,Math.PI*2); c.fillStyle=aura; c.fill();

  // ── The actual logo image ──
  c.save(); c.globalAlpha=lerp(.75,1.0,t);
  c.drawImage(img,currX-iw/2,currY-ih/2,iw,ih);
  c.restore();

  // ── Arrival burst flash when logo reaches centre ──
  if(t>.82) {
    const frac=(t-.82)/.18;
    const flashA=Math.sin(frac*Math.PI)*.72;  // rises then falls
    const fg=c.createRadialGradient(destX,destY,0,destX,destY,sz*2.2);
    fg.addColorStop(0,`rgba(255,252,225,${flashA*.75})`);
    fg.addColorStop(.35,GF(flashA*.40));
    fg.addColorStop(1,'rgba(201,168,76,0)');
    c.fillStyle=fg; c.fillRect(0,0,w,h);
    // Starburst rays at centre
    c.save();
    for(let k=0;k<8;k++) {
      const ra=(k/8)*Math.PI*2+gt*1.2;
      const rLen=sz*(.8+Math.abs(Math.sin(gt*3+k))*.6);
      const rg=c.createLinearGradient(destX,destY,destX+Math.cos(ra)*rLen,destY+Math.sin(ra)*rLen);
      rg.addColorStop(0,GF(flashA*.60)); rg.addColorStop(1,'rgba(240,208,128,0)');
      c.beginPath(); c.moveTo(destX,destY);
      c.lineTo(destX+Math.cos(ra-.03)*rLen,destY+Math.sin(ra-.03)*rLen);
      c.lineTo(destX+Math.cos(ra+.03)*rLen,destY+Math.sin(ra+.03)*rLen);
      c.closePath(); c.fillStyle=rg; c.fill();
    }
    c.restore();
  }
}

/* ── final reveal ──────────────────────────────────────────── */
function drawReveal(c:CanvasRenderingContext2D, s:S) {
  if(s.revA<=0) return;
  const {w,h,revA,img,gt,stars,shimmer} = s;
  const cx=w*.50, cy=h*.44, md=Math.min(w,h);

  c.fillStyle=`rgba(4,11,26,${clamp(revA*1.8,0,.97)})`; c.fillRect(0,0,w,h);
  for(const st of stars) {
    const tw=Math.sin(gt*1.1+st.ph)*.3+.7;
    c.beginPath(); c.arc(st.x,st.y,st.r*.5,0,Math.PI*2);
    c.fillStyle=`rgba(195,210,245,${st.a*tw*revA*.28})`; c.fill();
  }

  const ca=clamp((revA-.22)*4.5,0,1); if(ca<=0) return;
  const sz=md*.252;                                              // logo +5 %
  const nameSz=Math.max(16,Math.min(w*.036,h*.052));            // larger name
  const tgSz  =Math.max(10,Math.min(w*.014,h*.020));            // larger tagline
  const nameY =cy+sz*.62+nameSz*.5+16;
  const divY  =nameY+nameSz*.5+10;                              // divider line
  const tagY  =divY+tgSz*.5+14;

  // Ambient particles
  for(let pi=0;pi<14;pi++) {
    const px=cx+Math.sin(gt*.45+pi*.40)*w*.27;
    const py=h*.08+((gt*17+pi*29)%(h*.82));
    c.beginPath(); c.arc(px,py,.8,0,Math.PI*2); c.fillStyle=G(ca*.13); c.fill();
  }

  // Logo glow
  const gp=.55+Math.sin(gt*1.8)*.45, gR=sz*.82;
  const lg=c.createRadialGradient(cx,cy,0,cx,cy,gR);
  lg.addColorStop(0,G(ca*gp*.55)); lg.addColorStop(.45,G(ca*gp*.20)); lg.addColorStop(1,'rgba(201,168,76,0)');
  c.beginPath(); c.arc(cx,cy,gR,0,Math.PI*2); c.fillStyle=lg; c.fill();
  const hg=c.createRadialGradient(cx,cy,gR*.5,cx,cy,sz*1.18);
  hg.addColorStop(0,GF(ca*gp*.11)); hg.addColorStop(1,'rgba(240,208,128,0)');
  c.beginPath(); c.arc(cx,cy,sz*1.18,0,Math.PI*2); c.fillStyle=hg; c.fill();

  if(img&&img.naturalWidth>0) {
    const iw=sz, ih=iw*(img.naturalHeight/img.naturalWidth);
    c.save(); c.globalAlpha=ca; c.drawImage(img,cx-iw/2,cy-ih/2,iw,ih); c.restore();
  }

  // ── ILLUMINATI CONSULTING — whitish-gold glow ──
  c.save();
  c.font=`bold ${nameSz}px "Playfair Display",serif`;
  c.textAlign='center'; c.textBaseline='middle';
  (c as CanvasRenderingContext2D & {letterSpacing:string}).letterSpacing='0.10em';

  // Outer white glow halo (drawn first, large blur)
  c.shadowColor=`rgba(255,252,230,${ca*.90})`;
  c.shadowBlur=nameSz*1.20;
  c.fillStyle=`rgba(255,255,255,${ca*.08})`;
  c.fillText('ILLUMINATI CONSULTING',cx,nameY);

  // Inner bright glow (tighter)
  c.shadowColor=`rgba(255,250,210,${ca*.95})`;
  c.shadowBlur=nameSz*.50;

  // Whitish-gold gradient — white centre, warm gold at edges
  const ntg=c.createLinearGradient(cx-w*.24,nameY,cx+w*.24,nameY);
  ntg.addColorStop(0,`rgba(240,210,130,${ca*.92})`);
  ntg.addColorStop(clamp(shimmer*.75,0,1),`rgba(255,255,245,${ca})`);      // near-white peak
  ntg.addColorStop(clamp(shimmer+.12,0,1),`rgba(255,255,255,${ca})`);      // pure white shimmer
  ntg.addColorStop(clamp(shimmer+.24,0,1),`rgba(255,245,195,${ca*.96})`);  // warm gold return
  ntg.addColorStop(1,`rgba(225,185,85,${ca*.88})`);
  c.fillStyle=ntg;
  c.fillText('ILLUMINATI CONSULTING',cx,nameY);
  c.shadowBlur=0;
  c.restore();

  // ── Thin whitish-gold divider ──
  const divW=Math.min(w*.28,320);
  const dg=c.createLinearGradient(cx-divW/2,divY,cx+divW/2,divY);
  dg.addColorStop(0,'rgba(255,248,220,0)');
  dg.addColorStop(.30,`rgba(255,250,225,${ca*.75})`);
  dg.addColorStop(.50,`rgba(255,255,240,${ca*.90})`);
  dg.addColorStop(.70,`rgba(255,250,225,${ca*.75})`);
  dg.addColorStop(1,'rgba(255,248,220,0)');
  c.save();
  c.shadowColor=`rgba(255,252,220,${ca*.55})`;
  c.shadowBlur=6;
  c.beginPath(); c.moveTo(cx-divW/2,divY); c.lineTo(cx+divW/2,divY);
  c.strokeStyle=dg; c.lineWidth=1.2; c.stroke();
  c.shadowBlur=0;
  c.restore();

  // ── INSIGHTS · ACTION · VALUE — whitish-gold glow ──
  c.save();
  c.font=`500 ${tgSz}px "Inter",sans-serif`;
  c.textAlign='center'; c.textBaseline='middle';
  (c as CanvasRenderingContext2D & {letterSpacing:string}).letterSpacing='0.30em';
  // White outer glow
  c.shadowColor=`rgba(255,252,225,${ca*.85})`;
  c.shadowBlur=tgSz*1.10;
  c.fillStyle=`rgba(255,255,255,${ca*.06})`;
  c.fillText('INSIGHTS  ·  ACTION  ·  VALUE',cx,tagY);
  // Main whitish-gold fill
  c.shadowColor=`rgba(255,248,210,${ca*.80})`;
  c.shadowBlur=tgSz*.55;
  c.fillStyle=`rgba(252,238,175,${ca*.90})`;
  c.fillText('INSIGHTS  ·  ACTION  ·  VALUE',cx,tagY);
  c.shadowBlur=0;
  c.restore();
}

/* ═══════════════════════════════════════════════════════════
   ROBOTIC SPIDER — silver chrome dome, dual amber eyes, 8 legs
   Matches reference: rounded metallic body, handle on top,
   wide 3-segment legs, dark joint bands, amber iris eyes.
═══════════════════════════════════════════════════════════ */
function drawSpider(c:CanvasRenderingContext2D, s:S) {
  if(s.phase==='intro'||s.phase==='assemble'||s.phase==='reveal'||s.phase==='fade') return;
  const {sx,sy,sa,sl,armT,gt} = s;
  const md=Math.min(s.w,s.h), sc=md*.0042;   // ← bigger spider

  // Tapered tube segment (wider at root, narrower at tip)
  function tube(x1:number,y1:number,x2:number,y2:number,r1:number,r2:number,c1:string,c2:string){
    const dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1;
    const nx=-dy/len,ny=dx/len;
    const g=c.createLinearGradient(x1,y1,x2,y2);
    g.addColorStop(0,c1);g.addColorStop(1,c2);
    c.beginPath();
    c.moveTo(x1+nx*r1,y1+ny*r1);c.lineTo(x2+nx*r2,y2+ny*r2);
    c.lineTo(x2-nx*r2,y2-ny*r2);c.lineTo(x1-nx*r1,y1-ny*r1);
    c.closePath();c.fillStyle=g;c.fill();
  }

  // Body bobs up & down in sync with steps
  const bodyBob = Math.max(0, Math.sin(sl*4)) * sc * 0.9;

  // Each of the 8 legs gets its own phase so steps are staggered — diagonal spider gait
  const stepPhases = [0, Math.PI, Math.PI*.5, Math.PI*1.5, Math.PI*.25, Math.PI*1.25, Math.PI*.75, Math.PI*1.75];

  // Build leg joint positions for all 8 legs
  type Leg={kx:number,ky:number,ax:number,ay:number,fx:number,fy:number,la:number,ka:number,fa:number};
  const legData:Leg[]=[];
  for(let i=0;i<4;i++){
    for(const side of[-1,1] as const){
      const baseAngles=[0.16,0.40,0.64,0.88];
      const la=sa+(side>0?-baseAngles[i]:baseAngles[i])*Math.PI;
      const legIdx=i*2+(side>0?0:1);
      const ph=sl+stepPhases[legIdx];
      // liftFrac: 0 when planted, 1 at peak — only positive (no push-through floor)
      const liftFrac=Math.max(0,Math.sin(ph));
      const lift=liftFrac*sc*3.2;                          // big visible lift
      const reach=liftFrac*sc*2.0;                         // foot reaches forward during step
      const kx=sx+Math.cos(la)*sc*5.0,   ky=sy+Math.sin(la)*sc*5.0-lift*0.55;
      const ka=la+0.30*side;
      const ax=kx+Math.cos(ka)*sc*6.5,   ay=ky+Math.sin(ka)*sc*6.5+lift*0.18;
      const fa=ka+0.22*side;
      // foot shifts forward in travel direction while airborne
      const fx=ax+Math.cos(fa)*sc*4.8+Math.cos(sa)*reach;
      const fy=ay+Math.sin(fa)*sc*4.8+Math.sin(sa)*reach;
      legData.push({kx,ky,ax,ay,fx,fy,la,ka,fa});
    }
  }

  // Ground shadows
  for(const l of legData){
    c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=sc*3.0;c.lineCap='round';
    c.beginPath();c.moveTo(sx+sc*.4,sy+sc*.4);c.lineTo(l.kx+sc*.4,l.ky+sc*.4);c.stroke();
    c.lineWidth=sc*2.3;c.beginPath();c.moveTo(l.kx+sc*.4,l.ky+sc*.4);c.lineTo(l.ax+sc*.4,l.ay+sc*.4);c.stroke();
    c.lineWidth=sc*1.6;c.beginPath();c.moveTo(l.ax+sc*.4,l.ay+sc*.4);c.lineTo(l.fx+sc*.4,l.fy+sc*.4);c.stroke();
  }

  // ── 8 MECHANICAL LEGS ──────────────────────────────────────
  for(const l of legData){
    const {kx,ky,ax,ay,fx,fy} = l;

    // Femur: silver chrome tube, wide root
    tube(sx,sy,kx,ky,sc*.92,sc*.72,'rgba(198,204,216,1)','rgba(162,168,182,1)');

    // Knee joint disc — dark with visible rivet
    c.beginPath();c.arc(kx,ky,sc*.90,0,Math.PI*2);
    c.fillStyle='rgba(26,28,36,1)';c.fill();
    c.strokeStyle='rgba(72,76,88,.58)';c.lineWidth=sc*.19;c.stroke();
    c.beginPath();c.arc(kx,ky,sc*.40,0,Math.PI*2);
    c.fillStyle='rgba(50,54,64,1)';c.fill();
    c.beginPath();c.arc(kx,ky,sc*.16,0,Math.PI*2);
    c.fillStyle='rgba(78,82,96,1)';c.fill();

    // Tibia: silver tube, slightly thinner
    tube(kx,ky,ax,ay,sc*.72,sc*.52,'rgba(188,194,208,1)','rgba(152,158,172,1)');

    // Characteristic dark band 38% down tibia (matches reference)
    const bx=lerp(kx,ax,.38),bby=lerp(ky,ay,.38);
    c.beginPath();c.arc(bx,bby,sc*.65,0,Math.PI*2);
    c.fillStyle='rgba(20,22,30,1)';c.fill();
    c.strokeStyle='rgba(55,58,70,.55)';c.lineWidth=sc*.14;c.stroke();

    // Ankle joint — smaller dark disc
    c.beginPath();c.arc(ax,ay,sc*.55,0,Math.PI*2);
    c.fillStyle='rgba(24,26,34,1)';c.fill();
    c.strokeStyle='rgba(62,66,78,.48)';c.lineWidth=sc*.13;c.stroke();

    // Tarsus: tapers to dark rubber tip
    tube(ax,ay,fx,fy,sc*.46,sc*.18,'rgba(148,154,168,1)','rgba(32,34,42,1)');

    // Rubber foot (black tip)
    c.beginPath();c.arc(fx,fy,sc*.26,0,Math.PI*2);
    c.fillStyle='rgba(14,15,19,1)';c.fill();
  }

  // ── BODY ────────────────────────────────────────────────────
  c.save();c.translate(sx,sy-bodyBob);c.rotate(sa);

  // Lower torso / cylindrical base
  const tg=c.createRadialGradient(sc*.5,sc*1.2,0,0,sc*1.4,sc*3.6);
  tg.addColorStop(0,'rgba(188,194,208,1)');tg.addColorStop(.45,'rgba(152,158,172,1)');
  tg.addColorStop(.82,'rgba(112,116,128,1)');tg.addColorStop(1,'rgba(70,74,84,1)');
  c.beginPath();c.ellipse(0,sc*1.5,sc*3.6,sc*2.3,0,0,Math.PI*2);
  c.fillStyle=tg;c.fill();
  c.strokeStyle='rgba(52,56,68,.48)';c.lineWidth=sc*.20;c.stroke();
  c.beginPath();c.ellipse(sc*.4,sc*.5,sc*3.2,sc*.6,0,-Math.PI*.28,Math.PI*.28);
  c.strokeStyle='rgba(255,255,255,.16)';c.lineWidth=sc*.26;c.stroke();

  // Main dome — chrome sphere (the dominant shape)
  const dg=c.createRadialGradient(-sc*1.2,-sc*1.4,0,0,0,sc*4.1);
  dg.addColorStop(0,'rgba(232,236,246,1)');dg.addColorStop(.22,'rgba(202,208,220,1)');
  dg.addColorStop(.50,'rgba(165,170,185,1)');dg.addColorStop(.78,'rgba(120,124,138,1)');
  dg.addColorStop(1,'rgba(76,80,92,1)');
  c.beginPath();c.ellipse(0,0,sc*4.0,sc*3.8,0,0,Math.PI*2);
  c.fillStyle=dg;c.fill();
  c.strokeStyle='rgba(58,62,76,.44)';c.lineWidth=sc*.22;c.stroke();

  // Chrome gloss highlight
  const gg=c.createRadialGradient(-sc*1.5,-sc*1.6,0,-sc*.6,-sc*.9,sc*3.0);
  gg.addColorStop(0,'rgba(255,255,255,.46)');gg.addColorStop(.5,'rgba(255,255,255,.12)');gg.addColorStop(1,'rgba(255,255,255,0)');
  c.beginPath();c.ellipse(0,0,sc*4.0,sc*3.8,0,0,Math.PI*2);
  c.fillStyle=gg;c.fill();

  // Rivet ring around dome edge
  for(let b=0;b<10;b++){
    const ba=(b/10)*Math.PI*2;
    c.beginPath();c.arc(Math.cos(ba)*sc*3.4,Math.sin(ba)*sc*3.2,sc*.19,0,Math.PI*2);
    c.fillStyle='rgba(45,48,60,.88)';c.fill();
  }

  // ── HANDLE LOOP (top of dome — exactly like reference) ──
  c.strokeStyle='rgba(68,72,86,.92)';c.lineWidth=sc*.46;c.lineCap='round';
  c.beginPath();
  c.moveTo(-sc*.88,-sc*3.65);
  c.bezierCurveTo(-sc*.88,-sc*5.10,sc*.88,-sc*5.10,sc*.88,-sc*3.65);
  c.stroke();
  for(const hx of[-sc*.88,sc*.88]){
    c.beginPath();c.arc(hx,-sc*3.65,sc*.28,0,Math.PI*2);
    c.fillStyle='rgba(56,60,74,1)';c.fill();
    c.strokeStyle='rgba(88,92,108,.60)';c.lineWidth=sc*.13;c.stroke();
  }

  // Equator seam line
  c.strokeStyle='rgba(90,95,112,.42)';c.lineWidth=sc*.17;
  c.beginPath();c.moveTo(-sc*3.6,sc*.78);c.lineTo(sc*3.6,sc*.78);c.stroke();

  // ── TWO AMBER EYES (front-facing, side by side — matches reference) ──
  const eyeR=sc*1.15;
  for(const ex of[-sc*1.22,sc*1.22]){
    const ey=-sc*.35;
    const pulse=.72+Math.sin(gt*2.8+ex*.1)*.28;

    // Amber outer glow
    const ag=c.createRadialGradient(ex,ey,0,ex,ey,eyeR*2.5);
    ag.addColorStop(0,`rgba(225,172,38,${pulse*.52})`);
    ag.addColorStop(.5,`rgba(200,138,22,${pulse*.18})`);
    ag.addColorStop(1,'rgba(180,110,15,0)');
    c.beginPath();c.arc(ex,ey,eyeR*2.5,0,Math.PI*2);c.fillStyle=ag;c.fill();

    // Dark bezel socket
    c.beginPath();c.arc(ex,ey,eyeR*1.30,0,Math.PI*2);
    c.fillStyle='rgba(16,14,9,1)';c.fill();
    c.strokeStyle='rgba(68,62,48,.72)';c.lineWidth=sc*.20;c.stroke();

    // Amber iris gradient
    const ig=c.createRadialGradient(ex-eyeR*.22,ey-eyeR*.22,0,ex,ey,eyeR);
    ig.addColorStop(0,`rgba(255,230,85,${pulse})`);
    ig.addColorStop(.28,`rgba(232,174,38,${pulse*.92})`);
    ig.addColorStop(.62,`rgba(195,130,20,${pulse*.78})`);
    ig.addColorStop(.86,`rgba(148,88,12,${pulse*.52})`);
    ig.addColorStop(1,`rgba(98,55,6,${pulse*.22})`);
    c.beginPath();c.arc(ex,ey,eyeR,0,Math.PI*2);c.fillStyle=ig;c.fill();

    // Pupil
    c.beginPath();c.arc(ex,ey,eyeR*.34,0,Math.PI*2);
    c.fillStyle='rgba(6,5,2,.94)';c.fill();

    // Primary specular glint (top-left)
    c.beginPath();c.ellipse(ex-eyeR*.30,ey-eyeR*.28,eyeR*.24,eyeR*.14,-.5,0,Math.PI*2);
    c.fillStyle=`rgba(255,255,255,${pulse*.66})`;c.fill();

    // Small secondary glint
    c.beginPath();c.arc(ex+eyeR*.28,ey-eyeR*.30,eyeR*.08,0,Math.PI*2);
    c.fillStyle=`rgba(255,255,255,${pulse*.38})`;c.fill();
  }

  // Mouth / vent panel below eyes
  rrect(c,-sc*1.55,sc*.88,sc*3.10,sc*1.10,sc*.38);
  c.fillStyle='rgba(10,9,5,.96)';c.fill();
  c.strokeStyle=G(.26);c.lineWidth=sc*.15;c.stroke();
  for(let v=0;v<5;v++){
    c.beginPath();
    c.moveTo(-sc*1.15+v*sc*.54,sc*1.02);c.lineTo(-sc*1.15+v*sc*.54,sc*1.78);
    c.strokeStyle=G(.20+Math.sin(gt*1.8+v*.8)*.10);c.lineWidth=sc*.13;c.stroke();
  }

  // Status LED strip (3 lights: gold, blue, green)
  const leds=[G(.92),BL(.88),'rgba(78,228,72,.82)'];
  for(let li=0;li<3;li++){
    c.beginPath();c.arc(-sc*.95+li*sc*.95,sc*2.0,sc*.22,0,Math.PI*2);
    c.fillStyle=leds[li];c.fill();
  }

  c.restore();

  // ── REPAIR ARM (extends when fixing) ────────────────────────
  if(armT>0){
    const armAng=sa-Math.PI*.44, armLen=md*.011*armT;
    const aeX=sx+Math.cos(armAng)*armLen, aeY=sy+Math.sin(armAng)*armLen;
    c.strokeStyle=`rgba(180,188,202,${armT*.88})`;c.lineWidth=sc*.72;c.lineCap='round';
    c.beginPath();c.moveTo(sx,sy);c.lineTo(aeX,aeY);c.stroke();
    c.save();c.translate(aeX,aeY);c.rotate(gt*9.5);
    c.fillStyle=G(armT*.95);
    for(let k=0;k<4;k++){
      const ta=(k/4)*Math.PI*2;
      c.beginPath();c.moveTo(0,0);
      c.lineTo(Math.cos(ta)*sc*1.4,Math.sin(ta)*sc*1.4);
      c.lineTo(Math.cos(ta+.40)*sc*.90,Math.sin(ta+.40)*sc*.90);
      c.closePath();c.fill();
    }
    c.beginPath();c.arc(0,0,sc*.50,0,Math.PI*2);
    c.fillStyle=WH(armT);c.fill();
    c.restore();
    if(armT>.38){
      for(let k=0;k<5;k++){
        const sa2=(k/5)*Math.PI*2+gt*3.8;
        const sr=sc*(1.0+Math.abs(Math.sin(gt*12+k))*3.0);
        c.beginPath();c.moveTo(aeX,aeY);c.lineTo(aeX+Math.cos(sa2)*sr,aeY+Math.sin(sa2)*sr);
        c.strokeStyle=k%2===0?BL(.58):G(.50);c.lineWidth=.7;c.stroke();
      }
    }
  }
}

/* ═══════════════════════════════════════════════════════════
   UPDATE
═══════════════════════════════════════════════════════════ */

function spawnCoins(web:MiniWeb, coins:Coin[]) {
  for(let i=0;i<16;i++) {
    const a=Math.random()*Math.PI*2, spd=58+Math.random()*95;
    const kind:Coin['kind'] = i<6?'coin':i<12?'spark':'debris';
    coins.push({
      kind, x:web.cx, y:web.cy,
      vx:Math.cos(a)*spd, vy:Math.sin(a)*spd-72,
      life:1, r:kind==='coin'?5:1.8,
      ang:Math.random()*Math.PI*2, spin:(Math.random()-.5)*9,
    });
  }
}

function update(s:S, dt:number, onDone:()=>void) {
  s.gt+=dt; s.pt+=dt; s.shimmer=(s.shimmer+dt*.44)%1;

  // Beam always tracks current web during repairs
  if(s.phase==='repairs') {
    const web=s.webs[s.ni];
    if(web) {
      s.beamTgt=Math.atan2(web.cy-s.ly, web.cx-s.lx);
      let diff=s.beamTgt-s.beamAng;
      while(diff>Math.PI)  diff-=Math.PI*2;
      while(diff<-Math.PI) diff+=Math.PI*2;
      s.beamAng+=diff*Math.min(1,dt*9.0);
    }
  }

  // ── Phase: intro ──
  if(s.phase==='intro') {
    if(s.pt>=.35) { s.phase='repairs'; s.pt=0; s.ni=0; s.rsub='travel'; s.rst=0; }
    return;
  }

  // ── Phase: repairs ──
  if(s.phase==='repairs') {
    s.sl+=dt*7;   // slower cadence — each step is deliberate
    const web=s.webs[s.ni];

    if(s.rsub==='travel') {
      const dx=web.cx-s.sx, dy=web.cy-s.sy;
      const dist=Math.sqrt(dx*dx+dy*dy), step=SPIDER_SPD*dt;
      if(dist<=step+1) {
        s.sx=web.cx; s.sy=web.cy; s.rsub='fix'; s.rst=0; s.armT=0;
      } else {
        s.sa=Math.atan2(dy,dx); s.sx+=(dx/dist)*step; s.sy+=(dy/dist)*step;
      }
    } else if(s.rsub==='fix') {
      s.rst+=dt;
      const prog=clamp(s.rst/T_FIX,0,1);
      web.repProg=prog;
      s.armT = prog>.10&&prog<.90 ? Math.sin((prog-.10)/.80*Math.PI) : 0;
      if(s.rst>=T_FIX) {
        web.fixed=true; web.repProg=1; web.glow=.85;
        spawnCoins(web,s.coins); s.rsub='label'; s.rst=0; s.armT=0;
      }
    } else { // label
      s.rst+=dt;
      web.labelAlpha=clamp(s.rst/(T_LABEL*.55),0,1);
      web.glow=clamp(.85+(s.rst/T_LABEL)*.15,0,1);
      if(s.rst>=T_LABEL) {
        s.ni++;
        if(s.ni>=s.webs.length) {
          // All webs fixed — logo flies to centre
          s.phase='assemble'; s.pt=0; s.logoT=0;
        } else {
          s.rsub='travel'; s.rst=0;
        }
      }
    }
  }

  // ── Phase: assemble ── logo travels left → centre
  else if(s.phase==='assemble') {
    s.logoT=clamp(s.pt/T_ASSEMBLE,0,1);
    if(s.pt>=T_ASSEMBLE) { s.phase='reveal'; s.pt=0; s.revA=0; }
  }

  // ── Phase: reveal ──
  else if(s.phase==='reveal') {
    s.revA=clamp(s.pt/T_REVEAL,0,1);
    if(!s.fired&&s.revA>=1) { s.fired=true; onDone(); }
    if(s.pt>=T_REVEAL+T_HOLD) { s.phase='fade'; s.pt=0; }
  }

  // ── Phase: fade (loop) ──
  else if(s.phase==='fade') {
    s.revA=clamp(1-s.pt/T_FADE,0,1);
    if(s.pt>=T_FADE) {
      const {img,stars,gt:gg,shimmer:sh,w,h} = s;
      const ns=initState(w,h); Object.assign(s,ns);
      s.img=img; s.stars=stars; s.gt=gg; s.shimmer=sh; s.fired=true;
    }
  }

  // ── Coin physics ──
  for(const p of s.coins) {
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=78*dt;
    p.ang+=p.spin*dt; p.life-=dt*.90;
  }
  s.coins=s.coins.filter(p=>p.life>0);

  // ── Glow pulse on fixed webs ──
  for(const web of s.webs) if(web.fixed) web.glow=clamp(web.glow+dt*.35,.85,1.0);
}

/* ═══════════════════════════════════════════════════════════
   RENDER
═══════════════════════════════════════════════════════════ */
function render(c:CanvasRenderingContext2D, s:S) {
  // Background
  c.fillStyle='#040B1A'; c.fillRect(0,0,s.w,s.h);
  // Stars
  for(const st of s.stars) {
    const tw=Math.sin(s.gt*1.1+st.ph)*.3+.7;
    c.beginPath(); c.arc(st.x,st.y,st.r*.5,0,Math.PI*2);
    c.fillStyle=`rgba(185,200,242,${st.a*tw*.15})`; c.fill();
  }
  drawBeam(c,s);
  drawAllWebs(c,s);
  drawCoins(c,s);
  drawLogo(c,s);
  drawSpider(c,s);
  drawLogoFly(c,s);
  drawReveal(c,s);
}

/* ═══════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════ */
export default function SpiderCanvas({onComplete}:Props) {
  const canvasRef   =useRef<HTMLCanvasElement>(null);
  const sRef        =useRef<S|null>(null);
  const rafRef      =useRef<number>(0);
  const lastT       =useRef<number>(0);
  const onCompleteRef=useRef(onComplete);
  onCompleteRef.current=onComplete;

  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const ctx=canvas.getContext('2d'); if(!ctx) return;

    const img=new Image(); img.src='/logo.png';
    img.onload=()=>{ if(sRef.current) sRef.current.img=img; };

    function resize() {
      if(!canvas) return;
      canvas.width =canvas.offsetWidth *window.devicePixelRatio;
      canvas.height=canvas.offsetHeight*window.devicePixelRatio;
      ctx!.setTransform(window.devicePixelRatio,0,0,window.devicePixelRatio,0,0);
    }
    resize();
    const w=canvas.offsetWidth, h=canvas.offsetHeight;
    sRef.current=initState(w,h);
    if(img.complete&&img.naturalWidth>0) sRef.current.img=img;

    function onResize() {
      resize();
      if(!canvas||!sRef.current) return;
      const ns=initState(canvas.offsetWidth,canvas.offsetHeight);
      ns.img=sRef.current.img; Object.assign(sRef.current,ns);
    }
    window.addEventListener('resize',onResize);

    function loop(ts:number) {
      const dt=Math.min((ts-lastT.current)/1000,.05);
      lastT.current=ts;
      const st=sRef.current;
      if(st&&ctx) { update(st,dt,()=>onCompleteRef.current?.()); render(ctx,st); }
      rafRef.current=requestAnimationFrame(loop);
    }
    lastT.current=performance.now();
    rafRef.current=requestAnimationFrame(loop);
    return()=>{ cancelAnimationFrame(rafRef.current); window.removeEventListener('resize',onResize); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  return (
    <canvas
      ref={canvasRef}
      style={{width:'100%',height:'100%',display:'block',background:'#040B1A'}}
    />
  );
}
