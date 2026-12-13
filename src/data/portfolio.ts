export interface ProjectCaseStudy {
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  role: string;
  featured?: boolean;
  summary: string;
  technologies: string[];
  liveUrl?: string;
  previewTheme: "varit" | "restaurant" | "secure-docs" | "vision" | "recommendation";
  metadata: {
    label: string;
    value: string;
  }[];
  overview: string;
  problemStatement: string;
  architecture: {
    title: string;
    description: string;
    layers: { name: string; detail: string }[];
  };
  journeyAndDecisions: {
    title: string;
    detail: string;
  }[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
  highlights: string[];
  placeholderNote?: string;
}

export const SITE_META = {
  name: "Ritesh Bisen",
  wordmark: "RITESH BISEN.",
  identity: "AI & Technology Entrepreneur",
  positioning: "AI & Technology Entrepreneur | Product Builder | Founder",
  tagline: "Building ideas into technology.",
  supportingStatement: "Curiosity-driven. Technology-focused. Built to create.",
  intro:
    "I'm Ritesh Bisen, an AI & Technology Entrepreneur exploring the intersection of artificial intelligence, software engineering and product innovation.",
  aboutIntro:
    "I'm Ritesh Bisen, an AI and technology enthusiast interested in building meaningful products, exploring emerging technologies, and turning ideas into practical solutions.",
  location: "Raipur, Chhattisgarh, India",
  availability: "Open to AI/ML engineering, product & business development opportunities",
  cyclingWords: [
    "meaningful products.",
    "practical AI.",
    "scalable systems.",
    "ideas into reality.",
  ],
};

export const CONTACT_INFO = {
  email: "riteshbisen2005@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=riteshbisen2005@gmail.com",
  phone: "+91 7747969663",
  linkedin: "https://www.linkedin.com/in/ritesh-bisen-7b6bb7317/",
  github: "https://github.com/RiteshBisen",
  resumeHref: "/resume.pdf",
};

export const MARQUEE_ITEMS_PRIMARY = [
  "PYTHON",
  "MACHINE LEARNING",
  "GENERATIVE AI",
  "LLMS & NLP",
  "NEXT.JS & REACT",
  "FASTAPI & REST APIS",
];

export const MARQUEE_ITEMS_SECONDARY = [
  "DATA ANALYSIS & EDA",
  "MARKET RESEARCH",
  "PANDAS & SCIKIT-LEARN",
  "BUSINESS DEVELOPMENT",
  "FLASK",
  "GIT & GITHUB",
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    index: "01",
    slug: "varit-iq",
    title: "VARIT IQ: AI-POWERED ASSESSMENT PLATFORM",
    shortTitle: "Varit IQ",
    category: "Founder & CTO • Feb 2026 — Present",
    role: "Founder & CTO",
    featured: true,
    summary:
      "Founded and developed an AI-powered assessment platform using Python, FastAPI, and Google Gemini GenAI for automated assessment generation from study materials.",
    technologies: ["Next.js", "FastAPI", "Python", "Google Gemini GenAI"],
    liveUrl: "https://varitiq.in",
    previewTheme: "varit",
    metadata: [
      { label: "Role", value: "Founder & CTO" },
      { label: "Timeline", value: "Feb 2026 — Present" },
      { label: "Core Stack", value: "Next.js, FastAPI, Python" },
      { label: "AI Engine", value: "Google Gemini GenAI" },
      { label: "Website", value: "varitiq.in" },
    ],
    overview:
      "Founded and developed an AI-powered assessment platform using Python, FastAPI, and Google Gemini GenAI, enabling automated assessment generation from study materials across different question formats and difficulty levels.",
    problemStatement:
      "Students spend hours reviewing static notes and textbooks without an immediate, structured way to test comprehension against their exact syllabus or uploaded material.",
    architecture: {
      title: "End-to-End Assessment Pipeline",
      description:
        "Contributed to end-to-end application development, API integration, and product architecture while translating AI capabilities into practical user-focused solutions.",
      layers: [
        {
          name: "Client Interface (Next.js)",
          detail:
            "Responsive assessment workspace handling study material uploads, personalized question formats, and instant feedback.",
        },
        {
          name: "API & Orchestration (FastAPI / Python)",
          detail:
            "Handles document ingestion, text extraction, and structured prompt pipelines for multiple difficulty levels.",
        },
        {
          name: "Generative AI (Google Gemini GenAI)",
          detail:
            "Generates personalized assessments grounded directly in uploaded study materials.",
        },
      ],
    },
    journeyAndDecisions: [
      {
        title: "Multiple Question Formats & Difficulty Levels",
        detail:
          "Integrated Generative AI capabilities to generate personalized assessments supporting different question formats and difficulty levels.",
      },
      {
        title: "End-to-End Product Architecture",
        detail:
          "Led application development, API integration, and product architecture from initial concept through live deployment at varitiq.in.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Maintaining factual grounding and relevance when converting diverse study materials into assessments.",
        solution:
          "Designed structured context extraction and schema-constrained generation pipelines with Google Gemini GenAI.",
      },
    ],
    highlights: [
      "Automated assessment generation from study materials",
      "Supports multiple question formats and difficulty levels",
      "Built with Next.js, FastAPI, Python, and Google Gemini GenAI",
    ],
  },
  {
    index: "02",
    slug: "secure-document-management",
    title: "SAKSH – SECURE DIGITAL DOCUMENT MANAGEMENT SYSTEM",
    shortTitle: "SAKSH",
    category: "Smart India Hackathon • Aug 2026 — Present",
    role: "Full-Stack & Security Developer",
    summary:
      "Secure digital document management platform for legal and investigation workflows with RBAC, MFA, SHA-256 hashing, AES-256 encryption, and Solidity verification.",
    technologies: ["Python", "FastAPI", "Flutter", "SQLite", "Solidity", "SHA-256", "AES-256", "OCR"],
    previewTheme: "secure-docs",
    metadata: [
      { label: "Context", value: "Smart India Hackathon" },
      { label: "Timeline", value: "Aug 2026 — Present" },
      { label: "Backend & App", value: "FastAPI, Flutter, SQLite" },
      { label: "Security", value: "SHA-256, AES-256, RBAC, MFA" },
      { label: "Verification", value: "Solidity & OCR" },
    ],
    overview:
      "Developed a secure digital document management platform for legal and investigation workflows, featuring role-based access control (RBAC), multi-factor authentication (MFA), document versioning, and tamper detection.",
    problemStatement:
      "Legal and investigation teams handle sensitive case files that require strict confidentiality, verifiable integrity, and protection against unauthorized access or tampering.",
    architecture: {
      title: "Full-Stack Web & Mobile Security Architecture",
      description:
        "Built a full-stack web and mobile application using FastAPI, Flutter, and SQLite, incorporating Solidity-based document hash verification and audit logging.",
      layers: [
        {
          name: "Web & Mobile Clients (Flutter / OCR)",
          detail:
            "Cross-platform interface with OCR support for digitizing and managing legal and investigation documents.",
        },
        {
          name: "API & Access Control (FastAPI / Python / SQLite)",
          detail:
            "Enforces Role-Based Access Control (RBAC), Multi-Factor Authentication (MFA), and document versioning.",
        },
        {
          name: "Encryption & Integrity (SHA-256, AES-256, Solidity)",
          detail:
            "Implements SHA-256 document hashing, AES-256 encryption, tamper detection, and Solidity-based hash verification with audit logging.",
        },
      ],
    },
    journeyAndDecisions: [
      {
        title: "Defense-in-Depth Document Security",
        detail:
          "Combined AES-256 encryption at rest with SHA-256 hashing and Solidity verification so any tampering is immediately detectable.",
      },
      {
        title: "Cross-Platform Accessibility",
        detail:
          "Paired a FastAPI backend with Flutter and SQLite to support both web and mobile investigation workflows.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Ensuring verifiable chain-of-custody and tamper resistance for sensitive legal records.",
        solution:
          "Implemented SHA-256 document hashing backed by Solidity-based hash verification and detailed audit logging.",
      },
    ],
    highlights: [
      "Role-Based Access Control (RBAC), MFA & document versioning",
      "SHA-256 hashing, AES-256 encryption & tamper detection",
      "Full-stack FastAPI, Flutter, SQLite & Solidity verification",
    ],
  },
  {
    index: "03",
    slug: "computer-vision-object-detection",
    title: "AI-BASED MILK CRATE INSPECTION & ANOMALY DETECTION",
    shortTitle: "Milk Crate AI",
    category: "Academic Project • Aug 2026 — Present",
    role: "Computer Vision & ML Developer",
    summary:
      "Real-time YOLO-based object detection system for milk packet counting, crate inspection, and unexpected object detection with automatic audio alerts.",
    technologies: ["Python", "YOLOv8", "YOLO11", "YOLO26", "PyTorch", "OpenCV"],
    previewTheme: "vision",
    metadata: [
      { label: "Context", value: "Academic Project" },
      { label: "Timeline", value: "Aug 2026 — Present" },
      { label: "Models", value: "YOLOv8, YOLO11, YOLO26" },
      { label: "Framework", value: "Python, PyTorch, OpenCV" },
      { label: "Feature", value: "Real-Time Audio Alerts" },
    ],
    overview:
      "Developed a YOLO-based object detection system using multiple model versions for real-time milk packet and crate detection through a laptop webcam, supporting automated visual inspection and quality control.",
    problemStatement:
      "Manual inspection of milk crates for missing packets or unexpected foreign objects is slow and prone to human oversight.",
    architecture: {
      title: "Real-Time Webcam Inspection Pipeline",
      description:
        "End-to-end computer vision pipeline built with Python, PyTorch, and OpenCV running multiple YOLO model versions.",
      layers: [
        {
          name: "Live Video Capture (OpenCV)",
          detail:
            "Streams and preprocesses real-time frames from a laptop webcam for low-latency inspection.",
        },
        {
          name: "Multi-Version Detection (YOLOv8 / YOLO11 / YOLO26 / PyTorch)",
          detail:
            "Automated object detection and packet counting to monitor crate contents and identify unexpected objects.",
        },
        {
          name: "Quality Control Alerting",
          detail:
            "Integrated an automatic audio alert mechanism to notify users immediately when unexpected objects are detected.",
        },
      ],
    },
    journeyAndDecisions: [
      {
        title: "Evaluating Multiple YOLO Versions",
        detail:
          "Tested YOLOv8, YOLO11, and YOLO26 in PyTorch to balance detection accuracy and real-time webcam frame rates.",
      },
      {
        title: "Instant Operator Feedback",
        detail:
          "Added automatic audio alerts alongside visual bounding boxes so anomalies are caught without staring at the screen.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge:
          "Reliably counting packed milk packets while flagging unexpected objects in real time.",
        solution:
          "Combined OpenCV frame processing with fine-tuned YOLO object detection and automated anomaly audio triggers.",
      },
    ],
    highlights: [
      "Real-time milk packet & crate detection via webcam",
      "Automated packet counting & unexpected object detection",
      "Automatic audio alert mechanism for quality control",
    ],
  },
];

