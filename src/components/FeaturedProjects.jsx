import { useState, useEffect } from "react";
import powerPanels from "../assets/products/power-panels.jpg";
import automation from "../assets/products/plc-automation.jpg";
import controlPanels from "../assets/products/control-panels.jpg";
import earthing from "../assets/products/earthing.jpg";
import consultancy from "../assets/products/engineering-consultancy.jpg";
import components from "../assets/products/components.jpg";
import { Phone } from "lucide-react";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  CheckCircle,
} from "lucide-react";

const products = [
  {
    title: "Power Distribution Panels",
    image:
      powerPanels,
    description:
      "High-performance HT & LT electrical panels for industrial power distribution.",
    items: [
      "HT Panels",
      "LT Panels",
      "PCC Panels",
      "MCC Panels",
      "APFC Panels",
      "Rising Mains",
    ],
  },

  {
    title: "Industrial Automation",
    image:
      automation,
    description:
      "PLC, SCADA, HMI and VFD based industrial automation solutions.",
    items: [
      "PLC",
      "SCADA",
      "HMI",
      "VFD",
      "Servo",
      "Motion Control",
    ],
  },

  {
    title: "Control Panels",
    image:
      controlPanels,
    description:
      "Custom-built control panels engineered for industrial applications.",
    items: [
      "PLC Panels",
      "VFD Panels",
      "AMF Panels",
      "Instrumentation",
      "Control Panels",
    ],
  },

  {
    title: "Electrical Safety",
    image:
      earthing,
    description:
      "Reliable earthing and electrical protection systems for industries.",
    items: [
      "Chemical Earthing",
      "Lightning Protection",
      "Copper Earthing",
      "Electrical Testing",
      "GI Earthing",
    ],
  },

  {
    title: "Engineering Consultancy",
    image:
      consultancy,
    description:
      "Complete design, installation and commissioning services.",
    items: [
      "Electrical Design",
      "Installation",
      "Commissioning",
      "AMC",
      "Technical Support",
    ],
  },

  {
    title: "Industrial Components",
    image:
      components,
    description:
      "Premium industrial automation products from trusted brands.",
    items: [
      "PLCs",
      "HMIs",
      "VFDs",
      "Sensors",
      "Relays",
      "Contactors",
    ],
  },
];

export default function FeaturedProjects() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? products.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-slate-950 py-24"
    >
      <div className="absolute inset-0">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-orange-500/20 blur-[150px]" />
      </div>

      <div className="relative mx-auto flex max-w-full flex-col items-center px-6">

        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
  <Zap size={14} />
  Our Products & Solutions
</span>

<h2 className="mt-8 text-center text-4xl font-bold leading-tight text-white md:text-6xl">
  Industrial Electrical &
  <br />
  Automation Solutions
</h2>

<p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-8 text-slate-300">
  Delivering world-class electrical engineering, industrial automation,
  control panel manufacturing, and customized power distribution
  solutions for industries across India.
</p>

        <div className="relative">

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900 p-3 text-white hover:bg-blue-600"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900 p-3 text-white hover:bg-orange-500"
          >
            <ChevronRight />
          </button>

          <div className="overflow-hidden rounded-3xl">

            <div
              className="flex transition-transform duration-700"
              style={{
                transform: `translateX(-${current * 100}%)`,
              }}
            >
                          {products.map((product, index) => (

                <div
                  key={index}
                  className="min-w-full"
                >

                  <div className="grid items-center gap-12 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8 shadow-2xl md:grid-cols-2 md:p-14">

                    {/* Image */}

                    <div className="overflow-hidden rounded-3xl">

                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-[420px] w-full rounded-3xl object-cover transition duration-500 hover:scale-105"
                      />

                    </div>

                    {/* Content */}

                    <div>

                      <span className="rounded-full bg-orange-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">

                        Industrial Solution

                      </span>

                      <h3 className="mt-6 text-4xl font-bold text-white">

                        {product.title}

                      </h3>

                      <p className="mt-6 text-lg leading-8 text-slate-300">

                        {product.description}

                      </p>

                      <div className="mt-8 grid gap-3 sm:grid-cols-2">

                        {product.items.map((item) => (

                          <div
                            key={item}
                            className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-800/70 px-4 py-3"
                          >

                            <CheckCircle
                              size={18}
                              className="text-orange-400"
                            />

                            <span className="text-slate-200">

                              {item}

                            </span>

                          </div>

                        ))}

                      </div>

                      <div className="mt-10 flex flex-wrap gap-4">

                        <a
                          href="#contact"
                          className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600"
                        >
                          Request Quote

                          <ArrowRight size={18} />

                        </a>

                        <a
                          href="tel:+916386938712"
                          className="inline-flex items-center gap-3 rounded-xl border border-blue-500/30 px-8 py-4 font-semibold text-blue-300 transition duration-300 hover:bg-blue-600 hover:text-white"
                          >     
                         <Phone size={18} />
                            Call Now
                        </a>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Navigation Dots */}

          <div className="mt-8 flex justify-center gap-3">

            {products.map((_, index) => (

              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`transition-all duration-300 ${
                  current === index
                    ? "h-3 w-8 rounded-full bg-orange-500"
                    : "h-3 w-3 rounded-full bg-slate-600 hover:bg-slate-400"
                }`}
              />

            ))}

          </div>

        </div>
                {/* Bottom CTA */}

        <div className="mt-24 rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-10 text-center md:p-14">

          <span className="inline-flex items-center rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">

            Provolt Automation

          </span>

          <h3 className="mt-6 text-3xl font-bold text-white md:text-5xl">

            Need a Reliable Industrial
            <br />
            Electrical Partner?

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">

            From electrical panel manufacturing to industrial automation,
            Provolt Automation delivers dependable, efficient and
            customized engineering solutions for every industry.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-orange-600"
            >
              Get Free Consultation

              <ArrowRight size={18} />

            </a>

            <a
  href="tel:+916386938712"
  className="inline-flex items-center gap-3 rounded-xl border-2 border-orange-500 px-8 py-4 font-semibold text-orange-500 transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:-translate-y-1 hover:bg-orange-500 hover:text-white hover:shadow-[0_0_35px_rgba(249,115,22,0.75)]"
>
  <Phone
    size={18}
    className="text-orange-500 transition-colors duration-300 group-hover:text-white"
  />
  <span className="transition-colors duration-300">
    Call Now
  </span>
</a>

          </div>

        </div>

      </div>

    </section>

  );

}