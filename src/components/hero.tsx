"use client";

import { useEffect } from "react";

export function HeroSection() {
  useEffect(() => {
    // Initialize particle canvas
    const canvas = document.getElementById("particle-canvas") as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles = [];
    let animationId = null;
    let reducedMotion = false;

    // Check for reduced motion preference
    if ("matchMedia" in window) {
      const mq = matchMedia("(prefers-reduced-motion: reduce)");
      reducedMotion = mq.matches;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Create particles
    const particleCount = reducedMotion ? 30 : 60;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: `rgba(168, 85, 247, ${Math.random() * 0.3 + 0.1})`,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p1, i) => {
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.fill();

        // Connect lines between nearby particles
        particles.forEach((p2, j) => {
          if (i >= j) return;
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.1 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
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
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden bg-[08090D]">
      {/* Gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-purple-600/30 to-blue-600/30 opacity-50 blur-xl" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-purple-500/20 blur-lg opacity-40" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white mb-6">
              Digital Innovation
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tighter text-white mb-6">
              Shape the Future of<br />
              Your Business
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-xl">
              We craft digital experiences that push the boundaries of technology, design, and imagination. From AI-powered solutions to stunning web applications, we transform ideas into reality.
            </p>
            <div className="flex gap-4 mb-8">
              <a
                href="#services"
                className="inline-flex items-center px-6 py-3 rounded-full bg-[#A855F7] text-white font-medium transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#A855F7]"
              >
                Our Services
              </a>
              <a
                href="#about"
                className="inline-flex items-center px-6 py-3 rounded-full border-2 border-white/20 text-white font-medium transition-all hover:bg-[var(--accent-purple)]"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Hero Illustrations */}
          <div className="relative">
            <div className="relative z-10">
              <div className="bg-[08090D] rounded-3xl p-8 border border-gray-700">
                <div className="relative">
                  <div className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center text-white text-sm font-bold">
                    10+
                  </div>
                  <h3 className="text-xl font-medium text-white mb-4">10+</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Years of Experience
                  </p>
                </div>
                <div className="mt-8 relative">
                  <div className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center text-white text-sm font-bold">
                    50+
                  </div>
                  <h3 className="text-xl font-medium text-white mb-4">50+</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Projects Delivered
                  </p>
                </div>
                <div className="mt-8 relative">
                  <div className="absolute -top-4 -right-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center text-white text-sm font-bold">
                    24/7
                  </div>
                  <h3 className="text-xl font-medium text-white mb-4">24/7</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Support Available
                  </p>
                </div>
              </div>
            </div>

            {/* Floating geometric shapes */}
            <div className="absolute -inset-4 rounded-2xl opacity-20 blur-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Floating particles canvas */}
      <canvas id="particle-canvas" className="absolute inset-0" />
    </section>
  );
}