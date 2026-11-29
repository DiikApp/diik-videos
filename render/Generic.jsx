export default function Graphic({ time, width, height, C }) {
const t = time;
const cl = (v) => Math.max(0, Math.min(1, v));
const eo = (v) => 1 - Math.pow(1 - cl(v), 3);
const b = C.b;
const F = 'Inter, sans-serif';
const lilac = '#D4A7FC';
const yellow = '#FFD23F';
const ink = '#F7F3FC';
const soft = 'rgba(247,243,252,0.8)';
const S = (i) => { const inn = eo((t - (b[i] - 0.15)) / 0.45); const out = i === 4 ? 0 : eo((t - (b[i + 1] - 0.1)) / 0.4); return { position: 'absolute', left: 0, top: 0, width: width, height: height, opacity: inn * (1 - out), transform: 'translateY(' + ((1 - inn) * 80 - out * 80) + 'px)' }; };
const R = (i, d, fs, col) => { const k = eo((t - b[i] - d) / 0.55); return { opacity: k, transform: 'translateY(' + ((1 - k) * 44) + 'px)', fontSize: fs, color: col, fontWeight: 500, lineHeight: 1.05 }; };
const LN = (i, arr) => arr.map((a, j) => <div key={j} style={{ marginTop: a[4] || 0 }}><div style={R(i, a[3], a[1], a[2] === 'y' ? yellow : a[2] === 'l' ? lilac : a[2] === 's' ? soft : ink)}>{a[0].indexOf('§') >= 0 ? <span>{a[0].split('§')[0]}<span style={{ color: yellow }}>{a[0].split('§')[1]}</span></span> : a[0]}</div></div>);
const gx = 540 + Math.sin(t * 0.35) * 260;
const gy = 900 + Math.cos(t * 0.27) * 420;
const sv = Math.min(eo((t - (b[2] - 0.2)) / 0.4), 1 - eo((t - (b[3] - 0.2)) / 0.4));
const mk = eo((t - (b[1] - 0.4)) / 0.8);
const msz = 260 - 170 * mk;
const mcx = 820 + 120 * mk;
const mcy = 400 - 280 * mk;
const vk = eo((t - b[1] - (C.vd || 1)) / 0.6);
const bars = [200, 320, 170, 400, 190, 440, 210, 480, 250];
const rem = [3, 5, 7];
const k2 = eo((t - b[1] - (C.brk || 99)) / 0.6);
const nk = eo((t - b[2] - C.nd) / 1.0);
const wk = eo((t - b[2] - (C.bd || 5)) / 0.9);
const bk = eo((t - b[4] - C.bd2) / 0.5);
const pulse = 1 + 0.02 * Math.sin(t * 4);
const nv = (v) => C.dec ? (v * nk).toFixed(C.dec) : String(Math.round(v * nk));
const ns = nv(C.n[0]) + (C.n.length > 1 ? '-' + nv(C.n[1]) : '') + C.suf;
const sbArr = C.sb || [];
const mr = sbArr.reduce((m, x) => Math.max(m, x[1]), 0.01);
const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const rings = [0, 1, 2];
let mvEl = null;
if (C.mv === 'bars') mvEl = <div style={{ position: 'absolute', left: 105, top: 1100, width: 870, height: 480, display: 'flex', alignItems: 'flex-end', gap: 30 }}>{bars.map((h, i) => { const isR = C.brk > 90 ? true : rem.indexOf(i) >= 0; const g = eo((t - b[1] - (C.vd || 1) - i * 0.12) / 0.5); const hh = h * g * (isR ? 1 - 0.6 * k2 : 1); return <div key={i} style={{ width: 70, height: hh, borderRadius: 18, background: isR ? lilac : '#372B40', opacity: isR ? 1 - 0.55 * k2 : 1 }} />; })}</div>;
else if (C.mv === 'flow') mvEl = <div style={{ position: 'absolute', left: 120, top: 1220, width: 840, height: 130, borderRadius: 65, background: '#372B40', overflow: 'hidden', opacity: vk }}>{dots.map((i) => <div key={i} style={{ position: 'absolute', top: 30, left: ((t * 180 + i * 105) % 910) - 40, width: 70, height: 70, borderRadius: 35, background: lilac }} />)}</div>;
else if (C.mv === 'rings') mvEl = <div>{rings.map((i) => { const r = 120 + i * 80 + 12 * Math.sin(t * 3 - i); return <div key={i} style={{ position: 'absolute', left: 540 - r, top: 1380 - r, width: 2 * r, height: 2 * r, borderRadius: r, border: '6px solid rgba(212,167,252,' + (0.85 - i * 0.22) + ')', opacity: vk }} />; })}</div>;
else if (C.mv === 'bubbles') mvEl = <div>{[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map((i) => { const x = 90 + ((i * 137) % 860); const y = 1650 - ((t * 90 + i * 53) % 520); const sz = 24 + (i % 4) * 14; return <div key={i} style={{ position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: sz / 2, background: lilac, opacity: 0.65 * vk }} />; })}</div>;
else if (C.mv === 'arteries') mvEl = <div><div style={{ position: 'absolute', left: 330 - 150 * vk, top: 1330 - 150 * vk, width: 300 * vk, height: 300 * vk, borderRadius: 150 * vk, background: lilac }} /><div style={{ position: 'absolute', left: 750 - 55 * vk, top: 1330 - 55 * vk, width: 110 * vk, height: 110 * vk, borderRadius: 55 * vk, background: yellow }} /><div style={{ position: 'absolute', left: 180, top: 1520, width: 300, textAlign: 'center', fontSize: 36, color: soft, opacity: vk }}>Heart artery</div><div style={{ position: 'absolute', left: 600, top: 1520, width: 300, textAlign: 'center', fontSize: 36, color: soft, opacity: vk }}>Penile artery</div></div>;
else if (C.mv === 'custom') mvEl = C.custom ? C.custom({ t, b, vk, eo, lilac, yellow, ink, soft, React }) : null;
return (
<div style={{ width: width, height: height, position: 'relative', overflow: 'hidden', fontFamily: F, background: 'radial-gradient(circle at ' + gx + 'px ' + gy + 'px, rgba(106,53,145,0.55), rgba(29,21,35,0) 62%), #1D1523' }}>
<div style={{ position: 'absolute', left: 0, top: 0, width: width, height: height, opacity: sv * 0.9, background: 'radial-gradient(circle at 540px 760px, rgba(255,210,63,0.16), rgba(255,210,63,0) 55%)' }} />
<div style={{ position: 'absolute', left: 70, top: 90, display: 'flex', alignItems: 'center', gap: 16, fontSize: 50, fontWeight: 500, color: ink }}><div style={{ width: 22, height: 22, borderRadius: 11, background: lilac }} />Diik</div>
<svg width={msz} height={msz} viewBox='0 0 100 100' style={{ position: 'absolute', left: mcx - msz / 2, top: mcy - msz / 2 }}><path d='M50 8 A42 42 0 1 0 92 50 A32 32 0 0 1 50 8 Z' fill={lilac} /></svg>
<div style={S(0)}><div style={{ position: 'absolute', left: 70, top: C.ht, width: 940 }}>{LN(0, C.h)}</div></div>
<div style={S(1)}><div style={{ position: 'absolute', left: 70, top: 560, width: 940 }}>{LN(1, C.m)}</div>{mvEl}</div>
<div style={S(2)}><div style={{ position: 'absolute', left: 70, top: 470, width: 940 }}>{LN(2, C.s)}
<div style={{ marginTop: 20, fontSize: C.nfs, fontWeight: 500, color: yellow, opacity: nk, transform: 'translateY(' + ((1 - nk) * 40) + 'px)', lineHeight: 1.05, whiteSpace: 'nowrap' }}>{ns}</div>
{LN(2, C.sa || [])}</div>
{sbArr.length > 0 ? <div style={{ position: 'absolute', left: 70, top: 1200, width: 840 }}>{sbArr.map((x, i) => <div key={i}><div style={{ marginTop: i ? 34 : 0, fontSize: 34, color: soft, opacity: wk }}>{x[0]}</div><div style={{ marginTop: 10, width: 840 * (x[1] / mr) * wk, height: 56, borderRadius: 28, background: x[2] === 'y' ? yellow : lilac }} /></div>)}</div> : null}
<div style={{ position: 'absolute', left: 70, top: 1570, width: 900 }}><div style={R(2, C.fd, 36, 'rgba(247,243,252,0.7)')}>{C.foot}</div></div>
</div>
<div style={S(3)}><div style={{ position: 'absolute', left: 70, top: 520, width: 940 }}>{LN(3, C.a)}</div>
<div style={{ position: 'absolute', left: 70, top: 900, width: 800, height: 600 }}>{C.p.map((p, i) => { const k = eo((t - b[3] - p[1]) / 0.45); return <div key={i} style={{ position: 'absolute', left: 0, top: i * 150, width: 800, height: 112, borderRadius: 56, background: 'rgba(212,167,252,0.15)', display: 'flex', alignItems: 'center', paddingLeft: 40, gap: 28, fontSize: 56, fontWeight: 500, color: ink, opacity: k, transform: 'scale(' + (0.9 + 0.1 * k) + ')' }}><div style={{ width: 28, height: 28, borderRadius: 14, background: yellow }} />{p[0]}</div>; })}</div></div>
<div style={S(4)}><div style={{ position: 'absolute', left: 70, top: 560, width: 940 }}>{LN(4, C.c)}</div>
<div style={{ position: 'absolute', left: 70, top: 1150, width: 560, height: 140, borderRadius: 70, background: '#6a3591', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 66, fontWeight: 500, color: ink, opacity: bk, transform: 'scale(' + (pulse * (0.92 + 0.08 * bk)) + ')' }}>diik.app</div>
<div style={{ position: 'absolute', left: 70, top: 1360, width: 940 }}><div style={R(4, C.fd2, 38, 'rgba(247,243,252,0.72)')}>{C.stage || 'Stage 1 of 6: discreet, evidence-led guidance'}</div></div>
</div>
</div>
);
}
