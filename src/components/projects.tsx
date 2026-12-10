"use client";

export function ProjectsSection() {
  const projects = [
    {
      id: "1",
      title: "NeuroPulse",
      category: "AI & Analytics",
      description: "AI-powered dashboard for real-time business insights and predictive analytics.",
      image: "/projects/neuropulse.png",
      tech: ["React", "D3.js", "Python", "TensorFlow"],
    },
    {
      id: "2",
      title: "ShopFlow",
      category: "E-commerce",
      description: "Modern e-commerce platform with seamless checkout and inventory management.",
      image: "/projects/shopflow.png",
      tech: ["Next.js", "Stripe", "React", "TypeScript"],
    },
    {
      id: "3",
      title: "MetaChat",
      category: "Communication",
      description: "Real-time messaging platform with end-to-end encryption and AI moderation.",
      image: "/projects/metachat.png",
      tech: ["Node.js", "WebSocket", "React", "Typescript"],
    },
    {
      id: "4",
      title: "AgriSense",
      category: "IoT",
      description: "IoT-based farm monitoring system with predictive crop insights.",
      image: "/projects/agrisense.png",
      tech: ["Python", "Raspberry Pi", "MQTT", "React"],
    },
    {
      id: "5",
      title: "FinGuard",
      category: "Finance",
      description: "Financial compliance platform with automated reporting and risk assessment.",
      image: "/projects/finguard.png",
      tech: ["Node.js", "PostgreSQL", "React", "Go"],
    },
    {
      id: "6",
      title: "EduLive",
      category: "Education",
      description: "Interactive learning platform with live streaming and progress tracking.",
      image: "/projects/edulive.png",
      tech: ["React", "WebRTC", "Node.js", "TypeScript"],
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
            Featured Projects
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
            Recent Work
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            A selection of our recent projects across various industries.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-gray-900 border border-gray-700 overflow-hidden group hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="h-48 w-full relative overflow-hidden bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-sm font-medium">
                  View Project
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <h3 className="text-xl font-medium text-white mb-1">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(
                    (tech: string) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-800 text-gray-300"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}