import {
  CheckCircle,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import Container from "./common/Container";
import aboutImage from "../assets/about-engineer.webp";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24"
    >
      {/* Background Decoration */}
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-blue-50 blur-3xl opacity-70" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-orange-50 blur-3xl opacity-60" />

      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* ================= LEFT IMAGE ================= */}

          <div className="relative">

            <img
              src={aboutImage}
              alt="Provolt Automation Engineer"
              className="h-[650px] w-full rounded-[32px] object-cover shadow-2xl"
            />

            {/* Dark Gradient */}
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />

            {/* Experience Card */}

            <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#0F4C81] px-8 py-7 shadow-2xl">

              <h3 className="text-5xl font-extrabold text-white">
                10+
              </h3>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#F59E0B]" />

              <p className="mt-4 text-base font-medium leading-7 text-blue-100">
                Years of
                <br />
                Engineering
                <br />
                Excellence
              </p>

            </div>

          </div>

          {/* ================= RIGHT CONTENT ================= */}

          <div>

            {/* Section Label */}

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold tracking-widest text-[#0F4C81]">

              <ShieldCheck size={16} />

              ABOUT PROVOLT AUTOMATION

            </div>

            {/* Heading */}

            <h2 className="mt-8 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">

              Trusted Experts in

              <span className="mt-2 block text-[#0F4C81]">
                Industrial Automation
              </span>

              <span className="block text-[#F59E0B]">
                & Electrical Systems
              </span>

            </h2>

            {/* Paragraph */}

            <p className="mt-8 text-lg leading-9 text-slate-600">

              Provolt Automation & Services delivers reliable Industrial
              Automation, PLC Programming, SCADA Systems, Electrical
              Panels, Smart Home Automation and Electrical Contracting
              services for manufacturing industries, commercial
              facilities and residential projects.

              Our experienced engineers provide customised,
              high-quality solutions focused on safety,
              efficiency and long-term performance.

            </p>

            {/* Why Choose */}

            <h3 className="mt-10 text-2xl font-bold text-slate-900">
              Why Choose Provolt?
            </h3>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            {[
                "Experienced Automation Engineers",
                "PLC • SCADA • HMI Development",
                "Electrical Panel Integration",
                "Smart Home Automation",
                "Industrial Electrical Contracting",
                "Reliable Technical Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-300 hover:border-[#0F4C81] hover:bg-white hover:shadow-lg"
                >
                  <CheckCircle
                    size={22}
                    className="flex-shrink-0 text-green-600"
                  />

                  <span className="font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}

            <div className="mt-12 flex flex-wrap items-center gap-5">

              <button className="flex items-center gap-2 rounded-xl bg-[#0F4C81] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#0B3960] hover:shadow-xl">

                Learn More

                <ArrowRight size={18} />

              </button>

              <div className="rounded-2xl border border-orange-200 bg-orange-50 px-6 py-4">

                <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">
                  Trusted Partner
                </p>

                <h4 className="mt-1 text-xl font-bold text-slate-900">
                  500+ Successful Projects
                </h4>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}