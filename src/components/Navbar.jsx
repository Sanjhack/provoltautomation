import { Menu, Phone } from "lucide-react";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200">
      <div className="w-full px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Provolt Automation"
              className="h-14 w-auto"
            />

            <div className="hidden sm:block">
              <h2 className="text-lg font-bold text-slate-900">
                Provolt Automation
              </h2>

              <p className="text-xs text-slate-500">
                Industrial & Home Automation
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10 xl:gap-12 text-[15px] font-medium">
            <a href="#" className="hover:text-blue-700 transition">
              Home
            </a>

            <a href="#about" className="hover:text-blue-700 transition">
              About
            </a>

            <a href="#services" className="hover:text-blue-700 transition">
              Services
            </a>

            <a href="#products" className="hover:text-blue-700 transition">
              Products
            </a>

            <a href="#industries" className="hover:text-blue-700 transition">
              Industries
            </a>

            <a href="#contact" className="hover:text-blue-700 transition">
              Contact
            </a>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-6">

            <a
              href="tel:+916386938712"
              className="hidden md:flex items-center gap-2 text-slate-700 font-medium hover:text-blue-700 transition"
            >
              <Phone size={18} />
              +91 63869 38712
            </a>

            <a
              href="#contact"
              className="hidden lg:block bg-[#0F4C81] hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold transition"
            >
              Get Quote
            </a>

            <button className="lg:hidden">
              <Menu size={28} />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;