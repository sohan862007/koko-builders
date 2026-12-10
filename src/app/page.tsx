import { Navigation } from "../components/header";
import { HeroSection } from "../components/hero";
import { AboutSection } from "../components/about";
import { ServicesSection } from "../components/services";
import { ProjectsSection } from "../components/projects";
import { SiteGallery } from "../components/gallery";
import { EstimatorSection } from "../components/estimator";
import { PricingSection } from "../components/pricing";
import { TestimonialsSection } from "../components/testimonials";
import ContactSection from "../components/contact";
import { Footer } from "../components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SiteGallery />
      <EstimatorSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
