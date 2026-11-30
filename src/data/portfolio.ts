export type ProjectCategory = "software" | "robotics" | "embedded";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMedia {
  type: "image" | "video" | "embed";
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  short: string;
  category: ProjectCategory;
  categoryLabel: string;
  tags: string[];
  featured: boolean;
  size: "large" | "small";
  diagram: "drone" | "combat" | "motor" | "zaikuu" | "rover" | "joystick" | "scraper" | "openwrt" | "f22";
  image: string;
  github?: string;
  live?: string;
  status?: string;
  role?: string;
  platforms?: string[];
  originStory?: string[];
  highlights?: ProjectHighlight[];
  featureGroups?: ProjectFeature[];
  media?: ProjectMedia[];
  links?: ProjectLink[];
  overview: string;
  architecture: string[];
  stack: string[];
  challenges: string[];
  specs: { label: string; value: string }[];
}

export interface StackTier {
  id: string;
  label: string;
  items: string[];
  relatedProjectIds: string[];
}

export interface ExperienceItem {
  period: string;
  title: string;
  org: string;
  detail: string;
  tags: string[];
}

export const profile = {
  monogram: "DP // 01",
  name: "Deepanshu Pargain",
  role: "Full-Stack Software Engineer, Embedded Systems & Robotics Builder, Data Science Student",
  headline: "Engineering across robotics, embedded systems, and cloud-scale software.",
  subtext:
    "I build full-stack systems, custom flight controllers and robots, and data-driven tools—shipping work that spans firmware, hardware, and production web platforms.",
  location: "Haldwani, Uttarakhand, India",
  status: "ONLINE • HALDWANI, IN",
  email: "scientist.deepanshu@gmail.com",
  github: "https://github.com/scientistPargain",
  linkedin: "https://linkedin.com/in/deepanshupargain",
  resume: "https://scientistpargain.github.io/my-resume/",
  avatar: "/images/me1.png",
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Log", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "software", label: "Software & Cloud" },
  { id: "robotics", label: "Robotics & Drones" },
  { id: "embedded", label: "Embedded & Systems" },
] as const;

