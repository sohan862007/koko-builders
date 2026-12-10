"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  Activity,
  PoundSterling,
  Users,
  Zap,
} from "lucide-react";
import { Reveal } from "./ui/reveal";
import { Section, SectionHeading } from "./ui/section-heading";

const revenueFull = [
  { month: "Jan", revenue: 118000, target: 105000 },
  { month: "Feb", revenue: 126000, target: 112000 },
  { month: "Mar", revenue: 121000, target: 118000 },
  { month: "Apr", revenue: 139000, target: 124000 },
  { month: "May", revenue: 148000, target: 130000 },
  { month: "Jun", revenue: 161000, target: 138000 },
  { month: "Jul", revenue: 158000, target: 146000 },
  { month: "Aug", revenue: 174000, target: 154000 },
  { month: "Sep", revenue: 189000, target: 162000 },
  { month: "Oct", revenue: 203000, target: 172000 },
  { month: "Nov", revenue: 228000, target: 184000 },
  { month: "Dec", revenue: 248610, target: 196000 },
];

const traffic = [
  { day: "Mon", visitors: 2400 },
  { day: "Tue", visitors: 3100 },
  { day: "Wed", visitors: 2900 },
  { day: "Thu", visitors: 3800 },
  { day: "Fri", visitors: 4200 },
  { day: "Sat", visitors: 2600 },
  { day: "Sun", visitors: 2100 },
];

const channels = [
  { name: "Organic", value: 46, color: "#8B5CF6" },
  { name: "Direct", value: 27, color: "#22D3EE" },
  { name: "Referral", value: 16, color: "#A78BFA" },
  { name: "Paid", value: 11, color: "#3F3F56" },
];

const topPages = [
  { page: "/pricing", views: "12.4k", pct: 82 },
  { page: "/work/neuropulse", views: "9.1k", pct: 64 },
  { page: "/services", views: "7.8k", pct: 52 },
  { page: "/about", views: "5.2k", pct: 38 },
];

const kpis = [
  {
    label: "Revenue",
    value: "£248,610",
    change: "+12.4%",
    icon: PoundSterling,
    positive: true,
  },
  {
    label: "Active users",
    value: "18,204",
    change: "+8.1%",
    icon: Users,
    positive: true,
  },
  {
    label: "Conversion",
    value: "4.8%",
    change: "+0.6%",
    icon: Activity,
    positive: true,
  },
  {
    label: "Avg. response",
    value: "240ms",
    change: "-18ms",
    icon: Zap,
    positive: true,
  },
];

const tooltipStyle = {
  backgroundColor: "#0E1017",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "12px",
  padding: "10px 12px",
  fontSize: "12px",
  color: "#F5F6FA",
  boxShadow: "0 20px 50px -20px rgba(0,0,0,0.9)",
};

export function DashboardSection() {
  const [range, setRange] = useState<"6M" | "12M">("12M");
  const revenue = range === "6M" ? revenueFull.slice(-6) : revenueFull;

  return (
    <Section id="insights">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-600/10 blur-[120px]" />
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Client insights"
            title={
              <>
                Decisions backed by{" "}
                <span className="font-serif italic text-fog-300">real</span>{" "}
                numbers.
              </>
            }
            description="Every product we ship comes with a live dashboard. Here is the kind of view our clients wake up to."
          />

          <Reveal delay={200}>
            <div className="flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5">
              {(["6M", "12M"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setRange(option)}
                  aria-pressed={range === option}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                    range === option
                      ? "bg-fog-100 text-ink-950"
                      : "text-fog-400 hover:text-fog-100"
                  }`}
                >
                  Last {option}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* KPI row */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Reveal key={kpi.label} delay={index * 60}>
                <div className="group card card-hover p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-brand-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-300">
                      {kpi.change}
                    </span>
                  </div>
                  <p className="mt-5 text-2xl font-semibold tracking-tight text-fog-100">
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-fog-500">
                    {kpi.label}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* charts */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="card h-full p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-medium text-fog-100">
                    Revenue vs target
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-fog-500">
                    Monthly, GBP
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-fog-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                    Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-fog-500" />
                    Target
                  </span>
                </div>
              </div>

              <div className="mt-5 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenue} margin={{ top: 8, right: 6, left: -14, bottom: 0 }}>
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.45} />
                        <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#7A8195", fontSize: 11 }}
                      dy={8}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#7A8195", fontSize: 11 }}
                      tickFormatter={(value: number) => `£${Math.round(value / 1000)}k`}
                      width={56}
                    />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      labelStyle={{ color: "#8D94A8", marginBottom: 4 }}
                      formatter={(value: number, name: string) => [
                        `£${value.toLocaleString("en-GB")}`,
                        name === "revenue" ? "Revenue" : "Target",
                      ]}
                      cursor={{ stroke: "rgba(255,255,255,0.12)" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="target"
                      stroke="#4B5162"
                      strokeWidth={1.5}
                      strokeDasharray="4 5"
                      fill="transparent"
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#A78BFA"
                      strokeWidth={2.2}
                      fill="url(#revenueFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card h-full p-5 sm:p-6">
              <h3 className="text-sm font-medium text-fog-100">Acquisition</h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-fog-500">
                Share of sessions
              </p>

              <div className="relative mt-2 h-[190px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={channels}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="68%"
                      outerRadius="94%"
                      paddingAngle={3}
                      stroke="none"
                      startAngle={90}
                      endAngle={-270}
                    >
                      {channels.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(value: number) => [`${value}%`, "Share"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-semibold tracking-tight text-fog-100">
                    46%
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-fog-500">
                    Organic
                  </span>
                </div>
              </div>

              <ul className="mt-3 space-y-2">
                {channels.map((channel) => (
                  <li
                    key={channel.name}
                    className="flex items-center justify-between text-[12px]"
                  >
                    <span className="flex items-center gap-2 text-fog-400">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: channel.color }}
                      />
                      {channel.name}
                    </span>
                    <span className="tabular-nums text-fog-200">
                      {channel.value}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-2">
            <div className="card h-full p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-medium text-fog-100">
                    Visitors this week
                  </h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-fog-500">
                    Unique sessions
                  </p>
                </div>
                <span className="text-[12px] text-fog-400">21,120 total</span>
              </div>

              <div className="mt-5 h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={traffic} margin={{ top: 4, right: 6, left: -18, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" />
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#7A8195", fontSize: 11 }}
                      dy={8}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#7A8195", fontSize: 11 }}
                      width={48}
                    />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      cursor={{ fill: "rgba(255,255,255,0.035)" }}
                      formatter={(value: number) => [
                        value.toLocaleString("en-GB"),
                        "Visitors",
                      ]}
                    />
                    <Bar dataKey="visitors" radius={[6, 6, 0, 0]}>
                      {traffic.map((entry) => (
                        <Cell
                          key={entry.day}
                          fill={entry.visitors === 4200 ? "#A78BFA" : "#2A2F3E"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="card h-full p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-fog-100">Top pages</h3>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1 text-[11px] text-fog-400 transition-colors hover:text-fog-100"
                >
                  Full report
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <ul className="mt-5 space-y-4">
                {topPages.map((item) => (
                  <li key={item.page}>
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-mono text-fog-300">{item.page}</span>
                      <span className="tabular-nums text-fog-500">
                        {item.views}
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-aqua"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
