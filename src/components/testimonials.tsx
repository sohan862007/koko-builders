"use client";

export function TestimonialsSection() {
  const testimonials = [
    {
      id: "1",
      content:
        "NEXORA transformed our vision into a stunning digital reality. Their attention to detail and commitment to excellence is unmatched. The team was professional, responsive, and truly understood our vision.",
      author: "Sarah Chen",
      role: "CEO, TechStart",
      avatar: "/avatars/sarah.jpg",
    },
    {
      id: "2",
      content:
        "Working with NEXORA was a game-changer for our business. The AI solution they built for us has reduced our manual processing by 70% and opened up entirely new capabilities.",
      author: "Marcus Webb",
      role: "CTO, DataFlow",
      avatar: "/avatars/marcus.jpg",
    },
    {
      id: "3",
      content:
        "The UI/UX design NEXORA created for our platform increased user engagement by 45% overnight. Their design system is both beautiful and highly functional.",
      author: "Elena Rodriguez",
      role: "Product Lead, MediCare",
      avatar: "/avatars/elena.jpg",
    },
    {
      id: "4",
      content:
        "NEXORA delivered our mobile app on time and under budget. The quality of code and attention to performance metrics exceeded our expectations. Highly recommended.",
      author: "James Wilson",
      role: "Founder, ShopFlow",
      avatar: "/avatars/james.jpg",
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
            Client Testimonials
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
            What Clients Say
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Don't just take our word for it - hear from the businesses we've helped grow.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="rounded-2xl bg-gray-900 border border-gray-700 p-8 transform hover:shadow-2xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="text-3xl text-[var(--accent-purple)] mb-6">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>

              {/* Testimonial Content */}
              <p className="text-gray-300 text-lg leading-relaxed mb-8 line-clamp-4">
                {testimonial.content}
              </p>

              {/* Author Info */}
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full flex-shrink-0">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>

                {/* Author Details */}
                <div className="flex-1">
                  <h4 className="font-medium text-white mb-1">{testimonial.author}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}