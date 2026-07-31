import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className={`
        bg-white
        rounded-3xl
        shadow-xl
        border
        border-slate-200
        overflow-hidden
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}