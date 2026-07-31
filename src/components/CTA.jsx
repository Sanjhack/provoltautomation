import { motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";

import Container from "./common/Container";
import PrimaryButton from "./common/PrimaryButton";
import SecondaryButton from "./common/SecondaryButton";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-slate-900" />

      {/* Orange Glow */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-orange-500 rounded-full blur-[150px] opacity-20" />

      <Container>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative z-10 text-center"
        >

          <p className="uppercase tracking-[5px] text-orange-400 font-semibold mb-5">
            Ready to Start?
          </p>

          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
            Let's Build Your Next
            <br />
            Industrial Automation Project
          </h2>

          <p className="text-slate-300 text-lg mt-8 max-w-3xl mx-auto leading-8">
            Whether you need PLC Programming, SCADA Development,
            Electrical Panels, Industrial IoT or a complete Turnkey
            Automation Solution, our engineering team is ready to help.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">

            <PrimaryButton>
              <span className="flex items-center gap-2">
                Get Free Quote
                <ArrowRight size={18} />
              </span>
            </PrimaryButton>

            <SecondaryButton>
              <span className="flex items-center gap-2">
                <PhoneCall size={18} />
                Call Now
              </span>
            </SecondaryButton>

          </div>

        </motion.div>

      </Container>

    </section>
  );
}