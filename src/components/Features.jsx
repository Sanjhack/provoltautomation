import {
  Cpu,
  ShieldCheck,
  Zap,
  Headphones,
  Wrench,
  BadgeCheck,
} from "lucide-react";

import Container from "./common/Container";

const features = [
  {
    icon: Cpu,
    title: "Smart Automation",
    desc: "Advanced PLC, SCADA and industrial automation solutions for improved productivity.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Safe",
    desc: "High-quality systems engineered for safety, reliability and long-term performance.",
  },
  {
    icon: Zap,
    title: "Energy Efficient",
    desc: "Automation solutions that reduce power consumption and operating costs.",
  },
  {
    icon: Headphones,
    title: "24×7 Support",
    desc: "Dedicated technical support whenever your business needs assistance.",
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    desc: "Tailor-made automation systems designed around your operational requirements.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    desc: "Premium components, rigorous testing and dependable engineering standards.",
  },
];

export default function Features() {
  return (
    <section className="bg-white py-12 relative z-20">
      <Container>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6">
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="
                    border-b border-slate-200 p-8 text-center transition hover:bg-slate-50
                    lg:border-b-0 lg:border-r last:lg:border-r-0
                  "
                >
                  <div className="mb-5 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                      <Icon size={30} className="text-[#0F4C81]" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}