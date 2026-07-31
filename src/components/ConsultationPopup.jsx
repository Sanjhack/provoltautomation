import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const STORAGE_KEY = "provolt-popup-last-closed";

export default function ConsultationPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const lastClosed = localStorage.getItem(STORAGE_KEY);

    if (lastClosed) {
      const diff = Date.now() - Number(lastClosed);

      if (diff < 24 * 60 * 60 * 1000) {
        return;
      }
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 12000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function closePopup() {
    localStorage.setItem(
      STORAGE_KEY,
      Date.now().toString()
    );

    setIsOpen(false);
  }

  return (
    <AnimatePresence>

      {isOpen && (

        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/70 p-5 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePopup}
        >

          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 40,
            }}
            transition={{
              duration: 0.4,
            }}
            className="relative w-full max-w-2xl overflow-hidden rounded-[34px] bg-gradient-to-br from-[#0F4C81] via-[#165B94] to-[#287CC4] shadow-[0_40px_90px_rgba(15,76,129,0.45)]"
          >

            {/* Background Glow */}

            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"></div>

            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl"></div>

            {/* Close */}

            <button
              onClick={closePopup}
              className="absolute right-6 top-6 z-20 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            >
              <X size={22} />
            </button>

            <div className="relative z-10 p-10 md:p-14">

              <div className="flex justify-center">

  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-semibold uppercase tracking-[3px] text-white backdrop-blur-sm">
    Free Engineering Consultation
  </span>

</div>
              <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Looking for a Custom
                <br />
                Automation Solution?
              </h2>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Discuss your automation project with our engineering experts.
                We provide customised PLC, SCADA, Electrical Panel,
                Industrial IoT and Turnkey Automation Solutions for every industry.
              </p>

              <div className="mt-10 grid gap-4 md:grid-cols-2">

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckCircle2 className="text-green-300" size={22} />
                  <span className="text-white">
                    Free Technical Consultation
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckCircle2 className="text-green-300" size={22} />
                  <span className="text-white">
                    Custom Engineering Solutions
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckCircle2 className="text-green-300" size={22} />
                  <span className="text-white">
                    Fast Project Estimation
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                  <CheckCircle2 className="text-green-300" size={22} />
                  <span className="text-white">
                    Dedicated Expert Support
                  </span>
                </div>

              </div>

              <div className="mt-10 flex flex-col items-center gap-4">

  <a
    href="https://wa.me/916386938712?text=Hello%20Provolt%20Automation%2C%20I%20would%20like%20a%20FREE%20consultation%20for%20my%20automation%20project."
    target="_blank"
    rel="noopener noreferrer"
    className="flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-lg font-bold text-[#0F4C81] shadow-xl transition-all duration-300 hover:scale-105 hover:bg-slate-100"
  >
    <MessageCircle size={22} />
    Get Free Consultation
  </a>

  <a
    href="tel:+916386938712"
    className="flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-white/20"
  >
    <Phone size={20} />
    Call Now
  </a>

</div>

<p className="mt-8 text-center text-sm text-blue-100">
  No obligation consultation • Fast response • Trusted engineering
  support for industrial automation projects.
</p>

                        </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}