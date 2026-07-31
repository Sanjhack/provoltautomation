import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";
import Card from "./common/Card";

import project1 from "../assets/images/projects/project1.jpg";
import project2 from "../assets/images/projects/project2.jpg";
import project3 from "../assets/images/projects/project3.jpg";

const projects = [
  {
    image: project1,
    title: "PLC & SCADA Automation",
    client: "Manufacturing Plant",
    description:
      "Complete automation solution including PLC programming, SCADA visualization and production monitoring.",
    features: [
      "PLC Programming",
      "SCADA Development",
      "Industrial Networking",
      "Commissioning",
    ],
  },
  {
    image: project2,
    title: "Electrical Control Panel",
    client: "Process Industry",
    description:
      "Design and installation of intelligent electrical control panels with remote diagnostics.",
    features: [
      "MCC Panels",
      "PLC Panels",
      "HMI Integration",
      "Testing",
    ],
  },
  {
    image: project3,
    title: "Industrial IoT System",
    client: "Smart Factory",
    description:
      "Cloud-enabled Industrial IoT solution for predictive maintenance and live production analytics.",
    features: [
      "IoT Gateway",
      "Cloud Dashboard",
      "Data Analytics",
      "Remote Monitoring",
    ],
  },
];

export default function Projects() {
  return (
    <section className="py-24 bg-white">
      <Container>

        <SectionTitle
          subtitle="Recent Projects"
          title="Engineering Success Stories"
          description="A selection of automation projects delivered across manufacturing, infrastructure and industrial facilities."
        />

        <div className="space-y-12">

          {projects.map((project, index) => (

            <Card key={index}>

              <div className="grid lg:grid-cols-2">

                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover min-h-[380px]"
                />

                <div className="p-10 flex flex-col justify-center">

                  <p className="text-orange-500 font-semibold uppercase tracking-widest">
                    {project.client}
                  </p>

                  <h3 className="text-3xl font-bold text-slate-900 mt-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 mt-5 leading-8">
                    {project.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3 mt-8">

                    {project.features.map((feature, i) => (

                      <div
                        key={i}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle
                          size={20}
                          className="text-orange-500"
                        />

                        <span className="text-slate-700">
                          {feature}
                        </span>
                      </div>

                    ))}

                  </div>

                  <button className="mt-10 flex items-center gap-2 text-orange-500 font-semibold hover:gap-4 transition-all">
                    View Case Study
                    <ArrowRight size={18} />
                  </button>

                </div>

              </div>

            </Card>

          ))}

        </div>

      </Container>
    </section>
  );
}