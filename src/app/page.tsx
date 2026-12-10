"use client";

import { useEffect } from "react";
import { Navigation } from "../components/header";
import { HeroSection } from "../components/hero";
import { AboutSection } from "../components/about";
import { ServicesSection } from "../components/services";
import { ProjectsSection } from "../components/projects";
import { DashboardSection } from "../components/dashboard";
import { PricingSection } from "../components/pricing";
import { TestimonialsSection } from "../components/testimonials";
import ContactSection from "../components/contact";
import { Footer } from "../components/footer";

export default function Home() {
  useEffect(() => {
    // Initialize particle canvas
    const canvas = document.getElementById("particle-canvas") as HTMLCanvasElement;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let particles = [];
      let animationId = null;
      let reducedMotion = false;

      // Check for reduced motion preference
      if ('matchMedia' in window) {
        const mq = matchMedia("(prefers-reduced-motion: reduce)");
        reducedMotion = mq.matches;
      }

      const resize = () => {
        (canvas as HTMLCanvasElement).width = window.innerWidth;
        (canvas as HTMLCanvasElement).height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      // Create particles
      const particleCount = reducedMotion ? 20 : 80;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          color: `rgba(168, 85, 247, ${Math.random() * 0.5 + 0.1})`,
        });
      }

      const draw = () => {
        ctx!.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p1, i) => {
          ctx!.beginPath();
          ctx!.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
          ctx!.fillStyle = p1.color;
          ctx!.fill();

          // Connect lines between nearby particles
          particles.forEach((p2, j) => {
            if (i >= j) return;
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
              ctx!.beginPath();
              ctx!.moveTo(p1.x, p1.y);
              ctx!.lineTo(p2.x, p2.y);
              ctx!.strokeStyle = `rgba(168, 85, 247, ${0.2 * (1 - distance / 150)})`;
              ctx!.lineWidth = 1;
              ctx!.stroke();
            }
          });
        });

        animationId = requestAnimationFrame(draw);
      };

      if (!reducedMotion) {
        draw();
      }

      // Cleanup
      return () => {
        cancelAnimationFrame(animationId!);
        window.removeEventListener("resize", resize);
      };
    }
  }, []);

  return (
    <main className="min-h-screen">
      <Navigation />

      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <DashboardSection />
      <PricingSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}