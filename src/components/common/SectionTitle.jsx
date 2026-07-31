import { motion } from "framer-motion";

export default function SectionTitle({
  subtitle,
  title,
  description,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`mb-16 ${
        center ? "flex flex-col items-center text-center" : ""
      }`}
    >
      {subtitle && (
        <span className="inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold uppercase tracking-[3px] text-[#0F4C81]">
          {subtitle}
        </span>
      )}

      <div className="mt-6 w-full max-w-5xl px-4">
        <h2 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
          {title}
        </h2>
      </div>

      {description && (
        <div className="mt-6 w-full max-w-4xl px-6 md:px-10">
          <p className="text-center text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>
      )}
    </motion.div>
  );
}