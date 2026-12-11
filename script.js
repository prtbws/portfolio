/**
 * Partha Biswas Portfolio (portfolio-v3 style in vanilla JS)
 */

const PORTFOLIO_DATA = {
  personal: {
    name: 'Partha Biswas',
    initials: 'PRTBWS',
    roles: [
      'AI & Data Science Undergrad',
      'Backend & Systems Builder',
      'Competitive Programmer',
    ],
    location: 'IIITDM Kurnool, India',
    email: 'prtbws@zohomail.in',
    avatars: ['./images/profile.png', './images/avatar.png'],
    banner: 'images/banner.gif',
    resumeUrl: './resume.pdf',
    githubUsername: 'prtbws',
  },

  contacts: [
    { name: 'GitHub', href: 'https://github.com/prtbws', external: true, icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/prtbws/', external: true, icon: 'linkedin' },
    { name: 'Twitter', href: 'https://x.com/prtbws', external: true, icon: 'x' },
    { name: 'Mail', href: 'mailto:prtbws@zohomail.in', external: false, icon: 'mail' },
    { name: 'Resume', href: 'https://prtbws.github.io/prtbws/resume.pdf', external: true, icon: 'resume' },
  ],

  projects: [
    {
      id: 'zed-cph',
      title: 'zed-cph',
      tagline: 'Competitive Programming Helper for the Zed editor.',
      description:
        'Open-source CPH runner built in Rust with zero runtime dependencies. Integrates with Competitive Companion (localhost:27121) to parse test cases from Codeforces, AtCoder & LeetCode, compile C++/Python/Java/Rust, and diff outputs in a docked Zed terminal UI.',
      liveUrl: 'https://github.com/prtbws/zed-cph',
      githubUrl: 'https://github.com/prtbws/zed-cph',
      statusLabel: 'Open Source',
      gradientClass: 'grad-orange',
      overlayType: 'prsnclink',
      overlayBadge: 'rust · cli · zed',
      tags: ['Rust', 'C++', 'Python', 'Java', 'Competitive Companion', 'HTTP/JSON'],
      mockupTitle: 'zed-cph ui · Codeforces 1400',
      mockupLines: [
        '$ zed-cph init-zed',
        'Listening on 127.0.0.1:27121 ...',
        '[S] Case #1  PASS   12ms',
        '[S] Case #2  PASS   14ms',
      ],
    },
    {
      id: 'stock-market-analysis',
      title: 'Stock Market Analysis',
      tagline: 'Algorithmic equity screening & backtesting engine.',
      description:
        'Python quantitative stock screening system across NIFTY 500 equities. Computes multi-indicator confluences (SMA, RSI, ADX, Supertrend) and backtests momentum rules over 5 years of historical data with ~60% accuracy and a 4:1 reward-to-risk cap.',
      liveUrl: 'https://github.com/prtbws/stock-market-analysis',
      githubUrl: 'https://github.com/prtbws/stock-market-analysis',
      statusLabel: 'Completed',
      gradientClass: 'grad-sky',
      overlayType: 'wayfarer',
      overlayBadge: 'QUANT',
      tags: ['Python', 'Pandas', 'NumPy', 'yfinance', 'Plotly', 'Matplotlib'],
      mockupTitle: 'nifty500_screener.ipynb',
      mockupLines: [
        'universe = fetch_nifty500()',
        'signals  = confluence(SMA, RSI, ADX)',
        'backtest(years=5, rr="4:1")',
        '-> win_rate: 60.2% | sharpe: 1.48',
      ],
    },
    {
      id: 'goldpulse',
      title: 'Gold & Macro Pulse',
      tagline: 'Live gold price & macro indicators dashboard.',
      description:
        'Mobile-first web dashboard tracking live 24K & 22K INR gold rates alongside global XAU/USD, Brent Crude Oil, US Dollar Index (DXY), USD/INR, and the U.S. Fed EFFR rate—powered by 100% free, keyless public APIs with 24h delta tracking.',
      liveUrl: 'https://prtbws.github.io/goldpulse/',
      githubUrl: 'https://github.com/prtbws/goldpulse',
      statusLabel: 'Live',
      gradientClass: 'grad-rose',
      overlayType: 'cvdecode',
      overlayBadge: 'LIVE API',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Public APIs', 'Macro Data'],
      mockupTitle: 'prtbws.github.io/goldpulse',
      mockupLines: [
        '24K Gold (INR)   +0.84% (24h)',
        'XAU / USD        Live Spot',
        'DXY Index        ICE Formula',
        'Fed EFFR         NY Fed API',
      ],
    },
  ],

  techCategories: [
    { id: 'all', label: 'All' },
    { id: 'languages', label: 'Languages' },
    { id: 'backend', label: 'Backend' },
    { id: 'ai', label: 'AI & Data' },
    { id: 'tools', label: 'Tools' },
  ],

  techStack: [
    { name: 'Rust', href: 'https://www.rust-lang.org', categories: ['languages', 'backend'], color: '#DEA584' },
    { name: 'C++', href: 'https://isocpp.org', categories: ['languages'], color: '#00599C' },
    { name: 'C', href: 'https://en.cppreference.com/w/c', categories: ['languages'], color: '#A8B9CC' },
    { name: 'Python', href: 'https://www.python.org', categories: ['languages', 'backend', 'ai'], color: '#3776AB' },
    { name: 'Java', href: 'https://openjdk.org', categories: ['languages'], color: '#ED8B00' },
    { name: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', categories: ['languages', 'backend'], color: '#F7DF1E' },
    { name: 'HTML5', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', categories: ['languages'], color: '#E34F26' },
    { name: 'CSS3', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', categories: ['languages'], color: '#1572B6' },
    { name: 'Django', href: 'https://www.djangoproject.com', categories: ['backend'], color: '#44B78B' },
    { name: 'FastAPI', href: 'https://fastapi.tiangolo.com', categories: ['backend'], color: '#009688' },
    { name: 'Node.js', href: 'https://nodejs.org', categories: ['backend'], color: '#339933' },
    { name: 'PyTorch', href: 'https://pytorch.org', categories: ['ai'], color: '#EE4C2C' },
    { name: 'Scikit-learn', href: 'https://scikit-learn.org', categories: ['ai'], color: '#F7931E' },
    { name: 'Pandas', href: 'https://pandas.pydata.org', categories: ['ai'], color: '#8B5CF6' },
    { name: 'NumPy', href: 'https://numpy.org', categories: ['ai'], color: '#4DABCF' },
    { name: 'Hugging Face', href: 'https://huggingface.co', categories: ['ai'], color: '#FFD21E' },
    { name: 'Matplotlib', href: 'https://matplotlib.org', categories: ['ai'], color: '#11557C' },
    { name: 'Plotly', href: 'https://plotly.com', categories: ['ai'], color: '#3F4F75' },
    { name: 'Jupyter', href: 'https://jupyter.org', categories: ['ai', 'tools'], color: '#F37626' },
    { name: 'Git', href: 'https://git-scm.com', categories: ['tools'], color: '#F05032' },
    { name: 'GitHub', href: 'https://github.com', categories: ['tools'], color: '#ffffff' },
    { name: 'GitLab', href: 'https://gitlab.com', categories: ['tools'], color: '#FC6D26' },
    { name: 'Vercel', href: 'https://vercel.com', categories: ['tools'], color: '#ffffff' },
    { name: 'Ubuntu', href: 'https://ubuntu.com', categories: ['tools'], color: '#E95420' },
    { name: 'VS Code', href: 'https://code.visualstudio.com', categories: ['tools'], color: '#007ACC' },
    { name: 'Zed', href: 'https://zed.dev/', categories: ['tools'], color: '#2D2D2D' },
  ],

  highlights: [
    {
      platform: 'Codolio',
      handle: '@prtbws',
      stat: '800+ Solved',
      desc: 'Verified DSA & CP solutions across Codeforces, LeetCode, CSES, and CodeChef.',
      link: 'https://codolio.com/profile/prtbws',
    },
    {
      platform: 'LeetCode',
      handle: '@prtbws',
      stat: '1750+ Peak',
      desc: 'Contest rating across dynamic programming, graphs, binary search, and trees.',
      link: 'https://leetcode.com/u/prtbws/',
    },
    {
      platform: 'Codeforces',
      handle: '@prtbws',
      stat: 'Pupil · 1375+',
      desc: 'Active competitive programmer tackling timed algorithmic contests.',
      link: 'https://codeforces.com/profile/prtbws',
    },
    {
      platform: 'ICPC Asia West Online Round 2026',
      handle: '@prtbws',
      stat: '~1800 rank',
      desc: 'Solved 4/10 algorithmic problems in a 3-member team.',
      link: 'https://www.linkedin.com/in/prtbws/overlay/Certifications/975078955/treasury/?profileId=ACoAAF2tdRsBVkojZvzuhd4JwY_hk02eq6w3pJo',
    },
    
  ],

  contributions: [
    {
      org: 'Open Source & Developer Tools',
      items: [
        {
          title: 'zed-cph — Competitive Programming Helper for Zed',
          tag: 'Rust · Open Source',
          url: 'https://github.com/prtbws/zed-cph',
          status: 'merged',
          details: [
            'Built a cross-platform Rust CLI & docked terminal UI for the Zed editor with zero runtime dependencies.',
            'Implemented a local Competitive Companion HTTP listener (port 27121) supporting C++, Python, Java, and Rust.',
            'Added persistent sample/custom test storage (.cph/*.json) and automated compilation & diff checking.',
          ],
        },
        {
          title: 'Gold & Macro Pulse — Keyless Public API Dashboard',
          tag: 'JS · Live App',
          url: 'https://github.com/prtbws/goldpulse',
          status: 'merged',
          details: [
            'Built a mobile-first gold & macro dashboard powered by 7 free, keyless public APIs.',
            'Computes US Dollar Index (DXY) live from FX rates using the official ICE geometric formula.',
          ],
        },
      ],
    },
    {
      org: 'Hackathons & Academic Milestones',
      items: [
        {
          title: 'Solasta 2026 GDG Hackathon — Community Event Discovery',
          tag: 'Feb 2026',
          url: 'https://github.com/prtbws',
          status: 'open',
          details: [
            'Collaborated at Google Developer Groups on Campus (IIITDM Kurnool) to build a campus event discovery platform.',
            'Built responsive frontend UI components and managed Git branching & pull requests under a 24-hour sprint.',
          ],
        },
      ],
    },
  ],

  experience: [
    {
      period: 'Dec 2025 — May 2029 (Expected)',
      role: 'B.Tech in Artificial Intelligence & Data Science',
      org: 'IIITDM Kurnool · Andhra Pradesh, India (CGPA: 7.3)',
      bullets: [
        'Core Coursework: Data Structures, Analysis of Algorithms, Object-Oriented Programming, Data Science Foundations.',
        'Building quantitative equity screeners, Rust developer tooling, and Django/FastAPI backend services.',
        'Active participant in competitive programming circles (700+ problems solved across platforms).',
      ],
    },
    {
      period: 'Aug 2026 - Present',
      role: 'Sub Coordinator',
      org: 'Google Developer Groups On Campus IIITDM Kurnool',
      bullets: [
        'Built a Community Event Discovery Platform to simplify local event discovery and student engagement.',
        'Developed responsive frontend UI with semantic HTML, custom CSS, and interactive JavaScript.',
        'Coordinated team Git workflows and pull requests under a 24-hour hackathon deadline.',
      ],
    },
    {
      period: 'Aug 2026 - Oct 2026 · 3 mos',
      role: 'Sub Coordinator',
      org: 'DataWorks Club IIITDM Kurnool',
      bullets: [
        'Taught Python to juniors',
        "Volunteering at many events.",
      ],
    },
    {
      period: 'February 2026',
      role: 'Developer & Participant — Solasta 2026 GDG Hackathon',
      org: 'Google Developer Groups on Campus · IIITDM Kurnool',
      bullets: [
        "Volunteering at many events.",
      ],
    },
  ],

  blogs: [
    {
      title: 'Hashnode Engineering & AI Notes',
      meta: 'hashnode.com/@prtbws',
      desc: 'Articles and technical write-ups on Machine Learning, Data Science, Algorithmic Trading, and Competitive Programming.',
      url: 'https://hashnode.com/@prtbws',
    },
  ],

  books: [
    {
      title: 'Introduction to Algorithms (CLRS)',
      author: 'Cormen, Leiserson, Rivest, Stein',
      note: 'Core reference for graph theory, dynamic programming, and asymptotic analysis.',
    },
    {
      title: 'The Rust Programming Language',
      author: 'Steve Klabnik & Carol Nichols',
      note: 'Foundation for ownership, zero-cost abstractions, and building CLI tools like zed-cph.',
    },
    {
      title: 'Hands-On Machine Learning',
      author: 'Aurélien Géron',
      note: 'Practical workflows with Scikit-learn and PyTorch.',
    },
  ],

  favourites: [
    { title: 'Competitive Programming', meta: 'Codeforces · LeetCode · CSES', desc: 'Solving algorithmic puzzles and optimizing time/space complexity.' },
    { title: 'Chess', meta: 'Strategy & Tactics', desc: 'Playing chess to sharpen pattern recognition and calculation.' },
    { title: 'Algorithmic Trading & Quant', meta: 'NIFTY 500 · Macro Data', desc: 'Backtesting systematic technical strategies and studying market microstructure.' },
  ],
};

/* ==========================================================================
   WEB AUDIO SOUND ENGINE 
   ========================================================================== */
let sharedAudioCtx = null;
const TECH_PIANO_FREQUENCIES = [
  261.63, 293.66, 329.63, 392.0, 440.0,
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0,
];

function getAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function setupAudioUnlock() {
  const unlock = () => {
    const ctx = getAudioContext();
    if (ctx && ctx.state !== 'running') {
      ctx.resume().catch(() => {});
    }
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });
}

function playNote(frequency = 440, duration = 0.08) {
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  } catch {}
}

function playPopSound(frequency = 1000, duration = 0.045) {
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now);
    osc.frequency.exponentialRampToValueAtTime(0.8 * frequency, now + duration);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {}
}

function playShutterSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    const bufferSize = Math.floor(0.08 * ctx.sampleRate);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = 2 * Math.random() - 1;

    const now = ctx.currentTime;
    const click = (start, bpFreq, peak, len) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = bpFreq;
      bp.Q.value = 3.2;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(peak, start + 0.001);
      env.gain.exponentialRampToValueAtTime(0.0001, start + len);
      src.connect(bp);
      bp.connect(env);
      env.connect(ctx.destination);
      src.start(start);
      src.stop(start + len + 0.005);
    };
    click(now, 7200, 0.22, 0.008);
    click(now + 0.045, 5800, 0.16, 0.009);
  } catch {}
}

