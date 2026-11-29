// Long-form (16:9, 1920x1080) character-animated explainer. Four scenes in the demo.
// C = { b:[scene boundaries], at:[clip starts], dur:[clip durations], caps:[[sentence,...] per scene] }
const lilac = '#D4A7FC', yellow = '#FFD23F', ink = '#F7F3FC', ground = '#1D1523', purple = '#6a3591';
const F = 'Inter, sans-serif';
const cl = (v) => Math.max(0, Math.min(1, v));
const eo = (v) => 1 - Math.pow(1 - cl(v), 3);
const W = (s) => { let w = 0; for (const ch of s) w += /[.?!]/.test(ch) ? 9 : /[,:;—-]/.test(ch) ? 4 : 1; return w; };

// position (seconds from clip start) at which a snippet is spoken, punctuation-weighted
const sayAt = (text, phrase, dur) => { const i = text.toLowerCase().indexOf(phrase.toLowerCase()); if (i < 0) return 0; return W(text.slice(0, i)) / W(text) * dur - 0.1; };

const Person = ({ x, y, s = 1, t, phase = 0, skin, skinShade, hair, hairStyle = 'short', shirt, coat, glasses, beard, look = 0, tilt = 0, mood = 'smile', arms, children }) => {
  const br = Math.sin(t * 1.7 + phase) * 3;
  const nod = Math.sin(t * 0.9 + phase) * 1.6 + tilt;
  const bc = (t + phase) % 3.9;
  const blink = bc < 0.13 ? 0.08 : 1;
  const shock = mood === 'shock';
  const mouth = mood === 'smile' ? 'M-17 -192 Q0 -177 17 -192' : mood === 'flat' ? 'M-14 -190 Q0 -191 14 -190' : 'M-15 -187 Q0 -196 15 -187';
  const A = arms || { l: [-125, -60, -80, -20], r: [125, -60, 80, -20] };
  const arm = (side, a) => { const sx = side * 92, sy = -128; return (
    <g>
      <path d={'M' + sx + ' ' + sy + ' L' + a[0] + ' ' + a[1] + ' L' + a[2] + ' ' + a[3]} stroke={shirt} strokeWidth='42' strokeLinecap='round' strokeLinejoin='round' fill='none' />
      {coat ? <path d={'M' + a[0] + ' ' + a[1] + ' L' + a[2] + ' ' + a[3]} stroke={coat} strokeWidth='42' strokeLinecap='round' fill='none' /> : null}
      <circle cx={a[2]} cy={a[3]} r='21' fill={skin} />
    </g>); };
  return (
    <g transform={'translate(' + x + ',' + y + ') scale(' + s + ')'}>
      <path d='M-104 0 L-104 -90 Q-104 -152 -46 -160 L46 -160 Q104 -152 104 -90 L104 0 Z' fill={coat || shirt} transform={'translate(0,' + br * 0.4 + ')'} />
      {coat ? <path d='M-30 -160 L0 -92 L30 -160 Z' fill={shirt} /> : null}
      {coat ? <path d='M-46 -160 L-8 -70 M46 -160 L8 -70' stroke='#CFC4DA' strokeWidth='5' fill='none' /> : null}
      {coat ? <path d='M-38 -158 Q-44 -80 0 -62 Q44 -80 38 -158' stroke={yellow} strokeWidth='6' fill='none' /> : null}
      <rect x='-21' y='-186' width='42' height='36' rx='15' fill={skinShade || skin} />
      {arm(-1, A.l)}{arm(1, A.r)}
      <g transform={'translate(' + (look * 4) + ',' + (br * 0.3 + nod) + ')'}>
        <circle cx='-60' cy='-222' r='13' fill={skin} /><circle cx='60' cy='-222' r='13' fill={skin} />
        <ellipse cx='0' cy='-224' rx='58' ry='67' fill={skin} />
        {hairStyle === 'bun' ? <g><circle cx='0' cy='-316' r='27' fill={hair} /><path d='M-61 -230 Q-66 -300 0 -296 Q66 -300 61 -230 Q44 -266 0 -264 Q-44 -266 -61 -230 Z' fill={hair} /></g>
          : hairStyle === 'bald' ? <path d='M-58 -236 Q-56 -252 -40 -258 Q-58 -248 -58 -236 Z' fill={hair} />
          : <path d='M-61 -226 Q-70 -296 0 -296 Q70 -296 61 -226 Q56 -258 20 -266 Q-14 -250 -40 -262 Q-56 -252 -61 -226 Z' fill={hair} />}
        {beard ? <path d='M-52 -212 Q-46 -166 0 -160 Q46 -166 52 -212 Q40 -184 0 -184 Q-40 -184 -52 -212 Z' fill={hair} opacity='0.55' /> : null}
        <path d={shock ? 'M-38 -262 Q-24 -272 -10 -260' : 'M-36 -250 Q-24 -256 -12 -250'} stroke={hair} strokeWidth='6' strokeLinecap='round' fill='none' />
        <path d={shock ? 'M10 -260 Q24 -272 38 -262' : 'M12 -250 Q24 -256 36 -250'} stroke={hair} strokeWidth='6' strokeLinecap='round' fill='none' />
        <ellipse cx='-24' cy='-228' rx={shock ? 10 : 7} ry={(shock ? 12 : 8) * blink} fill='#2A1D33' /><ellipse cx='24' cy='-228' rx={shock ? 10 : 7} ry={(shock ? 12 : 8) * blink} fill='#2A1D33' />
        <circle cx='-22' cy='-231' r='2' fill='#fff' opacity={blink > 0.5 ? 0.8 : 0} /><circle cx='26' cy='-231' r='2' fill='#fff' opacity={blink > 0.5 ? 0.8 : 0} />
        {glasses ? <g stroke='#2A1D33' strokeWidth='4' fill='rgba(255,255,255,0.08)'><circle cx='-24' cy='-228' r='21' /><circle cx='24' cy='-228' r='21' /><path d='M-3 -230 L3 -230' /></g> : null}
        <path d='M-4 -216 Q0 -204 6 -208' stroke={skinShade || skin} strokeWidth='5' strokeLinecap='round' fill='none' />
        {shock ? <ellipse cx='0' cy='-186' rx='15' ry='19' fill='#4A1F2E' /> : <path d={mouth} stroke='#4A2C3A' strokeWidth='5' strokeLinecap='round' fill='none' />}
      </g>
      {children}
    </g>
  );
};

export { Person };
export const SAM = { skin: '#E6B08C', skinShade: '#D29B77', hair: '#8D8796', beard: true };
export const DOC = { skin: '#8E5B3E', skinShade: '#7A4B31', hair: '#1E1424', hairStyle: 'bun', glasses: true };

