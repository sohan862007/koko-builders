"use client";

import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

export function PricingSection() {
  const [yearly, setYearly] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.3 });

  // Plan data - UK company pricing
  const plans = [
    {
      id: "starter",
      title: "Starter",
      price: "/mo",
      originalPrice: "£29",
      features: [
        "10 Projects",
        "5 GB Storage",
        "Email Support",
        "Basic Analytics",
        "1 User Seat",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      id: "professional",
      title: "Professional",
      price: "/mo",
      originalPrice: "£79",
      isPopular: true,
      features: [
        "Unlimited Projects",
        "50 GB Storage",
        "Priority Support",
        "Advanced Analytics",
        "5 User Seats",
        "Custom Domain",
      ],
      cta: "Get Started",
      popular: true,
    },
    {
      id: "enterprise",
      title: "Enterprise",
      price: "/yr",
      originalPrice: "£999",
      yearlyPrice: "£99",
      features: [
        "Unlimited Projects",
        "Unlimited Storage",
        "24/7 Dedicated Support",
        "Full Analytics Suite",
        "Unlimited User Seats",
        "SLA Guarantee",
        "API Access",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  // Toggle between monthly and yearly
  useEffect(() => {
    const stored = localStorage.getItem("nexora-pricing-plan");
    if (stored) {
      setYearly(stored === "yearly");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("nexora-pricing-plan", yearly ? "yearly" : "monthly");
  }, [yearly]);

  const getPrice = (plan: typeof plans[0]) => {
    if (plan.id === "enterprise") {
      return yearly ? plan.yearlyPrice : plan.price;
    }
    return yearly ? `£${Math.round(parseInt(plan.originalPrice) / 12)}+` : plan.originalPrice;
  };

  const getCta = (plan: typeof plans[0]) => {
    if (plan.id === "enterprise") return "Contact Sales";
    return yearly ? "Switch to Monthly" : "Switch to Yearly";
  };

  return (
    <section className="py-24 md:py-32 relative overflow-hidden" style={{ opacity: inView ? 1 : 0 }}>
      {/* Section decorator */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[var(--accent-purple)]/10 blur-xl opacity-30" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-[var(--radius)] bg-[var(--accent-blue)]/20 opacity-30" aria-hidden="true" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="transform transition-opacity ease-in-out" style={{ opacity: inView ? 1 : 0 }}>
          <p className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white mb-6">
            Pricing Plans
          </p>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
            Choose Your Plan
          </h2>

          <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl">
            Simple, transparent pricing designed to grow with your business needs.
          </p>
        </div>

        {/* Pricing Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className="rounded-2xl bg-gray-900 border border-gray-700 overflow-hidden transform hover:shadow-xl transition-all duration-300"
              style={{ opacity: 0, transform: 'translateY(20px)' }}
            >
              {/* Plan Header */}
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-medium text-white">{plan.title}</h3>
                    {plan.isPopular && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-purple-200">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">{getPrice(plan)}</p>
                    <p className="text-gray-400 text-sm">{plan.price}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-4">
                  <button
                    className="w-full px-6 py-3 rounded-full bg-[#A855F7] text-white font-medium transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#A855F7]"
                  >
                    {getCta(plan)}
                  </button>
                </div>
              </div>

              {/* Features List */}
              <ul className="p-6 space-y-2 text-gray-300 line-clamp-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-green-400" viewBox="0 0 24 24">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}