"use client";

import { useEffect } from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  BarChart,
  XAxis,
  YAxis,
  Bar,
} from "recharts";

export function DashboardSection() {
  // Sample chart data
  const trafficData = [
    { name: "Website", visits: 400, color: "#A855F7" },
    { name: "App", visits: 300, color: "#3B82F6" },
    { name: "API", visits: 200, color: "#14B8A6" },
    { name: "Social", visits: 150, color: "#F472B6" },
  ];

  const revenueData = [
    { name: "Jan", revenue: 5000, color: "#A855F7" },
    { name: "Feb", revenue: 7000, color: "#3B82F6" },
    { name: "Mar", revenue: 6000, color: "#14B8A6" },
    { name: "Apr", revenue: 9000, color: "#F472B6" },
    { name: "May", revenue: 8000, color: "#EC4899" },
    { name: "Jun", revenue: 11000, color: "#10B981" },
  ];

  const usageData = [
    { name: "Morning", visits: 40, color: "#A855F7" },
    { name: "Afternoon", visits: 35, color: "#3B82F6" },
    { name: "Evening", visits: 50, color: "#14B8A6" },
    { name: "Night", visits: 25, color: "#F472B6" },
  ];

  let observer: IntersectionObserver | null = null;

  useEffect(() => {
    // Initialize dashboard interactivity
    let reducedMotion = false;
    if ("matchMedia" in window) {
      const mq = matchMedia("(prefers-reduced-motion: reduce)");
      reducedMotion = mq.matches;
    }

    if (!reducedMotion) {
      // Add subtle staggered animation on mount
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      };

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
              const elements = document.querySelectorAll(
                `.recharts-text, .recharts-bar, .recharts-pie-label`
              );
              elements.forEach((el) => {
                setTimeout(() => {
                  (el as HTMLElement).style.opacity = "1";
                  (el as HTMLElement).style.transform = "translateY(0)";
                }, index * 100);
              });
              observer?.disconnect();
            }
          });
        },
        observerOptions
      );

      const dashboardSection = document.querySelector(".dashboard-section");
      if (dashboardSection) {
        observer.observe(dashboardSection);
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      observer?.disconnect();
    };
  }, []);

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
            Analytics Dashboard
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter text-white mb-8">
            Business Insights
          </h2>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Real-time data to help you make informed decisions.
          </p>
        </div>

        {/* Charts Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Traffic Sources Chart */}
          <div className="rounded-2xl bg-gray-900 border border-gray-700 p-6">
            <h3 className="text-xl font-medium text-white mb-4">Traffic Sources</h3>
            <div
              className="recharts-wrapper"
              style={{
                height: "300px",
              }}
            >
              <PieChart
                data={trafficData}
                dataKey="visits"
              >
                {trafficData.map((datum) => (
                  <Pie
                    key={datum.name}
                    dataKey="visits"
                    fill={datum.color}
                  />
                ))}
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="rounded-2xl bg-gray-900 border border-gray-700 p-6">
            <h3 className="text-xl font-medium text-white mb-4">Monthly Revenue</h3>
            <div
              className="recharts-wrapper"
              style={{
                height: "300px",
              }}
            >
              <BarChart
                data={revenueData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#8884d8" }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#8884d8" }}
                  domain={["0", "12000"]}
                />
                <Bar
                  dataKey="revenue"
                  fill="none"
                  stroke="#A855F7"
                  strokeWidth={2}
                />
                <Tooltip />
                <Legend />
              </BarChart>
            </div>
          </div>

          {/* Usage Time Chart */}
          <div className="rounded-2xl bg-gray-900 border border-gray-700 p-6">
            <h3 className="text-xl font-medium text-white mb-4">Peak Usage Hours</h3>
            <div
              className="recharts-wrapper"
              style={{
                height: "300px",
              }}
            >
              <PieChart
                data={usageData}
                dataKey="visits"
              >
                {usageData.map((datum) => (
                  <Pie
                    key={datum.name}
                    dataKey="visits"
                    fill={datum.color}
                  />
                ))}
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}