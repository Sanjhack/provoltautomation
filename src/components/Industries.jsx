import { motion } from "framer-motion";
import {
  Factory,
  Building2,
  Cpu,
  Warehouse,
  Truck,
  Wheat,
} from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";
import Card from "./common/Card";

const industries = [
  {
    icon: <Factory size={42} />,
    title: "Manufacturing",
    description:
      "Automation systems for modern manufacturing plants and production lines.",
  },
  {
    icon: <Building2 size={42} />,
    title: "Commercial Buildings",
    description:
      "Smart electrical and automation solutions for commercial infrastructure.",
  },
  {
    icon: <Cpu size={42} />,
    title: "Electronics",
    description:
      "High-precision automation for electronics manufacturing.",
  },
  {
    icon: <Warehouse size={42} />,
    title: "Warehousing",
    description:
      "Warehouse automation and intelligent material handling systems.",
  },
  {
    icon: <Truck size={42} />,
    title: "Logistics",
    description:
      "Automation for logistics, distribution and supply chain operations.",
  },
  {
    icon: <Wheat size={42} />,
    title: "Food Processing",
    description:
      "Reliable automation solutions for food, beverage and agro industries.",
  },
];

export default function Industries() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>
        <SectionTitle
          subtitle="Industries We Serve"
          title="Automation Solutions Across Every Industry"
          description="Helping businesses improve productivity, safety and efficiency with intelligent automation."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Card
              key={index}
              className="p-8 bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 8, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-20 h-20 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-500 mb-6"
              >
                {industry.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {industry.title}
              </h3>

              <p className="text-slate-700 leading-7">
                {industry.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}