import Container from "./common/Container";
import AnimatedCircuitBackground from "./hero/AnimatedCircuitBackground";
import MouseGlow from "./hero/MouseGlow";

import {
  ArrowRight,
  Phone,
  CheckCircle,
  ShieldCheck,
} from "lucide-react";

import heroImage from "../assets/hero-image.jpg";
import HUDCards from "./hero/HUDCards";
export default function Hero() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[92vh] overflow-hidden">

        {/* Background Image */}
        <img
          src={heroImage}
          alt="Industrial & Smart Home Automation"
          className="absolute inset-0 h-full w-full object-cover"
        />

       {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/65 to-slate-900/20" />

      {/* Circuit Animation */}
        <AnimatedCircuitBackground />
        <MouseGlow />
        <HUDCards />

        {/* Decorative Glow */}
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

        {/* Hero Content */}
        <Container className="relative z-20 flex min-h-[92vh] items-center">

          <div className="max-w-4xl">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-white/10 px-5 py-2 text-sm font-semibold text-blue-100 backdrop-blur-md">
              <ShieldCheck size={18} />
              Trusted Automation Company
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
              Industrial & Smart Home
              <span className="block text-[#F59E0B]">
                Automation Solutions
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
              Delivering PLC Programming, SCADA Systems, Electrical Panels,
              Smart Home Automation and Industrial Electrical Contracting
              for factories, commercial buildings and residential projects
              across India.
            </p>

            {/* Features */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">

              {[
                "Certified Engineers",
                "PLC & SCADA Specialists",
                "On-Time Project Delivery",
                "24×7 Technical Support",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-md"
                >
                  <CheckCircle
                    size={20}
                    className="text-green-400 flex-shrink-0"
                  />

                  <span className="font-medium text-white">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            {/* Buttons */}
            <div className="mt-12 flex flex-wrap gap-5">

              <button className="group relative overflow-hidden flex items-center gap-2 rounded-xl bg-[#0F4C81] px-8 py-4 font-semibold text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,.35)]">

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></span>

                <span className="relative">
                  Explore Services
                </span>

                <ArrowRight
                  size={18}
                  className="relative transition-transform duration-300 group-hover:translate-x-1"
                />

              </button>

              <a
                href="tel:+916386938712"
                className="group relative overflow-hidden flex items-center gap-2 rounded-xl border-2 border-[#F59E0B] bg-[#F59E0B] px-8 py-4 font-semibold text-slate-900 transition-all duration-500 hover:scale-105 hover:bg-[#D97706] hover:border-[#D97706] hover:text-white hover:shadow-[0_0_35px_rgba(245,158,11,.45)]"
              >

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full"></span>

                <Phone size={18} className="relative" />

                <span className="relative">
                  Call Now
                </span>

              </a>

            </div>

          </div>

        </Container>

      </section>

      {/* ================= STATS ================= */}

      <section className="relative -mt-16 z-20 pb-20">

        <Container>

          <div className="grid grid-cols-2 gap-6 rounded-3xl bg-white p-8 shadow-2xl lg:grid-cols-4">

            <div className="text-center">
              <h3 className="text-4xl font-bold text-[#0F4C81]">
                500+
              </h3>
              <p className="mt-2 text-slate-600">
                Projects Completed
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-[#0F4C81]">
                300+
              </h3>
              <p className="mt-2 text-slate-600">
                Happy Clients
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-[#0F4C81]">
                24×7
              </h3>
              <p className="mt-2 text-slate-600">
                Technical Support
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-4xl font-bold text-[#0F4C81]">
                100%
              </h3>
              <p className="mt-2 text-slate-600">
                Quality Commitment
              </p>
            </div>

          </div>

        </Container>

      </section>

    </>
  );
}