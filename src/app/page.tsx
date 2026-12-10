import { Navigation } from "../components/header";
import { HeroSection } from "../components/hero";
import { AboutSection } from "../components/about";
import { ServicesSection } from "../components/services";
import { ProjectsSection } from "../components/projects";
import { StudioGallery } from "../components/gallery";
import { DashboardSection } from "../components/dashboard";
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
      <StudioGallery />
      <DashboardSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