export default function Long({ time, width, height, C }) {
  const t = time, b = C.b, at = C.at, dur = C.dur, caps = C.caps;
  const sc = (i) => { const inn = eo((t - b[i]) / 0.5), out = i === b.length - 2 ? 0 : eo((t - (b[i + 1] - 0.5)) / 0.5); return inn * (1 - out); };
  const lt = (i) => cl((t - b[i]) / (b[i + 1] - b[i]));
  const Scene = (i, children) => <div style={{ position: 'absolute', left: 0, top: 0, width, height, opacity: sc(i), transform: 'scale(' + (1 + 0.035 * lt(i)) + ')', transformOrigin: '50% 55%' }}>{children}</div>;
  const rel = (i) => t - at[i];
  const say = (i, p) => rel(i) - sayAt(C.narr[i], p, dur[i]);
  const gx = 960 + Math.sin(t * 0.3) * 300, gy = 540 + Math.cos(t * 0.23) * 200;

  // ---- scene 1: 2 a.m. ----
  const typed = 'erectile dysfunction';
  const nTyped = Math.floor(cl((rel(0) - 1.7) / 1.8) * typed.length);
  const curs = Math.floor(t * 2) % 2 === 0;
  const glow = 0.75 + 0.25 * Math.sin(t * 3);
  const s1 = (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#0E0A18 0%,#1D1523 70%)' }} />
      <svg width={width} height={height} viewBox='0 0 1920 1080' style={{ position: 'absolute', left: 0, top: 0 }}>
        <rect x='1000' y='70' width='320' height='250' rx='18' fill='#120D1E' stroke='#3B2C4E' strokeWidth='10' />
        <path d='M1160 70 L1160 320 M1000 195 L1320 195' stroke='#3B2C4E' strokeWidth='8' />
        {[[1040,110],[1100,150],[1230,100],[1280,170],[1050,270],[1220,280]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={3 + (i % 2)} fill={ink} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
        <path d='M1220 130 A40 40 0 1 0 1260 170 A31 31 0 0 1 1220 130 Z' fill={lilac} />
        <rect x='1400' y='880' width='320' height='200' rx='10' fill='#2A1F38' />
        <rect x='1450' y='780' width='220' height='100' rx='14' fill='#0B0812' stroke='#3B2C4E' strokeWidth='6' />
        <text x='1560' y='856' textAnchor='middle' fontFamily={F} fontWeight='500' fontSize='72' fill={yellow} style={{ filter: 'drop-shadow(0 0 14px rgba(255,210,63,0.7))' }}>2:00</text>
        <rect x='60' y='690' width='260' height='140' rx='60' fill='#3A2B4F' />
        <rect x='60' y='870' width='1100' height='260' rx='40' fill={purple} />
        <rect x='60' y='870' width='1100' height='60' rx='30' fill='#7D45A8' />
        <Person x={620} y={890} s={1.55} t={t} phase={0.3} shirt='#3B3A7A' tilt={5} mood='flat' arms={{ l: [-150, -45, -48, -103], r: [150, -45, 48, -103] }} {...SAM}>
          <g transform='translate(0,-100)'>
            <path d='M-40 -62 L40 -62 L190 -300 L-190 -300 Z' fill='rgba(180,215,255,0.07)' />
            <rect x='-36' y='-58' width='72' height='116' rx='14' fill='#10101A' />
            <rect x='-31' y='-53' width='62' height='106' rx='10' fill={'rgba(190,220,255,' + glow + ')'} />
          </g>
        </Person>
      </svg>
      <div style={{ position: 'absolute', left: 110, top: 110, opacity: eo((t - 0.5) / 0.6), transform: 'translateY(' + ((1 - eo((t - 0.5) / 0.6)) * 40) + 'px)' }}>
        <div style={{ fontFamily: F, fontWeight: 500, fontSize: 118, lineHeight: 1.02, color: ink }}>Erectile<br /><span style={{ color: yellow }}>dysfunction</span></div>
        <div style={{ marginTop: 26, fontFamily: F, fontSize: 40, color: 'rgba(247,243,252,0.75)' }}>Every treatment, explained</div>
      </div>
      <div style={{ position: 'absolute', left: 1010, top: 400, width: 760, opacity: eo((rel(0) - 0.8) / 0.5) }}>
        <div style={{ background: '#2A2133', borderRadius: 34, padding: 30, boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, background: ink, borderRadius: 60, height: 100, padding: '0 34px', fontFamily: F, fontSize: 44, color: ground }}>
            <svg width='44' height='44' viewBox='0 0 44 44'><circle cx='19' cy='19' r='12' stroke={purple} strokeWidth='5' fill='none' /><path d='M28 28 L40 40' stroke={purple} strokeWidth='6' strokeLinecap='round' /></svg>
            <span>{typed.slice(0, nTyped)}{curs ? '|' : ' '}</span>
          </div>
          {[['ADVERT', yellow, 0.7], ['SHOCKING', '#FF7A7A', 0.55], ['', lilac, 0.85]].map((r, i) => <div key={i} style={{ marginTop: 26, display: 'flex', alignItems: 'center', gap: 18, opacity: eo((rel(0) - 3.4 - i * 0.3) / 0.4) }}>
            {r[0] ? <div style={{ fontFamily: F, fontSize: 24, fontWeight: 500, color: ground, background: r[1], borderRadius: 10, padding: '6px 14px' }}>{r[0]}</div> : null}
            <div style={{ flex: 1, height: 22, borderRadius: 11, background: 'rgba(247,243,252,0.2)', width: (r[2] * 100) + '%' }} />
          </div>)}
        </div>
      </div>
    </div>
  );

  // ---- scene 2: 150 million ----
  const cnt = Math.round(150 * eo((rel(1) - 0.2) / 2.6));
  const nIcons = Math.round(150 * eo((rel(1) - 0.2) / 2.6));
  const ts = say(1, 'sales pitch'); // "most of what you'll find online" starts the cards
  const ps = say(1, "most of what you'll find");
  const s2 = (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at ' + gx + 'px ' + gy + 'px, rgba(106,53,145,0.5), rgba(29,21,35,0) 60%), ' + ground }} />
      <div style={{ position: 'absolute', left: 110, top: 190 }}>
        <div style={{ fontFamily: F, fontWeight: 500, fontSize: 250, lineHeight: 1, color: yellow }}>{cnt}<span style={{ fontSize: 110 }}> million</span></div>
        <div style={{ marginTop: 20, fontFamily: F, fontSize: 56, lineHeight: 1.2, color: ink, width: 780 }}>men worldwide live with erectile dysfunction</div>
        <div style={{ marginTop: 20, fontFamily: F, fontSize: 32, color: 'rgba(247,243,252,0.65)', opacity: eo((rel(1) - 3) / 0.6) }}>American Urological Association estimate, 2018</div>
      </div>
      <svg width={width} height={height} viewBox='0 0 1920 1080' style={{ position: 'absolute', left: 0, top: 0 }}>
        {Array.from({ length: 150 }).map((_, i) => { const col = i % 15, row = Math.floor(i / 15); const on = i < nIcons; const x = 1040 + col * 54, y = 120 + row * 70; return <g key={i} opacity={on ? 1 : 0.12} transform={'translate(' + x + ',' + y + ')'}><circle cx='20' cy='12' r='11' fill={on ? lilac : '#3B2C4E'} /><path d='M3 62 Q3 30 20 30 Q37 30 37 62 Z' fill={on ? lilac : '#3B2C4E'} /></g>; })}
      </svg>
      <div style={{ position: 'absolute', left: 1040, top: 830, fontFamily: F, fontSize: 30, color: 'rgba(247,243,252,0.6)' }}>Each figure = 1 million men</div>
      {[['Sales pitch', 0], ['Scare story', 1]].map((c, i) => { const k = eo((rel(1) - sayAt(C.narr[1], 'sales pitch', dur[1]) - i * 0.9) / 0.5); const strike = eo((rel(1) - sayAt(C.narr[1], 'sales pitch', dur[1]) - i * 0.9 - 0.7) / 0.4); return <div key={i} style={{ position: 'absolute', left: 110 + i * 420, top: 720, width: 380, height: 120, borderRadius: 24, background: 'rgba(212,167,252,0.16)', border: '3px solid rgba(212,167,252,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 500, fontSize: 48, color: ink, opacity: k, transform: 'translateY(' + ((1 - k) * 60) + 'px) rotate(' + ((1 - k) * -4) + 'deg)' }}>{c[0]}<div style={{ position: 'absolute', left: 20, top: 58, height: 8, width: 340 * strike, background: '#FF7A7A', borderRadius: 4 }} /></div>; })}
    </div>
  );

  // ---- scene 3: the staircase ----
  const labels = [['1', 'Check-up'], ['2', 'Lifestyle'], ['3', 'Mind'], ['4', 'Pills'], ['5', 'Devices &', 'injections'], ['6', 'Implant']];
  const stT = sayAt(C.narr[2], 'every treatment', dur[2]);
  const hiT = sayAt(C.narr[2], "first step isn't a pill", dur[2]);
  const hi = eo((rel(2) - hiT) / 0.5);
  const s3 = (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 400px 900px, rgba(255,210,63,' + (0.12 * hi) + '), rgba(255,210,63,0) 45%), radial-gradient(circle at ' + gx + 'px ' + gy + 'px, rgba(106,53,145,0.4), rgba(29,21,35,0) 60%), ' + ground }} />
      <div style={{ position: 'absolute', left: 110, top: 100, fontFamily: F, fontWeight: 500, fontSize: 84, lineHeight: 1.05, color: ink }}>Six steps,<br /><span style={{ color: lilac }}>in order</span></div>
      <svg width={width} height={height} viewBox='0 0 1920 1080' style={{ position: 'absolute', left: 0, top: 0 }}>
        {labels.map((l, i) => { const k = eo((rel(2) - stT - 0.15 * i) / 0.5); const h = 130 + i * 95; const x = 130 + i * 290; const first = i === 0; const gl = first ? hi : 0; return <g key={i} opacity={k} transform={'translate(0,' + ((1 - k) * 80) + ')'}>
          <rect x={x} y={1000 - h} width='270' height={h} rx='22' fill={first ? 'rgba(255,210,63,' + (0.18 + 0.4 * gl) + ')' : 'rgba(212,167,252,0.16)'} stroke={first && gl > 0.2 ? yellow : 'rgba(212,167,252,0.5)'} strokeWidth='4' />
          <text x={x + 28} y={1000 - h + 62} fontFamily={F} fontWeight='500' fontSize='52' fill={first ? yellow : lilac}>{l[0]}</text>
          <text x={x + 28} y={1000 - h + 112} fontFamily={F} fontWeight='500' fontSize='36' fill={ink}>{l[1]}</text>
          {l[2] ? <text x={x + 28} y={1000 - h + 154} fontFamily={F} fontWeight='500' fontSize='36' fill={ink}>{l[2]}</text> : null}
        </g>; })}
        <Person x={265} y={870} s={0.7} t={t} phase={1.2} shirt='#4F7DA8' mood={hi > 0.5 ? 'smile' : 'flat'} arms={{ l: [-120, -40, -100, 20], r: [120, -40, 100, 20] }} {...SAM} />
      </svg>
      <div style={{ position: 'absolute', left: 130, top: 560, width: 300, opacity: hi, transform: 'translateY(' + ((1 - hi) * 20) + 'px)' }}><div style={{ display: 'inline-block', background: yellow, color: ground, fontFamily: F, fontWeight: 500, fontSize: 38, borderRadius: 40, padding: '12px 28px' }}>Not a pill</div></div>
    </div>
  );

  // ---- scene 4: doctor's office ----
  const checkup = (k) => {
  const items = [['Blood pressure', 'check your blood pressure'], ['Medicines', 'your medicines'], ['Cholesterol', 'cholesterol'], ['Blood sugar', 'blood sugar'], ['Testosterone', 'testosterone']];
  const gauge = 0.5 + 0.5 * Math.sin(t * 1.1);
  const pump = eo((rel(k) - sayAt(C.narr[k], 'check your blood pressure', dur[k]) + 0.3) / 0.8);
  const hb = 1 + 0.07 * Math.max(0, Math.sin(t * 6)) ;
    return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#2B2038 0%,#241A30 100%)' }} />
      <div style={{ position: 'absolute', left: 110, top: 100, opacity: eo((rel(k) - 0.1) / 0.5) }}>
        <div style={{ display: 'inline-block', background: yellow, color: ground, fontFamily: F, fontWeight: 500, fontSize: 36, borderRadius: 40, padding: '8px 26px' }}>Step 1</div>
        <div style={{ marginTop: 20, fontFamily: F, fontWeight: 500, fontSize: 104, lineHeight: 1.02, color: ink }}>The<br /><span style={{ color: lilac }}>check-up</span></div>
      </div>
      <svg width={width} height={height} viewBox='0 0 1920 1080' style={{ position: 'absolute', left: 0, top: 0 }}>
        <rect x='0' y='900' width='1920' height='180' fill='#3B2C4E' />
        <rect x='0' y='890' width='1920' height='28' fill='#4C3A63' />
        <Person x={560} y={915} s={1.5} t={t} phase={0.5} shirt='#4F7DA8' mood='smile' arms={{ l: [-135, -45, -150, 30], r: [120, -50, 70, 15] }} {...SAM}>
          <path d='M-103 -112 L-121 -68' stroke={yellow} strokeWidth={50 + 6 * pump * Math.max(0, Math.sin(t * 6))} strokeLinecap='butt' fill='none' opacity='0.92' />
        </Person>
        <Person x={1010} y={915} s={1.5} t={t} phase={2} shirt='#6a3591' coat='#F4F1F7' mood='smile' look={-1} arms={{ l: [-130, -60, -70, -10], r: [135, -90, 100, -190] }} {...DOC} />
        <path d='M390 800 Q330 790 300 840' stroke='rgba(255,210,63,0.8)' strokeWidth='6' fill='none' />
        <g transform='translate(260,830)'><circle r='54' fill='#EFE8F6' stroke='#CFC4DA' strokeWidth='8' /><path d='M-34 20 A40 40 0 1 1 34 20' stroke='#CFC4DA' strokeWidth='6' fill='none' /><line x1='0' y1='0' x2={Math.cos(Math.PI * (0.8 + 1.4 * gauge)) * 38} y2={Math.sin(Math.PI * (0.8 + 1.4 * gauge)) * 38} stroke='#E04848' strokeWidth='6' strokeLinecap='round' /></g>
      </svg>
      <div style={{ position: 'absolute', left: 1330, top: 160, width: 470, background: '#2A2133', borderRadius: 30, padding: '30px 34px', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', opacity: eo((rel(k) - 0.5) / 0.6) }}>
        <div style={{ fontFamily: F, fontWeight: 500, fontSize: 34, color: lilac, marginBottom: 14 }}>What a doctor checks</div>
        {items.map((it, i) => { const q = eo((rel(k) - sayAt(C.narr[k], it[1], dur[k]) - 0.05) / 0.4); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 20, opacity: 0.25 + 0.75 * q }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: q > 0.6 ? yellow : 'transparent', border: '3px solid ' + (q > 0.6 ? yellow : 'rgba(247,243,252,0.35)'), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{q > 0.6 ? <svg width='24' height='24' viewBox='0 0 24 24'><path d='M4 12 L10 18 L20 6' stroke={ground} strokeWidth='4' fill='none' strokeLinecap='round' strokeLinejoin='round' /></svg> : null}</div>
          <div style={{ fontFamily: F, fontWeight: 500, fontSize: 40, color: ink }}>{it[0]}</div>
        </div>; })}
      </div>
      <svg width='150' height='140' viewBox='0 0 100 92' style={{ position: 'absolute', left: 1580, top: 800, transform: 'scale(' + hb + ')', opacity: 0.0 }}><path d='M50 88 C10 56 2 36 14 18 C26 4 44 10 50 26 C56 10 74 4 86 18 C98 36 90 56 50 88 Z' fill='#FF7A7A' /></svg>
    </div>
  );
  };

  // ================= full-video scenes (clip index k) =================
  const P = (k, ph, d = 0) => eo((rel(k) - sayAt(C.narr[k], ph, dur[k]) - d) / 0.45);
  const BG = () => <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at ' + gx + 'px ' + gy + 'px, rgba(106,53,145,0.4), rgba(29,21,35,0) 60%), ' + ground }} />;
  const Hdr = (k, badge, l1, l2, fs = 96) => (
    <div style={{ position: 'absolute', left: 110, top: 100, opacity: eo((rel(k) - 0.1) / 0.5) }}>
      {badge ? <div style={{ display: 'inline-block', background: yellow, color: ground, fontFamily: F, fontWeight: 500, fontSize: 36, borderRadius: 40, padding: '8px 26px' }}>{badge}</div> : null}
      <div style={{ marginTop: badge ? 20 : 0, fontFamily: F, fontWeight: 500, fontSize: fs, lineHeight: 1.02, color: ink }}>{l1}{l2 ? <React.Fragment><br /><span style={{ color: lilac }}>{l2}</span></React.Fragment> : null}</div>
    </div>);
  const Pop = (p, style, children) => <div style={{ position: 'absolute', opacity: p, transform: 'translateY(' + ((1 - p) * 26) + 'px)', ...style }}>{children}</div>;
  const CardS = (extra) => ({ background: '#2A2133', borderRadius: 28, padding: '26px 32px', boxShadow: '0 30px 80px rgba(0,0,0,0.45)', fontFamily: F, color: ink, ...extra });
  const TX = (fs, color = ink, w = 500) => ({ fontFamily: F, fontWeight: w, fontSize: fs, color, lineHeight: 1.2 });
  const Check = ({ on }) => <div style={{ width: 44, height: 44, borderRadius: 22, flex: 'none', background: on ? yellow : 'transparent', border: '3px solid ' + (on ? yellow : 'rgba(247,243,252,0.35)'), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{on ? <svg width='24' height='24' viewBox='0 0 24 24'><path d='M4 12 L10 18 L20 6' stroke={ground} strokeWidth='4' fill='none' strokeLinecap='round' strokeLinejoin='round' /></svg> : null}</div>;
  const svgBox = (children) => <svg width={width} height={height} viewBox='0 0 1920 1080' style={{ position: 'absolute', left: 0, top: 0 }}>{children}</svg>;

  // how an erection works + causes
  const mech = (k) => {
    const dmg = P(k, 'which means anything');
    const sp = 70 + 120 * (1 - 0.7 * dmg), amp = (60 - 40 * dmg) * 0.55;
    const causes = ['High blood pressure', 'High cholesterol', 'Diabetes', 'Depression', 'Anxiety', 'Hormone problems'];
    const cph = ['high blood pressure', 'high cholesterol', 'diabetes', 'depression', 'anxiety and', 'hormone problems'];
    const chips = [['Nerves', 'send the signal', 'nerves send'], ['Hormones', 'set the stage', 'hormones set'], ['Arteries', 'widen, blood flows in', 'arteries in the penis']];
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, null, "What's actually", 'happening')}
      {svgBox(<g>
        <rect x='920' y='180' width='900' height='130' rx='65' fill='rgba(212,167,252,0.12)' stroke='rgba(212,167,252,0.6)' strokeWidth='6' />
        <ellipse cx='1250' cy='188' rx={150 * dmg} ry={46 * dmg} fill='#E8C468' />
        <ellipse cx='1530' cy='302' rx={150 * dmg} ry={46 * dmg} fill='#E8C468' />
        {Array.from({ length: 14 }).map((_, j) => <circle key={j} cx={940 + ((j * 64 + rel(k) * sp) % 860)} cy={245 + Math.sin(j * 2.3 + t * 3) * amp} r='9' fill='#FF7A7A' />)}
      </g>)}
      {chips.map((c, i) => Pop(P(k, c[2]), { left: 920 + i * 305, top: 350, width: 280 }, <div key={i} style={CardS({ padding: '16px 22px' })}><div style={TX(38, yellow)}>{c[0]}</div><div style={TX(28, 'rgba(247,243,252,0.8)', 400)}>{c[1]}</div></div>))}
      {Pop(P(k, 'the nhs lists'), { left: 920, top: 510, width: 900 }, <div style={CardS({})}>
        <div style={{ ...TX(34, lilac), marginBottom: 12 }}>Common underlying causes (NHS)</div>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>{causes.map((c, i) => { const k2 = P(k, cph[i]); return <div key={i} style={{ width: '50%', display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: 0.25 + 0.75 * k2 }}><Check on={k2 > 0.6} /><div style={TX(34)}>{c}</div></div>; })}</div>
      </div>)}
      {Pop(P(k, 'symptom, not a disease'), { left: 110, top: 430 }, <div style={TX(56)}>A symptom,<br /><span style={{ color: yellow }}>not a disease</span></div>)}
      {Pop(P(k, 'occasional off night'), { left: 110, top: 640 }, <div style={{ ...TX(36, ground), background: yellow, borderRadius: 40, padding: '10px 28px', display: 'inline-block' }}>An occasional off night is normal</div>)}
      {Pop(P(k, "what we're talking about"), { left: 110, top: 740, width: 760 }, <div style={TX(40)}>The pattern that keeps coming back is what matters</div>)}
    </div>);
  };

  // medicines + shared root
  const meds = (k) => {
    const items = [['Blood pressure', 'blood pressure'], ['Depression', 'depression'], ['Anxiety', 'anxiety']];
    const art = (cx, cy, r, pl) => (<g><circle cx={cx} cy={cy} r={r} fill='rgba(212,167,252,0.18)' stroke={lilac} strokeWidth='12' /><circle cx={cx} cy={cy} r={r * 0.74} fill={'rgba(232,196,104,' + pl + ')'} /><circle cx={cx} cy={cy} r={Math.max(4, r * 0.74 * (1 - 0.7 * pl))} fill='#FF7A7A' /></g>);
    const av = P(k, "here's why this step matters");
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 1', 'Medicines &', 'the heart')}
      {Pop(P(k, 'some common medicines'), { left: 1000, top: 170, width: 800 }, <div style={CardS({})}>
        <div style={{ ...TX(34, lilac), marginBottom: 6 }}>Medicines that can contribute</div>
        {items.map((it, i) => { const q = P(k, it[1]); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, opacity: 0.25 + 0.75 * q }}><Check on={q > 0.6} /><div style={TX(38)}>{it[0]}</div></div>; })}
        <div style={{ ...TX(32, yellow), marginTop: 20, opacity: P(k, 'may be able') }}>A doctor may be able to switch them</div>
      </div>)}
      {Pop(P(k, 'share a root'), { left: 110, top: 470, width: 800 }, <div style={TX(58, lilac)}>Shared root:<br /><span style={{ color: ink }}>damaged blood vessels</span></div>)}
      <div style={{ position: 'absolute', inset: 0, opacity: av }}>{svgBox(<g>{art(1250, 720, 110, 0.5 * P(k, 'before bigger'))}{art(1620, 720, 52, P(k, 'are small'))}
        <text x='1250' y='880' textAnchor='middle' fontFamily={F} fontSize='30' fill='rgba(247,243,252,0.75)'>Larger arteries</text>
        <text x='1620' y='880' textAnchor='middle' fontFamily={F} fontSize='30' fill='rgba(247,243,252,0.75)'>Small penile arteries</text></g>)}</div>
    </div>);
  };

  // heart risk
  const risk = (k) => {
    const g1 = P(k, 'meta-analysis'), g2 = P(k, 'forty-four percent');
    const pills = [['statistical link', 'A link across a population, not a prediction for one man', 420], ['australian guidelines', 'Risk factors → screening', 560], ['angina', 'Angina → heart check before treatment', 650], ['for many men', 'Often the first look at heart health', 740]];
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 1', 'The heart', 'connection')}
      <div style={{ position: 'absolute', left: 1010, top: 160, ...TX(40, lilac), opacity: eo((rel(k) - 0.3) / 0.5) }}>Risk of cardiovascular events</div>
      {svgBox(<g>
        <rect x='1120' y={780 - 300 * g1} width='220' height={300 * g1} rx='14' fill='rgba(212,167,252,0.45)' />
        <rect x='1450' y={780 - 432 * g2} width='220' height={432 * g2} rx='14' fill={yellow} />
        <text x='1230' y='830' textAnchor='middle' fontFamily={F} fontWeight='500' fontSize='34' fill={ink}>Without ED</text>
        <text x='1560' y='830' textAnchor='middle' fontFamily={F} fontWeight='500' fontSize='34' fill={ink}>With ED</text>
        <text x='1230' y={780 - 300 * g1 - 18} textAnchor='middle' fontFamily={F} fontSize='30' fill='rgba(247,243,252,0.75)' opacity={g1}>Baseline</text>
      </g>)}
      {Pop(g2, { left: 1450, top: 780 - 432 - 110, width: 220, textAlign: 'center' }, <div style={TX(76, yellow)}>+44%</div>)}
      <div style={{ position: 'absolute', left: 1010, top: 876, ...TX(28, 'rgba(247,243,252,0.65)', 400), opacity: g1 }}>Meta-analysis, 2013 · about 93,000 men</div>
      {pills.map((p, i) => Pop(P(k, p[0]), { left: 110, top: p[2], width: 820 }, <div key={i} style={CardS({ padding: '16px 26px', ...TX(36) })}>{p[1]}</div>))}
    </div>);
  };

  // lifestyle
  const life = (k) => {
    const items = [['Reach a healthy weight', 'lose weight'], ['Stop smoking', 'stop smoking'], ['Eat a healthy diet', 'healthy diet'], ['Move every day', 'every day'], ['Work on stress', 'work on stress'], ['Alcohol: 14 units a week at most', 'fourteen units']];
    const w = Math.sin(t * 5);
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 2', 'Lifestyle')}
      {items.map((it, i) => { const q = P(k, it[1]); return Pop(q, { left: 110, top: 330 + i * 85, width: 840 }, <div key={i} style={CardS({ padding: '12px 26px', display: 'flex', alignItems: 'center', gap: 20 })}><Check on={q > 0.6} /><div style={TX(38)}>{it[0]}</div></div>); })}
      {Pop(P(k, 'cycling'), { left: 1020, top: 170, width: 780 }, <div style={CardS({ padding: '16px 26px', ...TX(34) })}>Cycling over 3 hours a week? <span style={{ color: yellow }}>Consider a break.</span></div>)}
      {Pop(P(k, 'not instead of treatment'), { left: 1020, top: 330, width: 780 }, <div style={TX(60, yellow)}>Lifestyle <span style={{ color: ink }}>+</span> treatment</div>)}
      {svgBox(<g transform={'translate(0,' + (-Math.abs(w) * 6) + ')'}><Person x={1560} y={895} s={1.55} t={t} phase={0.7} shirt='#4F7DA8' mood='smile' arms={{ l: [-115, -50, -95 + 14 * w, 10], r: [115, -50, 95 - 14 * w, 10] }} {...SAM} /></g>)}
    </div>);
  };

  // mind loop + therapy
  const mind = (k) => {
    const cx = 1350, cy = 560, R = 260;
    const th = -Math.PI / 2 + t * 1.4;
    const lp = P(k, 'feeds itself');
    const nodes = [[1350, 300, 'Erectile dysfunction', 'creates anxiety'], [1575, 690, 'Anxiety', 'makes erections harder'], [1125, 690, 'Harder erections', 'feeds itself']];
    const th2 = [['Performance anxiety', 'performance anxiety'], ['Stress and strain', 'stress and strain'], ['Relationship worries', 'in a relationship']];
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 3', 'The mind')}
      {svgBox(<g>
        <circle cx={cx} cy={cy} r={R} fill='none' stroke={lilac} strokeWidth='6' strokeDasharray='16 14' opacity={0.15 + 0.6 * lp} />
        <circle cx={cx + R * Math.cos(th)} cy={cy + R * Math.sin(th)} r='14' fill={yellow} opacity={lp} />
      </g>)}
      {nodes.map((n, i) => { const q = i === 0 ? eo((rel(k) - 0.3) / 0.5) : P(k, n[3]); return <div key={i} style={{ position: 'absolute', left: n[0] - 210, top: n[1] - 45, width: 420, height: 90, borderRadius: 45, background: i === 0 ? 'rgba(255,210,63,0.2)' : 'rgba(212,167,252,0.2)', border: '3px solid ' + (i === 0 ? yellow : lilac), display: 'flex', alignItems: 'center', justifyContent: 'center', ...TX(38), opacity: q, transform: 'scale(' + (0.8 + 0.2 * q) + ')' }}>{n[2]}</div>; })}
      {Pop(P(k, 'talking therapy'), { left: 110, top: 430, width: 740 }, <div style={CardS({})}>
        <div style={{ ...TX(36, lilac), marginBottom: 6 }}>Talking therapy</div>
        <div style={TX(30, 'rgba(247,243,252,0.75)', 400)}>With a counsellor or sex therapist</div>
        {th2.map((x, i) => { const q = P(k, x[1]); return <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, opacity: 0.25 + 0.75 * q }}><Check on={q > 0.6} /><div style={TX(36)}>{x[0]}</div></div>; })}
      </div>)}
      {Pop(P(k, 'waiting lists'), { left: 110, top: 790, width: 740 }, <div style={{ ...TX(32, yellow) }}>Waiting lists can be long. Private therapists are an option.</div>)}
    </div>);
  };

  // pills
  const pills = (k) => {
    const names = ['sildenafil', 'tadalafil', 'vardenafil', 'avanafil'];
    const cards = [['How it works', "Helps blood vessels respond when you're aroused. It doesn't create desire.", "don't create desire"], ['In the UK', 'Sildenafil: from a pharmacy. The others: on prescription.', 'in the uk'], ['How well it works', 'A first-line option (Australian guidelines). An NHS pathway: medication treats at least 2 in 3 men.', 'two thirds']];
    const cap = (x, y) => <g transform={'translate(' + x + ',' + y + ')'}><path d='M26 2 H65 V50 H26 A24 24 0 0 1 26 2 Z' fill={lilac} /><path d='M65 2 H104 A24 24 0 0 1 104 50 H65 Z' fill={ink} /></g>;
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 4', 'Pills', 'PDE5 inhibitors', 80)}
      {names.map((n, i) => { const q = P(k, n); return Pop(q, { left: 110 + i * 440, top: 390, width: 400 }, <div key={i} style={CardS({ padding: '18px 26px' })}><svg width='130' height='54'>{cap(0, 0)}</svg><div style={{ ...TX(46, yellow), marginTop: 6 }}>{n}</div></div>); })}
      {cards.map((c, i) => Pop(P(k, c[2]), { left: 110 + i * 570, top: 590, width: 540 }, <div key={i} style={CardS({ padding: '22px 28px' })}><div style={{ ...TX(34, lilac), marginBottom: 8 }}>{c[0]}</div><div style={TX(31, ink, 400)}>{c[1]}</div></div>))}
      {Pop(P(k, 'timing around food'), { left: 110, top: 868 }, <div style={{ ...TX(32, ground), background: yellow, borderRadius: 40, padding: '8px 26px', display: 'inline-block' }}>Food and alcohol timing matters. If one doesn't suit, another may be tried.</div>)}
    </div>);
  };

  // warnings
  const warn = (k) => {
    const a = P(k, 'first, they'), b2 = P(k, 'second, the nhs'), ok = P(k, 'check the pharmacy');
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 4', 'Two', 'warnings')}
      {Pop(a, { left: 110, top: 420, width: 1020 }, <div style={CardS({ border: '4px solid #FF7A7A', display: 'flex', alignItems: 'center', gap: 28 })}>
        <svg width='90' height='84' viewBox='0 0 100 92' style={{ flex: 'none' }}><path d='M50 88 C10 56 2 36 14 18 C26 4 44 10 50 26 C56 10 74 4 86 18 C98 36 90 56 50 88 Z' fill='#FF7A7A' /></svg>
        <div><div style={TX(46, '#FF7A7A')}>Not safe with nitrates</div><div style={TX(32, ink, 400)}>Nitrate medicines are often prescribed for chest pain. That's why the doctor visit comes first.</div></div></div>)}
      {Pop(b2, { left: 110, top: 650, width: 1020 }, <div style={CardS({ border: '4px solid ' + yellow })}>
        <div style={TX(46, yellow)}>Fake pills online</div>
        <div style={TX(32, ink, 400)}>Many sites sell unregulated pills with unknown ingredients.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: ok }}><Check on={ok > 0.6} /><div style={TX(32)}>Use a registered pharmacy (GPhC in the UK, or your country's equivalent)</div></div></div>)}
      {svgBox(<Person x={1560} y={935} s={1.6} t={t} phase={2} shirt='#6a3591' coat='#F4F1F7' mood={ok > 0.5 ? 'smile' : 'flat'} look={-1} arms={{ l: [-130, -60, -75, -10], r: [135, -100, 112, -215 + 6 * Math.sin(t * 3)] }} {...DOC} />)}
    </div>);
  };

  // vacuum / injection / 4-hour alert
  const devices = (k) => {
    const vac = P(k, 'vacuum device'), inj = P(k, 'injection therapy'), al = P(k, 'prolonged erection'), ck = P(k, 'four hours');
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 5', 'Devices &', 'injections', 80)}
      {Pop(vac, { left: 110, top: 370, width: 830 }, <div style={CardS({})}>
        <svg width='180' height='80' viewBox='0 0 180 80'><rect x='10' y='20' width='110' height='44' rx='10' fill='rgba(212,167,252,0.25)' stroke={lilac} strokeWidth='5' /><rect x='120' y='28' width='40' height='28' rx='6' fill={lilac} /><path d='M10 42 H-0' stroke={lilac} strokeWidth='5' /><rect x='60' y='6' width='8' height='16' fill={lilac} /><rect x='40' y='0' width='48' height='8' rx='4' fill={lilac} /></svg>
        <div style={TX(44, yellow)}>Vacuum device</div>
        <div style={TX(30, ink, 400)}>A pump draws blood in; a band holds it. Works for most men (NHS). Use for limited periods to protect the skin.</div></div>)}
      {Pop(inj, { left: 980, top: 370, width: 830 }, <div style={CardS({})}>
        <svg width='200' height='80' viewBox='0 0 200 80'><rect x='50' y='24' width='100' height='34' rx='6' fill='rgba(212,167,252,0.25)' stroke={lilac} strokeWidth='5' /><path d='M50 41 H20 M20 26 V56' stroke={lilac} strokeWidth='6' strokeLinecap='round' /><path d='M150 41 H190' stroke={lilac} strokeWidth='4' strokeLinecap='round' /></svg>
        <div style={TX(44, yellow)}>Injection therapy</div>
        <div style={TX(30, ink, 400)}>Taught and supervised by a specialist. An effective second-line choice (Australian guidelines), with one key risk.</div></div>)}
      {Pop(al, { left: 110, top: 700, width: 1700 }, <div style={CardS({ border: '4px solid #FF7A7A', background: 'rgba(80,30,40,0.9)', display: 'flex', alignItems: 'center', gap: 36 })}>
        <svg width='120' height='120' viewBox='-60 -60 120 120'><circle r='52' fill='#EFE8F6' stroke='#FF7A7A' strokeWidth='8' /><line x1='0' y1='0' x2={34 * Math.sin(ck * Math.PI * 2)} y2={-34 * Math.cos(ck * Math.PI * 2)} stroke='#E04848' strokeWidth='7' strokeLinecap='round' /><circle r='5' fill='#2A1D33' /></svg>
        <div><div style={TX(48, '#FF7A7A')}>Erection lasting over 4 hours = emergency</div><div style={TX(40, yellow)}>Get urgent medical help</div></div></div>)}
    </div>);
  };

  // implant
  const implant = (k) => {
    const chips = [['mayo clinic', 'Typically recommended after other treatments have failed (Mayo Clinic)', 420], ['inflatable', 'Inflatable versions are generally preferred (Australian guidelines)', 570], ['irreversible', 'Irreversible: careful patient selection, thorough counselling, infection prevention', 720]];
    const rare = P(k, "rarely where anyone starts");
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, 'Step 6', 'Surgical', 'implant')}
      {chips.map((c, i) => Pop(P(k, c[0]), { left: 110, top: c[2], width: 900 }, <div key={i} style={CardS({ padding: '18px 28px', ...TX(34) })}>{c[1]}</div>))}
      {svgBox(<g>{[0, 1, 2, 3, 4, 5].map((i) => { const h = 60 + i * 52, last = i === 5; return <rect key={i} x={1060 + i * 120} y={480 - h} width='100' height={h} rx='12' fill={last ? 'rgba(255,210,63,' + (0.25 + 0.5 * rare) + ')' : 'rgba(212,167,252,0.2)'} stroke={last ? yellow : 'rgba(212,167,252,0.5)'} strokeWidth='4' />; })}
        <Person x={1650} y={940} s={1.3} t={t} phase={1.5} shirt='#6a3591' coat='#F4F1F7' mood='smile' look={-1} arms={{ l: [-130, -60, -70, -10], r: [135, -60, 100, -10] }} {...DOC} /></g>)}
      {Pop(rare, { left: 1060, top: 500, width: 700 }, <div style={TX(34, yellow)}>Rarely where anyone starts</div>)}
    </div>);
  };

  // map not queue
  const nodesM = [[1030, 260, 'Check-up'], [1280, 210, 'Lifestyle'], [1520, 310, 'Mind'], [1190, 460, 'Pills'], [1610, 520, 'Devices'], [1400, 630, 'Implant']];
  const edgesM = [[0, 1], [1, 2], [0, 3], [1, 3], [2, 3], [3, 4], [2, 4], [3, 5], [4, 5], [0, 5]];
  const mapS = (k) => {
    const em = P(k, 'a map, not a queue');
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, null, 'A map,', 'not a queue')}
      {svgBox(<g>
        {edgesM.map((e, i) => <line key={i} x1={nodesM[e[0]][0]} y1={nodesM[e[0]][1]} x2={nodesM[e[1]][0]} y2={nodesM[e[1]][1]} stroke={lilac} strokeWidth='5' opacity={0.5 * em} />)}
        {nodesM.map((n, i) => { const q = eo((rel(k) - 0.3 - i * 0.3) / 0.5); return <g key={i} opacity={q}><circle cx={n[0]} cy={n[1]} r='46' fill='#2A2133' stroke={lilac} strokeWidth='6' /><text x={n[0]} y={n[1] + 16} textAnchor='middle' fontFamily={F} fontWeight='500' fontSize='46' fill={yellow}>{i + 1}</text><text x={n[0]} y={n[1] + 90} textAnchor='middle' fontFamily={F} fontSize='28' fill={ink}>{n[2]}</text></g>; })}
        <Person x={300} y={900} s={0.95} t={t} phase={0.4} shirt='#4F7DA8' mood='smile' look={1} arms={{ l: [-120, -40, -100, 20], r: [120, -50, 150, -110 + 8 * Math.sin(t * 2)] }} {...SAM} />
        <Person x={640} y={900} s={0.95} t={t} phase={2.2} shirt='#6a3591' coat='#F4F1F7' mood='smile' look={-1} arms={{ l: [-130, -60, -70, -10], r: [135, -60, 100, -10] }} {...DOC} />
      </g>)}
      {Pop(P(k, 'american urological association'), { left: 110, top: 400, width: 800 }, <div style={TX(44)}>Any suitable treatment can be a <span style={{ color: yellow, whiteSpace: 'nowrap' }}>first-line option</span></div>)}
      {Pop(P(k, 'together with your doctor'), { left: 110, top: 530 }, <div style={{ ...TX(36, ground), background: yellow, borderRadius: 40, padding: '10px 28px', display: 'inline-block' }}>Chosen together with your doctor</div>)}
    </div>);
  };

  // not proven
  const unproven = (k) => {
    const cards = [['Shockwave therapy', "Low-intensity. Promising in mild to moderate cases, but protocols aren't standardised and long-term effects are unknown. Trials only (Australian guidelines).", 'low-intensity shockwave', 'clinical trials', 'NOT PROVEN'], ['PRP & regenerative injections', 'Largely experimental. AUA, SMSNA and EAU recommend against use outside research. A meta-analysis of 7 randomised trials found no clear advantage over placebo.', 'platelet-rich plasma', 'no clear advantage', 'NOT PROVEN'], ['Supplements & testosterone boosters', 'A story of their own, covered in separate videos.', 'supplements and testosterone', 'separate videos', 'OWN VIDEO']];
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}{Hdr(k, null, 'Advertised,', 'not proven')}
      {cards.map((c, i) => { const q = P(k, c[2]), s = P(k, c[3]); return Pop(q, { left: 110 + i * 570, top: 400, width: 540 }, <div key={i} style={CardS({ minHeight: 400, position: 'relative' })}>
        <div style={{ ...TX(38, yellow), marginBottom: 12 }}>{c[0]}</div>
        <div style={TX(31, ink, 400)}>{c[1]}</div>
        <div style={{ position: 'absolute', right: 20, bottom: 24, opacity: s, transform: 'rotate(-8deg) scale(' + (2 - s) + ')', border: '5px solid ' + (i === 2 ? lilac : '#FF7A7A'), color: i === 2 ? lilac : '#FF7A7A', borderRadius: 12, padding: '4px 18px', ...TX(38, i === 2 ? lilac : '#FF7A7A', 700) }}>{c[4]}</div>
      </div>); })}
    </div>);
  };

  // close
  const closeS = (k) => {
    const e = P(k, 'if this helped'), steps = [['Book an appointment: treat it as a health check', 'book an appointment', 430], ['Ask about blood pressure, cholesterol, blood sugar, medicines', 'ask about your blood pressure', 560], ['Work through the steps with your doctor, one at a time', 'work through the steps', 690]];
    return (<div style={{ position: 'absolute', inset: 0 }}>
      {BG()}
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - e }}>
        {Hdr(k, null, 'Back to the', '2 a.m. search', 84)}
        {steps.map((s, i) => { const q = P(k, s[1]); return Pop(q, { left: 110, top: s[2], width: 1000 }, <div key={i} style={CardS({ padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 22 })}><div style={{ ...TX(44, yellow), width: 50 }}>{i + 1}</div><div style={TX(34)}>{s[0]}</div></div>); })}
        {svgBox(<Person x={1560} y={935} s={1.7} t={t} phase={0.9} shirt='#4F7DA8' mood='smile' arms={{ l: [-120, -40, -100, 20], r: [125, -60, 100, -150 + 10 * Math.sin(t * 3)] }} {...SAM} />)}
      </div>
      <div style={{ position: 'absolute', inset: 0, opacity: e, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22, transform: 'scale(' + (0.96 + 0.04 * e) + ')' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, ...TX(170) }}><div style={{ width: 54, height: 54, borderRadius: 27, background: lilac }} />Diik</div>
        <div style={TX(64, yellow)}>diik.app</div>
        <div style={TX(44, ink, 400)}>A private, evidence-led guide for men</div>
        <div style={{ ...TX(32, 'rgba(247,243,252,0.65)', 400), marginTop: 40 }}>General information, not medical advice.</div>
      </div>
    </div>);
  };

  // captions: sentence timing proportional within each clip
  let cap = '';
  for (let i = 0; i < caps.length; i++) { const ss = caps[i]; const tot = ss.reduce((a, x) => a + W(x), 0); let acc = 0; ss.forEach((sn) => { const st = at[i] + acc / tot * dur[i] - 0.05; acc += W(sn); const en = at[i] + acc / tot * dur[i] + 0.1; if (t >= st && t < en) cap = sn; }); }

  const order = C.scenes || ['hook1', 'hook2', 'hook3', 'checkup'];
  const reg = { hook1: () => s1, hook2: () => s2, hook3: () => s3, checkup, mech, meds, risk, life, mind, pills, warn, devices, implant, map: mapS, unproven, close: closeS };
  return (
    <div style={{ width, height, position: 'relative', overflow: 'hidden', fontFamily: F, background: ground }}>
      {order.map((nm, i) => sc(i) > 0.001 ? <React.Fragment key={i}>{Scene(i, reg[nm](i))}</React.Fragment> : null)}
      {!C.noChrome ? <div style={{ position: 'absolute', right: 70, top: 56, display: 'flex', alignItems: 'center', gap: 14, fontSize: 44, fontWeight: 500, color: ink }}><div style={{ width: 20, height: 20, borderRadius: 10, background: lilac }} />Diik</div> : null}
      {cap && !C.noChrome ? <div style={{ position: 'absolute', left: 0, width, bottom: 46, textAlign: 'center' }}><span style={{ display: 'inline-block', maxWidth: 1600, background: 'rgba(14,10,24,0.72)', color: ink, fontFamily: F, fontWeight: 500, fontSize: 40, lineHeight: 1.25, padding: '14px 34px', borderRadius: 18 }}>{cap}</span></div> : null}
    </div>
  );
}
