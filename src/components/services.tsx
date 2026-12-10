"use client";

export function ServicesSection() {
  const services = [
    {
      id: "ai",
      title: "AI & Machine Learning",
      description: "Custom AI solutions, predictive analytics, and intelligent automation tailored to your business needs.",
      icon: "<Ai className='w-5 h-5' />",
      gradient: "from-[#A855F7] to-[#3B82F6]",
    },
    {
      id: "web",
      title: "Web Development",
      description: "Modern, responsive web applications built with the latest technologies and best practices.",
      icon: "<Globe className='w-5 h-5' />",
      gradient: "from-[#14B8A6] to-[#06B6D4]",
    },
    {
      id: "app",
      title: "App Development",
      description: "Native and cross-platform mobile apps with seamless user experiences and robust architecture.",
      icon: "<Smartphone className='w-5 h-5' />",
      gradient: "from-[#EC4899] to-[#FF6B6B]",
    },
    {
      id: "ui",
      title: "UI/UX Design",
      description: "User-centered design systems that blend aesthetics with functionality for intuitive digital experiences.",
      icon: "<Palette className='w-5 h-5' />",
      gradient: "from-[#F472B6] to #[F8CA3C]",
    },
    {
      id: "cloud",
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and DevOps automation for reliability and growth.",
      icon: "<Cloud className='w-5 h-5' />",
      gradient: "from-[#8B5CF6] to #[EC4899]",
    },
    {
      id: "auto",
      title: "Digital Automation",
      description: "Workflow automation and integration solutions that streamline operations and boost productivity.",
      icon: "<Zap className='w-5 h-5' />",
      gradient: "from-[#10B981] to #[34D399]",
    },
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Section decorator */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[var(--accent-purple)]/10 blur-xl opacity-30" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-[var(--radius)] bg-[var(--accent-blue)]/20 opacity-30" aria-hidden="true" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white mb-6">
            Our Services
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
            Solutions for Every Challenge
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            We offer comprehensive services designed to propel your business forward in the digital age.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl bg-gray-900 border border-gray-700 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Service Header with Gradient */}
              <div className="p-6 border-b border-gray-700 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(${service.gradient})` }}>
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white">{service.title}</h3>
                  <p className="text-sm text-gray-400 mt-1">{service.description}</p>
                </div>
              </div>

              {/* Feature Badge or CTA */}
              <div className="p-6 flex flex-col gap-3">
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-4">
                  Our expert team delivers each service with precision and care, ensuring optimal results for your business objectives.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}