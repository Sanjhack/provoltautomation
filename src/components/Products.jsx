import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
} from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";
import PrimaryButton from "./common/PrimaryButton";

import plcImage from "../assets/products/plc.jpg";
import scadaImage from "../assets/products/scada.jpg";
import panelImage from "../assets/products/panel.jpg";
import smartHomeImage from "../assets/products/smart-home.jpg";
import iotImage from "../assets/products/iot.jpg";
import amcImage from "../assets/products/amc.jpg";

const products = [
  {
    image: plcImage,
    title: "PLC Automation",
    description:
      "Reliable PLC-based machine automation for manufacturing industries.",
    features: [
      "Siemens PLC",
      "Delta PLC",
      "Mitsubishi PLC",
    ],
  },
  {
    image: scadaImage,
    title: "SCADA & HMI",
    description:
      "Real-time monitoring and control systems for industrial processes.",
    features: [
      "SCADA Software",
      "HMI Design",
      "Remote Monitoring",
    ],
  },
  {
    image: panelImage,
    title: "Electrical Panels",
    description:
      "Custom-built MCC, PCC, APFC and control panels.",
    features: [
      "MCC",
      "PCC",
      "APFC",
    ],
  },
  {
    image: smartHomeImage,
    title: "Smart Home Automation",
    description:
      "Lighting, security and smart device integration for modern homes.",
    features: [
      "Lighting",
      "Security",
      "Voice Control",
    ],
  },
  {
    image: iotImage,
    title: "Industrial IoT",
    description:
      "Industry 4.0 monitoring with cloud dashboards and analytics.",
    features: [
      "Sensors",
      "Cloud",
      "Analytics",
    ],
  },
  {
    image: amcImage,
    title: "AMC Services",
    description:
      "Preventive maintenance and technical support for automation systems.",
    features: [
      "24×7 Support",
      "Preventive Maintenance",
      "Breakdown Service",
    ],
  },
];

export default function Products() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-100/30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orange-100/20 blur-3xl"></div>

      <Container>
        <SectionTitle
          subtitle="Our Solutions"
          title="Industrial Automation Products"
          description="High-performance automation solutions designed for reliability, efficiency and long-term industrial performance."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              key={product.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:border-[#0F4C81] hover:shadow-2xl"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-8">
                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {product.title}
                </h3>

                <p className="mb-6 leading-7 text-slate-600">
                  {product.description}
                </p>

                <div className="mb-8 space-y-3">
                  {product.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle
                        size={18}
                        className="text-green-600"
                      />
                      <span className="text-slate-700">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <PrimaryButton>
                  <span className="flex items-center gap-2">
                    View Details
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </PrimaryButton>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}