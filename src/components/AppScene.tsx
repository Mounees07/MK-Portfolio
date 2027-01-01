import type { ProjectItem } from '../data/portfolio';

export type SceneType = ProjectItem['mockupType'];

export const TIPS: Record<SceneType, string[]> = {
  acadexa: [
    'Organise courses, chapters, topics and materials in one place',
    'Bulk-import question banks and assemble assessments',
    'Track attempts, evaluation, results and analytics',
  ],
  academicsync: [
    'One login, three dashboards: student, faculty and admin',
    'Attendance and performance analytics update in real time',
    'Assignments, evaluation and reports stay in sync',
  ],
  expenses: [
    'Income, spending and savings at a glance',
    'Category budgets show where the money goes',
    'Export a clean PDF statement for any month',
  ],
  medicine: [
    'Add a medicine with dose, timing and repeat days',
    'Local notifications remind you when a dose is due',
    'Calendar history and refill countdowns stay on device',
  ],
  alumni: [
    'Students get matched with alumni by branch and skills',
    'Ask for mentorship and guidance in a message',
    'Share opportunities with the whole network',
  ],
  events: [
    'Browse every campus event and its schedule',
    'Register online in a few clicks',
    'Admins create events and track registrations',
  ],
  crowd: [
    'Snap the issue and pin its location',
    'Pick a category: road, sanitation, power or water',
    'Follow the feed as reports move to resolved',
  ],
  leofest: [
    'Events, accommodation and registration in one site',
    'Built for the inter-college symposium at BIT',
    'Shipped as overall student co-ordinator of Leofest2K24',
  ],
  mkportfolio: [
    'A neon canvas PORTFOLIO hero with animated agent cursors',
    'A pre-keyed portrait film and ten live project demos',
    'Built with React 18, TypeScript and Vite, deployed on Vercel',
  ],
  mouneesportfolio: [
    'My first portfolio: a typewriter hero and purple theme',
    'Skills, project modals, certificates and education in one scroll',
    'React 18 Create React App site with an EmailJS contact form',
  ],
};

const BARS = (s: number) => [58, 74, 46, 86, 66, 92, 52].map((h, i) => ({
  h: Math.min(96, (h + s * 9) % 92 + 8),
  on: i === s % 7,
}));

