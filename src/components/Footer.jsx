import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  Globe,
} from "lucide-react";

import Container from "./common/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">

      <Container>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 py-20">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Provolt Automation
            </h2>

            <p className="mt-6 leading-8">
              We deliver innovative Industrial Automation, PLC Programming,
              SCADA, Electrical Panel Manufacturing and Industrial IoT
              solutions for industries across India.
            </p>

            <div className="flex items-center gap-3 mt-8">

              <div className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center">
                <Globe size={20} className="text-orange-500" />
              </div>

              <span className="text-sm">
                Industrial Automation Solutions
              </span>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <a href="#" className="hover:text-orange-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-orange-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#services" className="hover:text-orange-400 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="#products" className="hover:text-orange-400 transition">
                  Products
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-orange-400 transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Our Services
            </h3>

            <ul className="space-y-4">

              <li>PLC Programming</li>
              <li>SCADA Development</li>
              <li>Electrical Panels</li>
              <li>Industrial IoT</li>
              <li>Annual Maintenance</li>
              <li>Turnkey Projects</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white text-xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">
                <Phone className="text-orange-500 mt-1" size={20} />
                <span>+91 63869 38712</span>
              </div>

              <div className="flex gap-4">
                <Mail className="text-orange-500 mt-1" size={20} />
                <span>info@provoltautomation.com</span>
              </div>

              <div className="flex gap-4">
                <MapPin className="text-orange-500 mt-1" size={20} />
                <span>Lucknow, Uttar Pradesh, India</span>
              </div>

            </div>

          </div>

        </div>

      </Container>

      <div className="border-t border-slate-800">

        <Container>

          <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-6">

            <div className="text-center md:text-left">

              <p className="text-slate-400">
                © {year} Provolt Automation. All Rights Reserved.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Website Designed &amp; Developed by{" "}
                <span className="font-semibold text-orange-400 hover:text-orange-300 transition">
                  Gita Digital Studio
                </span>
              </p>

            </div>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="w-12 h-12 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white transition"
            >
              <ArrowUp size={20} />
            </button>

          </div>

        </Container>

      </div>

    </footer>
  );
}