/* ==========================================================================
   THEME TOGGLE WITH VIEW TRANSITIONS
   ========================================================================== */
let isThemeTransitioning = false;

function toggleTheme(btnEl) {
  if (isThemeTransitioning) return;
  isThemeTransitioning = true;
  playShutterSound();

  const nextIsLight = !document.documentElement.classList.contains('dark');
  const apply = () => {
    document.documentElement.classList.toggle('dark', nextIsLight);
    try {
      localStorage.setItem('theme', nextIsLight ? 'dark' : 'light');
    } catch {}
    refreshGitHubPalette();
  };

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  if (btnEl) {
    const rect = btnEl.getBoundingClientRect();
    cx = rect.left + rect.width / 2;
    cy = rect.top + rect.height / 2;
  }
  const endRadius = Math.hypot(
    Math.max(cx, window.innerWidth - cx),
    Math.max(cy, window.innerHeight - cy)
  );

  if (typeof document.startViewTransition === 'function') {
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${cx}px ${cy}px)`,
              `circle(${endRadius}px at ${cx}px ${cy}px)`,
            ],
          },
          {
            duration: 400,
            easing: 'ease-in-out',
            fill: 'forwards',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
    setTimeout(() => { isThemeTransitioning = false; }, 450);
  } else {
    apply();
    setTimeout(() => { isThemeTransitioning = false; }, 180);
  }
}

/* ==========================================================================
   SVG ICON HELPERS
   ========================================================================== */
const ICONS = {
  arrowDiag: `<svg class="arrow-diag" viewBox="0 0 512 512" width="14" height="14" fill="none" stroke="currentColor" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"><path d="m268 112 144 144-144 144m124-144H100"/></svg>`,
  github: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  x: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10.4883 14.651L15.25 21H22.25L14.3917 10.5223L20.9308 3H18.2808L13.1643 8.88578L8.75 3H1.75L9.26086 13.0145L2.31915 21H4.96917L10.4883 14.651ZM16.25 19L5.75 5H7.75L18.25 19H16.25Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 14H4V8l8 5 8-5zm-8-7L4 6h16z"/></svg>`,
  resume: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`,
  yinYang: `<svg viewBox="0 0 30 30" width="16" height="16" fill="currentColor"><path d="M3.74,14.44c0-1.52,0.3-2.98,0.89-4.37s1.4-2.58,2.4-3.59s2.2-1.81,3.59-2.4s2.84-0.89,4.37-0.89s2.98,0.3,4.37,0.89s2.59,1.4,3.6,2.4s1.81,2.2,2.4,3.59s0.89,2.84,0.89,4.37s-0.3,2.98-0.89,4.37s-1.4,2.59-2.4,3.6s-2.2,1.81-3.6,2.4s-2.85,0.89-4.37,0.89s-2.98-0.3-4.37-0.89s-2.58-1.4-3.59-2.4s-1.81-2.2-2.4-3.6S3.74,15.97,3.74,14.44z M4.94,14.44c0,1.37,0.27,2.67,0.8,3.91s1.25,2.31,2.15,3.21s1.97,1.61,3.21,2.15s2.54,0.8,3.9,0.8h0.21V4.39h-0.21c-1.36,0-2.66,0.27-3.9,0.8S8.79,6.44,7.89,7.34s-1.61,1.97-2.15,3.21S4.94,13.09,4.94,14.44z"/></svg>`,
};

function sectionHeaderHTML(title, actionHTML = '') {
  return `
    <div class="w-full">
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="section-header-row">
        <h2 class="section-title">${title}</h2>
        ${actionHTML}
        <div class="section-header-line"></div>
      </div>
    </div>
  `;
}

function projectCardHTML(project, borderClass) {
  let overlayHTML = '';
  if (project.overlayType === 'wayfarer') {
    overlayHTML = `
      <div class="overlay-cursor">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style="color:#38bdf8;transform:rotate(-15deg)">
          <path d="M3.5 2V12L6.7 8.8H11.5L3.5 2Z" fill="currentColor" stroke="white" stroke-width="1.2"/>
        </svg>
        <span class="overlay-cursor-badge">${project.overlayBadge}</span>
      </div>`;
  } else if (project.overlayType === 'prsnclink') {
    overlayHTML = `
      <div class="overlay-saas">
        <div class="saas-tag">${project.overlayBadge}</div>
      </div>`;
  } else if (project.overlayType === 'cvdecode') {
    overlayHTML = `
      <div class="overlay-viewfinder">
        <div class="vf-corner vf-tl"></div>
        <div class="vf-corner vf-tr"></div>
        <div class="vf-corner vf-bl"></div>
        <div class="vf-corner vf-br"></div>
        <div class="vf-rec"><span class="vf-dot"></span>LIVE</div>
      </div>`;
  }

  return `
    <div class="project-card ${borderClass}">
      <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-preview ${project.gradientClass}">
        ${overlayHTML}
        <div class="preview-mockup">
          <div class="mockup-bar">
            <span class="mockup-dot" style="background:#ef4444"></span>
            <span class="mockup-dot" style="background:#eab308"></span>
            <span class="mockup-dot" style="background:#22c55e"></span>
            <span style="margin-left:6px">${project.mockupTitle}</span>
          </div>
          <div class="mockup-code">${project.mockupLines.map((l) => `<div>${l}</div>`).join('')}</div>
        </div>
      </a>

      <div class="project-body">
        <div class="project-top">
          <div>
            <p class="project-title">${project.title}</p>
            <p class="project-tagline">${project.tagline}</p>
          </div>
          <span class="project-status"><span class="status-dot">•</span> ${project.statusLabel}</span>
        </div>

        <p class="project-desc">${project.description}</p>

        <div class="project-footer">
          <div class="project-tags">
            ${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-icon-link" aria-label="${project.title} live link">
              ${ICONS.external}
            </a>
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-icon-link" aria-label="${project.title} GitHub">
              ${ICONS.github}
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   HOME VIEW & INTERACTIVE WIDGETS
   ========================================================================== */
let roleInterval = null;
let marqueeRaf = null;
let cachedContributions = null;

function renderHomePage() {
  const main = document.getElementById('app-main');
  const { personal, contacts, projects, techCategories, contributions } = PORTFOLIO_DATA;

  main.innerHTML = `
    <div class="center-column">
      <!-- Banner GIF -->
      <div class="banner-wrap rise-in" style="animation-delay:0.04s">
        <img src="${personal.banner}" alt="Banner" class="banner-img" />
      </div>

      <!-- Profile Row -->
      <div class="profile-row rise-in" style="animation-delay:0.08s">
        <div class="avatar-frame">
          <img id="profile-avatar-img" src="${personal.avatars[0]}" alt="${personal.name}" class="avatar-img" />
        </div>
        <div class="profile-meta-row">
          <div class="profile-info">
            <button type="button" id="avatar-switch-btn" class="avatar-switch-btn flipped" title="Switch avatar" aria-label="Switch avatar">
              ${ICONS.yinYang}
            </button>
            <h1 class="hero-name">${personal.name}</h1>
            <div class="role-morph-wrap">
              <span id="role-morph-text" class="role-morph-text"></span>
            </div>
            <p class="hero-location">
                <a href="https://www.iiitk.ac.in/" target="_blank">
                    ${personal.location}
                </a>
            </p>
          </div>

          <div class="visitor-counter" title="Portfolio views">
            ${ICONS.eye}
            <span id="visitor-count">0</span>
          </div>
        </div>
      </div>

      <!-- About Section -->
      <section class="rise-in" style="animation-delay:0.12s">
        ${sectionHeaderHTML('About')}
        <div class="about-body">
          <div class="about-bullet">
            <span class="bullet-dot">•</span>
            <p>
              I'm an <span class="about-highlight">AI &amp; Data Science</span> undergraduate at IIITDM Kurnool passionate about building backend systems (Django, FastAPI, Node.js), Rust developer tools, and quantitative ML pipelines.
            </p>
          </div>
          <div class="about-bullet">
            <span class="bullet-dot">•</span>
            <p>
              Actively exploring Machine Learning, Data Analysis, Algorithmic Trading, and Open Source — backed by 700+ DSA problems solved (LeetCode 1750+, Codeforces Pupil).
            </p>
          </div>
        </div>
      </section>

      <!-- Contact Grid -->
      <section class="rise-in" style="animation-delay:0.16s">
        ${sectionHeaderHTML('Contact')}
        <div class="contact-grid">
          ${contacts
            .map(
              (c) => `
            <a href="${c.href}" ${c.external ? 'target="_blank" rel="noopener noreferrer"' : ''} class="contact-tile">
              <div class="contact-icon-box">${ICONS[c.icon]}</div>
              <div class="contact-label-wrap">
                <span>${c.name}</span>
                ${ICONS.arrowDiag}
              </div>
            </a>`
            )
            .join('')}
        </div>
      </section>

      <!-- Projects Section -->
      <section class="rise-in" style="animation-delay:0.20s">
        ${sectionHeaderHTML(
          'Projects',
          `<a href="#/projects" class="view-all-link" data-route="/projects"><span>View all</span>${ICONS.arrowDiag}</a>`
        )}
        <div class="projects-grid">
          ${projects
            .map((p, idx) => {
              const cls = idx === 0 ? 'grid-tl' : idx === 1 ? 'grid-tr' : 'grid-full';
              return projectCardHTML(p, cls);
            })
            .join('')}
        </div>
      </section>

      <!-- Tech Stack Section -->
      <section class="tech-section rise-in" style="animation-delay:0.24s">
        <div class="tech-header">
          <div class="tech-title-group">
            <h2 class="section-title">Tech Stack</h2>
            <span class="tech-hint">( hover / click to play )</span>
          </div>
          <div class="tech-tabs" id="tech-tabs">
            ${techCategories
              .map(
                (cat, i) => `
              <button type="button" class="tech-tab ${i === 0 ? 'active' : ''}" data-cat="${cat.id}">
                ${cat.label}
              </button>`
              )
              .join('')}
          </div>
        </div>
        <div class="tech-grid" id="tech-grid"></div>
      </section>

      <!-- GitHub Activity -->
      <section class="rise-in" style="animation-delay:0.28s">
        ${sectionHeaderHTML('GitHub Activity')}
        <div class="github-wrap" id="github-activity"></div>
      </section>

      <!-- Highlights Marquee -->
      <section class="highlights-section rise-in" style="animation-delay:0.32s">
        ${sectionHeaderHTML('Highlights')}
        <div class="marquee-mask">
          <div class="marquee-track scrollbar-hide" id="highlights-track"></div>
        </div>
      </section>

      <!-- Open Source & Milestones -->
      <section class="rise-in" style="animation-delay:0.36s">
        ${sectionHeaderHTML('Open Source &amp; Milestones')}
        <div class="contrib-section" id="contrib-section">
          ${contributions
            .map(
              (group) => `
            <div>
              <h3 class="contrib-group-title"><span style="color:var(--text-subtle)">•</span> ${group.org}</h3>
              <div>
                ${group.items
                  .map(
                    (item, i) => `
                  <div class="contrib-item">
                    <div class="contrib-row">
                      <div class="contrib-left">
                        <span style="color:${item.status === 'merged' ? '#a855f7' : '#22c55e'};margin-top:2px">●</span>
                        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="contrib-title-link">
                          <span>${item.title} <span class="contrib-tag">${item.tag}</span></span>
                          ${ICONS.external}
                        </a>
                      </div>
                      <button type="button" class="contrib-toggle" aria-expanded="false" aria-label="Toggle details" data-contrib-btn="${group.org}-${i}">
                        <svg viewBox="0 0 512 512" width="16" height="16" fill="currentColor" style="transition:transform 0.2s ease">
                          <path d="M256 294.1L383 167c9.4-9.4 24.6-9.4 33.9 0s9.3 24.6 0 34L273 345c-9.1 9.1-23.7 9.3-33.1.7L95 201.1c-4.7-4.7-7-10.9-7-17s2.3-12.3 7-17c9.4-9.4 24.6-9.4 33.9 0l127.1 127z"/>
                        </svg>
                      </button>
                    </div>
                    <ul class="contrib-details" id="contrib-details-${group.org}-${i}">
                      ${item.details.map((d) => `<li>${d}</li>`).join('')}
                    </ul>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <!-- Scrolled Too Far CTA -->
      <section class="rise-in" style="animation-delay:0.40s">
        ${sectionHeaderHTML('Scrolled Too Far')}
        <div class="cta-box">
          <p class="cta-text">If you've read this far, you might be interested in what I do.</p>
          <a href="#/contact" class="cta-pill" data-route="/contact">
            <span class="cta-shimmer"></span>
            <span>Let’s Talk</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
            </svg>
          </a>
        </div>
      </section>

      <!-- Quote -->
      <section class="quote-section rise-in" style="animation-delay:0.44s">
        <svg class="quote-icon" viewBox="0 0 448 512" width="28" height="28" fill="currentColor">
          <path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-32 0-32 0-72zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-32 0-32 0-72z"/>
        </svg>
        <p class="quote-text">“The only way to do great work is to love what you do. If you haven't found it yet, keep looking. Don't settle.”</p>
        <div class="quote-author-row">
          <span class="quote-line"></span>
          <span class="quote-author">STEVE JOBS</span>
          <span class="quote-line"></span>
        </div>
      </section>

      <div class="section-band"><div class="section-band-inner"></div></div>

      <footer class="footer-wrap">
        <p>Designed &amp; Developed by <span class="footer-initials">${personal.initials}</span></p>
        <p>© 2026 All rights reserved.</p>
      </footer>
    </div>
  `;

  initAvatarSwitch();
  initRoleMorph();
  initVisitorCounter();
  initTechStack();
  initGitHubActivity();
  initHighlightsMarquee();
  initContribAccordion();
}

function initAvatarSwitch() {
  const btn = document.getElementById('avatar-switch-btn');
  const img = document.getElementById('profile-avatar-img');
  if (!btn || !img) return;
  let idx = 0;
  btn.addEventListener('click', () => {
    playPopSound();
    idx = (idx + 1) % PORTFOLIO_DATA.personal.avatars.length;
    img.src = PORTFOLIO_DATA.personal.avatars[idx];
    btn.classList.toggle('flipped');
  });
}

function initRoleMorph() {
  if (roleInterval) clearInterval(roleInterval);
  const el = document.getElementById('role-morph-text');
  if (!el) return;
  const roles = PORTFOLIO_DATA.personal.roles;
  let idx = 0;

  const renderRole = (text) => {
    el.innerHTML = Array.from(text)
      .map(
        (ch, i) =>
          `<span class="role-char" style="animation-delay:${i * 28}ms">${ch === ' ' ? '&nbsp;' : ch}</span>`
      )
      .join('');
  };

  renderRole(roles[0]);
  roleInterval = setInterval(() => {
    idx = (idx + 1) % roles.length;
    renderRole(roles[idx]);
  }, 3000);
}

function animateCount(el, target) {
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / 900, 1);
    el.textContent = String(Math.floor(progress * (2 - progress) * target));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initVisitorCounter() {
  const el = document.getElementById('visitor-count');
  if (!el) return;

  const COUNTER_BASE = 'https://api.counterapi.dev/v1/prtbws/portfolio';
  let hasVisited = false;
  let fallback = 0;

  try {
    hasVisited = sessionStorage.getItem('prtbws_visited') === 'true';
    const stored = parseInt(localStorage.getItem('prtbws_view_count_v2') || '0', 10);
    fallback = Number.isNaN(stored) || stored < 0 ? 0 : stored;
  } catch {}

  const endpoint = hasVisited ? `${COUNTER_BASE}/` : `${COUNTER_BASE}/up`;

  fetch(endpoint)
    .then((res) => (res.ok ? res.json() : Promise.reject()))
    .then((data) => {
      const count = typeof data?.count === 'number' ? data.count : fallback;
      try {
        localStorage.setItem('prtbws_view_count_v2', String(count));
        if (!hasVisited) sessionStorage.setItem('prtbws_visited', 'true');
      } catch {}
      animateCount(el, count);
    })
    .catch(() => {
      animateCount(el, fallback);
    });
}

function initTechStack() {
  const tabsWrap = document.getElementById('tech-tabs');
  const grid = document.getElementById('tech-grid');
  if (!tabsWrap || !grid) return;

  const renderPills = (cat) => {
    const items = PORTFOLIO_DATA.techStack.filter(
      (t) => cat === 'all' || t.categories.includes(cat)
    );
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <a href="${item.href}" target="_blank" rel="noopener noreferrer" class="tech-pill" data-freq="${TECH_PIANO_FREQUENCIES[idx % TECH_PIANO_FREQUENCIES.length]}" style="--pill-color:${item.color}">
        <span class="tech-pill-dot"></span>
        <span>${item.name}</span>
      </a>`
      )
      .join('');

    grid.querySelectorAll('.tech-pill').forEach((pill) => {
      const freq = parseFloat(pill.getAttribute('data-freq'));
      pill.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) playNote(freq, 0.08);
      });
      pill.addEventListener('click', () => {
        if (window.matchMedia('(hover: none)').matches) playNote(freq, 0.08);
      });
    });
  };

  renderPills('all');

  tabsWrap.querySelectorAll('.tech-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      playNote(523.25, 0.04);
      tabsWrap.querySelectorAll('.tech-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderPills(btn.getAttribute('data-cat'));
    });
  });
}

function generateFallbackContributions() {
  const days = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const seed = (d.getFullYear() * 31 + d.getMonth() * 17 + d.getDate() * 13) % 19;
    let level = 0;
    let count = 0;
    if (seed > 15) { level = 4; count = 8 + (seed % 5); }
    else if (seed > 12) { level = 3; count = 5 + (seed % 3); }
    else if (seed > 8) { level = 2; count = 3 + (seed % 3); }
    else if (seed > 4) { level = 1; count = 1 + (seed % 2); }
    days.push({ date: d.toISOString().slice(0, 10), count, level });
  }
  return days;
}

function renderGitHubHeatmap(days) {
  const wrap = document.getElementById('github-activity');
  if (!wrap) return;

  const isLight = document.documentElement.classList.contains('dark');
  const palette = isLight
    ? ['#ebebeb', '#adadad', '#848484', '#4a4a4a', '#1a1a1a']
    : ['#1a1a1a', '#525252', '#8c8c8c', '#a7a7a7', '#ebebeb'];

  const total = days.reduce((sum, d) => sum + d.count, 0);
  const firstDate = new Date(days[0].date + 'T00:00:00');
  const padded = [...Array(firstDate.getDay()).fill(null), ...days];
  while (padded.length % 7 !== 0) padded.push(null);

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthLabels = [];
  let lastM = -1;
  weeks.forEach((col, wIdx) => {
    const valid = col.find((d) => d !== null);
    if (valid) {
      const m = new Date(valid.date + 'T00:00:00').getMonth();
      if (m !== lastM) {
        monthLabels.push({ label: months[m], left: wIdx * 14 });
        lastM = m;
      }
    }
  });

  wrap.innerHTML = `
    <div class="github-scroll scrollbar-hide" id="github-scroll">
      <div class="github-graph">
        <div class="github-months">
          ${monthLabels.map((m) => `<span class="github-month-label" style="left:${m.left}px">${m.label}</span>`).join('')}
        </div>
        <div class="github-weeks">
          ${weeks
            .map(
              (col) => `
            <div class="github-week">
              ${col
                .map((day) =>
                  day
                    ? `<div class="github-day" style="background:${palette[day.level]}" title="${day.count} contributions on ${day.date}" data-info="${day.count} contributions on ${day.date}"></div>`
                    : `<div class="github-day" style="background:transparent"></div>`
                )
                .join('')}
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
    <div class="github-meta">
      <span id="github-hover-info">${total} contributions in the last year</span>
      <div class="github-legend">
        <span>Less</span>
        ${palette.map((c) => `<span class="legend-sq" style="background:${c}"></span>`).join('')}
        <span>More</span>
      </div>
    </div>
  `;

  const scrollEl = document.getElementById('github-scroll');
  if (scrollEl) scrollEl.scrollLeft = scrollEl.scrollWidth;

  const infoEl = document.getElementById('github-hover-info');
  wrap.querySelectorAll('.github-day[data-info]').forEach((sq) => {
    sq.addEventListener('mouseenter', () => {
      if (infoEl) infoEl.textContent = sq.getAttribute('data-info');
    });
    sq.addEventListener('mouseleave', () => {
      if (infoEl) infoEl.textContent = `${total} contributions in the last year`;
    });
  });
}

function refreshGitHubPalette() {
  if (cachedContributions && document.getElementById('github-activity')) {
    renderGitHubHeatmap(cachedContributions);
  }
}

function initGitHubActivity() {
  if (cachedContributions) {
    renderGitHubHeatmap(cachedContributions);
    return;
  }
  fetch(`https://github-contributions-api.jogruber.de/v4/${PORTFOLIO_DATA.personal.githubUsername}?y=last`)
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((data) => {
      cachedContributions =
        Array.isArray(data?.contributions) && data.contributions.length > 0
          ? data.contributions
          : generateFallbackContributions();
      renderGitHubHeatmap(cachedContributions);
    })
    .catch(() => {
      cachedContributions = generateFallbackContributions();
      renderGitHubHeatmap(cachedContributions);
    });
}

function initHighlightsMarquee() {
  if (marqueeRaf) cancelAnimationFrame(marqueeRaf);
  const track = document.getElementById('highlights-track');
  if (!track) return;

  const base = PORTFOLIO_DATA.highlights;
  const items = [...base, ...base, ...base];
  track.innerHTML = items
    .map(
      (item) => `
    <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="highlight-card">
      <div class="highlight-head">
        <span class="highlight-platform">${item.platform}</span>
        <span class="highlight-handle">${item.handle}</span>
      </div>
      <div class="highlight-stat">${item.stat}</div>
      <p class="highlight-desc">${item.desc}</p>
    </a>`
    )
    .join('');

  let isHovered = false;
  let isDragging = false;
  let startX = 0;
  let scrollStart = 0;
  let draggedDist = 0;

  const singleSetWidth = track.children[base.length]?.offsetLeft || track.scrollWidth / 3;
  track.scrollLeft = singleSetWidth;

  const tick = () => {
    if (!isHovered && !isDragging && document.body.contains(track)) {
      track.scrollLeft += 0.6;
      if (singleSetWidth > 0 && track.scrollLeft >= 2 * singleSetWidth) {
        track.scrollLeft -= singleSetWidth;
      }
    }
    if (document.body.contains(track)) marqueeRaf = requestAnimationFrame(tick);
  };
  marqueeRaf = requestAnimationFrame(tick);

  track.addEventListener('mouseenter', () => { isHovered = true; });
  track.addEventListener('mouseleave', () => { isHovered = false; isDragging = false; });
  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX - track.offsetLeft;
    scrollStart = track.scrollLeft;
    draggedDist = 0;
  });
  track.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const walk = e.pageX - track.offsetLeft - startX;
    draggedDist = Math.abs(walk);
    track.scrollLeft = scrollStart - walk;
  });
  track.addEventListener('mouseup', () => { isDragging = false; });
  track.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (draggedDist > 6) e.preventDefault();
    });
  });
}

