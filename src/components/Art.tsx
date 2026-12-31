import type { CertItem, JourneyItem } from '../data/portfolio';
import { portfolio } from '../data/portfolio';
import { HeroVideo } from './HeroVideo';

/* ------------------------------------------------------------------ */
/* Hero portrait — live cropped/keyed video or cut-out PNG fallback   */
/* ------------------------------------------------------------------ */
export function HeroPortrait() {
  if (portfolio.heroVideoUrl) {
    return (
      <HeroVideo
        src={portfolio.heroVideoUrl}
        poster={portfolio.heroPortraitUrl}
      />
    );
  }

  if (portfolio.heroPortraitUrl) {
    return (
      <div className="hero-portrait-wrap">
        <span className="hero-hair-glow" aria-hidden="true" />
        <img
          className="hero-portrait-base"
          src={portfolio.heroPortraitUrl}
          alt={`${portfolio.firstName} ${portfolio.lastName}`}
        />
        {portfolio.heroBlinkUrl && (
          <img
            className="hero-portrait-blink"
            src={portfolio.heroBlinkUrl}
            alt=""
            aria-hidden="true"
          />
        )}
      </div>
    );
  }

  return (
    <svg viewBox="0 0 480 660" role="img" aria-label={`Stylised portrait of ${portfolio.firstName} ${portfolio.lastName}`}>
      <defs>
        <linearGradient id="hp-suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#33191e" />
          <stop offset="0.45" stopColor="#180c0f" />
          <stop offset="1" stopColor="#070405" />
        </linearGradient>
        <linearGradient id="hp-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fcf5ef" />
          <stop offset="0.6" stopColor="#d7c7bf" />
          <stop offset="1" stopColor="#8e7c77" />
        </linearGradient>
        <linearGradient id="hp-skin" x1="0.12" y1="0.05" x2="0.92" y2="1">
          <stop offset="0" stopColor="#8a5743" />
          <stop offset="0.4" stopColor="#5c3629" />
          <stop offset="0.78" stopColor="#341d19" />
          <stop offset="1" stopColor="#1d0f10" />
        </linearGradient>
        <radialGradient id="hp-light" cx="0.28" cy="0.26" r="0.62">
          <stop offset="0" stopColor="#ffc3a4" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffb199" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hp-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9a9f" />
          <stop offset="0.6" stopColor="#ff2b38" />
          <stop offset="1" stopColor="#ff1f2d00" />
        </linearGradient>
        <linearGradient id="hp-hair" x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#32222a" />
          <stop offset="0.5" stopColor="#1a1115" />
          <stop offset="1" stopColor="#070506" />
        </linearGradient>
        <linearGradient id="hp-neck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1614" />
          <stop offset="1" stopColor="#4c2c23" />
        </linearGradient>
      </defs>

      {/* floating data motes */}
      <g fill="#ff5a64" opacity="0.6">
        <circle cx="64" cy="256" r="3" />
        <circle cx="410" cy="306" r="2.4" />
        <circle cx="108" cy="146" r="2" />
        <circle cx="378" cy="196" r="2.8" />
      </g>
      <g fill="#ffffff" opacity="0.26">
        <circle cx="96" cy="338" r="1.6" />
        <circle cx="398" cy="250" r="1.6" />
        <circle cx="332" cy="122" r="1.6" />
      </g>

      {/* shoulders / suit */}
      <path d="M2 660 C10 545 26 480 70 440 C104 412 132 402 152 396 L198 356 L282 356 L328 396 C348 402 376 412 410 440 C454 480 470 545 478 660 Z" fill="url(#hp-suit)" />
      <path d="M30 650 C44 560 84 450 150 414" fill="none" stroke="url(#hp-rim)" strokeWidth="3.4" strokeLinecap="round" opacity="0.85" />
      <path d="M62 446 C92 424 122 410 150 396" fill="none" stroke="#ff5a64" strokeWidth="1.3" strokeLinecap="round" opacity="0.35" />
      <path d="M366 406 C404 428 436 480 452 560" fill="none" stroke="#000000" strokeWidth="10" strokeLinecap="round" opacity="0.22" />

      {/* shirt */}
      <path d="M198 356 L240 472 L282 356 L304 390 L290 660 L190 660 L176 390 Z" fill="url(#hp-shirt)" />
      <path d="M240 472 L240 660" stroke="#00000026" strokeWidth="2" />
      <path d="M210 430 L203 660" stroke="#00000014" strokeWidth="4" />
      <path d="M272 430 L280 660" stroke="#00000018" strokeWidth="3" />

      {/* lapels + jacket front */}
      <path d="M152 396 L240 472 L202 660 L74 470 Z" fill="#1b0d11" />
      <path d="M328 396 L240 472 L278 660 L406 470 Z" fill="#13090b" />
      <path d="M152 396 L240 472 L202 660" fill="none" stroke="#ffffff26" strokeWidth="1.4" />
      <path d="M328 396 L240 472 L278 660" fill="none" stroke="#ffffff14" strokeWidth="1.2" />
      <circle cx="246" cy="546" r="4.2" fill="#0b0607" stroke="#ffffff2b" strokeWidth="1" />
      <circle cx="246" cy="604" r="4.2" fill="#0b0607" stroke="#ffffff20" strokeWidth="1" />

      {/* pocket square */}
      <path d="M372 436 L398 426 L403 444 L378 454 Z" fill="#ff1f2d" />
      <path d="M376 438 L394 431" stroke="#ff9aa0" strokeWidth="2" opacity="0.75" />

      {/* MK pin on the lapel */}
      <circle cx="190" cy="478" r="15" fill="#ff1f2d" />
      <circle cx="190" cy="478" r="15" fill="none" stroke="#ffd2d2" strokeWidth="1.5" opacity="0.55" />
      <text x="190" y="483" textAnchor="middle" fontSize="12" fontFamily="Anton, Impact, sans-serif" fill="#210305">
        MK
      </text>

      {/* neck */}
      <path d="M210 252 L270 252 L272 324 Q240 348 208 324 Z" fill="url(#hp-neck)" />
      <path d="M208 262 C218 300 262 300 272 262 L272 292 C258 314 222 314 208 292 Z" fill="#0d0606" opacity="0.55" />

      {/* collar */}
      <path d="M200 348 L240 398 L208 424 L172 380 Z" fill="#f6ece5" />
      <path d="M280 348 L240 398 L272 424 L308 380 Z" fill="#d4c4bc" />
      <path d="M208 424 L240 398 L272 424 L240 446 Z" fill="#000000" opacity="0.16" />

      {/* ears */}
      <ellipse cx="172" cy="206" rx="10" ry="17" fill="#3a1f19" />
      <ellipse cx="308" cy="206" rx="10" ry="17" fill="#231210" />
      <path d="M168 200 C171 204 171 210 169 214" fill="none" stroke="#ff8a8f" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />

      {/* head */}
      <ellipse cx="240" cy="196" rx="67" ry="84" fill="url(#hp-skin)" />
      <ellipse cx="240" cy="196" rx="67" ry="84" fill="url(#hp-light)" />

      {/* jaw + stubble shading */}
      <path d="M180 218 C188 264 212 290 240 290 C268 290 292 264 300 218 C294 268 270 300 240 300 C210 300 186 268 180 218 Z" fill="#150b0b" opacity="0.5" />
      <path d="M204 252 C212 272 226 282 240 282 C254 282 268 272 276 252 C268 278 256 290 240 290 C224 290 212 278 204 252 Z" fill="#1a0d0d" opacity="0.35" />

      {/* brows */}
      <path d="M200 180 Q214 173 230 178" fill="none" stroke="#1a0d0c" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M250 178 Q266 173 280 180" fill="none" stroke="#1a0d0c" strokeWidth="4.6" strokeLinecap="round" />

      {/* eyes */}
      <g>
        <path d="M205 193 Q216 186 228 193 Q216 199 205 193 Z" fill="#160b0a" />
        <path d="M252 193 Q264 186 275 193 Q264 199 252 193 Z" fill="#160b0a" />
        <circle cx="213" cy="191" r="1.5" fill="#ffd9c9" opacity="0.85" />
        <circle cx="260" cy="191" r="1.5" fill="#ffd9c9" opacity="0.85" />
      </g>

      {/* nose */}
      <path d="M242 196 C240 208 236 218 233 224 C236 229 245 229 249 224" fill="none" stroke="#22100e" strokeWidth="2.6" strokeLinecap="round" opacity="0.75" />
      <path d="M249 226 C252 223 254 218 253 213" fill="none" stroke="#ffbfa6" strokeWidth="1.6" strokeLinecap="round" opacity="0.3" />

      {/* gentle smile */}
      <path d="M222 242 Q240 252 258 242" fill="none" stroke="#24100f" strokeWidth="3" strokeLinecap="round" />
      <path d="M228 248 Q240 254 252 248" fill="none" stroke="#ffb3a1" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />

      {/* hair — textured quiff */}
      <path
        d="M170 206 C160 160 172 116 206 98 C226 82 266 82 288 96 C318 112 328 152 312 206 C306 178 294 158 268 150 C246 142 214 146 194 162 C184 172 176 188 170 206 Z"
        fill="url(#hp-hair)"
      />
      <path d="M198 104 C220 86 256 84 280 96 C262 94 232 96 208 112 Z" fill="#4a333c" opacity="0.55" />
      <path d="M182 142 C198 118 228 106 258 110" fill="none" stroke="#4a333c" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
      <path d="M200 154 C222 136 254 132 280 144" fill="none" stroke="#3a262d" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <path d="M306 168 C310 150 310 128 300 112" fill="none" stroke="#ff2b38" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />

      {/* red rim light along the left of the head */}
      <path d="M174 200 C164 148 188 108 228 94" fill="none" stroke="url(#hp-rim)" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
      <path d="M176 218 C178 244 190 266 206 280" fill="none" stroke="url(#hp-rim)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* About visual — a little "working late" terminal scene               */
/* ------------------------------------------------------------------ */
export function DeskArt() {
  if (portfolio.aboutPhotoUrl) {
    return <img src={portfolio.aboutPhotoUrl} alt={`${portfolio.firstName} at work`} />;
  }
  return (
    <div className="desk-art" role="img" aria-label="A code editor showing a Spring Boot endpoint and a passing React build, alongside CGPA and project counters">
      <div className="term">
        <div className="term-bar">
          <i />
          <i />
          <i />
          <span>academicsync · api</span>
        </div>
        <div className="term-code">
          <span className="c-k">@GetMapping</span>(<span className="c-s">"/api/attendance"</span>){'\n'}
          <span className="c-k">public</span> AttendanceReport <span className="c-f">report</span>() {'{'}{'\n'}
          {'  '}<span className="c-k">return</span> service.<span className="c-f">forSemester</span>(<span className="c-s">"S7"</span>);{'\n'}
          {'}'}{'\n'}
          <span className="c-c"># React 19 · Spring Boot · MySQL</span>{'\n'}
          npm run build <span className="cursor" />
        </div>
      </div>

      <div className="desk-row">
        <div className="desk-card">
          <small>SHIPPED BUILDS</small>
          <b>
            10<em>+</em>
          </b>
          <div className="bars" aria-hidden="true">
            <i style={{ height: '46%' }} />
            <i style={{ height: '68%' }} />
            <i style={{ height: '42%' }} />
            <i style={{ height: '84%' }} />
            <i style={{ height: '62%' }} />
            <i style={{ height: '96%' }} />
            <i style={{ height: '78%' }} />
          </div>
        </div>
        <div className="desk-card ok">
          <small>CGPA · B.E. CSE</small>
          <b>
            8.47<em>/10</em>
          </b>
          <small style={{ marginTop: '1.4cqw' }}>up to 7th semester</small>
          <small style={{ color: '#7ff0a4' }}>● Bannari Amman Institute of Technology</small>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Journey print artwork — designed placeholders until real photos      */
/* ------------------------------------------------------------------ */
export function PhotoArt({ variant }: { variant: JourneyItem['art'] }) {
  if (variant === 'campus') {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="College building at sunset">
        <defs>
          <linearGradient id="pa-campus-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffc27a" />
            <stop offset="0.5" stopColor="#e85d4a" />
            <stop offset="1" stopColor="#43101f" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#pa-campus-sky)" />
        <circle cx="312" cy="84" r="38" fill="#ffe7b8" opacity="0.92" />
        <path d="M0 206 Q90 168 190 192 T400 178 L400 300 L0 300 Z" fill="#2a1019" />
        <rect x="84" y="150" width="232" height="94" fill="#f0dcc6" />
        <rect x="84" y="150" width="232" height="10" fill="#b8322f" />
        <rect x="112" y="126" width="176" height="34" fill="#f7e8d6" />
        <path d="M104 126 L200 86 L296 126 Z" fill="#a9282c" />
        <circle cx="200" cy="140" r="11" fill="#fff6e6" stroke="#7a1c20" strokeWidth="3" />
        <path d="M200 140 L200 133 M200 140 L206 143" stroke="#7a1c20" strokeWidth="2" strokeLinecap="round" />
        {[120, 160, 200, 240, 280].map((x) => (
          <rect key={x} x={x - 6} y="168" width="12" height="76" fill="#dcc4ae" />
        ))}
        <rect x="102" y="174" width="24" height="22" fill="#5d7f9c" opacity="0.85" />
        <rect x="274" y="174" width="24" height="22" fill="#5d7f9c" opacity="0.85" />
        <rect x="102" y="206" width="24" height="22" fill="#5d7f9c" opacity="0.7" />
        <rect x="274" y="206" width="24" height="22" fill="#5d7f9c" opacity="0.7" />
        <path d="M186 244 L214 244 L214 200 Q200 186 186 200 Z" fill="#5a1a20" />
        <path d="M172 300 L188 244 L212 244 L228 300 Z" fill="#d9a77c" />
        <circle cx="64" cy="206" r="26" fill="#1f3d2f" />
        <rect x="60" y="220" width="8" height="28" fill="#2b1a14" />
        <circle cx="344" cy="212" r="22" fill="#1c362b" />
        <rect x="340" y="224" width="8" height="26" fill="#2b1a14" />
        <rect x="344" y="118" width="3" height="64" fill="#f3e3cf" />
        <path d="M347 120 L380 128 L347 138 Z" fill="#e33a3a" />
        <g fill="#43101f" opacity="0.6">
          <path d="M60 74 q7 -8 14 0 q7 -8 14 0" fill="none" stroke="#43101f" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M116 54 q6 -7 12 0 q6 -7 12 0" fill="none" stroke="#43101f" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (variant === 'conscientia') {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Second place podium at Conscientia 2023, IIST Thiruvananthapuram">
        <defs>
          <linearGradient id="pa-con-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1c1440" />
            <stop offset="0.55" stopColor="#4a1040" />
            <stop offset="1" stopColor="#16070d" />
          </linearGradient>
          <linearGradient id="pa-con-gold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe7a6" />
            <stop offset="1" stopColor="#e0a032" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#pa-con-bg)" />
        <circle cx="200" cy="130" r="120" fill="#ff3b47" opacity="0.18" />
        <circle cx="200" cy="130" r="92" fill="none" stroke="#ffd166" strokeWidth="2" strokeDasharray="3 9" opacity="0.5" />
        {/* stars / confetti */}
        {[
          [52, 70, '#ffd166', 24],
          [342, 86, '#7ed8ff', -28],
          [308, 50, '#ff8a96', 40],
          [92, 44, '#7ee0a6', -12],
          [30, 168, '#ff8a96', 14],
          [364, 160, '#ffd166', 58],
          [256, 66, '#7ee0a6', 64],
          [76, 118, '#7ed8ff', -42],
        ].map(([x, y, c, r], i) => (
          <rect key={i} x={x as number} y={y as number} width="9" height="4" rx="1" fill={c as string} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        {/* skyline */}
        <g fill="#120a24" opacity="0.85">
          <rect x="0" y="232" width="400" height="68" />
          <rect x="24" y="206" width="30" height="30" />
          <rect x="330" y="196" width="22" height="40" />
          <rect x="356" y="212" width="34" height="24" />
          <path d="M344 196 L341 168 L347 168 Z" />
        </g>
        {/* podium */}
        <rect x="140" y="196" width="120" height="78" rx="4" fill="#2a1230" stroke="#ffd16655" strokeWidth="1.5" />
        <rect x="140" y="196" width="120" height="7" fill="#ffd166" opacity="0.75" />
        <text x="200" y="258" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="46" fill="url(#pa-con-gold)">
          2ND
        </text>
        {/* trophy */}
        <g>
          <path d="M170 92 h60 v26 a30 30 0 0 1 -60 0 Z" fill="url(#pa-con-gold)" />
          <path d="M170 100 h-14 a14 14 0 0 0 14 16 M230 100 h14 a14 14 0 0 1 -14 16" fill="none" stroke="#ffd166" strokeWidth="5" />
          <rect x="191" y="146" width="18" height="20" fill="#d99a2b" />
          <rect x="174" y="164" width="52" height="11" rx="3" fill="#b87d19" />
          <path d="M200 104 l4 8 9 1.3 -6.5 6.3 1.5 8.9 -8 -4.2 -8 4.2 1.5 -8.9 -6.5 -6.3 9 -1.3 Z" fill="#fff3c4" />
        </g>
        {/* caption ribbon */}
        <g transform="translate(200 190)">
          <rect x="-120" y="-14" width="240" height="26" rx="13" fill="#1a0a16e6" stroke="#ffd16677" />
          <text x="0" y="4" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#ffe7a6" letterSpacing="1.5">
            CONSCIENTIA '23 · C-CUBED
          </text>
        </g>
        {/* "IIST" chip */}
        <g transform="translate(36 30)">
          <rect width="66" height="24" rx="8" fill="#ffffff14" stroke="#ffffff30" />
          <text x="33" y="16" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600" fill="#dcd2ff">
            IIST · 23
          </text>
        </g>
      </svg>
    );
  }

  if (variant === 'hackathon') {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Team of six celebrating at the Smart India Hackathon 2024 Grand Finale">
        <defs>
          <linearGradient id="pa-hack-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2b1038" />
            <stop offset="0.55" stopColor="#5b1130" />
            <stop offset="1" stopColor="#1a0710" />
          </linearGradient>
          <linearGradient id="pa-hack-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#pa-hack-bg)" />
        <path d="M80 0 L190 240 L10 240 Z" fill="url(#pa-hack-beam)" />
        <path d="M320 0 L390 240 L210 240 Z" fill="url(#pa-hack-beam)" />
        <circle cx="200" cy="86" r="62" fill="#ff3b47" opacity="0.28" />
        <text x="200" y="36" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="15" fill="#ffe1c2" letterSpacing="1.6">
          SMART INDIA HACKATHON
        </text>
        <text x="200" y="55" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="600" fill="#ffd166" letterSpacing="2">
          2024 · GRAND FINALE
        </text>
        <rect x="0" y="242" width="400" height="58" fill="#15070d" />
        <rect x="0" y="242" width="400" height="4" fill="#ff1f2d" opacity="0.6" />

        {/* four teammates */}
        {[
          { x: 78, c: '#ffb15a', h: '#3a2118' },
          { x: 146, c: '#6cc0ff', h: '#2c1a12' },
          { x: 216, c: '#f4e4d0', h: '#24130f' },
          { x: 284, c: '#7ee0a6', h: '#33201a' },
        ].map((p) => (
          <g key={p.x}>
            <path d={`M${p.x - 30} 246 C${p.x - 28} 200 ${p.x - 14} 188 ${p.x} 186 C${p.x + 14} 188 ${p.x + 28} 200 ${p.x + 30} 246 Z`} fill={p.c} />
            <circle cx={p.x} cy="164" r="19" fill="#7a4a3a" />
            <path d={`M${p.x - 19} 160 C${p.x - 20} 138 ${p.x + 20} 138 ${p.x + 19} 160 C${p.x + 10} 148 ${p.x - 10} 148 ${p.x - 19} 160 Z`} fill={p.h} />
          </g>
        ))}

        {/* trophy held up in the middle */}
        <g>
          <path d="M176 112 h48 v22 a24 24 0 0 1 -48 0 Z" fill="#ffd166" />
          <path d="M176 118 h-12 a12 12 0 0 0 12 14 M224 118 h12 a12 12 0 0 1 -12 14" fill="none" stroke="#ffd166" strokeWidth="4" />
          <rect x="194" y="156" width="12" height="18" fill="#d99a2b" />
          <rect x="180" y="174" width="40" height="9" rx="3" fill="#b87d19" />
          <path d="M200 90 l5 10 11 1.5 -8 7.6 2 10.9 -10 -5.3 -10 5.3 2 -10.9 -8 -7.6 11 -1.5 Z" fill="#fff1b8" opacity="0.9" transform="translate(0 -12)" />
        </g>

        {/* confetti */}
        {[
          [40, 70, '#ffd166', 20],
          [330, 96, '#6cc0ff', -30],
          [300, 46, '#ff7a9c', 40],
          [110, 54, '#7ee0a6', -15],
          [356, 170, '#ffd166', 55],
          [26, 150, '#ff7a9c', 10],
          [250, 74, '#7ee0a6', 70],
          [78, 110, '#6cc0ff', -45],
        ].map(([x, y, c, r], i) => (
          <rect key={i} x={x as number} y={y as number} width="9" height="4" rx="1" fill={c as string} transform={`rotate(${r} ${x} ${y})`} />
        ))}
      </svg>
    );
  }

  if (variant === 'shipped') {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A finished app shipping to real users, with a Mendix Rapid Developer badge">
        <defs>
          <linearGradient id="pa-ship-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0e1730" />
            <stop offset="0.6" stopColor="#28102a" />
            <stop offset="1" stopColor="#16070c" />
          </linearGradient>
          <linearGradient id="pa-ship-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ff4d5a" />
            <stop offset="1" stopColor="#7a0a1c" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#pa-ship-bg)" />
        <g fill="#ffffff" opacity="0.5">
          <circle cx="52" cy="52" r="2" />
          <circle cx="346" cy="44" r="1.6" />
          <circle cx="300" cy="96" r="1.4" />
          <circle cx="90" cy="120" r="1.4" />
          <circle cx="364" cy="160" r="2" />
          <circle cx="24" cy="196" r="1.6" />
        </g>

        {/* tilted phone */}
        <g transform="translate(200 160) rotate(-9) translate(-200 -160)">
          <rect x="146" y="42" width="108" height="216" rx="18" fill="#0a0709" stroke="#ffffff55" strokeWidth="2.5" />
          <rect x="153" y="49" width="94" height="202" rx="13" fill="url(#pa-ship-screen)" />
          <rect x="186" y="54" width="28" height="6" rx="3" fill="#0a0709" />
          <rect x="163" y="74" width="52" height="7" rx="3.5" fill="#ffffffd9" />
          <rect x="163" y="87" width="34" height="5" rx="2.5" fill="#ffffff8c" />
          <rect x="163" y="104" width="74" height="40" rx="8" fill="#ffffff26" />
          <text x="200" y="130" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="20" fill="#fff">
            MENDIX
          </text>
          <rect x="163" y="154" width="35" height="28" rx="6" fill="#ffffff1f" />
          <rect x="202" y="154" width="35" height="28" rx="6" fill="#ffffff1f" />
          {[194, 206, 218].map((y) => (
            <g key={y}>
              <circle cx="171" cy={y} r="5" fill="#ffffff2e" />
              <rect x="181" y={y - 3} width="42" height="6" rx="3" fill="#ffffffb8" />
            </g>
          ))}
          <rect x="172" y="230" width="56" height="12" rx="6" fill="#ffd166" />
        </g>

        {/* floating code chips */}
        <g transform="translate(28 128) rotate(-6)">
          <rect width="74" height="32" rx="9" fill="#141a33" stroke="#63c6ff66" />
          <text x="37" y="21" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" fill="#63c6ff" fontWeight="600">
            {'</>'}
          </text>
        </g>
        <g transform="translate(292 74) rotate(7)">
          <rect width="82" height="32" rx="9" fill="#1a1024" stroke="#b79bff66" />
          <text x="41" y="21" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#c9b5ff" fontWeight="600">
            npm run
          </text>
        </g>

        {/* rocket */}
        <g transform="translate(318 196) rotate(38)">
          <path d="M0 -34 C16 -22 18 2 10 24 L-10 24 C-18 2 -16 -22 0 -34 Z" fill="#fff5ec" />
          <path d="M0 -34 C7 -28 11 -20 13 -13 L-13 -13 C-11 -20 -7 -28 0 -34 Z" fill="#ff1f2d" />
          <circle cx="0" cy="2" r="7" fill="#2a1035" stroke="#ffd166" strokeWidth="2.5" />
          <path d="M-10 12 L-24 28 L-9 24 Z M10 12 L24 28 L9 24 Z" fill="#ff5a64" />
          <path d="M-6 26 Q0 48 6 26 Z" fill="#ffd166" />
        </g>

        {/* launch trail */}
        <path d="M112 262 Q180 218 290 232" fill="none" stroke="#ff5a64" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  // acadexa — assessment dashboard on a laptop
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The Acadexa assessment dashboard on a laptop">
      <defs>
        <linearGradient id="pa-ax-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0d1730" />
          <stop offset="0.6" stopColor="#1b1038" />
          <stop offset="1" stopColor="#16070c" />
        </linearGradient>
        <linearGradient id="pa-ax-scr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#17264a" />
          <stop offset="1" stopColor="#0c1224" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#pa-ax-bg)" />
      <circle cx="320" cy="60" r="90" fill="#7aa7ff" opacity="0.18" />
      <circle cx="70" cy="240" r="80" fill="#62e3a5" opacity="0.12" />
      {/* laptop */}
      <g>
        <rect x="62" y="52" width="276" height="178" rx="12" fill="#080b12" stroke="#ffffff45" strokeWidth="2.5" />
        <rect x="71" y="61" width="258" height="160" rx="6" fill="url(#pa-ax-scr)" />
        <rect x="84" y="74" width="10" height="10" rx="3" fill="#7aa7ff" />
        <text x="102" y="83" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="700" fill="#ffffff">
          Acadexa
        </text>
        <rect x="250" y="72" width="66" height="15" rx="7.5" fill="#62e3a522" stroke="#62e3a566" />
        <text x="283" y="83" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="600" fill="#62e3a5">
          ADMIN CONSOLE
        </text>
        {/* tiles */}
        {[
          { x: 84, k: 'QUESTION BANK', v: '1,248' },
          { x: 170, k: 'COURSES', v: '32' },
          { x: 256, k: 'ASSESSMENTS', v: '36' },
        ].map((t) => (
          <g key={t.k}>
            <rect x={t.x} y="100" width="60" height="44" rx="7" fill="#ffffff0f" stroke="#ffffff1c" />
            <text x={t.x + 8} y="114" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="#ffffff9c" letterSpacing="0.5">
              {t.k}
            </text>
            <text x={t.x + 8} y="134" fontFamily="Anton, Impact, sans-serif" fontSize="17" fill="#fff">
              {t.v}
            </text>
          </g>
        ))}
        {/* list */}
        <rect x="84" y="154" width="124" height="56" rx="7" fill="#ffffff0a" stroke="#ffffff16" />
        {[
          ['DBMS · Normalization', '#62e3a5', 'Published'],
          ['OS · Scheduling', '#ffd166', 'In review'],
        ].map(([label, col, pill], i) => (
          <g key={label} transform={`translate(0 ${i * 22})`}>
            <rect x="91" y="163" width="6" height="6" rx="2" fill={col} />
            <text x="102" y="169" fontFamily="Instrument Sans, sans-serif" fontSize="8.5" fontWeight="600" fill="#ffffffd9">
              {label}
            </text>
            <text x="200" y="169" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="600" fill={col}>
              {pill}
            </text>
          </g>
        ))}
        {/* chart */}
        <rect x="218" y="154" width="98" height="56" rx="7" fill="#ffffff0a" stroke="#ffffff16" />
        {[26, 40, 20, 46, 32, 50, 38].map((h, i) => (
          <rect key={i} x={228 + i * 11.5} y={202 - h} width="7" height={h} rx="2" fill={i === 5 ? '#7aa7ff' : '#7aa7ff66'} />
        ))}
        {/* base */}
        <path d="M40 230 h320 l14 16 h-348 Z" fill="#c8ccd6" />
        <rect x="168" y="234" width="64" height="5" rx="2.5" fill="#8d94a3" />
      </g>
      <text x="200" y="280" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600" fill="#b9c8ff" letterSpacing="2">
        REACT · PRISMA · POSTGRES
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Real certificate preview used in the journey card and lightbox       */
/* ------------------------------------------------------------------ */
export function CertArt({ cert, big = false }: { cert: CertItem; big?: boolean }) {
  if (big) {
    return (
      <figure className="cert-big">
        <img src={cert.image} alt={cert.title} />
        <figcaption>
          <b>{cert.title}</b>
          <span>
            {cert.issuer} · {cert.date}
          </span>
        </figcaption>
      </figure>
    );
  }
  return (
    <span className="cert-shot-wrap">
      <img className="cert-shot" src={cert.image} alt="" loading="lazy" />
      <span className="cert-cap">{cert.title}</span>
    </span>
  );
}


/* ------------------------------------------------------------------ */
/* Brand icons for the contact pills                                   */
/* ------------------------------------------------------------------ */
const SOCIAL_PATHS: Record<string, string> = {
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  instagram:
    'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  youtube:
    'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  leetcode:
    'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
  whatsapp:
    'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  mail: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z',
};

export function BrandIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={SOCIAL_PATHS[name] || SOCIAL_PATHS.github} />
    </svg>
  );
}
