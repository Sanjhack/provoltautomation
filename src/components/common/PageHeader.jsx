import { motion } from "framer-motion";
import Container from "./Container";

export default function PageHeader({
  title,
  subtitle,
}) {
  return (
    <section className="bg-slate-900 text-white pt-40 pb-24">
      <Container>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="uppercase tracking-[4px] text-orange-400 mb-4">
            {subtitle}
          </p>

          <h1 className="text-5xl lg:text-6xl font-bold">
            {title}
          </h1>
        </motion.div>

      </Container>
    </section>
  );
}