export const ABOUT_DATA = {
  bioParagraphs: [
    "I'm Ritesh Bisen, a final-year B.Tech student specializing in Artificial Intelligence & Machine Learning at Shri Shankaracharya Institute of Professional Management & Technology, Raipur (2023–2027).",
    "On the technical side, I build AI-powered applications and data-driven systems using Python (Advanced), Machine Learning, Generative AI, LLMs, NumPy, Pandas, Scikit-learn, FastAPI, Flask, React.js, and Next.js.",
    "On the business side, I bring hands-on experience in product strategy, market & competitor research, user surveys, Exploratory Data Analysis (EDA), and business development—proven through founding Varit IQ.",
    "Beyond academics, I actively compete and lead—as a finalist at SunHacks 2026 and TECHNOVA 2026, Story & Scripting Incharge at the SSIPMT Film Committee, and Co-Ordinator at Ministry of Moments.",
  ],
  philosophy:
    "Great products happen where sharp AI engineering meets real customer understanding and data-driven business execution.",
  details: [
    { label: "Location", value: "Raipur, Chhattisgarh, India" },
    { label: "Degree", value: "B.Tech in AI & ML (2023–2027)" },
    { label: "Institution", value: "SSIPMT, Raipur" },
    { label: "Venture", value: "Founder & CTO — Varit IQ" },
    { label: "Schooling", value: "MVM - I, Raipur (12th PCM '23, 10th '21)" },
  ],
};

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  type: "Founder" | "Education" | "Experience" | "Leadership" | "Placeholder";
  description: string;
  tags?: string[];
  isPlaceholder?: boolean;
}

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    period: "Feb 2026 — Present",
    role: "Founder & CTO",
    organization: "Varit IQ: AI-Powered Assessment Platform (varitiq.in)",
    type: "Founder",
    description:
      "Founded and developed an AI-powered assessment platform using Next.js, FastAPI, Python, and Google Gemini GenAI. Led end-to-end application architecture, personalized multi-format assessment generation, product strategy, user surveys & competitor research, market positioning, and digital outreach.",
    tags: ["Next.js", "FastAPI", "Google Gemini GenAI", "Product Strategy", "Business Development"],
  },
  {
    period: "2023 — 2027",
    role: "B.Tech in Artificial Intelligence & Machine Learning",
    organization: "Shri Shankaracharya Institute of Professional Management & Technology, Raipur",
    type: "Education",
    description:
      "Final-year undergraduate specializing in AI & ML, combining Python programming, machine learning, neural networks, and data analytics with product building, hackathons, and campus leadership.",
    tags: ["AI & ML", "Data Analysis", "Python", "LLMs"],
  },
  {
    period: "2023 — 2026",
    role: "Story & Scripting Incharge • Production Manager",
    organization: "SSIPMT Film Committee",
    type: "Leadership",
    description:
      "Served in two key roles alongside B.Tech at SSIPMT: Production Manager during 2nd year, and Story & Scripting Incharge across 3rd and 4th year—crafting visual narratives and managing film committee productions.",
    tags: [
      "Story & Scripting Incharge (3rd–4th Year)",
      "Production Manager (2nd Year)",
      "SSIPMT",
    ],
  },
  {
    period: "2021 & 2023",
    role: "Higher Secondary (12th, PCM) & Secondary Education (10th)",
    organization: "Maharishi Vidya Mandir - I, Raipur (CBSE)",
    type: "Education",
    description:
      "Completed Higher Secondary Education (12th, PCM) in 2023 and Secondary Education (10th) in 2021 under CBSE.",
    tags: ["CBSE", "PCM"],
  },
];

