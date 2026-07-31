import { motion } from "framer-motion";
import {
  Cpu,
  Network,
  Wifi,
  CheckCircle2,
} from "lucide-react";

const cards = [
  {
    title: "PLC CPU",
    status: "ONLINE",
    value: "Efficiency 99.8%",
    icon: Cpu,
    top: "12%",
    right: "8%",
  },
  {
    title: "SCADA",
    status: "CONNECTED",
    value: "24 Active Nodes",
    icon: Network,
    top: "45%",
    right: "3%",
  },
  {
    title: "IIoT",
    status: "ACTIVE",
    value: "Remote Monitoring",
    icon: Wifi,
    bottom: "20%",
    right: "18%",
  },
];

export default function HUDCards() {
  return (
    <div className="absolute inset-0 pointer-events-none z-20 hidden lg:block">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.title}
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: [0, -10, 0],
            }}
            transition={{
              delay: index * 0.4,
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-60 rounded-2xl border border-cyan-400/20 bg-white/10 backdrop-blur-xl shadow-2xl"
            style={{
              top: card.top,
              right: card.right,
              bottom: card.bottom,
            }}
          >
            <div className="p-5">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="rounded-xl bg-cyan-500/20 p-3">

                    <Icon className="h-6 w-6 text-cyan-300" />

                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      {card.title}
                    </h4>

                    <div className="mt-1 flex items-center gap-2 text-xs text-green-300">

                      <CheckCircle2 size={14} />

                      {card.status}

                    </div>

                  </div>

                </div>

              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">

                <motion.div
                  className="h-full rounded-full bg-cyan-400"
                  initial={{ width: "20%" }}
                  animate={{
                    width: ["35%", "95%", "60%", "90%"],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                  }}
                />

              </div>

              <p className="mt-4 text-sm text-slate-200">
                {card.value}
              </p>

            </div>
          </motion.div>
        );
      })}
    </div>
  );
}