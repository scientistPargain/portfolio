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
  diagram: "drone" | "combat" | "motor" | "stream" | "zaikuu" | "rover" | "hid" | "transit";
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
  location: "Pantnagar, IN",
  status: "ONLINE • PANTNAGAR, IN",
  email: "deepanshu.pargain@example.com",
  github: "https://github.com/deepanshupargain",
  linkedin: "https://linkedin.com/in/deepanshupargain",
  resume: "/resume.pdf",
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
    id: "ac-motor",
    title: "Smart 2 HP AC Motor Controller & Telemetry",
    short: "ESP32 industrial IoT control with SSR switching, current/RPM sensing, and web dashboard.",
    category: "embedded",
    categoryLabel: "Embedded & Systems",
    tags: ["ESP32", "SSR-90 DA", "SCT-013", "IoT"],
    featured: false,
    size: "small",
    diagram: "motor",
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
    id: "zaikuu",
    title: "Zaikuu (Full-Stack Web Platform)",
    short: "Next.js + Supabase product with real-time state, responsive UI, and user feedback loops.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Next.js", "Supabase", "Tailwind", "Realtime"],
    featured: false,
    size: "small",
    diagram: "zaikuu",
    overview:
      "An end-to-end full-stack web platform built with modern React tooling, real-time database state, and active user-testing feedback loops.",
    architecture: [
      "Next.js/React frontend delivers responsive UI",
      "Supabase handles auth, data, and real-time state",
      "User feedback loops inform iterative product changes",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Supabase", "TypeScript"],
    challenges: [
      "Kept UI responsive while reflecting real-time backend state changes.",
      "Shipped quickly while incorporating active user-testing feedback.",
    ],
    specs: [
      { label: "Frontend", value: "Next.js/React" },
      { label: "Backend", value: "Supabase" },
      { label: "Mode", value: "Realtime" },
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
    id: "transit",
    title: "University Transit Demand Platform & OpenWrt Home Lab",
    short: "Next.js/Supabase transit booking plus OpenWrt, AdGuard, WireGuard/Tailscale lab.",
    category: "software",
    categoryLabel: "Software & Cloud",
    tags: ["Next.js", "Supabase", "OpenWrt", "WireGuard"],
    featured: false,
    size: "small",
    diagram: "transit",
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
    relatedProjectIds: ["zaikuu", "criclly", "transit"],
  },
  {
    id: "data",
    label: "03 // Data & Intelligence",
    items: ["Python", "NumPy", "Pandas", "SciPy", "Matplotlib", "Jupyter", "Statistical Analysis"],
    relatedProjectIds: ["drone", "ac-motor", "transit"],
  },
  {
    id: "firmware",
    label: "02 // Firmware & Real-Time",
    items: ["C/C++", "ESP32", "STM32 (CubeMX / Betaflight)", "RP2040", "Raspberry Pi", "WebRTC / RTMP", "BLE HID"],
    relatedProjectIds: ["drone", "ac-motor", "rover", "hid", "criclly"],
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
    period: "Engineering Work",
    title: "Full-Stack & .NET Backend Engineering",
    org: "Production Software",
    detail:
      "Contributed to full-stack and .NET backend systems with query optimization, caching, and Next.js production deployments focused on performance and reliability.",
    tags: [".NET", "Caching", "Next.js", "Performance"],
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
    "8 projects loaded: FPV Drone, Combat Bot, AC Motor Controller, Criclly, Zaikuu, MOSFET Rover, HID Macro Controller, Transit + Home Lab. Type 'hardware' or 'stack' for details.",
  hardware:
    "STM32F411 • ESP32 • RP2040 • Custom PCB • MOSFET H-Bridge • SSR-90 DA • SCT-013-030 • Drone/Combat robotics systems.",
  stack:
    "App: Next.js/React/TS/.NET/Supabase | Data: Python/NumPy/Pandas | Firmware: C/C++/ESP32/STM32/RP2040 | Infra: OpenWrt/Linux/WireGuard.",
  contact:
    `Email: ${profile.email} | GitHub: ${profile.github} | LinkedIn: ${profile.linkedin}`,
};
