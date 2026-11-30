import type { Project } from "@/data/portfolio";

const box = "fill-[rgba(56,189,248,0.06)] stroke-[rgba(56,189,248,0.35)]";
const line = "stroke-[rgba(148,163,184,0.45)]";
const accent = "fill-[rgba(37,99,235,0.12)] stroke-[rgba(56,189,248,0.55)]";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 420 180" className="h-full w-full" role="img" aria-label="System diagram">
      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="none" stroke="rgba(148,163,184,0.7)" strokeWidth="1" />
        </marker>
      </defs>
      {children}
    </svg>
  );
}
function B({ x, y, w, h, t, a = false }: { x: number; y: number; w: number; h: number; t: string; a?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" className={a ? accent : box} strokeWidth="1" />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="11" fill="#E2E8F0" fontFamily="var(--font-jetbrains), monospace">{t}</text>
    </g>
  );
}
function L({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={line} strokeWidth="1.2" markerEnd="url(#arr)" />;
}

export function ProjectDiagram({ type }: { type: Project["diagram"] }) {
  const diagrams: Record<Project["diagram"], React.ReactNode> = {
    drone: (
      <Frame>
        <B x={20} y={70} w={70} h={40} t="RC Input" /><L x1={90} y1={90} x2={118} y2={90} />
        <B x={120} y={60} w={90} h={60} t="STM32F411" a /><L x1={210} y1={90} x2={238} y2={90} />
        <B x={240} y={70} w={70} h={40} t="ESC/PID" /><L x1={310} y1={90} x2={338} y2={90} />
        <B x={340} y={70} w={60} h={40} t="Motors" />
        <L x1={165} y1={120} x2={165} y2={142} /><B x={125} y={144} w={80} h={28} t="Telemetry" />
      </Frame>
    ),
    combat: (
      <Frame>
        <B x={20} y={70} w={75} h={40} t="Operator" /><L x1={95} y1={90} x2={123} y2={90} />
        <B x={125} y={65} w={80} h={50} t="Shrike Lite" a /><L x1={205} y1={80} x2={238} y2={58} /><L x1={205} y1={100} x2={238} y2={122} />
        <B x={240} y={38} w={75} h={40} t="Drive" /><B x={240} y={102} w={75} h={40} t="Blade" />
        <L x1={315} y1={58} x2={343} y2={58} /><L x1={315} y1={122} x2={343} y2={122} />
        <B x={345} y={38} w={55} h={40} t="Motors" /><B x={345} y={102} w={55} h={40} t="Weapon" />
      </Frame>
    ),
    motor: (
      <Frame>
        <B x={20} y={70} w={70} h={40} t="AC Mains" /><L x1={90} y1={90} x2={118} y2={90} />
        <B x={120} y={65} w={75} h={50} t="SSR-90 DA" a /><L x1={195} y1={90} x2={223} y2={90} />
        <B x={225} y={70} w={70} h={40} t="2HP Motor" />
        <B x={120} y={20} w={75} h={32} t="ESP32" /><L x1={157} y1={52} x2={157} y2={65} />
        <B x={225} y={20} w={70} h={32} t="CT+RPM" /><L x1={225} y1={36} x2={195} y2={36} />
        <B x={320} y={20} w={75} h={32} t="Dashboard" /><L x1={195} y1={30} x2={320} y2={30} />
      </Frame>
    ),
    zaikuu: (
      <Frame>
        <B x={20} y={35} w={85} h={34} t="Next.js Web" /><B x={20} y={105} w={85} h={34} t="Expo App" />
        <L x1={105} y1={52} x2={145} y2={75} /><L x1={105} y1={122} x2={145} y2={100} />
        <B x={147} y={60} w={95} h={60} t="Supabase" a /><L x1={242} y1={78} x2={285} y2={55} /><L x1={242} y1={102} x2={285} y2={125} />
        <B x={287} y={38} w={105} h={34} t="Realtime/RLS" /><B x={287} y={108} w={105} h={34} t="FCM Alerts" />
      </Frame>
    ),
    rover: (
      <Frame>
        <B x={20} y={70} w={75} h={40} t="Sensors" /><L x1={95} y1={90} x2={125} y2={90} />
        <B x={127} y={60} w={80} h={60} t="RP2040" a /><L x1={207} y1={90} x2={237} y2={90} />
        <B x={239} y={70} w={85} h={40} t="MOSFET H" /><L x1={324} y1={90} x2={352} y2={90} />
        <B x={354} y={70} w={46} h={40} t="Drive" />
        <B x={30} y={25} w={55} h={28} t="US" /><B x={30} y={125} w={55} h={28} t="IR" /><B x={354} y={125} w={46} h={28} t="Servo" />
        <L x1={57} y1={53} x2={127} y2={72} /><L x1={57} y1={125} x2={127} y2={108} /><L x1={207} y1={108} x2={354} y2={139} />
      </Frame>
    ),
    joystick: (
      <Frame>
        <B x={20} y={70} w={80} h={40} t="Joystick" /><L x1={100} y1={90} x2={130} y2={90} />
        <B x={132} y={60} w={80} h={60} t="ESP32 HID" a /><L x1={212} y1={90} x2={242} y2={90} />
        <B x={244} y={70} w={80} h={40} t="PC Host" /><L x1={172} y1={120} x2={172} y2={142} />
        <B x={132} y={144} w={80} h={28} t="Web Config" />
      </Frame>
    ),
    scraper: (
      <Frame>
        <B x={20} y={70} w={80} h={40} t="Legacy Web" /><L x1={100} y1={90} x2={130} y2={90} />
        <B x={132} y={60} w={85} h={60} t="Python ETL" a /><L x1={217} y1={80} x2={250} y2={58} /><L x1={217} y1={100} x2={250} y2={122} />
        <B x={252} y={40} w={75} h={34} t="FTS DB" /><B x={252} y={104} w={75} h={34} t="Face Vecs" />
        <L x1={327} y1={57} x2={350} y2={80} /><L x1={327} y1={121} x2={350} y2={100} />
        <B x={352} y={70} w={48} h={40} t="Search" />
      </Frame>
    ),
    openwrt: (
      <Frame>
        <B x={20} y={70} w={80} h={40} t="Devices" /><L x1={100} y1={90} x2={130} y2={90} />
        <B x={132} y={60} w={85} h={60} t="OpenWrt" a /><L x1={217} y1={78} x2={250} y2={58} /><L x1={217} y1={102} x2={250} y2={122} />
        <B x={252} y={40} w={85} h={34} t="AdGuard" /><B x={252} y={104} w={85} h={34} t="WG/Tailscale" />
        <L x1={337} y1={57} x2={360} y2={57} /><L x1={337} y1={121} x2={360} y2={121} />
        <B x={362} y={40} w={38} h={34} t="DNS" /><B x={362} y={104} w={38} h={34} t="Mesh" />
      </Frame>
    ),
    f22: (
      <Frame>
        <B x={15} y={70} w={72} h={40} t="TX Pilot" /><L x1={87} y1={90} x2={112} y2={90} />
        <B x={114} y={70} w={62} h={40} t="RX" /><L x1={176} y1={90} x2={202} y2={90} />
        <B x={204} y={55} w={78} h={70} t="ESC/Power" a /><L x1={282} y1={78} x2={308} y2={58} /><L x1={282} y1={102} x2={308} y2={122} />
        <B x={310} y={40} w={90} h={34} t="Motor/Prop" /><B x={310} y={104} w={90} h={34} t="Servos" />
        <L x1={355} y1={74} x2={355} y2={104} />
        <B x={310} y={144} w={90} h={28} t="Depron Airframe" />
        <L x1={355} y1={138} x2={355} y2={144} />
      </Frame>
    ),
  };
  return <div className="h-36 w-full sm:h-40">{diagrams[type]}</div>;
}