export const projects: Project[] = [
  {
    id: "zaikuu-app",
    title: "Zaikuu",
    short: "Connecting students with local vendors for fresh, affordable meals.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Next.js", "React Native", "Supabase", "FCM", "TypeScript"],
    featured: true,
    size: "large",
    diagram: "zaikuu",
    image: "/images/projects/zaikuu/feature_graphic.png",
    github: "https://github.com/lab685/zaikuu",
    live: "https://zaikuu-landing.vercel.app/",
    status: "Live on Google Play",
    role: "Solo Founder & Full-Stack Engineer (End-to-End Ownership)",
    platforms: ["Web App", "Dedicated Landing Page", "Android App (Live on Google Play)"],
    originStory: [
      "When I arrived on campus in my first year, I had no idea you could actually order food from local shops. There was no central directory, no app, and no obvious way to know what was available unless you explored enough on your own.",
      "By my second year, I finally discovered the workaround: saving dozens of local shop numbers, calling them up, messaging them on WhatsApp, and repeatedly asking for photos of their menus every time I wanted to order. While it worked, the entire experience was fragmented and frustrating—cluttering my contacts just to place a simple meal order.",
      "I realized thousands of students were dealing with the exact same friction. I built Zaikuu to bridge that gap—turning a scattered, word-of-mouth WhatsApp routine into a seamless, real-time digital ordering experience where menus, shops, and orders live in one place.",
    ],
    highlights: [
      { label: "Ownership", value: "End-to-End", detail: "Architected and built the web app, dedicated marketing landing page, backend infrastructure, and Android mobile application from scratch." },
      { label: "Beta Testing", value: "30 Users", detail: "Organized and ran a structured closed testing phase with 30 campus users, conducting live 10–15 minute usability sessions to catch UI bottlenecks and edge-case bugs prior to launch." },
      { label: "Production", value: "Google Play", detail: "Navigated app signing, Play Console compliance, store assets, and release tracks to successfully deploy Zaikuu to production on the Google Play Store." },
    ],
    links: [
      { label: "Live Website / Landing Page", url: "https://zaikuu-landing.vercel.app/" },
      { label: "Google Play Store", url: "https://play.google.com/store/apps/details?id=com.deepanshu_pargain.zaikuu" },
      { label: "GitHub", url: "https://github.com/lab685/zaikuu" },
    ],
    media: [
      { type: "image", src: "/images/projects/zaikuu/zaikuu_1.png", alt: "Zaikuu mobile ordering experience", caption: "Zaikuu mobile ordering experience." },
      { type: "image", src: "/images/projects/zaikuu/zaikuu_2.png", alt: "Zaikuu landing page", caption: "Landing page for students, vendors, and campus onboarding." },
    ],
    overview:
      "Zaikuu connects students with local vendors for fresh, affordable meals—turning a fragmented WhatsApp ordering routine into a seamless, real-time digital ordering experience across web and Android.",
    architecture: [
      "Next.js/React web app and landing page for product discovery and onboarding",
      "Expo/React Native Android app for student ordering and vendor workflows",
      "Supabase PostgreSQL, Auth, Realtime, and RLS secure and sync data",
      "Firebase Cloud Messaging delivers order status alerts across app states",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Expo / React Native", "Supabase (PostgreSQL, Auth, Realtime, RLS)", "Firebase Cloud Messaging (FCM)", "Vercel", "Google Play Console"],
    challenges: [
      "Reliable Push Notifications (FCM & Android Lifecycle): Implemented end-to-end Google Push Notifications for instant order status alerts across foreground, background, and killed app states—handling device token refreshes, Android notification channels, and delivery reliability on varied student devices.",
      "Real-Time Order & Menu State Synchronization: Engineered live order tracking and dynamic menu availability using Supabase Realtime subscriptions, preventing race conditions and ensuring students and vendors see instant status changes without manual refreshes.",
      "Cross-Platform Consistency & Data Security: Unified data models and API workflows across the Next.js web platform/landing page and the Android mobile app, enforced by PostgreSQL Row-Level Security (RLS) policies to keep student orders and vendor dashboards strictly isolated and secure.",
    ],
    specs: [
      { label: "Role", value: "Solo Founder / Full-Stack" },
      { label: "Platforms", value: "Web + Android" },
      { label: "Status", value: "Live on Play Store" },
    ],
  },
  {
    id: "drone",
    title: "Custom FPV / Autonomous Drone Platform",
    short: "STM32 flight firmware, PID tuning, telemetry, and flight diagnostics.",
    category: "robotics",
    categoryLabel: "Robotics & Drones",
    tags: ["STM32F411", "Betaflight", "PID", "Telemetry"],
    featured: true,
    size: "large",
    diagram: "drone",
    image: "/images/projects/drone/drone-1.jpg",
    github: "https://github.com/scientistPargain",
    overview:
      "A custom FPV/autonomous drone platform built around compiled-from-source flight control firmware, tuned control loops, and hardware-software flight diagnostics.",
    media: [
      { type: "image", src: "/images/projects/drone/drone-1.jpg", alt: "FPV drone build", caption: "Drone build and test setup (placeholder — replace with your photo)." },
      { type: "image", src: "/images/projects/drone/drone-2.jpg", alt: "Drone electronics", caption: "Flight controller and electronics layout (placeholder)." },
      { type: "image", src: "/images/projects/drone/drone-3.jpg", alt: "Drone flight test", caption: "Flight test / tuning session (placeholder)." },
      { type: "embed", src: "https://drive.google.com/file/d/DRIVE_FILE_ID/preview", alt: "Drone flight video", caption: "Replace DRIVE_FILE_ID with your Google Drive file ID (Share → Anyone with link → embed /preview URL)." },
    ],
    architecture: [
      "Pilot/RC input → receiver → STM32F411 flight controller",
      "Betaflight firmware compiled from source with custom tuning",
      "PID control loop drives ESCs and motor outputs",
      "Telemetry + blackbox/log diagnostics feed ground-side analysis",
    ],
    stack: ["STM32F411", "Betaflight", "C", "PID Control", "Telemetry"],
    challenges: [
      "Tuned PID loops for stable flight across changing payload and battery conditions.",
      "Diagnosed flight issues by correlating firmware behavior with hardware telemetry.",
    ],
    specs: [
      { label: "MCU", value: "STM32F411" },
      { label: "Firmware", value: "Betaflight (source)" },
      { label: "Loop", value: "PID tuned" },
    ],
  },
  {
    id: "combat-bot",
    title: "Combat Robotics / Battle Bot",
    short: "High-torque combat bot with custom 3D-designed blade, Vicharak Shrike Lite control, and impact-resilient electronics.",
    category: "robotics",
    categoryLabel: "Robotics & Drones",
    tags: ["Vicharak Shrike Lite", "Fusion 360", "High-Current", "Combat Robotics"],
    featured: true,
    size: "large",
    diagram: "combat",
    image: "/images/projects/combat-bot/bot-1.jpg",
    github: "https://github.com/scientistPargain",
    overview:
      "A combat robot engineered for high-torque drive, reliable weapon actuation, and electronics packaging that survives impacts. The bot features a top-mounted blade with a 3D model designed in-house, controlled by a Vicharak Shrike Lite microcontroller.",
    links: [
      { label: "Cirkit Designer Schematic", url: "https://app.cirkitdesigner.com/project/10858022-286f-4d64-808b-f5f440a3ebc0" },
    ],
    media: [
      { type: "image", src: "/images/projects/combat-bot/bot-sketch.jpg", alt: "Battle bot sketch", caption: "Initial design sketch (replace with your sketch)." },
      { type: "image", src: "/images/projects/combat-bot/bot-1.jpg", alt: "Battle bot CAD/render", caption: "CAD / 3D model render designed in Fusion 360 (placeholder)." },
      { type: "image", src: "/images/projects/combat-bot/bot-2.jpg", alt: "Battle bot build", caption: "Bot build/photo (placeholder — replace with real photo/video still)." },
      { type: "embed", src: "https://app.cirkitdesigner.com/project/10858022-286f-4d64-808b-f5f440a3ebc0", alt: "Cirkit Designer schematic", caption: "Circuit schematic on Cirkit Designer. If the embed is blocked by the site, use the link above to open it directly." },
    ],
    architecture: [
      "Operator control → radio/logic layer → Vicharak Shrike Lite microcontroller",
      "High-current power stage feeds drivetrain and top-blade weapon actuator",
      "Custom 3D-designed blade and ruggedized chassis handle impact loads",
      "Electronics packaging isolates sensitive components from shock and vibration",
    ],
    stack: ["Vicharak Shrike Lite", "Fusion 360", "3D Modeling", "Motor Control", "Power Electronics", "Mechanical Design"],
    challenges: [
      "Balanced high-current delivery with thermal and electrical resilience during combat loads.",
      "Designed a custom 3D-modeled top blade and packaged electronics to remain serviceable under impact stress.",
    ],
    specs: [
      { label: "MCU", value: "Vicharak Shrike Lite" },
      { label: "Weapon", value: "Top blade (3D designed)" },
      { label: "CAD", value: "Fusion 360" },
    ],
  },
  {
    id: "joystick-mouse",
    title: "ESP32 PC Controller (joystick_mouse)",
    short: "A multi-mode USB/BLE HID macro & navigation controller with a real-time web configuration dashboard.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["ESP32", "C++", "USB/BLE HID", "Web Dashboard"],
    featured: false,
    size: "small",
    diagram: "joystick",
    image: "https://picsum.photos/seed/joystick-mouse/1200/800",
    github: "https://github.com/scientistPargain/joystick_mouse",
    status: "In Progress / Polishing",
    role: "Hardware & Embedded Firmware Engineer (End-to-End Hardware + Software)",
    originStory: [
      "I daily-drive a compact 60% mechanical keyboard. While I love the desk space it saves, constantly relying on Fn key combinations just to use arrow keys quickly became a bottleneck during coding and text navigation.",
      "Instead of buying an external macro pad, I decided to build my own dedicated joystick controller using an ESP32 to act as physical arrow keys. Once the basic prototype worked, I realized a single-purpose stick was leaving potential on the table—so I evolved it into a 4-mode HID PC controller complete with a custom configuration dashboard to tune sensitivity, deadzones, and behavior on the fly.",
    ],
    featureGroups: [
      { title: "Arrow Mode (Precision Navigation)", description: "Translates analog thumbstick deflections into crisp, debounced 4-way directional arrow keystrokes (Up, Down, Left, Right) for effortless code navigation without modifier keys." },
      { title: "Cursor Mode + Precision Toggle", description: "Functions as a smooth, responsive desktop mouse with dynamic acceleration, paired with a Precision Mode that drops cursor velocity for pixel-accurate UI and design adjustments." },
      { title: "Scroll & Tab-Switching Mode", description: "Maps vertical axis movement to smooth document/page scrolling while binding horizontal deflection to browser tab switching (Ctrl+Tab / Ctrl+Shift+Tab)." },
      { title: "Media Control Mode", description: "Turns the controller into a tactile desk media hub: press the joystick button to Play/Pause, tilt Left/Right to skip or rewind tracks, and push Up/Down to adjust system volume." },
    ],
    overview:
      "A multi-mode USB/BLE HID macro and navigation controller with a real-time web configuration dashboard, built to make compact-keyboard workflows faster and more tactile.",
    architecture: [
      "Analog thumbstick input sampled by ESP32 firmware",
      "Mode engine switches Arrow/Cursor/Scroll+Tab/Media behaviors",
      "USB/BLE HID outputs commands to the host with low-latency polling",
      "Web dashboard tunes deadzones, speed, and precision; profiles persist in NVS",
    ],
    stack: ["ESP32", "C++ / Arduino / PlatformIO", "USB/BLE HID Protocol", "Analog Thumbstick", "Web Dashboard (HTML/CSS/JS / Web Serial or Wi-Fi)", "Non-Volatile Storage (NVS)"],
    challenges: [
      "Native HID Implementation & Low-Latency Input Polling: Configured the ESP32 as a plug-and-play Human Interface Device (HID)—requiring zero third-party PC drivers—while balancing ADC polling rates, axis debouncing, and smooth velocity curves so cursor and scroll inputs feel natural rather than jittery.",
      "Live Configuration Dashboard & Persistent Calibration: Built a dedicated web dashboard allowing real-time tuning of axis deadzones, cursor/scroll speed multipliers, and precision-mode scaling, persisting custom profiles directly to the ESP32's flash memory.",
      "Analog Noise Filtering & Multi-Mode State Management: Implemented dynamic deadzone calibration and exponential smoothing to eliminate analog potentiometer drift at rest, alongside clean mode-switching logic with immediate tactile/audio feedback so active inputs never get stuck across state transitions.",
    ],
    specs: [
      { label: "Status", value: "Functional Prototype / Active Refinement" },
      { label: "Modes", value: "4 HID modes" },
      { label: "Storage", value: "NVS profiles" },
    ],
  },
  {
    id: "f22",
    title: "Depron F-22 RC Aircraft",
    short: "Scratch-built F-22 style RC aircraft made from depron sheet, flown with a transmitter-receiver setup.",
    category: "robotics",
    categoryLabel: "Robotics & Drones",
    tags: ["Depron", "RC Aircraft", "Transmitter/Receiver", "Aerodynamics"],
    featured: false,
    size: "small",
    diagram: "f22",
    image: "/images/projects/f22/f22-1.jpg",
    github: "https://github.com/scientistPargain",
    overview:
      "A scratch-built F-22 style RC aircraft made from depron sheet, designed for lightweight flight and controlled through a transmitter-receiver link.",
    media: [
      { type: "image", src: "/images/projects/f22/f22-1.jpg", alt: "Depron F-22 build", caption: "F-22 build (placeholder — replace with your photo)." },
      { type: "image", src: "/images/projects/f22/f22-2.jpg", alt: "Depron F-22 flight", caption: "Flight/setup photo (placeholder — replace with your photo)." },
      { type: "embed", src: "https://drive.google.com/file/d/DRIVE_FILE_ID/preview", alt: "F-22 flight video", caption: "Replace DRIVE_FILE_ID with your Google Drive flight video file ID (Share → Anyone with link → /preview URL)." },
    ],
    architecture: [
      "Pilot inputs on transmitter are sent over the radio link to the onboard receiver",
      "Receiver decodes throttle and control-surface signals for the flight system",
      "ESC regulates motor/propulsion power while servos actuate control surfaces",
      "Lightweight depron F-22 airframe integrates propulsion, control, and balance for stable flight",
    ],
    stack: ["Depron Sheet", "RC Transmitter/Receiver", "ESC/Motor", "Control Surfaces"],
    challenges: [
      "Balanced lightweight depron construction with enough structural strength for flight.",
      "Tuned control response and balance for stable RC flight.",
    ],
    specs: [
      { label: "Airframe", value: "Depron sheet" },
      { label: "Control", value: "TX/RX" },
      { label: "Type", value: "RC fixed-wing" },
    ],
  },
  {
    id: "ac-motor",
    title: "Smart 2 HP AC Motor Controller & Telemetry",
    short: "ESP32 industrial IoT control with SSR switching, current/RPM sensing, and web dashboard.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["ESP32", "SSR-90 DA", "SCT-013", "IoT"],
    featured: false,
    size: "small",
    diagram: "motor",
    image: "/images/projects/ac-motor/ac-1.jpg",
    github: "https://github.com/scientistPargain",
    overview:
      "An industrial-grade IoT motor control unit for a 2 HP AC motor with local readout and live web telemetry.",
    media: [
      { type: "image", src: "/images/projects/ac-motor/ac-1.jpg", alt: "AC motor controller", caption: "Controller hardware (placeholder — replace with your photo)." },
      { type: "image", src: "/images/projects/ac-motor/ac-2.jpg", alt: "AC motor telemetry setup", caption: "Telemetry/sensing setup (placeholder)." },
      { type: "image", src: "/images/projects/ac-motor/ac-3.jpg", alt: "AC motor dashboard", caption: "Dashboard/local readout (placeholder)." },
    ],
    architecture: [
      "ESP32 DevKit V1 orchestrates control, sensing, and UI",
      "Fotek SSR-90 DA switches AC load safely",
      "SCT-013-030 current transformer + IR RPM sensor provide telemetry",
      "Local LCD and web dashboard expose live state",
    ],
    stack: ["ESP32", "Fotek SSR-90 DA", "SCT-013-030", "IR RPM", "LCD", "Web Dashboard"],
    challenges: [
      "Combined non-invasive sensing and safe AC switching in one control unit.",
      "Delivered both local visibility and remote telemetry without losing reliability.",
    ],
    specs: [
      { label: "Load", value: "2 HP AC" },
      { label: "MCU", value: "ESP32 DevKit V1" },
      { label: "Sense", value: "CT + IR RPM" },
    ],
  },
  {
    id: "rover",
    title: "Custom All-MOSFET H-Bridge & RP2040 Rover",
    short: "Hand-fabricated MOSFET H-bridge PCB with RP2040 sensing, avoidance, and actuation.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["RP2040", "MOSFET", "PCB", "Robotics"],
    featured: false,
    size: "small",
    diagram: "rover",
    image: "/images/projects/rover/rover-1.jpg",
    github: "https://github.com/scientistPargain",
    overview:
      "A custom rover platform replacing inefficient L298N BJT drivers with low-RDS(on) MOSFETs, controlled by an RP2040 with sensing and actuation.",
    media: [
      { type: "image", src: "/images/projects/rover/rover-1.jpg", alt: "RP2040 rover", caption: "Rover build (placeholder — replace with your photo)." },
      { type: "image", src: "/images/projects/rover/rover-2.jpg", alt: "MOSFET H-bridge PCB", caption: "Custom MOSFET H-bridge PCB (placeholder)." },
      { type: "image", src: "/images/projects/rover/rover-3.jpg", alt: "Rover testing", caption: "Navigation/obstacle testing (placeholder)." },
    ],
    architecture: [
      "RP2040 handles control logic and sensor inputs",
      "Custom MOSFET H-bridge drives motors efficiently",
      "Ultrasonic + IR line array feed navigation decisions",
      "Servo actuation handles mechanical actions",
    ],
    stack: ["RP2040", "MOSFET H-Bridge", "Custom PCB", "Ultrasonic", "IR Array", "Servo"],
    challenges: [
      "Reduced thermal losses by moving from BJT drivers to low-RDS(on) MOSFETs.",
      "Integrated sensing, drive, and actuation on a hand-fabricated board.",
    ],
    specs: [
      { label: "Driver", value: "All-MOSFET" },
      { label: "MCU", value: "RP2040" },
      { label: "Sense", value: "US + IR + Servo" },
    ],
  },
  {
    id: "scrapper-v1",
    title: "Institutional Directory & Reverse Face Search Engine (scrapper_v1)",
    short: "A multi-decade academic record indexer and facial-similarity search engine built to streamline student leadership coordination.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Python", "Search", "Face Embeddings", "Data Engineering"],
    featured: false,
    size: "small",
    diagram: "scraper",
    image: "https://picsum.photos/seed/scrapper-v1/1200/800",
    github: "https://github.com/scientistPargain/scrapper_v1",
    role: "Creator & Backend/Data Engineer",
    originStory: [
      "While serving as Vice Chairperson, I constantly needed to coordinate with students across different batches and departments—which meant repeatedly tracking down contact details and verifying student records scattered across unindexed, legacy college web pages.",
      "Realizing that decades of public institutional records were buried in slow, hard-to-navigate pages, I built a Python-based ingestion and indexing pipeline to structure 20 to 50 years of historical student records into a fast, searchable local directory.",
      "Why I Added Reverse Face Search: While testing the directory on my own profile, I discovered a classic legacy-database bug—someone else's photograph had been mistakenly mapped to my student ID. Rather than manually scrolling through thousands of batch photos to find who it belonged to, I engineered a reverse face-search pipeline using facial embeddings—successfully matching the mismatched photo to the right student profile in seconds.",
    ],
    featureGroups: [
      { title: "Multi-Decade Record Ingestion & Normalization", description: "Automated Python pipeline that parses, cleans, and normalizes legacy HTML tables and semi-structured institutional web pages spanning 20–50 years of student batches." },
      { title: "Sub-Second Multi-Attribute Search", description: "Indexed student records by name, roll/ID number, batch year, and department, turning slow manual lookups into instant queries for student council and event coordination." },
      { title: "Embedding-Based Reverse Face Search", description: "Extracts facial feature vectors from profile photographs and computes cosine/Euclidean similarity to identify matching faces across the entire historical dataset—built originally to audit and resolve mislinked profile photos." },
    ],
    overview:
      "A multi-decade academic record indexer and facial-similarity search engine built to streamline student leadership coordination, with fast attribute search and reverse face lookup.",
    architecture: [
      "Python ingestion pipeline parses and normalizes legacy institutional pages",
      "Indexed datastore enables fast multi-attribute search queries",
      "Face embedding pipeline pre-computes vectors for similarity search",
      "Local web/CLI interface provides controlled administrative lookup",
    ],
    stack: ["Python", "BeautifulSoup / HTTPX / AsyncIO", "SQLite / PostgreSQL (Full-Text Search)", "OpenCV / Face Recognition (Embeddings & Vector Similarity)", "Local Web/CLI Search Interface"],
    challenges: [
      "Parsing Inconsistent Legacy Web Structures: Institutional pages spanning multiple decades used varying HTML schemas, broken encodings, and missing fields. Built resilient parsers with schema normalization, retry logic, and deduplication to maintain clean relational records.",
      "Fast Facial Similarity Search Across Large Image Archives: Running brute-force image comparisons across thousands of historical student photos is slow. Pre-computed and serialized 128-D facial embeddings during ingestion so reverse image queries execute in milliseconds.",
      "Ethical & Local-First Data Handling: Restricted ingestion strictly to publicly accessible institutional directories and kept the indexed datastore local/access-controlled for legitimate student-body administrative coordination.",
    ],
    specs: [
      { label: "Scope", value: "20–50 years records" },
      { label: "Search", value: "FTS + face embeddings" },
      { label: "Mode", value: "Local-first" },
    ],
  },
  {
    id: "openwrt-home-lab",
    title: "OpenWrt Home Lab & Secure Network",
    short: "Custom OpenWrt router firmware with AdGuard Home DNS filtering and WireGuard/Tailscale mesh networking.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["OpenWrt", "AdGuard Home", "WireGuard", "Tailscale"],
    featured: false,
    size: "small",
    diagram: "openwrt",
    image: "https://picsum.photos/seed/openwrt-lab/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A custom home-lab networking stack built on OpenWrt for secure, filtered connectivity, with DNS-level ad blocking and mesh remote access.",
    architecture: [
      "OpenWrt router firmware provides customizable network control",
      "AdGuard Home handles DNS filtering and ad/tracker blocking",
      "WireGuard/Tailscale provide secure mesh remote access",
      "Network segmentation and policies isolate lab devices",
    ],
    stack: ["OpenWrt", "AdGuard Home", "WireGuard", "Tailscale", "Linux Networking"],
    challenges: [
      "Balanced security, filtering, and remote access without making the home network fragile.",
      "Configured mesh access so devices remain reachable securely outside the local network.",
    ],
    specs: [
      { label: "Router", value: "OpenWrt" },
      { label: "DNS", value: "AdGuard Home" },
      { label: "Mesh", value: "WireGuard/Tailscale" },
    ],
  },
];

