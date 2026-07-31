import { motion } from "framer-motion";
import {
  Cpu,
  ShieldCheck,
  Clock3,
  Wrench,
  Zap,
  Headset,
  ArrowRight,
} from "lucide-react";

import Container from "./common/Container";
import PrimaryButton from "./common/PrimaryButton";

const features = [
  {
    icon: Cpu,
    title: "Automation Experts",
    description:
      "Experienced engineers delivering PLC, SCADA, HMI and Industrial IoT solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every project follows strict engineering standards with reliable execution.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Efficient planning and execution ensure timely project completion.",
  },
  {
    icon: Zap,
    title: "Energy Efficient",
    description:
      "Automation systems that improve productivity while reducing operating costs.",
  },
  {
    icon: Wrench,
    title: "Custom Engineering",
    description:
      "Tailor-made automation systems designed specifically for your industry.",
  },
  {
    icon: Headset,
    title: "24×7 Technical Support",
    description:
      "Dedicated engineering assistance and AMC support whenever you need it.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-32">

      {/* Background Blur */}
      <div className="absolute -top-40 left-0 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-3xl"></div>

      <Container>

        {/* ================= Heading ================= */}

        <div className="mx-auto mb-20 w-full text-center">

          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-6 py-2 text-sm font-bold uppercase tracking-[3px] text-[#0F4C81] shadow-sm">
            Why Choose Provolt
          </span>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
            Trusted Industrial
            <span className="block bg-gradient-to-r from-[#0F4C81] to-[#3A86C8] bg-clip-text text-transparent">
              Automation Partner
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-full text-center text-lg leading-8 text-slate-600">
            We combine engineering expertise, innovative technology and
            dependable support to deliver reliable automation solutions that
            improve productivity, operational efficiency and long-term
            performance.
          </p>

        </div>

        {/* ================= Cards ================= */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -12,
                }}
                className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-blue-50 p-9 shadow-lg transition-all duration-500 hover:border-[#0F4C81] hover:shadow-[0_25px_60px_rgba(15,76,129,0.20)]"
              >

                {/* Hover Glow */}

                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-200 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-60"></div>

                {/* Top Accent */}

                <div className="absolute left-0 top-0 h-1 w-full scale-x-0 bg-gradient-to-r from-[#0F4C81] to-[#3A86C8] transition-transform duration-500 group-hover:scale-x-100"></div>

                {/* Icon */}

                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#0F4C81] to-[#3A86C8] text-white shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">

                  <Icon size={36} />

                </div>

                {/* Title */}

                <h3 className="text-[28px] font-bold leading-tight text-slate-900 transition-colors duration-300 group-hover:text-[#0F4C81]">

                  {item.title}

                </h3>

                {/* Description */}

                <p className="mt-5 text-[17px] leading-8 text-slate-600">

                  {item.description}

                </p>

                {/* Bottom Decorative Line */}

                <div className="mt-8 h-[3px] w-14 rounded-full bg-blue-200 transition-all duration-500 group-hover:w-28 group-hover:bg-[#0F4C81]"></div>

              </motion.div>

            );

          })}

        </div>
                {/* ================= CTA ================= */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative mt-24 overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-r from-[#0F4C81] via-[#165B94] to-[#1B6DB0] px-8 py-16 text-center shadow-[0_30px_80px_rgba(15,76,129,0.35)] lg:px-20"
        >
          {/* Background Glow */}
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl"></div>

          <div className="relative z-10">

            <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-white backdrop-blur-sm">
              Free Engineering Consultation
            </span>

            <h3 className="mt-6 text-4xl font-extrabold text-white lg:text-5xl">
              Ready to Automate Your Business?
            </h3>

            <p className="mx-auto mt-6 max-w-full text-center text-lg leading-8 text-blue-100">
              Let's discuss your automation requirements and build a customised
              solution for your factory, commercial facility, process plant or
              smart infrastructure. Our engineers are ready to help you select
              the right automation solution for your business.
            </p>

            <div className="mt-10 flex justify-center">

              <PrimaryButton>
                <span className="flex items-center gap-2">
                  Get Free Consultation
                  <ArrowRight size={18} />
                </span>
              </PrimaryButton>

            </div>

          </div>

        </motion.div>

      </Container>
    </section>
  );
}