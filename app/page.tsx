import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandTicker from "@/components/BrandTicker";
import Services from "@/components/Services";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials"; // Keep existing testimonials for now, place before footer
import Footer from "@/components/Footer";
import FeatureChecklist from "@/components/FeatureChecklist";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BrandTicker />
      <div id="services">
        <Services />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="project">
        <Projects />
      </div>
      <Testimonials />
      <Footer />

      {/* <FeatureChecklist /> */}
    </main>
  );
}