export const stackTiers: StackTier[] = [
  {
    id: "app-cloud",
    label: "04 // Application & Cloud",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Node.js", ".NET / C#", "Supabase", "Azure Cosmos DB"],
    relatedProjectIds: ["zaikuu-app", "scrapper-v1"],
  },
  {
    id: "data",
    label: "03 // Data & Intelligence",
    items: ["Python", "NumPy", "Pandas", "SciPy", "Matplotlib", "Jupyter", "Statistical Analysis"],
    relatedProjectIds: ["drone", "ac-motor", "scrapper-v1", "joystick-mouse"],
  },
  {
    id: "firmware",
    label: "02 // Firmware & Real-Time",
    items: ["C/C++", "ESP32", "STM32 (CubeMX / Betaflight)", "RP2040", "Raspberry Pi", "WebRTC / RTMP", "BLE HID"],
    relatedProjectIds: ["drone", "ac-motor", "rover", "joystick-mouse"],
  },
  {
    id: "hardware",
    label: "01 // Hardware & Infrastructure",
    items: ["Custom PCB Design", "MOSFET Power Stages", "Drone & Combat Robotics Systems", "OpenWrt", "Linux/WSL", "WireGuard", "Tailscale"],
    relatedProjectIds: ["drone", "combat-bot", "f22", "ac-motor", "rover", "openwrt-home-lab"],
  },
];