function initContribAccordion() {
  document.querySelectorAll('[data-contrib-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-contrib-btn');
      const panel = document.getElementById(`contrib-details-${id}`);
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));
      if (panel) panel.classList.toggle('open', !isOpen);
    });
  });
}

/* ==========================================================================
   SUB-PAGES (/projects, /experience, /contact, /blogs, /books, /favourites)
   ========================================================================== */
function backHomeHTML() {
  return `
    <a href="#/" class="back-home-link" data-route="/">
      <svg viewBox="0 0 512 512" width="14" height="14" fill="none" stroke="currentColor" stroke-width="48" stroke-linecap="round" stroke-linejoin="round">
        <path d="M244 400 100 256l144-144M120 256h292"/>
      </svg>
      <span>Home</span>
    </a>
  `;
}

function renderProjectsPage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Projects</h1>
        <p class="subpage-subtitle">Completed and pinned projects on GitHub spanning Rust CLI tooling, quantitative finance, and live macro dashboards.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="projects-grid" style="margin-top:16px">
        ${PORTFOLIO_DATA.projects.map((p) => projectCardHTML(p, 'grid-box')).join('')}
      </div>
    </div>
  `;
}

function renderExperiencePage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Experience</h1>
        <p class="subpage-subtitle">Education, hackathons, and engineering milestones.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="timeline-list">
        <div class="timeline-spine"></div>
        ${PORTFOLIO_DATA.experience
          .map(
            (item) => `
          <div class="timeline-item">
            <span class="timeline-node"></span>
            <p class="timeline-period">${item.period}</p>
            <h2 class="timeline-role">${item.role}</h2>
            <p class="timeline-org">${item.org}</p>
            <ul class="timeline-bullets">
              ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderContactPage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Contact</h1>
        <p class="subpage-subtitle">Reach out for backend engineering, AI/Data Science internships, or open-source collaborations.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <form class="contact-form" id="contact-form">
        <div class="form-field">
          <label class="form-label" for="cf-name">Name</label>
          <input id="cf-name" class="form-input" type="text" required placeholder="Your name" />
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-email">Email</label>
          <input id="cf-email" class="form-input" type="email" required placeholder="you@example.com" />
        </div>
        <div class="form-field">
          <label class="form-label" for="cf-msg">Message</label>
          <textarea id="cf-msg" class="form-textarea" required placeholder="Tell me about your idea or opportunity..."></textarea>
        </div>
        <button type="submit" class="cta-pill" style="margin-top:8px">
          <span class="cta-shimmer"></span>
          <span>Send Message</span>
        </button>
      </form>
    </div>
  `;

  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    playPopSound(880, 0.08);
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const msg = document.getElementById('cf-msg').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${subject}&body=${body}`;
  });
}

