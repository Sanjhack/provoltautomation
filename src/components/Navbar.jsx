import { Menu, Phone, ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";
import Container from "./common/Container";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <Container>
        <div className="flex h-20 items-center justify-between">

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
          <nav className="hidden items-center gap-10 text-[15px] font-medium lg:flex xl:gap-12">
            <a href="#" className="transition hover:text-[#0F4C81]">
              Home
            </a>

            <a href="#about" className="transition hover:text-[#0F4C81]">
              About
            </a>

            <a href="#services" className="transition hover:text-[#0F4C81]">
              Services
            </a>

            <a href="#products" className="transition hover:text-[#0F4C81]">
              Products
            </a>

            <a href="#industries" className="transition hover:text-[#0F4C81]">
              Industries
            </a>

            <a href="#contact" className="transition hover:text-[#0F4C81]">
              Contact
            </a>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Call Button */}
            <a
              href="tel:+916386938712"
              className="call-button"
            >
              <Phone size={18} />
              <span>Call</span>
            </a>

            {/* Get Quote */}
            <a
              href="#contact"
              className="
                hidden
                lg:inline-flex
                items-center
                gap-2
                rounded-xl
                bg-orange-500
                px-7
                py-4
                font-semibold
                text-white
                transition-all
                duration-300
                shadow-[0_0_20px_rgba(249,115,22,0.35)]
                hover:-translate-y-1
                hover:bg-orange-600
                hover:shadow-[0_0_35px_rgba(249,115,22,0.60)]
              "
            >
              Get Quote

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            {/* Mobile Menu */}
            <button className="lg:hidden">
              <Menu size={28} />
            </button>

          </div>

        </div>
      </Container>
    </header>
  );
}

export default Navbar;