export const experience: ExperienceItem[] = [
  {
    period: "Apr 2024 — Present",
    title: "Software Development Engineer Intern (SDE Intern)",
    org: "Shipotle Technologies Private Limited",
    detail:
      "Developed full-stack web applications with Next.js SSR, designed reusable React components, and built production-ready React Native apps with REST APIs, authentication, push notifications, and real-time features.",
    tags: ["Next.js", "React Native", "Expo", "REST APIs"],
  },
  {
    period: "Leadership",
    title: "Robotics Club Technical Leadership",
    org: "G. B. Pant University of Agriculture and Technology",
    detail:
      "Led robotics club technical efforts and proposed lab hardware infrastructure improvements, supporting hands-on builds across drones, robotics, and embedded systems.",
    tags: ["Robotics", "Lab Infra", "Mentorship"],
  },
];

export const terminalCommands: Record<string, string> = {
  help: "Commands: whoami, projects, hardware, stack, contact, clear",
  whoami:
    "Deepanshu Pargain — Full-Stack Software Engineer, Embedded Systems & Robotics Builder, Data Science student. I build across silicon, firmware, and cloud.",
  projects:
    "9 projects loaded: Zaikuu, FPV Drone, Combat Bot, ESP32 PC Controller, Depron F-22, AC Motor Controller, MOSFET Rover, Institutional Face Search Engine, OpenWrt Home Lab.",
  hardware:
    "STM32F411 • ESP32 • RP2040 • Vicharak Shrike Lite • Custom PCB • MOSFET H-Bridge • SSR-90 DA • SCT-013-030 • Drone/Combat robotics systems.",
  stack:
    "App: Next.js/React/TS/React Native/Supabase | Data: Python/NumPy/Pandas | Firmware: C/C++/ESP32/STM32/RP2040 | Infra: OpenWrt/Linux/WireGuard.",
  contact:
    `Email: ${profile.email} | GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}`,
};
