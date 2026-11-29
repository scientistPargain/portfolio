export type ProjectCategory = "software" | "robotics" | "embedded";

export interface Project {
  id: string;
  title: string;
  short: string;
  category: ProjectCategory;
  categoryLabel: string;
  tags: string[];
  featured: boolean;
  size: "large" | "small";
  diagram: "drone" | "combat" | "motor" | "stream" | "zaikuu" | "rover" | "hid" | "transit" | "mobile" | "ui" | "scraper" | "joystick";
  image: string;
  github?: string;
  live?: string;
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
  headline: "Engineering across bare-metal silicon and cloud-scale software.",
  subtext:
    "I build full-stack systems, custom flight controllers and robots, and data-driven tools—shipping work that spans firmware, hardware, and production web platforms.",
  location: "Haldwani, Uttarakhand, India",
  status: "ONLINE • HALDWANI, IN",
  email: "scientist.deepanshu@gmail.com",
  github: "https://github.com/scientistPargain",
  linkedin: "https://linkedin.com/in/deepanshupargain",
  resume: "https://scientistpargain.github.io/my-resume/",
  avatar: "https://picsum.photos/seed/deepanshu-profile/800/800",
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
    id: "drone",
    title: "Custom FPV / Autonomous Drone Platform",
    short: "STM32 flight firmware, PID tuning, telemetry, and flight diagnostics.",
    category: "robotics",
    categoryLabel: "Robotics & Drones",
    tags: ["STM32F411", "Betaflight", "PID", "Telemetry"],
    featured: true,
    size: "large",
    diagram: "drone",
    image: "https://picsum.photos/seed/drone-fpv/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A custom FPV/autonomous drone platform built around compiled-from-source flight control firmware, tuned control loops, and hardware-software flight diagnostics.",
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
    short: "High-torque drivetrain, custom motor control, and impact-resilient electronics.",
    category: "robotics",
    categoryLabel: "Robotics & Drones",
    tags: ["Drivetrain", "High-Current", "Ruggedized"],
    featured: true,
    size: "large",
    diagram: "combat",
    image: "https://picsum.photos/seed/combat-bot/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A combat robot engineered for high-torque drive, reliable weapon actuation, and electronics packaging that survives impacts.",
    architecture: [
      "Operator control → radio/logic layer → motor controllers",
      "High-current power stage feeds drivetrain and weapon actuator",
      "Ruggedized chassis isolates electronics from shock and vibration",
    ],
    stack: ["Motor Control", "Power Electronics", "Mechanical Design", "Embedded Logic"],
    challenges: [
      "Balanced high-current delivery with thermal and electrical resilience.",
      "Packaged electronics to remain serviceable under impact stress.",
    ],
    specs: [
      { label: "Drive", value: "High-torque" },
      { label: "Power", value: "High-current" },
      { label: "Design", value: "Impact-resilient" },
    ],
  },
  {
    id: "zaikuu-app",
    title: "ZaiKuu — Campus Commerce App",
    short: "React Native campus commerce app with real-time orders, tracking, and vendor workflows.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["React Native", "Expo", "TypeScript", "Supabase"],
    featured: true,
    size: "large",
    diagram: "mobile",
    image: "https://picsum.photos/seed/zaikuu-mobile/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A campus commerce mobile application connecting college students with local vendors for ordering, real-time order tracking, and promotions.",
    architecture: [
      "React Native/Expo app delivers student and vendor flows",
      "Supabase handles auth, typed data models, and backend workflows",
      "Real-time updates power order tracking and promotions",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    challenges: [
      "Structured typed data models and backend workflows for reliable campus commerce.",
      "Kept ordering and tracking experiences responsive in real time.",
    ],
    specs: [
      { label: "Platform", value: "Mobile (Expo)" },
      { label: "Backend", value: "Supabase" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    id: "zaikuu",
    title: "ZaiKuu — Web Landing Page",
    short: "Responsive Next.js landing page showcasing ZaiKuu for students, vendors, and campus onboarding.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    featured: false,
    size: "small",
    diagram: "zaikuu",
    image: "https://picsum.photos/seed/zaikuu-web/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A responsive web landing page showcasing ZaiKuu features for students, vendors, and campus onboarding, aligned with the mobile app experience.",
    architecture: [
      "Next.js/React frontend delivers responsive product messaging",
      "Modular UI components present student, vendor, and onboarding flows",
      "Design aligned with the ZaiKuu mobile app experience",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Communicated multiple user audiences clearly in one landing experience.",
      "Built modular UI components that stayed consistent with the mobile product.",
    ],
    specs: [
      { label: "Frontend", value: "Next.js/React" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    id: "joystick-mouse",
    title: "joystick_mouse — ESP32 PC Controller",
    short: "Thumb-joystick PC controller with ESP32, Python backend, and web telemetry dashboard.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["ESP32", "Python", "Web Dashboard", "HID"],
    featured: false,
    size: "small",
    diagram: "joystick",
    image: "https://picsum.photos/seed/joystick-mouse/1200/800",
    github: "https://github.com/scientistPargain/joystick_mouse",
    overview:
      "A thumb-joystick PC controller and pointer interface combining an ESP32 with a modular Python backend, multi-mode toggles, and web-dashboard telemetry.",
    architecture: [
      "ESP32 reads thumb-joystick input and sends control signals",
      "Modular Python backend translates inputs into pointer/control actions",
      "Web dashboard exposes telemetry, modes, and tuning controls",
    ],
    stack: ["ESP32", "Python", "Web Dashboard", "HID Control"],
    challenges: [
      "Balanced responsiveness with dynamic speed scaling and precision sniper mode.",
      "Built a modular backend that supports multi-mode toggles and telemetry.",
    ],
    specs: [
      { label: "MCU", value: "ESP32" },
      { label: "Backend", value: "Python" },
      { label: "Year", value: "2026" },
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
    image: "https://picsum.photos/seed/ac-motor/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "An industrial-grade IoT motor control unit for a 2 HP AC motor with local readout and live web telemetry.",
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
    id: "criclly",
    title: "Criclly Multi-Camera Local Streaming Engine",
    short: "Low-latency local multi-phone streaming/recording into MediaMTX and OBS.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["WebRTC", "RTMP", "MediaMTX", "OBS"],
    featured: false,
    size: "small",
    diagram: "stream",
    image: "https://picsum.photos/seed/criclly-stream/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "An ultra-low-latency local Wi-Fi pipeline syncing up to 5 Android phones into MediaMTX and OBS Studio for streaming and offline recording.",
    architecture: [
      "Up to 5 Android phones capture video over local Wi-Fi",
      "WebRTC/RTMP ingest flows into MediaMTX",
      "OBS Studio consumes streams for live switching/recording",
      "Offline recording pipeline preserves synchronized outputs",
    ],
    stack: ["WebRTC", "RTMP", "MediaMTX", "OBS Studio", "Android", "Local Wi-Fi"],
    challenges: [
      "Kept latency low while synchronizing multiple consumer devices locally.",
      "Built a practical offline-capable recording workflow around live ingest.",
    ],
    specs: [
      { label: "Cameras", value: "Up to 5 phones" },
      { label: "Latency", value: "Ultra-low/local" },
      { label: "Ingest", value: "WebRTC/RTMP" },
    ],
  },
  {
    id: "nandhaurui",
    title: "nandhaurUi — Frontend UI Component Library",
    short: "Modular React/TypeScript UI component library focused on reusable styling and clean states.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["React", "TypeScript", "Tailwind CSS", "UI Library"],
    featured: false,
    size: "small",
    diagram: "ui",
    image: "https://picsum.photos/seed/nandhaur-ui/1200/800",
    github: "https://github.com/scientistPargain/nandhaurUi",
    overview:
      "A modular frontend UI component library and layout system focused on reusable styling, clean interface states, and consistent composition.",
    architecture: [
      "Reusable React components form the UI primitives",
      "TypeScript types enforce predictable component APIs",
      "Tailwind utility patterns keep styling consistent and composable",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
    challenges: [
      "Designed reusable components without over-abstracting simple UI needs.",
      "Maintained clean interface states across a modular layout system.",
    ],
    specs: [
      { label: "Type", value: "UI Library" },
      { label: "Stack", value: "React + TS" },
      { label: "Year", value: "2026" },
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
    image: "https://picsum.photos/seed/rp2040-rover/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A custom rover platform replacing inefficient L298N BJT drivers with low-RDS(on) MOSFETs, controlled by an RP2040 with sensing and actuation.",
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
    id: "hid",
    title: "Multi-Mode ESP32 HID Macro Controller",
    short: "ESP32 C++ firmware turning a joystick into USB/BLE HID with dynamic deadzones.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["ESP32", "C++", "BLE HID", "USB HID"],
    featured: false,
    size: "small",
    diagram: "hid",
    image: "https://picsum.photos/seed/esp32-hid/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "Custom C++ firmware that turns an analog joystick into a multi-mode USB/BLE HID peripheral for a compact keyboard workflow.",
    architecture: [
      "Analog joystick input sampled by ESP32 firmware",
      "Mode engine switches Arrow/Mouse/Scroll/Media mappings",
      "USB/BLE HID outputs commands to host device",
      "Piezo feedback confirms mode and actions",
    ],
    stack: ["ESP32", "C++", "USB HID", "BLE HID", "Piezo Feedback"],
    challenges: [
      "Implemented dynamic deadzones for reliable analog-to-action mapping.",
      "Packed multiple HID modes into a small, responsive peripheral.",
    ],
    specs: [
      { label: "Modes", value: "4 HID modes" },
      { label: "Link", value: "USB/BLE" },
      { label: "Input", value: "Analog joystick" },
    ],
  },
  {
    id: "scrapper-v1",
    title: "scrapper_v1 — Python Data Extraction Utility",
    short: "Python utility to automate scraping and structuring target web content for downstream use.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Python", "Scraping", "Automation", "Data"],
    featured: false,
    size: "small",
    diagram: "scraper",
    image: "https://picsum.photos/seed/scrapper-v1/1200/800",
    github: "https://github.com/scientistPargain/scrapper_v1",
    overview:
      "A Python data-extraction utility that automates scraping and structuring target web content for downstream use.",
    architecture: [
      "Input targets define web sources to extract",
      "Python scraping logic collects and normalizes content",
      "Structured output feeds downstream processing or analysis",
    ],
    stack: ["Python", "Web Scraping", "Data Structuring", "Automation"],
    challenges: [
      "Handled varied source content while keeping extraction output structured.",
      "Automated a repeatable pipeline for downstream data use.",
    ],
    specs: [
      { label: "Lang", value: "Python" },
      { label: "Type", value: "Data Utility" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    id: "transit",
    title: "University Transit Demand Platform & OpenWrt Home Lab",
    short: "Next.js/Supabase transit booking plus OpenWrt, AdGuard, WireGuard/Tailscale lab.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Next.js", "Supabase", "OpenWrt", "WireGuard"],
    featured: false,
    size: "small",
    diagram: "transit",
    image: "https://picsum.photos/seed/transit-homelab/1200/800",
    github: "https://github.com/scientistPargain",
    overview:
      "A demand-driven university bus booking app paired with a custom home-lab networking stack for secure, filtered connectivity.",
    architecture: [
      "Next.js + Supabase app captures GBPUAT ↔ Lalkuan demand",
      "Booking data supports demand-driven transit planning",
      "OpenWrt router runs AdGuard Home DNS filtering",
      "WireGuard/Tailscale provide secure mesh remote access",
    ],
    stack: ["Next.js", "Supabase", "OpenWrt", "AdGuard Home", "WireGuard", "Tailscale"],
    challenges: [
      "Modeled real transit demand with a simple, reliable booking flow.",
      "Built a practical secure home-lab network with filtering and remote access.",
    ],
    specs: [
      { label: "Route", value: "GBPUAT ↔ Lalkuan" },
      { label: "Stack", value: "Next.js + Supabase" },
      { label: "Lab", value: "OpenWrt mesh" },
    ],
  },
];

export const stackTiers: StackTier[] = [
  {
    id: "app-cloud",
    label: "04 // Application & Cloud",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Node.js", ".NET / C#", "Supabase", "Azure Cosmos DB"],
    relatedProjectIds: ["zaikuu-app", "zaikuu", "criclly", "transit", "nandhaurui", "scrapper-v1"],
  },
  {
    id: "data",
    label: "03 // Data & Intelligence",
    items: ["Python", "NumPy", "Pandas", "SciPy", "Matplotlib", "Jupyter", "Statistical Analysis"],
    relatedProjectIds: ["drone", "ac-motor", "transit", "scrapper-v1", "joystick-mouse"],
  },
  {
    id: "firmware",
    label: "02 // Firmware & Real-Time",
    items: ["C/C++", "ESP32", "STM32 (CubeMX / Betaflight)", "RP2040", "Raspberry Pi", "WebRTC / RTMP", "BLE HID"],
    relatedProjectIds: ["drone", "ac-motor", "rover", "hid", "criclly", "joystick-mouse"],
  },
  {
    id: "hardware",
    label: "01 // Hardware & Infrastructure",
    items: ["Custom PCB Design", "MOSFET Power Stages", "Drone & Combat Robotics Systems", "OpenWrt", "Linux/WSL", "WireGuard", "Tailscale"],
    relatedProjectIds: ["drone", "combat-bot", "ac-motor", "rover", "transit"],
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
    "12 projects loaded: FPV Drone, Combat Bot, ZaiKuu App, ZaiKuu Web, joystick_mouse, AC Motor, Criclly, nandhaurUi, MOSFET Rover, HID Controller, scrapper_v1, Transit + Home Lab.",
  hardware:
    "STM32F411 • ESP32 • RP2040 • Custom PCB • MOSFET H-Bridge • SSR-90 DA • SCT-013-030 • Drone/Combat robotics systems.",
  stack:
    "App: Next.js/React/TS/React Native/Supabase | Data: Python/NumPy/Pandas | Firmware: C/C++/ESP32/STM32/RP2040 | Infra: OpenWrt/Linux/WireGuard.",
  contact:
    `Email: ${profile.email} | GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}`,
};
