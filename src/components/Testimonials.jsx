import { motion } from "framer-motion";
import { Star } from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";
import Card from "./common/Card";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "ABC Manufacturing",
    feedback:
      "The automation solution significantly improved our production efficiency. The team delivered the project on time with excellent technical support.",
  },
  {
    name: "Amit Verma",
    company: "XYZ Industries",
    feedback:
      "Professional engineering, quality workmanship and outstanding after-sales service. Highly recommended for industrial automation projects.",
  },
  {
    name: "Neha Singh",
    company: "Smart Process Pvt. Ltd.",
    feedback:
      "Their PLC and SCADA implementation exceeded our expectations. The system has been reliable and easy to operate.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <Container>

        <SectionTitle
          subtitle="Testimonials"
          title="What Our Clients Say"
          description="We value long-term relationships and take pride in delivering reliable automation solutions."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <Card key={index} className="p-8">

              <div className="flex mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-orange-500 fill-orange-500"
                  />
                ))}
              </div>

              <p className="text-slate-600 leading-8 italic">
                "{item.feedback}"
              </p>

              <div className="mt-8 border-t pt-6">
                <h3 className="font-bold text-lg text-slate-900">
                  {item.name}
                </h3>

                <p className="text-orange-500 font-medium">
                  {item.company}
                </p>
              </div>

            </Card>
          ))}

        </div>

      </Container>
    </section>
  );
}