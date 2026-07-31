import { useEffect, useState } from "react";
import { Phone, ChevronUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const phone = "+916386938712";

  const whatsapp =
    "https://wa.me/916386938712?text=" +
    encodeURIComponent(
      "Hello Provolt Automation,\n\nI am interested in your Industrial Automation / Smart Home Automation services. Please contact me."
    );

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-4">
      {/* Scroll Top */}

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            whileHover={{ scale: 1.08 }}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-xl"
          >
            <ChevronUp size={26} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp */}

      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl"
      >
        <FaWhatsapp size={34} />
      </motion.a>

      {/* Call */}

      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        href={`tel:${phone}`}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F4C81] text-white shadow-2xl"
      >
        <Phone size={28} />
      </motion.a>
    </div>
  );
}