function renderBlogsPage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Blogs</h1>
        <p class="subpage-subtitle">Writing about AI, Data Science, algorithms, and systems on Hashnode.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="item-list">
        ${PORTFOLIO_DATA.blogs
          .map(
            (b) => `
          <a href="${b.url}" target="_blank" rel="noopener noreferrer" class="list-card">
            <span class="list-card-title">${b.title} ↗</span>
            <span class="list-card-meta">${b.meta}</span>
            <p class="list-card-desc">${b.desc}</p>
          </a>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderBooksPage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Books</h1>
        <p class="subpage-subtitle">Technical books and references shaping how I think about algorithms, systems, and ML.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="item-list">
        ${PORTFOLIO_DATA.books
          .map(
            (b) => `
          <div class="list-card">
            <span class="list-card-title">${b.title}</span>
            <span class="list-card-meta">${b.author}</span>
            <p class="list-card-desc">${b.note}</p>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderFavouritesPage() {
  const main = document.getElementById('app-main');
  main.innerHTML = `
    <div class="subpage-wrap rise-in">
      ${backHomeHTML()}
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div style="padding:28px 0">
        <h1 class="subpage-title">Favourites</h1>
        <p class="subpage-subtitle">Interests and pursuits beyond day-to-day coursework.</p>
      </div>
      <div class="section-band"><div class="section-band-inner"></div></div>
      <div class="item-list">
        ${PORTFOLIO_DATA.favourites
          .map(
            (f) => `
          <div class="list-card">
            <span class="list-card-title">${f.title}</span>
            <span class="list-card-meta">${f.meta}</span>
            <p class="list-card-desc">${f.desc}</p>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

/* ==========================================================================
   ROUTER & NAVIGATION
   ========================================================================== */
const ROUTES = {
  '/': renderHomePage,
  '/projects': renderProjectsPage,
  '/experience': renderExperiencePage,
  '/contact': renderContactPage,
  '/blogs': renderBlogsPage,
  '/books': renderBooksPage,
  '/favourites': renderFavouritesPage,
};

function getRouteFromHash() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function updateActiveNav(route) {
  const activeId =
    route === '/' ? 'home' : route === '/projects' ? 'projects' : route === '/experience' ? 'experience' : 'more';

  document.querySelectorAll('#desktop-nav-links [data-nav-id]').forEach((el) => {
    const isMatch = el.getAttribute('data-nav-id') === activeId;
    el.classList.toggle('active', isMatch);
    const existingDot = el.querySelector('.nav-dot');
    if (isMatch && !existingDot) {
      const dot = document.createElement('span');
      dot.className = 'nav-dot';
      el.appendChild(dot);
    } else if (!isMatch && existingDot) {
      existingDot.remove();
    }
  });
}

function navigateTo(route) {
  const target = ROUTES[route] ? route : '/';
  if (window.location.hash !== `#${target}`) {
    window.location.hash = target;
  } else {
    renderRoute(target);
  }
}

function renderRoute(route) {
  if (roleInterval) { clearInterval(roleInterval); roleInterval = null; }
  if (marqueeRaf) { cancelAnimationFrame(marqueeRaf); marqueeRaf = null; }

  const renderer = ROUTES[route] || renderHomePage;
  renderer();
  updateActiveNav(route);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('DOMContentLoaded', () => {
  setupAudioUnlock();

  document.getElementById('theme-toggle-desktop')?.addEventListener('click', (e) => toggleTheme(e.currentTarget));
  document.getElementById('theme-toggle-mobile')?.addEventListener('click', (e) => toggleTheme(e.currentTarget));

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDropdown = document.getElementById('mobile-dropdown');
  const mobileWrap = document.getElementById('nav-mobile-wrap');

  mobileBtn?.addEventListener('click', () => {
    const next = mobileBtn.getAttribute('aria-expanded') !== 'true';
    mobileBtn.setAttribute('aria-expanded', String(next));
    mobileDropdown?.classList.toggle('open', next);
  });

  document.addEventListener('mousedown', (e) => {
    if (mobileWrap && !mobileWrap.contains(e.target)) {
      mobileBtn?.setAttribute('aria-expanded', 'false');
      mobileDropdown?.classList.remove('open');
    }
  });

  document.body.addEventListener('click', (e) => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    mobileBtn?.setAttribute('aria-expanded', 'false');
    mobileDropdown?.classList.remove('open');
    navigateTo(link.getAttribute('data-route'));
  });

  window.addEventListener('hashchange', () => {
    renderRoute(getRouteFromHash());
  });

  renderRoute(getRouteFromHash());
});
