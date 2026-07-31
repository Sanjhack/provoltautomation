import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";

const faqData = [
  {
    question: "What industrial automation services do you provide?",
    answer:
      "We provide PLC programming, SCADA development, HMI design, Industrial IoT solutions, electrical panel manufacturing, commissioning, Annual Maintenance Contracts (AMC), troubleshooting and complete turnkey industrial automation projects.",
  },
  {
    question: "Which PLC brands do you support?",
    answer:
      "Our engineers work with Siemens, Allen-Bradley, Mitsubishi, Delta, Schneider Electric, Omron, ABB and other leading PLC, HMI and SCADA platforms.",
  },
  {
    question: "Do you provide on-site installation and commissioning?",
    answer:
      "Yes. Our experienced engineers provide complete installation, testing, commissioning, troubleshooting and operator training across India.",
  },
  {
    question: "Do you provide Annual Maintenance Contracts (AMC)?",
    answer:
      "Yes. We offer preventive maintenance, emergency breakdown support, software upgrades, system health checks and flexible AMC plans.",
  },
  {
    question: "Can you upgrade existing automation systems?",
    answer:
      "Absolutely. We modernize existing PLCs, HMIs, SCADA systems and electrical control panels while minimizing production downtime.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="bg-slate-50 py-28">

      {/* Heading */}
      <Container>
        <SectionTitle
          subtitle="Frequently Asked Questions"
          title="Everything You Need to Know"
          description="Find answers to the most common questions about our industrial automation solutions and engineering services."
        />
      </Container>

      {/* Wide FAQ */}
      <div className="mx-auto mt-16 w-full max-w-[1700px] px-6 md:px-10 lg:px-16">

        {faqData.map((faq, index) => {

          const open = active === index;

          return (

            <div
              key={index}
              className="mb-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
            >

              <button
                onClick={() => setActive(open ? -1 : index)}
                className="flex w-full items-center justify-between px-10 py-7 text-left transition-colors duration-300 hover:bg-slate-50"
              >

                <h3 className="text-xl font-semibold text-slate-900">
                  {faq.question}
                </h3>

                <div className="ml-8 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">

                  {open ? (
                    <Minus
                      size={22}
                      className="text-orange-600"
                    />
                  ) : (
                    <Plus
                      size={22}
                      className="text-orange-600"
                    />
                  )}

                </div>

              </button>

              <AnimatePresence initial={false}>

                {open && (

                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.35,
                      ease: "easeInOut",
                    }}
                  >

                    <div className="border-t border-slate-200 bg-slate-50 px-10 py-8">

                      <p className="text-lg leading-8 text-slate-600">
                        {faq.answer}
                      </p>

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

          );

        })}

      </div>

    </section>
  );
}