export interface AchievementItem {
  index: string;
  title: string;
  category: string;
  description: string;
  statusNote?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: "01",
    title: "SunHacks 2026 Finalist — Sandip University, Nashik",
    category: "36-Hour GenAI Hackathon",
    description:
      "Finalist at SunHacks 2026, a 36-hour international Generative AI & AI/ML hackathon at Sandip University, Nashik, competing among thousands of registrations and over a thousand on-site hackers.",
  },
  {
    index: "02",
    title: "Co-Ordinator — Ministry of Moments",
    category: "Cultural Leadership",
    description:
      "Coordinated flagship live cultural properties in Raipur under Ministry of Moments (8E Networks), including Kavya Kumbh Seasons 1 & 2 (poetry & literature festival) and Sound of Soul 3.0 featuring artists like Mame Khan, Yugm & Faheem Abdullah.",
  },
  {
    index: "03",
    title: "TECHNOVA 2026 Finalist — TSM, Madurai",
    category: "National Finale",
    description:
      "Finalist at Thiagarajar School Of Management, Madurai — turning ideas into impactful products & transforming products into successful businesses.",
  },
  {
    index: "04",
    title: "Founder & CTO — Varit IQ",
    category: "Entrepreneurship",
    description:
      "Built and launched an AI-powered assessment platform (varitiq.in) from 0 to 1, combining generative AI engineering with market research and business development.",
  },
];

