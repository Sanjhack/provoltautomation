import { motion } from "framer-motion";

const circuitPaths = [
  "M120 120 H500",
  "M500 120 H900",
  "M900 120 H1450",
  "M1450 120 H1780",

  "M220 360 H820",
  "M820 360 H1580",

  "M180 720 H720",
  "M720 720 H1200",
  "M1200 720 H1700",

  "M500 120 V720",
  "M900 120 V360",
  "M1450 120 V720",
  "M720 360 V720",
  "M1200 360 V720",
];

const nodes = [
  [120,120],[500,120],[900,120],[1450,120],[1780,120],
  [220,360],[500,360],[720,360],[820,360],[900,360],[1200,360],[1450,360],[1580,360],
  [180,720],[500,720],[720,720],[1200,720],[1450,720],[1700,720],
];

export default function AnimatedCircuitBackground() {

  return (

    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

      {/* Scanner */}

      <motion.div
        className="absolute left-0 right-0 h-44"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(56,189,248,.12), transparent)",
          filter: "blur(26px)",
        }}
        animate={{
          top: ["-20%","120%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >

        <defs>

          <linearGradient
            id="lineGradient"
            x1="0%"
            x2="100%"
          >

            <stop
              offset="0%"
              stopColor="#38bdf8"
              stopOpacity=".08"
            />

            <stop
              offset="50%"
              stopColor="#38bdf8"
              stopOpacity=".30"
            />

            <stop
              offset="100%"
              stopColor="#38bdf8"
              stopOpacity=".08"
            />

          </linearGradient>

          <radialGradient id="nodeGradient">

            <stop
              offset="0%"
              stopColor="#ffffff"
            />

            <stop
              offset="40%"
              stopColor="#38bdf8"
            />

            <stop
              offset="100%"
              stopColor="#0284c7"
            />

          </radialGradient>

          <filter id="nodeGlow">

            <feGaussianBlur
              stdDeviation="5"
              result="coloredBlur"
            />

            <feMerge>

              <feMergeNode in="coloredBlur"/>

              <feMergeNode in="SourceGraphic"/>

            </feMerge>

          </filter>

        </defs>

        {/* Circuit Lines */}

        {circuitPaths.map((path,index)=>(

          <path
            key={index}
            d={path}
            stroke="url(#lineGradient)"
            strokeWidth="2.5"
            fill="none"
          />

        ))}

        {/* Circuit Nodes */}

        {nodes.map(([x,y],index)=>(

          <motion.circle

            key={index}

            cx={x}

            cy={y}

            r="6"

            fill="url(#nodeGradient)"

            filter="url(#nodeGlow)"

            animate={{
              opacity:[0.25,1,0.25],
              scale:[1,1.35,1],
            }}

            transition={{
              duration:2.8,
              repeat:Infinity,
              delay:index*0.12,
            }}

          />

        ))}

         {/* Animated Data Packets */}

        {[
          { path: "M120 120 H1780", duration: 8 },
          { path: "M500 120 V720", duration: 6 },
          { path: "M220 360 H1580", duration: 7 },
          { path: "M180 720 H1700", duration: 9 },
          { path: "M1450 120 V720", duration: 5 },
        ].map((packet, index) => (
          <g key={`packet-${index}`}>
            <circle r="5" fill="#38bdf8" filter="url(#nodeGlow)">
              <animateMotion
                dur={`${packet.duration}s`}
                repeatCount="indefinite"
                rotate="auto"
                begin={`${index * 0.8}s`}
              >
                <mpath href={`#packetPath${index}`} />
              </animateMotion>
            </circle>

            <path
              id={`packetPath${index}`}
              d={packet.path}
              fill="none"
              stroke="transparent"
            />
          </g>
        ))}

        {/* Background Grid */}

        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * 110}
            y1="0"
            x2={i * 110}
            y2="1080"
            stroke="rgba(56,189,248,.04)"
            strokeWidth="1"
          />
        ))}

        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={i * 120}
            x2="1920"
            y2={i * 120}
            stroke="rgba(56,189,248,.04)"
            strokeWidth="1"
          />
        ))}

        {/* Floating Glow Orbs */}

        {[
          { x: 300, y: 250, size: 180 },
          { x: 950, y: 520, size: 260 },
          { x: 1600, y: 300, size: 220 },
          { x: 1400, y: 850, size: 200 },
        ].map((orb, index) => (
          <motion.circle
            key={`orb-${index}`}
            cx={orb.x}
            cy={orb.y}
            r={orb.size}
            fill="#38bdf8"
            opacity="0.05"
            animate={{
              opacity: [0.03, 0.08, 0.03],
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 6 + index,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Ambient Background Glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 20%, rgba(56,189,248,.08), transparent 35%),
            radial-gradient(circle at 80% 35%, rgba(14,165,233,.08), transparent 35%),
            radial-gradient(circle at 60% 80%, rgba(2,132,199,.08), transparent 40%)
          `,
        }}
      />
    </div>
  );
}