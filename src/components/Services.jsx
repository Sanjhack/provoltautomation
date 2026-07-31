import Container from "./common/Container";
import { ArrowRight, CheckCircle } from "lucide-react";

import plcProgramming from "../assets/images/services/plc-programming.webp";
import scadaDevelopment from "../assets/images/services/scada-development.webp";
import electricalPanels from "../assets/images/services/electrical-panels.webp";
import industrialIoT from "../assets/images/services/industrial-iot.webp";
import amcMaintenance from "../assets/images/services/amc-maintenance.webp";
import turnkeyProjects from "../assets/images/services/turnkey-projects.webp";

const services = [
  {
    title: "PLC Programming",
    image: plcProgramming,
    description:
      "Custom PLC programming solutions for industrial automation, machine control and process optimisation.",
    features: [
      "PLC Logic Development",
      "Machine Automation",
      "System Commissioning",
    ],
  },
  {
    title: "SCADA Development",
    image: scadaDevelopment,
    description:
      "Advanced SCADA and HMI solutions for real-time monitoring, visualisation and industrial process control.",
    features: [
      "SCADA Design",
      "HMI Development",
      "Remote Monitoring",
    ],
  },
  {
    title: "Electrical Panels",
    image: electricalPanels,
    description:
      "Design and manufacturing of MCC, PCC, APFC and custom industrial electrical control panels.",
    features: [
      "MCC Panels",
      "PCC Panels",
      "Control Panels",
    ],
  },
  {
    title: "Industrial IoT",
    image: industrialIoT,
    description:
      "Industry 4.0 connectivity with cloud dashboards, smart sensors and predictive industrial analytics.",
    features: [
      "Cloud Dashboard",
      "IoT Integration",
      "Real-Time Analytics",
    ],
  },
  {
    title: "AMC & Maintenance",
    image: amcMaintenance,
    description:
      "Preventive maintenance and annual support contracts to maximise system reliability and uptime.",
    features: [
      "24×7 Support",
      "Preventive Maintenance",
      "Emergency Service",
    ],
  },
  {
    title: "Turnkey Projects",
    image: turnkeyProjects,
    description:
      "Complete end-to-end industrial automation projects from design and engineering to commissioning.",
    features: [
      "Design",
      "Installation",
      "Testing & Handover",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-slate-50 py-28"
    >
      {/* Background */}
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl" />

      <Container>
        {/* Heading */}
<div className="mb-20 w-full text-center">

  <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold tracking-[0.25em] text-[#0F4C81]">
    OUR SERVICES
  </span>

  <h2 className="mx-auto mt-6 max-w-full text-center text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl xl:text-7xl">

    Engineering Solutions

    <span className="block text-[#0F4C81]">
      Designed for Every Industry
    </span>

  </h2>

  <p className="mx-auto mt-8 max-w-full text-center text-lg leading-8 text-slate-600">
  From PLC programming and SCADA development to Industrial IoT,
  electrical panels, annual maintenance and turnkey automation
  projects, we deliver reliable engineering solutions tailored
  to manufacturing, process industries, commercial facilities,
  and smart infrastructure.
</p>

</div>
        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {services.map((service) => (
            <div
              key={service.title}
              className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">

                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Service Badge */}
                <div className="absolute bottom-5 left-5">

                  <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold tracking-widest text-[#0F4C81] shadow-lg backdrop-blur">

                    PROVOLT SERVICE

                  </span>

                </div>

              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-8">

                <h3 className="text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#0F4C81]">

                  {service.title}

                </h3>

                <p className="mt-4 leading-7 text-slate-600">

                  {service.description}

                </p>

                {/* Features */}

                <div className="mt-7 space-y-3">

                  {service.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle
                        size={20}
                        className="text-green-600"
                      />

                      <span className="text-[15px] font-medium text-slate-700">

                        {feature}

                      </span>

                    </div>

                  ))}

                </div>

                <div className="flex-1" />

                {/* CTA */}

                <button
                  className="group/button mt-8 inline-flex items-center gap-2 font-semibold text-[#0F4C81] transition-all duration-300 hover:text-[#F59E0B]"
                >

                  Explore Service

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/button:translate-x-2"
                  />

                </button>

              </div>

            </div>

          ))}
                  </div>

        {/* Bottom CTA */}

        <div className="mt-20 flex justify-center">

          <div className="rounded-3xl border border-slate-200 bg-white px-10 py-8 shadow-xl">

            
          </div>

        </div>
              </Container>
    </section>
  );
}

        