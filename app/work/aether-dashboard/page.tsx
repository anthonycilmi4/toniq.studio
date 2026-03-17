import WebGLShader from "@/components/ui/web-gl-shader";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export default function AetherDashboard() {
  return (
    <>
      <WebGLShader />
      <main className="relative z-10 min-h-screen">

        {/* NAV */}
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-black/60 backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} />
            Back
          </Link>
          <span className="text-white/30 text-xs tracking-widest uppercase">Work</span>
          <div className="flex gap-4">
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <Github size={18} />
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">
              <ExternalLink size={18} />
            </a>
          </div>
        </nav>

        {/* HERO */}
        <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Next.js</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Three.js</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">WebSockets</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">PostgreSQL</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Redis</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            Aether Dashboard
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl">
            A real-time analytics platform that processes millions of events per minute, surfacing live insights through interactive 3D visualizations and a responsive, data-dense UI.
          </p>
        </section>

        {/* MOCKUP */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900/60">
              <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
              <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
              <span className="w-3 h-3 rounded-full bg-zinc-700"></span>
              <span className="ml-4 text-zinc-500 text-xs bg-zinc-800 px-3 py-1 rounded">aether.app/dashboard</span>
            </div>
            {/* Dashboard mockup */}
            <div className="p-6 grid grid-cols-3 gap-4">
              {/* Stat cards */}
              {[
                { label: "Active Users", value: "24,812", change: "+12.4%" },
                { label: "Events / sec", value: "48,291", change: "+3.1%" },
                { label: "Avg Latency", value: "1.2ms", change: "-0.4ms" },
              ].map((stat) => (
                <div key={stat.label} className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
                  <p className="text-zinc-500 text-xs mb-1">{stat.label}</p>
                  <p className="text-white text-2xl font-bold">{stat.value}</p>
                  <p className="text-green-400 text-xs mt-1">{stat.change}</p>
                </div>
              ))}
              {/* Chart placeholder */}
              <div className="col-span-2 bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 h-40 flex flex-col justify-between">
                <p className="text-zinc-500 text-xs">Event Stream — Live</p>
                <div className="flex items-end gap-1 h-24">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88, 50, 72, 91, 68, 84, 77, 93, 62].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-blue-600/60 to-blue-400/30 rounded-sm"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
              {/* Activity feed */}
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 h-40 overflow-hidden">
                <p className="text-zinc-500 text-xs mb-2">Live Feed</p>
                <div className="space-y-2">
                  {["user_signup", "purchase", "page_view", "api_call", "logout"].map((e) => (
                    <div key={e} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      <span className="text-zinc-400 text-xs font-mono">{e}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DETAILS GRID */}
        <section className="px-6 max-w-4xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Role", value: "Lead Engineer & Designer" },
            { label: "Timeline", value: "4 months" },
            { label: "Team", value: "Solo project" },
          ].map((item) => (
            <div key={item.label} className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-xl p-6">
              <p className="text-zinc-500 text-xs uppercase tracking-widest mb-2">{item.label}</p>
              <p className="text-white font-semibold">{item.value}</p>
            </div>
          ))}
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="px-6 max-w-4xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">The Problem</p>
            <h2 className="text-white text-2xl font-bold mb-4">Drowning in data, starved for insight</h2>
            <p className="text-white/60 leading-relaxed">
              Existing dashboards polled every 30 seconds, making them useless for real-time incident response. Teams were exporting CSVs and running manual queries just to understand what was happening right now. By the time a chart updated, the moment had passed.
            </p>
          </div>
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">The Solution</p>
            <h2 className="text-white text-2xl font-bold mb-4">A live window into your system</h2>
            <p className="text-white/60 leading-relaxed">
              Built a persistent WebSocket pipeline from event ingestion through Redis pub/sub to the browser — delivering sub-50ms end-to-end latency. Three.js renders a 3D node graph of event flows so patterns emerge spatially, not just numerically.
            </p>
          </div>
        </section>

        {/* FEATURES */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <h2 className="text-white text-3xl font-bold mb-8">Key features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Sub-50ms data latency", desc: "WebSocket pipeline with Redis pub/sub keeps every browser client in sync as events arrive." },
              { title: "3D event graph", desc: "Three.js force-directed graph renders live node relationships — zoom, rotate, and filter in real time." },
              { title: "Anomaly detection", desc: "Z-score alerts fire when any metric deviates more than 2σ from its rolling baseline." },
              { title: "Custom dashboards", desc: "Drag-and-drop widget builder lets teams assemble the exact view they need, saved per user." },
              { title: "Time-travel replay", desc: "Scrub back through any 24-hour window and replay the exact event stream at any speed." },
              { title: "Role-based access", desc: "Fine-grained permissions control who sees which metrics, dashboards, and raw event data." },
            ].map((f) => (
              <div key={f.title} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-5 flex gap-4">
                <div className="w-1.5 flex-shrink-0 bg-blue-500 rounded-full mt-1 self-stretch"></div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 max-w-4xl mx-auto pb-32 text-center">
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-12">
            <h2 className="text-white text-3xl font-bold mb-4">Interested in working together?</h2>
            <p className="text-white/60 mb-8">I&apos;m available for new projects and collaborations.</p>
            <a
              href="mailto:anthonycilmi4@gmail.com"
              className="inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-white/70 transition-colors"
            >
              anthonycilmi4@gmail.com
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
