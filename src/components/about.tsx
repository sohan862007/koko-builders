"use client";

export function AboutSection() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ opacity: 1 }}>
      {/* Section decorator */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[var(--accent-purple)]/10 blur-xl opacity-30" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-[var(--radius)] bg-[var(--accent-blue)]/20 opacity-30" aria-hidden="true" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white mb-6">
              About koko builders
            </p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
              Digital Innovation Since 2024
            </h2>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-xl">
              At koko builders, we specialize in crafting digital experiences that push the boundaries of technology, design, and imagination. Our team of visionary designers and skilled developers collaborates to transform bold ideas into reality, delivering cutting-edge solutions that drive business growth and captivate audiences worldwide.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-gray-900 border border-gray-700">
                <div className="text-2xl font-bold text-[#A855F7]">12</div>
                <div className="text-sm text-gray-400">Team Members</div>
              </div>
              <div className="p-4 rounded-xl bg-gray-900 border border-gray-700">
                <div className="text-2xl font-bold text-[#A855F7]">50+</div>
                <div className="text-sm text-gray-400">Projects Completed</div>
              </div>
              <div className="p-4 rounded-xl bg-gray-900 border border-gray-700">
                <div className="text-2xl font-bold text-[#A855F7]">10+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="p-4 rounded-xl bg-gray-900 border border-gray-700">
                <div className="text-2xl font-bold text-[#A855F7]">5</div>
                <div className="text-sm text-gray-400">Continents</div>
              </div>
            </div>
            <blockquote className="mt-8 pt-8 border-t border-gray-700 text-gray-400 border-solid">
              <p className="text-lg leading-relaxed">
                "koko builders transformed our vision into a stunning digital reality. Their attention to detail and commitment to excellence is unmatched."
              </p>
              <div className="mt-4 text-right text-sm text-gray-500">
                — Tech Startup CEO
              </div>
            </blockquote>
          </div>

          {/* About Stats Illustration */}
          <div className="relative">
            <div className="relative">
              <div className="bg-[08090D] rounded-2xl p-8 border border-gray-700">
                <svg className="w-20 h-20 mx-auto mb-6 text-[var(--accent-purple)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
                <h3 className="text-xl font-medium text-white mb-4">We Believe</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  That great design is intuitive, accessible, and serves the user first. We combine aesthetics with functionality to create experiences that delight users and drive results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}