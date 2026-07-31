import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from "lucide-react";

import Container from "./common/Container";
import SectionTitle from "./common/SectionTitle";
import Card from "./common/Card";
import PrimaryButton from "./common/PrimaryButton";

const contactInfo = [
  {
    icon: <Phone size={28} />,
    title: "Call Us",
    value: "+91 63869 38712",
  },
  {
    icon: <Mail size={28} />,
    title: "Email",
    value: "info@provoltautomation.com",
  },
  {
    icon: <MapPin size={28} />,
    title: "Location",
    value: "Lucknow, Uttar Pradesh, India",
  },
  {
    icon: <Clock size={28} />,
    title: "Working Hours",
    value: "Mon - Sat : 9:00 AM - 6:00 PM",
  },
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const company = form.company.value;
    const message = form.message.value;

    const whatsappMessage = `📩 *New Website Enquiry - Provolt Automation*

👤 *Name:* ${name}
📧 *Email:* ${email}
📱 *Phone:* ${phone}
🏢 *Company:* ${company}

📝 *Project Details:*
${message}`;

    window.open(
      `https://wa.me/916386938712?text=${encodeURIComponent(
        whatsappMessage
      )}`,
      "_blank"
    );

    form.reset();
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <Container>
        <SectionTitle
          subtitle="Contact Us"
          title="Let's Discuss Your Project"
          description="Get in touch with our engineering team for industrial automation, PLC programming, SCADA, electrical panels and turnkey solutions."
        />

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-500">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 mt-2">
                      {item.value}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-8 space-y-6"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none focus:border-orange-500"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Tell us about your project..."
              required
              className="w-full border border-slate-300 rounded-xl px-5 py-4 outline-none resize-none focus:border-orange-500"
            />

            <PrimaryButton type="submit">
              <span className="flex items-center gap-2">
                Send Enquiry
                <Send size={18} />
              </span>
            </PrimaryButton>
          </motion.form>

        </div>
      </Container>
    </section>
  );
}