export interface SkillCategory {
  title: string;
  code: string;
  description: string;
  items: string[];
}

export const SKILLS_CATEGORIES: SkillCategory[] = [
  {
    title: "AI, ML & Deep Learning",
    code: "CAT // 01",
    description:
      "Machine learning fundamentals, model training, neural networks, and generative AI.",
    items: [
      "Machine Learning",
      "Supervised & Unsupervised Learning",
      "Neural Networks",
      "Generative AI",
      "Large Language Models (LLMs)",
      "NLP",
      "Scikit-learn",
      "Model Training",
    ],
  },
  {
    title: "Data Analysis & Research",
    code: "CAT // 02",
    description:
      "Statistical and exploratory analysis turning raw datasets into clear decisions.",
    items: [
      "Exploratory Data Analysis (EDA)",
      "Data Analysis",
      "Statistical Analysis",
      "Data Interpretation",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    title: "Engineering & Web Stack",
    code: "CAT // 03",
    description:
      "Full-stack application development, REST APIs, and everyday developer tooling.",
    items: [
      "Python (Advanced)",
      "C",
      "JavaScript",
      "React.js",
      "Next.js",
      "FastAPI",
      "Flask",
      "REST APIs",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
  {
    title: "Business & Market Intelligence",
    code: "CAT // 04",
    description:
      "Understanding customer needs, evaluating markets, and driving business growth.",
    items: [
      "Market Research",
      "Industry Analysis",
      "Competitor Analysis",
      "Industry Trends",
      "Business Development",
      "User Surveys & Interviews",
      "Product Strategy",
    ],
  },
];

export interface BeyondItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  aspect: "tall" | "wide" | "square";
}

export const BEYOND_TECH: BeyondItem[] = [
  {
    index: "01",
    title: "Story & Scripting Incharge",
    subtitle: "SSIPMT Film Committee",
    description:
      "Crafting the vision and bringing stories to life behind the lens for the SSIPMT Film Committee.",
    aspect: "tall",
  },
  {
    index: "02",
    title: "Co-Ordinator — Ministry of Moments",
    subtitle: "Kavya Kumbh S1 & S2",
    description:
      "Coordinating Kavya Kumbh Seasons 1 & 2 and major live events in Raipur featuring renowned artists like Mame Khan, Yugm & Faheem Abdullah.",
    aspect: "wide",
  },
  {
    index: "03",
    title: "Sound of Soul 3.0",
    subtitle: "Event Execution & Volunteering",
    description:
      "Contributed behind the scenes to ensure the seamless execution and success of Sound Of Soul 3.0.",
    aspect: "square",
  },
  {
    index: "04",
    title: "Cross-Disciplinary Builder",
    subtitle: "Tech × Business",
    description:
      "Bridging AI engineering with market research, storytelling, and real-world community leadership.",
    aspect: "square",
  },
];

export const FEATURED_JOURNAL = {
  authorName: "Ritesh Bisen",
  journalName: "SSI News",
  title:
    "From Building Projects to Building a Startup: My Journey Beyond Engineering",
  image: "/images/ssi-news-ritesh.jpg",
  url: "https://ssinews.in/from-building-projects-to-building-a-startup-my-journey-beyond-engineering/",
};

export interface CornerEntry {
  index: string;
  tag: string;
  title: string;
  content: string;
  accent: "ochre" | "mint" | "ivory";
}

// Edit RITESHS_CORNER anytime to add your own thoughts, quotes, playlists, or updates
export const RITESHS_CORNER: CornerEntry[] = [
  {
    index: "01",
    tag: "CURRENTLY",
    title: "What's on my mind",
    content:
      "Add a personal note, current obsession, or what you're experimenting with right now.",
    accent: "ochre",
  },
  {
    index: "02",
    tag: "FAVOURITE QUOTE / IDEA",
    title: "A line I keep coming back to",
    content:
      "Drop a quote, book takeaway, or late-night product thought you want visitors to read.",
    accent: "ivory",
  },
  {
    index: "03",
    tag: "OFF THE CLOCK",
    title: "Life outside code",
    content:
      "Share a favourite playlist, movie, travel spot, or anything you feel like putting here.",
    accent: "mint",
  },
];
