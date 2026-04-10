import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import OlqShowcase from "./components/OlqShowcase";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import CtaSection from "./components/CtaSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
      <HowItWorks />
      <OlqShowcase />
      <Features />
      <Testimonials />
      <CtaSection />
      <Footer />
    </>
  );
}
