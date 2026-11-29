import { Person, SAM, DOC } from './Long.jsx';
const lilac = '#D4A7FC', yellow = '#FFD23F', ink = '#F7F3FC', ground = '#1D1523', purple = '#6a3591';
const F = 'Inter, sans-serif';
const Pill = ({ x, y, r = 0, s = 1 }) => (<g transform={'translate(' + x + ',' + y + ') rotate(' + r + ') scale(' + s + ')'}>
  <rect x='-110' y='-44' width='220' height='88' rx='44' fill='#F4F1F7' /><path d='M0 -44 L0 44 L66 44 A44 44 0 0 0 66 -44 Z' fill='#7D45A8' transform='translate(44,0)' /><rect x='-110' y='-44' width='220' height='88' rx='44' fill='none' stroke='#fff' strokeWidth='3' opacity='0.4' />
  <path d='M-150 -90 L150 90 M150 -90 L-150 90' stroke='#FF4D4D' strokeWidth='22' strokeLinecap='round' /></g>);
const Base = ({ children }) => (<div style={{ width: 1280, height: 720, position: 'relative', overflow: 'hidden', fontFamily: F, background: 'radial-gradient(circle at 900px 380px, #7B3FA6 0%, #3A1F52 45%, #1D1523 100%)' }}>{children}<div style={{ position: 'absolute', right: 34, bottom: 26, display: 'flex', alignItems: 'center', gap: 10, fontSize: 34, fontWeight: 500, color: ink }}><div style={{ width: 16, height: 16, borderRadius: 8, background: lilac }} />Diik</div></div>);
const Txt = ({ x, y, size, color, w = 800, children, ls = -2 }) => (<div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 0.95, color, letterSpacing: ls, textTransform: 'uppercase', whiteSpace: 'nowrap', textShadow: '0 6px 0 rgba(0,0,0,0.35)' }}>{children}</div>);
const Base2 = ({ children }) => (<div style={{ width: 1280, height: 720, position: 'relative', overflow: 'hidden', fontFamily: F, background: 'radial-gradient(circle at 940px 400px, #C04DFF 0%, #6A22A8 38%, #25123A 100%)', filter: 'saturate(1.25) contrast(1.08)' }}>{children}<div style={{ position: 'absolute', right: 34, bottom: 26, display: 'flex', alignItems: 'center', gap: 10, fontSize: 34, fontWeight: 500, color: ink }}><div style={{ width: 16, height: 16, borderRadius: 8, background: lilac }} />Diik</div></div>);
const Out = () => (<defs><filter id='o' x='-20%' y='-20%' width='140%' height='140%'><feMorphology in='SourceAlpha' operator='dilate' radius='7' result='d' /><feFlood floodColor='#ffffff' result='f' /><feComposite in='f' in2='d' operator='in' result='w' /><feMerge><feMergeNode in='w' /><feMergeNode in='SourceGraphic' /></feMerge></filter></defs>);
const Big = ({ x, y, size, color, w = 900, rot = 0, children }) => (<div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: F, fontWeight: 900, fontSize: size, lineHeight: 0.92, color, letterSpacing: -3, textTransform: 'uppercase', whiteSpace: 'nowrap', WebkitTextStroke: '12px #1D1523', paintOrder: 'stroke fill', transform: 'rotate(' + rot + 'deg)', transformOrigin: 'left top', textShadow: '0 10px 0 rgba(0,0,0,0.45)' }}>{children}</div>);
export default function Thumb({ v }) {
  if (v === 'A3') return (<div style={{ width: 1280, height: 720, position: 'relative', overflow: 'hidden', fontFamily: F, background: 'radial-gradient(circle at 940px 420px, #E070FF 0%, #8A2BD0 32%, #2A1048 100%)', filter: 'saturate(1.3) contrast(1.1)' }}>
    <div style={{ position: 'absolute', inset: 0, background: 'repeating-conic-gradient(from 0deg at 940px 420px, rgba(255,255,255,0.13) 0deg 7deg, rgba(255,255,255,0) 7deg 14deg)' }} />
    <div style={{ position: 'absolute', left: 52, top: 44, background: '#FF2D2D', color: '#fff', fontFamily: F, fontWeight: 900, fontSize: 46, padding: '10px 28px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 1, transform: 'rotate(-2deg)', boxShadow: '0 8px 0 rgba(0,0,0,0.4)' }}>Erectile dysfunction</div>
    <Big x={44} y={130} size={262} color={yellow} rot={-2}>Step 1</Big>
    <Big x={50} y={415} size={104} color='#fff' rot={-2}>isn't a pill</Big>
    <svg width='1280' height='720' viewBox='0 0 1280 720' style={{ position: 'absolute', left: 0, top: 0 }}>
      <Out />
      <g filter='url(#o)'><Person x={1075} y={960} s={2.25} t={0.4} phase={1} shirt='#3D74B8' mood='shock' arms={{ l: [-150, -60, -120, -190], r: [150, -60, 120, -190] }} {...SAM} /></g>
      <g transform='translate(1085,160) rotate(-12)'><circle r='120' fill='rgba(255,45,45,0.35)' /><g filter='url(#o)'><rect x='-110' y='-44' width='220' height='88' rx='44' fill='#F4F1F7' /><path d='M0 -44 L0 44 L66 44 A44 44 0 0 0 66 -44 Z' fill='#7D45A8' transform='translate(44,0)' /></g><path d='M-130 -100 L130 100 M130 -100 L-130 100' stroke='#FF2D2D' strokeWidth='30' strokeLinecap='round' /></g>
    </svg>
    <div style={{ position: 'absolute', left: 52, top: 590, background: yellow, color: ground, fontFamily: F, fontWeight: 900, fontSize: 44, padding: '12px 28px', borderRadius: 14, textTransform: 'uppercase', transform: 'rotate(-2deg)', boxShadow: '0 8px 0 rgba(0,0,0,0.4)' }}>Every treatment, in order</div>
    <div style={{ position: 'absolute', right: 34, bottom: 22, display: 'flex', alignItems: 'center', gap: 10, fontSize: 32, fontWeight: 700, color: '#fff' }}><div style={{ width: 16, height: 16, borderRadius: 8, background: lilac }} />Diik</div>
  </div>);
  if (v === 'A2') return (<Base2>
    <div style={{ position: 'absolute', left: 60, top: 56, background: '#FF3B3B', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 44, padding: '10px 26px', borderRadius: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Erectile dysfunction</div>
    <Txt x={56} y={150} size={250} color={yellow} w={800}>Step 1</Txt>
    <Txt x={60} y={405} size={112} color='#fff' w={800}>isn't a pill</Txt>
    <svg width='1280' height='720' viewBox='0 0 1280 720' style={{ position: 'absolute', left: 0, top: 0 }}>
      <Person x={1085} y={905} s={2.05} t={0.4} phase={1} shirt='#4F7DA8' mood='other' arms={{ l: [-140, -40, -110, -120], r: [140, -40, 110, -120] }} {...SAM} />
      <Pill x={1100} y={150} r={-14} s={0.85} />
      
    </svg>
    <div style={{ position: 'absolute', left: 60, top: 570, background: yellow, color: ground, fontFamily: F, fontWeight: 800, fontSize: 42, padding: '12px 28px', borderRadius: 14, textTransform: 'uppercase' }}>Every treatment explained</div>
  </Base2>);
  if (v === 'A') return (<Base>
    <Txt x={60} y={70} size={44} color={lilac} ls={2}>Erectile dysfunction</Txt>
    <Txt x={56} y={135} size={235} color={yellow} w={800}>Step 1</Txt>
    <Txt x={60} y={385} size={108} color={ink} w={800}>isn't a pill</Txt>
    <div style={{ position: 'absolute', left: 60, top: 560, background: ink, color: ground, fontFamily: F, fontWeight: 800, fontSize: 40, padding: '12px 26px', borderRadius: 16, textTransform: 'uppercase' }}>Every treatment explained</div>
    <svg width='1280' height='720' viewBox='0 0 1280 720' style={{ position: 'absolute', left: 0, top: 0 }}>
      <Person x={1075} y={900} s={2.0} t={0.4} phase={1} shirt='#4F7DA8' mood='other' arms={{ l: [-140, -40, -110, -120], r: [140, -40, 110, -120] }} {...SAM} />
      <Pill x={1110} y={150} r={-14} s={0.8} />
    </svg>
  </Base>);
  if (v === 'B') return (<Base>
    <Txt x={60} y={70} size={44} color={lilac} ls={2}>Erectile dysfunction</Txt>
    <Txt x={56} y={130} size={200} color={yellow} w={900}>6 steps</Txt>
    <Txt x={60} y={345} size={120} color={ink} w={600}>in order</Txt>
    <svg width='1280' height='720' viewBox='0 0 1280 720' style={{ position: 'absolute', left: 0, top: 0 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={690 + i * 96} y={640 - (70 + i * 70)} width='86' height={70 + i * 70} rx='14' fill={i === 0 ? yellow : 'rgba(212,167,252,' + (0.35 + i * 0.1) + ')'} stroke={i === 0 ? '#fff' : 'rgba(255,255,255,0.35)'} strokeWidth='3' />)}
      {[1, 2, 3, 4, 5, 6].map((n, i) => <text key={n} x={733 + i * 96} y={640 - (70 + i * 70) + 56} textAnchor='middle' fontFamily={F} fontWeight='800' fontSize='46' fill={i === 0 ? ground : ink}>{n}</text>)}
      <Person x={560} y={705} s={0.68} t={0.4} phase={1} shirt='#4F7DA8' mood='smile' arms={{ l: [-120, -40, -100, 20], r: [120, -40, 100, 20] }} {...SAM} />
    </svg>
  </Base>);
  return (<Base>
    <Txt x={60} y={70} size={44} color={lilac} ls={2}>Erectile dysfunction</Txt>
    <Txt x={56} y={130} size={132} color={ink} w={620}>Doctors</Txt>
    <Txt x={56} y={250} size={132} color={ink} w={620}>check</Txt>
    <Txt x={52} y={385} size={200} color={yellow} w={640}>first</Txt>
    <svg width='1280' height='720' viewBox='0 0 1280 720' style={{ position: 'absolute', left: 0, top: 0 }}>
      <Person x={930} y={800} s={2.1} t={0.4} phase={2} shirt='#6a3591' coat='#F4F1F7' mood='smile' arms={{ l: [-140, -50, -100, -110], r: [140, -50, 100, -110] }} {...DOC} />
      <Person x={1185} y={870} s={1.5} t={0.4} phase={1} shirt='#4F7DA8' mood='smile' arms={{ l: [-140, -40, -100, 20], r: [140, -40, 100, 20] }} {...SAM} />
      <g transform='translate(1170,170)'><rect x='-88' y='-72' width='176' height='144' rx='26' fill={ink} /><path d='M0 46 C-50 14 -58 -12 -38 -30 C-22 -42 -6 -34 0 -18 C6 -34 22 -42 38 -30 C58 -12 50 14 0 46 Z' fill='#FF4D4D' /></g>
    </svg>
  </Base>);
}