export function AppScene({
  type,
  step = 0,
  wide = false,
}: {
  type: SceneType;
  step?: number;
  wide?: boolean;
}) {
  const s = step;
  const tip = TIPS[type][s % TIPS[type].length];
  const cls = `scene${wide ? ' is-wide' : ''}${
    type === 'mkportfolio' || type === 'mouneesportfolio' ? ' pf-scene' : ''
  }`;

  /* ------------------------------------------------------------------ */
  if (type === 'acadexa') {
    const rows = [
      { t: 'DBMS · Normalization', m: '12 MCQs · Easy', p: 'Published', tone: 'ok' },
      { t: 'Operating Systems · Scheduling', m: '8 MCQs + 2 theory', p: 'In review', tone: 'warn' },
    ];
    const active = s % rows.length;
    return (
      <div className={cls} data-scene="acadexa" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Acadexa</span>
          <span className="sc-live">Admin console</span>
        </div>
        <div className="sc-body">
          <div className="ax-tiles">
            <div className="sc-card">
              <span className="sc-k">Question bank</span>
              <b className="ax-num">1,248</b>
              <small>MCQs &amp; theory</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Courses</span>
              <b className="ax-num">32</b>
              <small>8 departments</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Assessments</span>
              <b className="ax-num">36</b>
              <small className="ok">14 to evaluate</small>
            </div>
          </div>

          <div className="sc-cols">
            <div className="sc-card ax-bank">
              <div className="sc-sec">
                <span>Question bank</span>
                <span>Bulk import</span>
              </div>
              <div className="sc-list">
                {rows.map((r, i) => (
                  <div className={`sc-row${active === i ? ' is-active' : ''}`} key={r.t}>
                    <div>
                      <b>{r.t}</b>
                      <small>{r.m}</small>
                    </div>
                    <span className={`sc-pill ${r.tone}`}>{r.p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sc-card ax-progress">
              <div className="sc-sec">
                <span>Course progress</span>
                <span>Analytics</span>
              </div>
              <div className="ax-bars" aria-hidden="true">
                {[64, 82, 48, 92, 71, 58].map((h, i) => (
                  <i
                    key={i}
                    className={s % 6 === i ? 'on' : undefined}
                    style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
                  />
                ))}
              </div>
              <div className="sc-mini">
                <span>CS301 · DBMS</span>
                <span className="ok">82% complete</span>
              </div>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'academicsync') {
    const roles = ['Student', 'Faculty', 'Admin'];
    const role = roles[s % 3];
    return (
      <div className={cls} data-scene="academicsync" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Academic Sync</span>
          <span className="sc-live">Semester 7 · live</span>
        </div>
        <div className="sc-body">
          <div className="ac-roles" aria-hidden="true">
            {roles.map((r) => (
              <span key={r} className={r === role ? 'on' : undefined}>
                {r}
              </span>
            ))}
          </div>

          <div className="ax-tiles">
            <div className="sc-card">
              <span className="sc-k">Attendance</span>
              <b className="ax-num">86%</b>
              <small className="ok">▲ 4% this month</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Assignments</span>
              <b className="ax-num">12</b>
              <small>3 due this week</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Internal avg</span>
              <b className="ax-num">82%</b>
              <small>Across 5 subjects</small>
            </div>
          </div>

          <div className="sc-card ac-chart">
            <div className="sc-sec">
              <span>Attendance analytics</span>
              <span>Recharts</span>
            </div>
            <div className="ax-bars" aria-hidden="true">
              {BARS(s).map((b, i) => (
                <i key={i} className={b.on ? 'on' : undefined} style={{ height: `${b.h}%`, animationDelay: `${i * 70}ms` }} />
              ))}
            </div>
            <div className="sc-mini">
              <span>Jan – Jul</span>
              <span className="ok">Real-time</span>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'expenses') {
    const cats = [
      { n: 'Rent', a: '₹14,000', w: 100 },
      { n: 'Food', a: '₹9,200', w: 72 },
      { n: 'Transport', a: '₹3,400', w: 44 },
    ];
    const rows = [
      { t: 'Grocery run', m: 'Jul 28 · UPI', amt: '−₹2,450', cls: '' },
      { t: 'Salary credit', m: 'Jul 1 · Bank', amt: '+₹65,000', cls: 'ok' },
      { t: 'Electricity bill', m: 'Jul 22 · Auto-pay', amt: '−₹1,180', cls: '' },
    ];
    const active = s % rows.length;
    return (
      <div className={cls} data-scene="expenses" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Expense Tracker</span>
          <span className="sc-live">July 2026</span>
        </div>
        <div className="sc-body">
          <div className="sc-card sc-hero ex-hero">
            <span className="sc-k">Total spent this month</span>
            <b className="sc-big">₹42,850</b>
            <div className="sc-mini">
              <span>Income ₹65,000</span>
              <span className="ok">Saved ₹22,150</span>
            </div>
          </div>

          <div className="sc-cols">
            <div className="sc-card ex-cats">
              <div className="sc-sec">
                <span>Top categories</span>
                <span>Budget 68%</span>
              </div>
              <div className="ex-cat-list">
                {cats.map((c, i) => (
                  <div className={`ex-cat${s % 3 === i ? ' is-active' : ''}`} key={c.n}>
                    <div>
                      <span>{c.n}</span>
                      <b>{c.a}</b>
                    </div>
                    <i aria-hidden="true">
                      <em style={{ width: `${c.w}%` }} />
                    </i>
                  </div>
                ))}
              </div>
            </div>

            <div className="sc-card ex-tx">
              <div className="sc-sec">
                <span>Recent transactions</span>
                <span>PDF ↓</span>
              </div>
              <div className="sc-list">
                {rows.map((r, i) => (
                  <div className={`sc-row${active === i ? ' is-active' : ''}`} key={r.t}>
                    <div>
                      <b>{r.t}</b>
                      <small>{r.m}</small>
                    </div>
                    <span className={`ex-amt ${r.cls}`}>{r.amt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'medicine') {
    const doses = [
      { n: 'Metformin 500 mg', m: '8:00 AM · After breakfast', p: 'Taken', tone: 'ok' },
      { n: 'Vitamin D3', m: '1:00 PM · After lunch', p: 'Taken', tone: 'ok' },
      { n: 'Metformin 500 mg', m: '8:00 PM · After dinner', p: 'Due now', tone: 'warn' },
      { n: 'Atorvastatin 10 mg', m: '10:00 PM · Before bed', p: 'Upcoming', tone: '' },
    ];
    const active = s % doses.length;
    return (
      <div className={cls} data-scene="medicine" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Medicine Reminder</span>
          <span className="sc-live">On device</span>
        </div>
        <div className="sc-body">
          <div className="sc-card sc-hero med-hero">
            <span className="sc-k">Next dose · 8:00 PM</span>
            <b className="sc-big sm">Metformin</b>
            <div className="sc-mini">
              <span>500 mg · After dinner</span>
              <span className="ok">Reminder set</span>
            </div>
          </div>

          <div className="sc-sec">
            <span>Today&apos;s schedule</span>
            <span>2 of 4 taken</span>
          </div>
          <div className="sc-list">
            {doses.map((d, i) => (
              <div className={`sc-row med-row${active === i ? ' is-active' : ''}`} key={d.n + d.m}>
                <span className="med-dot" aria-hidden="true" />
                <div>
                  <b>{d.n}</b>
                  <small>{d.m}</small>
                </div>
                <span className={`sc-pill ${d.tone}`}>{d.p}</span>
              </div>
            ))}
          </div>

          <div className="sc-card med-refill">
            <div className="sc-sec">
              <span>Refill tracker</span>
              <span>6 days left</span>
            </div>
            <div className="med-bar" aria-hidden="true">
              <i style={{ width: `${70 - (s % 4) * 6}%` }} />
            </div>
            <div className="sc-mini">
              <span>Metformin · 14 of 20 tablets</span>
              <span className="ok">Refill</span>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'alumni') {
    const mentors = [
      { ini: 'AR', n: 'Anitha R.', m: "CSE '19 · Software Engineer", p: 'Mentor', tone: 'ok' },
      { ini: 'KS', n: 'Karthik S.', m: "CSE '18 · Data Analyst", p: 'Alumni', tone: '' },
    ];
    const active = s % mentors.length;
    return (
      <div className={cls} data-scene="alumni" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Student–Alumni Connect</span>
          <span className="sc-live">SIH 2024 Finale</span>
        </div>
        <div className="sc-body">
          <div className="sc-card sc-hero al-hero">
            <span className="sc-k">Smart mentor matches</span>
            <b className="sc-big">24 alumni</b>
            <div className="sc-mini">
              <span>Matched by branch, skills &amp; interests</span>
              <span className="ok">3 new this week</span>
            </div>
          </div>

          <div className="sc-cols">
            <div className="sc-card al-people">
              <div className="sc-sec">
                <span>Recommended mentors</span>
                <span>View all</span>
              </div>
              <div className="sc-list">
                {mentors.map((p, i) => (
                  <div className={`sc-row al-row${active === i ? ' is-active' : ''}`} key={p.ini}>
                    <span className="al-avatar" aria-hidden="true">
                      {p.ini}
                    </span>
                    <div>
                      <b>{p.n}</b>
                      <small>{p.m}</small>
                    </div>
                    <span className={`sc-pill ${p.tone}`}>{p.p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sc-card al-chat">
              <div className="sc-sec">
                <span>Ask for guidance</span>
                <span>Chat</span>
              </div>
              <div className="al-bubble">
                <b>Anitha R.</b>
                <p>Happy to review your SIH idea — send over the problem statement.</p>
              </div>
              <div className="al-bubble me">
                <p>Thank you! Sharing the prototype tonight.</p>
              </div>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'events') {
    const list = [
      { n: 'Paper Presentation', m: 'Sep 12 · CSE Block · Team of 3', p: 'Open', tone: 'ok' },
      { n: 'Code Sprint', m: 'Sep 13 · Lab 4 · 2 rounds', p: 'Few seats', tone: 'warn' },
    ];
    const active = s % list.length;
    return (
      <div className={cls} data-scene="events" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">Event Portal</span>
          <span className="sc-live">BIT Sathy</span>
        </div>
        <div className="sc-body">
          <div className="ax-tiles">
            <div className="sc-card">
              <span className="sc-k">Campus events</span>
              <b className="ax-num">12</b>
              <small>This semester</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Registrations</span>
              <b className="ax-num">480</b>
              <small className="ok">Online forms</small>
            </div>
            <div className="sc-card">
              <span className="sc-k">Departments</span>
              <b className="ax-num">8</b>
              <small>Hosting events</small>
            </div>
          </div>

          <div className="sc-cols">
            <div className="sc-card ev-list">
              <div className="sc-sec">
                <span>Upcoming events</span>
                <span>+ Create</span>
              </div>
              <div className="sc-list">
                {list.map((e, i) => (
                  <div className={`sc-row${active === i ? ' is-active' : ''}`} key={e.n}>
                    <div>
                      <b>{e.n}</b>
                      <small>{e.m}</small>
                    </div>
                    <span className={`sc-pill ${e.tone}`}>{e.p}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="sc-card ev-steps">
              <div className="sc-sec">
                <span>How it works</span>
                <span>Django + MySQL</span>
              </div>
              <div className="ev-flow">
                {['Create event', 'Open registrations', 'Track attendees'].map((x, i) => (
                  <div className={i === s % 3 ? 'is-active' : undefined} key={x}>
                    <b>0{i + 1}</b>
                    <span>{x}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'crowd') {
    const issues = [
      { n: 'Pothole on College Road', m: 'Road · 1.2 km away · 2 photos', p: 'Open', tone: 'warn', c: 'road' },
      { n: 'Overflowing bin at bus stop', m: 'Sanitation · 800 m away', p: 'In progress', tone: '', c: 'san' },
      { n: 'Street light not working', m: 'Electricity · 2.1 km away', p: 'Resolved', tone: 'ok', c: 'pow' },
    ];
    const active = s % issues.length;
    return (
      <div className={cls} data-scene="crowd" data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">CrowdSource</span>
          <span className="sc-live">Nearby</span>
        </div>
        <div className="sc-body">
          <div className="sc-card sc-hero cr-hero">
            <span className="sc-k">New report</span>
            <b className="sc-big sm">Pothole on College Road</b>
            <div className="cr-chiprow">
              <span>Road</span>
              <span>Location pinned</span>
              <span>2 photos</span>
            </div>
          </div>

          <div className="sc-sec">
            <span>Nearby issues</span>
            <span>Feed</span>
          </div>
          <div className="sc-list">
            {issues.map((it, i) => (
              <div className={`sc-row cr-row${active === i ? ' is-active' : ''}`} key={it.n}>
                <span className={`cr-icon ${it.c}`} aria-hidden="true" />
                <div>
                  <b>{it.n}</b>
                  <small>{it.m}</small>
                </div>
                <span className={`sc-pill ${it.tone}`}>{it.p}</span>
              </div>
            ))}
          </div>

          <div className="cr-cats" aria-hidden="true">
            <span>Road</span>
            <span>Sanitation</span>
            <span>Electricity</span>
            <span>Water</span>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  if (type === 'mkportfolio' || type === 'mouneesportfolio') {
    const mk = type === 'mkportfolio';
    const feats = mk
      ? [
          { b: 'Neon hero + agent cursors', s: 'Canvas 2D animation' },
          { b: 'Portrait film + live demos', s: 'WebM video, 10 projects' },
        ]
      : [
          { b: 'Typewriter hero, purple theme', s: 'React 18 · styled-components' },
          { b: 'Projects, certificates, contact', s: 'MUI icons · EmailJS form' },
        ];
    const facts = mk
      ? [
          ['Stack', 'React 18 · TypeScript · Vite'],
          ['Motion', 'Canvas 2D + WebM'],
        ]
      : [
          ['Stack', 'React 18 · Create React App'],
          ['UI & Form', 'Styled Components'],
        ];
    const active = s % feats.length;
    return (
      <div className={cls} data-scene={type} data-step={s}>
        <div className="sc-top">
          <span className="sc-logo">{mk ? 'MK Portfolio' : 'Mounees Portfolio'}</span>
          <span className="sc-live">{mk ? 'mounees-kumar.vercel.app' : 'Live on Vercel'}</span>
        </div>
        <div className="sc-body">
          <div className="sc-card sc-hero pf-hero">
            <span className="sc-k">{mk ? 'Current portfolio · React + Vite' : 'First portfolio · classic React'}</span>
            <b className="sc-big pf-title">{mk ? 'PORTFOLIO' : 'MOUNEES KUMAR R'}</b>
            <div className="sc-mini">
              <span>{mk ? 'Neon canvas hero & portrait film' : 'Typewriter hero & project cards'}</span>
              <span className="ok">Live</span>
            </div>
          </div>

          <div className="sc-cols">
            <div className="sc-card pf-gets">
              <div className="sc-sec">
                <span>What&apos;s inside</span>
                <span>{mk ? 'This site' : '2025 build'}</span>
              </div>
              <div className="sc-list">
                {feats.map((f, i) => (
                  <div className={`sc-row${active === i ? ' is-active' : ''}`} key={f.b}>
                    <div>
                      <b>{f.b}</b>
                      <small>{f.s}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sc-card pf-info">
              <div className="sc-sec">
                <span>At a glance</span>
                <span>Live on Vercel</span>
              </div>
              <ul className="lf-list pf-facts">
                {facts.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="sc-toast">{tip}</div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  // leofest
  const acts = [
    { n: 'Paper Presentation', m: 'Technical · Team of 3', p: 'Cash prizes', tone: 'ok' },
    { n: 'Code Sprint', m: 'Coding · 2 rounds', p: 'Open', tone: '' },
  ];
  return (
    <div className={cls} data-scene="leofest" data-step={s}>
      <div className="sc-top">
        <span className="sc-logo">LEOFEST 2K24</span>
        <span className="sc-live">April 5 &amp; 6</span>
      </div>
      <div className="sc-body">
        <div className="sc-card sc-hero lf-hero">
          <span className="sc-k">Bannari Amman Institute of Technology</span>
          <b className="sc-big">LEOFEST 2K24</b>
          <div className="sc-mini">
            <span>Inter-college symposium · Erode</span>
            <span className="ok">Register open</span>
          </div>
        </div>

        <div className="sc-cols">
          <div className="sc-card lf-events">
            <div className="sc-sec">
              <span>Events</span>
              <span>View all</span>
            </div>
            <div className="sc-list">
              {acts.map((a, i) => (
                <div className={`sc-row${s % 2 === i ? ' is-active' : ''}`} key={a.n}>
                  <div>
                    <b>{a.n}</b>
                    <small>{a.m}</small>
                  </div>
                  <span className={`sc-pill ${a.tone}`}>{a.p}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sc-card lf-info">
            <div className="sc-sec">
              <span>Plan your visit</span>
              <span>GitHub Pages</span>
            </div>
            <ul className="lf-list">
              <li>
                <span>Events</span>
                <b>Technical &amp; non-technical</b>
              </li>
              <li>
                <span>Accommodation</span>
                <b>On-campus stay</b>
              </li>
              <li>
                <span>Register</span>
                <b>Online form</b>
              </li>
            </ul>
          </div>
        </div>

        <div className="sc-toast">{tip}</div>
      </div>
    </div>
  );
}
