import { PersonalInfo, ProjectItem, WritingItem } from '../types';

export const PERSONAL_INFO: PersonalInfo = {
  name: "Dhaneshwar",
  title: "Independent Technologist & Product Builder",
  platformName: "Independent Innovation Lab",
  tagline: "Technology. Products. Research. Ventures.",
  secondaryTagline: "Explore. Experiment. Engineer. Evolve.",
  headline: "Building ideas into meaningful work.",
  intro: "I'm Dhaneshwar, an independent technologist and entrepreneurial builder interested in exploring ideas, developing technology and creating meaningful products. My interests span software engineering, artificial intelligence, product development, emerging technologies, research and entrepreneurship. I enjoy understanding problems, exploring technical possibilities and developing practical solutions.",
  bio: [
    "I'm Dhaneshwar, an Information Technology graduate interested in building technology and exploring opportunities at the intersection of software, products and business.",
    "My interests include artificial intelligence, software engineering, product development, data systems, embedded technologies and emerging innovations.",
    "I enjoy exploring how technology can be applied to practical problems, how products are developed and how ideas can evolve into useful solutions.",
    "Beyond technology, I am interested in entrepreneurship, business models, market opportunities and venture building.",
    "The Independent Innovation Lab is my space to explore these interests, document my work and develop ideas into practical outcomes."
  ],
  philosophy: "Explore problems before building solutions. Approach technology with curiosity, develop with purpose and continuously experiment with new possibilities.",
  email: "dhanesh10war@gmail.com",
  socials: [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/dhaneshwar-r/",
      handle: "dhaneshwar-r"
    },
    {
      name: "GitHub",
      url: "https://github.com/Dhanesh10war",
      handle: "Dhanesh10war"
    },
    {
      name: "Email",
      url: "mailto:dhanesh10war@gmail.com",
      handle: "dhanesh10war@gmail.com"
    }
  ],
  education: {
    degree: "Bachelor of Technology",
    specialization: "Information Technology",
    institution: "A.V.C. College of Engineering",
    university: "Anna University",
    cgpa: "7.55"
  },
  currentFocus: {
    heading: "What I'm Exploring",
    description: "Exploring new technologies, understanding problems, developing product ideas and studying opportunities to build useful solutions."
  },
  areasOfFocus: [
    {
      id: "technology",
      title: "Technology",
      tagline: "Software, Intelligence & Systems",
      description: "Exploring software engineering, artificial intelligence, intelligent systems, data technologies and emerging technological developments.",
      tags: ["Software Engineering", "Artificial Intelligence", "Data Systems", "Emerging Tech"],
      icon: "Cpu",
      accentColor: "from-blue-600/20 via-cyan-500/10 to-transparent"
    },
    {
      id: "products",
      title: "Products",
      tagline: "Discovery, Design & Execution",
      description: "Exploring product discovery, problem identification, product development, experimentation and commercialization.",
      tags: ["Product Discovery", "Problem Framing", "Experimentation", "Prototyping"],
      icon: "Layers",
      accentColor: "from-emerald-600/20 via-teal-500/10 to-transparent"
    },
    {
      id: "research",
      title: "Research",
      tagline: "Industries, Markets & Concepts",
      description: "Studying technologies, industries, markets, emerging opportunities and new ideas.",
      tags: ["Market Analysis", "Emerging Opportunities", "Industry Studies", "Deep Dives"],
      icon: "Compass",
      accentColor: "from-purple-600/20 via-indigo-500/10 to-transparent"
    },
    {
      id: "ventures",
      title: "Ventures",
      tagline: "Entrepreneurship & Business Models",
      description: "Exploring entrepreneurship, business models, venture building, business strategy and opportunities across industries.",
      tags: ["Venture Building", "Business Strategy", "Business Models", "Opportunity Mapping"],
      icon: "TrendingUp",
      accentColor: "from-amber-600/20 via-orange-500/10 to-transparent"
    },
    {
      id: "ideas",
      title: "Ideas & Communication",
      tagline: "Storytelling & Knowledge Sharing",
      description: "Knowledge sharing, writing, visual storytelling, educational content and communicating complex ideas.",
      tags: ["Knowledge Sharing", "Technical Writing", "Visual Storytelling", "Idea Synthesis"],
      icon: "Lightbulb",
      accentColor: "from-rose-600/20 via-pink-500/10 to-transparent"
    }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chunklens',
    category: 'products',
    title: 'ChunkLens',
    tagline: 'Client-Side Document Chunking, Token Cost Workbench & Interactive RAG Academy',
    description:
      'An in-browser diagnostic workbench for Retrieval-Augmented Generation pipelines. Enables AI/ML engineers to inspect chunk boundaries, BPE token variance, and lexical similarity heatmaps before embedding, paired with a 29-lesson interactive RAG Academy.',
    badge: 'v1.0.0 Flagship',
    role: 'Founder, Product Lead & Architect',
    year: '2026',
    featured: true,
    accentColor: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    link: 'https://chunklensdev.vercel.app',
    image: '/Chunklens_LandingPage.png',
    metrics: [
      { label: 'Test Suite', value: '433 Passing' },
      { label: 'Entry JS', value: '12.58 kB gz' },
      { label: 'RAG Academy', value: '29 Lessons' },
    ],
    tags: [
      'React 18',
      'TypeScript 5.6',
      'Vite 6',
      'js-tiktoken',
      'pdfjs-dist v6',
      'Web Workers',
      'WCAG 2.2 AA',
    ],
    highlights: [
      '100% client-side compute via Web Workers and WebAssembly with zero document transmission to external servers.',
      'Exact BPE tokenization (o200k_base, cl100k_base) paired with multi-model embedding cost projections.',
      '5 schema- and syntax-aware splitting algorithms with live N x N pairwise TF-IDF similarity heatmaps.',
      'Verified across 433 passing tests in 44 suites, Playwright cross-browser checks, and axe-core WCAG 2.2 AA audits.',
    ],
    caseStudy: {
      role: 'Founder, Product Lead & Architect',
      version: 'v1.0.0',
      license: 'MIT',
      executivePitch:
        'ChunkLens solves a critical blind spot in Retrieval-Augmented Generation (RAG) engineering: developers tune chunk sizes and overlap blindly in scripts, only discovering mid-sentence context shear, broken markdown or table structures, and token-cost bloat after paying to embed and index documents into a vector database. ChunkLens delivers an instant, zero-egress in-browser diagnostic workbench paired with a 29-lesson interactive RAG Academy.',
      kpis: [
        {
          label: 'Verification Depth',
          value: '433 Tests',
          sublabel: 'Across 44 automated suites',
          accent: 'default',
        },
        {
          label: 'Entry Bundle',
          value: '12.58 kB gz',
          sublabel: '36.57 kB raw entry chunk',
          accent: 'default',
        },
        {
          label: 'Interactive Learning',
          value: '29 Lessons',
          sublabel: 'RAG Academy modules M0 to M8',
          accent: 'default',
        },
        {
          label: 'Data Privacy',
          value: '0 Server Egress',
          sublabel: '100% browser Web Worker & WASM',
          accent: 'emerald',
        },
      ],
      problems: [
        {
          painPoint: 'Silent Retrieval Degradation',
          rootCause:
            'Splitting mid-sentence, across markdown code fences, or detaching CSV/JSON headers destroys semantic coherence.',
          solution:
            '5 schema- and syntax-aware splitters with live boundary diagnostics and overlap ribbons.',
        },
        {
          painPoint: 'Token Cost Blindness',
          rootCause:
            'Engineers estimate chunk sizes in characters while embedding APIs bill on BPE tokens, and overlap multiplies ingested tokens.',
          solution:
            'Exact BPE counting (o200k_base, cl100k_base), multi-model variance matrix, and real-time embedding cost projections.',
        },
        {
          painPoint: 'Zero Boundary Visibility',
          rootCause:
            'Inspecting 50 to 100+ chunks in terminal logs makes it hard to spot redundant overlap (>70%) or disconnected orphan chunks.',
          solution:
            'Interactive Visual Canvas (Stream, Cards, A/B comparison) and an N x N Pairwise Lexical Similarity Heatmap.',
        },
        {
          painPoint: 'Enterprise Privacy Friction',
          rootCause:
            'Teams cannot paste confidential contracts, 10-Ks, or proprietary codebases into third-party SaaS playgrounds.',
          solution:
            '100% client-side execution via Web Workers and WebAssembly; documents never leave the browser.',
        },
        {
          painPoint: 'Slow Team Onboarding',
          rootCause:
            'Developers copy boilerplate splitter settings without understanding parent-child retrieval, RRF, or overlap physics.',
          solution:
            '29-lesson RAG Academy (M0 to M8) with embedded live chunking sandboxes and mastery quizzes.',
        },
      ],
      tradeoffs: [
        {
          id: 'client-compute',
          title: '100% Client-Side Compute vs. Hosted Backend',
          decision:
            'Run PDF parsing (pdfjs-dist), BPE tokenization (js-tiktoken), chunking (Web Worker), and similarity scoring entirely inside the browser.',
          rationale:
            'Eliminates server compute COGS ($0/month static hosting on Vercel and Cloudflare Pages), removes login walls for instant PLG activation, and guarantees enterprise document privacy.',
          guardrail:
            'Honest limitations documented: browser heap limits (~50 MB files) and no client-side OCR on scanned or image-only PDFs without an embedded text layer.',
        },
        {
          id: 'tfidf-matrix',
          title: 'In-Browser TF-IDF Cosine Matrix vs. External Neural Embeddings',
          decision:
            'Compute the N x N pairwise chunk similarity heatmap and adjacent-neighbor boundary continuity scores using in-browser L2-normalized TF-IDF vectorization rather than calling remote embedding APIs.',
          rationale:
            'Delivers instant sub-second diagnostic feedback (for example, 64 adjacent transitions across a 65-chunk catalog) with zero API key setup or network egress.',
          guardrail:
            'Explicitly labeled as lexical / TF-IDF similarity rather than dense neural embeddings to maintain technical credibility with ML engineers.',
        },
        {
          id: 'truthful-precision',
          title: 'Truthful Precision Over Marketing Hype',
          decision:
            'Differentiate exact BPE tokenizers (o200k_base, cl100k_base marked isExact: true) from proportional heuristic estimates for Claude, Gemini, Llama, and Cohere (isExact: false).',
          rationale:
            'Developer tools lose trust immediately if metrics misrepresent exactness. All launch claims were audited against a strict truth register, updating CSP copy so the optional enterprise waitlist modal never contradicts privacy claims.',
          guardrail:
            'Strict Content Security Policy (connect-src self and explicit form endpoint only) verified via automated egress testing.',
        },
        {
          id: 'dual-wedge',
          title: 'Dual Growth Wedge (Utility + Education to Enterprise Funnel)',
          decision:
            'Architect three focused surfaces: Editorial Landing Page (/), Pro Diagnostics Workbench (/?view=app), and the 29-lesson RAG Academy (/?view=learn).',
          rationale:
            'Free open-source PLG workbench drives organic developer adoption while ProWaitlistModal captures high-intent leads for batch directory ingestion, CI/CD chunk quality linters, and air-gapped enterprise self-hosting.',
          guardrail:
            'Zero gated core functionality on the open-source diagnostic engine.',
        },
      ],
      capabilities: [
        {
          id: 'splitters',
          title: '5 Configurable Splitting Algorithms',
          summary:
            'Schema- and syntax-aware segmentation across prose, structured markup, and tabular data.',
          details: [
            'Recursive Character (LangChain hierarchy: double newline, newline, sentence, words)',
            'Markdown Header AST (preserves H1-H6 breadcrumbs and protects fenced code blocks)',
            'Tabular CSV / JSON / JSONL (auto-prepends schema definitions to every chunk)',
            'Sentence Boundary (LlamaIndex-aligned grammatical splitting with strict size caps)',
            'Fixed-Size Sliding Window (strict character or token windows)',
          ],
          icon: 'scissors',
        },
        {
          id: 'token-cost',
          title: 'Multi-Model Tokenizer & Cost Matrix',
          summary:
            'Exact BPE counts paired with scale cost forecasting across major embedding providers.',
          details: [
            'Exact o200k_base and cl100k_base BPE tokenization alongside Claude, Gemini, Llama, and Cohere estimates',
            'Real-time cost projection across OpenAI text-embedding-3-small, text-embedding-3-large, Cohere Embed v3, and Voyage AI',
            'Projections modeled at 10k and 100k document scale accounting for overlap multipliers',
          ],
          icon: 'calculator',
        },
        {
          id: 'visual-canvas',
          title: 'Visual Canvas, A/B Diff & Pro Inspector',
          summary:
            'High-density visual debugging tools built for inspecting chunk structure at a glance.',
          details: [
            '8-hue OKLCH chunk bands with diagonal-hatch overlap ribbons across Stream and Card views',
            '320px Pro Inspector displaying character offsets, density (ch/tok), and cut-reason diagnostics',
            'Side-by-side A/B variant comparison and Cmd+K Command Palette',
          ],
          icon: 'sliders-horizontal',
        },
        {
          id: 'similarity-heatmap',
          title: 'Pairwise Similarity Heatmap',
          summary:
            'Instant N x N lexical continuity matrix to surface redundancy and semantic breaks.',
          details: [
            '2D matrix with uniform 44px sticky header grid pitch and locked corner headers',
            'Adjacent boundary continuity sparkline across chunk transitions',
            'Automatic redundancy flagging (>70% overlap) and orphan chunk isolation',
          ],
          icon: 'grid-3x3',
        },
        {
          id: 'ingestion',
          title: 'Intelligent Document Ingestion',
          summary:
            'Zero-upload local parsing with format detection and strategy auto-alignment.',
          details: [
            'Magic-byte (%PDF-) and content heuristics across PDF, Markdown, CSV/TSV, JSON/JSONL, and source code (.py, .ts, .js, .go, .sql)',
            'Client-side PDF text extraction via pdfjs-dist v6 inside isolated browser memory',
            'Automatically aligns optimal splitting strategy upon file drop',
          ],
          icon: 'lock',
        },
        {
          id: 'code-export',
          title: 'One-Click Code & Dataset Export',
          summary:
            'Production-ready code generation synchronized directly with live UI parameters.',
          details: [
            'Drop-in code snippets for Python (LangChain), Python (LlamaIndex), TypeScript (LangChain.js), and Native Python',
            'Full JSON chunk dataset export with metadata and byte offsets',
            'Formula-injection sanitized RFC-4180 CSV export',
          ],
          icon: 'file-code-2',
        },
      ],
      outcomes: [
        {
          category: 'Correctness & Data Integrity',
          headline: 'Resolved overlap desync, cost underreporting & matrix pitch drift',
          details:
            'Fixed overlap slider clamping when chunkSize shrinks, switched ingestion cost math from raw document tokens to total chunk tokens including overlap, eliminated hardcoded strategy exporters, and stabilized 65+ chunk heatmap scrolling with uniform 44px grid pitch.',
          metricBadge: 'v0.1.0 to v1.0.0',
        },
        {
          category: 'Security & Reliability Hardening',
          headline: 'CVE-2026-16633 remediation & strict zero-egress CSP',
          details:
            'Upgraded pdfjs-dist (5.6.205 to 6.5.438), disabled embedded PDF scripting/eval (enableScripting: false, isEvalSupported: false), prevented detached ArrayBuffer crashes, self-hosted Inter and JetBrains Mono fonts, and added CSV formula-injection sanitization tests.',
          metricBadge: 'CVE Remediated',
        },
        {
          category: 'Performance & Bundle Engineering',
          headline: 'Entry JS reduced from 136.00 kB to 36.57 kB raw (12.58 kB gzip)',
          details:
            'Implemented lazy-loaded route and modal code splitting bringing total ?view=app initial JS to 152.81 kB (under 165 kB budget) and CSS to 44.16 kB (under 45.0 kB budget), plus memoized tokenization caching for smooth slider dragging.',
          metricBadge: '12.58 kB gz Entry',
        },
        {
          category: 'Quality & Accessibility Verification',
          headline: '433 passing tests across 44 suites with WCAG 2.2 AA compliance',
          details:
            'Expanded coverage from 6 tests to 433 tests covering property invariants, boundary checks, ReDoS protection, worker errors, and persistence, alongside 16 Playwright cross-browser tests, egress verification, and axe-core contrast audits (6.29:1 dark / 7.90:1 light).',
          metricBadge: '433 Tests Passed',
        },
      ],
      surfaces: [
        {
          route: '/',
          title: 'Editorial Landing Page',
          description:
            'Interactive 3-column playground simulation demonstrating live chunking and token cost diagnostics on first visit.',
        },
        {
          route: '/?view=app',
          title: 'Pro Diagnostics Workbench',
          description:
            'Full multi-algorithm workbench with A/B comparison, OKLCH chunk canvas, 320px inspector, similarity heatmap, and code export.',
        },
        {
          route: '/?view=learn',
          title: 'Interactive RAG Academy',
          description:
            '29-lesson curriculum (M0 to M8) featuring V1PipelineFlowExplorer, V2ChunkSandbox, and interactive mastery checks.',
        },
      ],
      distributionAssets: [
        'Deterministic 1080p 60fps Playwright + FFmpeg launch trailer (45.2s hero cut, 30s cut, and 9:16 vertical cut)',
        'Audited technical claim register (docs/launch/claim-sheet.md) backing every performance and privacy metric',
        'Multi-channel developer launch kit for Product Hunt, Hacker News, and technical communities',
      ],
      nextHorizon: [
        'Multi-file and repository batch ingestion with corpus-wide token budgeting',
        'GitHub Action and CLI chunk-regression linter (chunklens check) for production RAG CI/CD',
        'Air-gapped Docker and self-hosted enterprise package with optional neural embedding and OCR adapters',
      ],
    },
  },
];

// Architecture supports future research and writings. Initial launch: Empty per Content Governance.
export const WRITINGS: WritingItem[] = [];
