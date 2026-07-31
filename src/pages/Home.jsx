import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import WhyChooseUs from "../components/WhyChooseUs";
import Services from "../components/Services";
import FeaturedProjects from "../components/FeaturedProjects";
import Industries from "../components/Industries";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import CTA from "../components/CTA";
import Leadership from "../components/Leadership";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ConsultationPopup from "../components/ConsultationPopup";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <WhyChooseUs />
      <Services />
      <FeaturedProjects />
      <Industries />
      <Testimonials />
      <FAQ />
      <CTA />
      <Leadership />
      <Contact />
      <Footer />

      <ConsultationPopup />
    </>
  );
}

export default Home;