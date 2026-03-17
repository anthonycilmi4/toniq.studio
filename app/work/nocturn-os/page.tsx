import WebGLShader from "@/components/ui/web-gl-shader";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export default function NocturnOS() {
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
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">TypeScript</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Zustand</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Canvas API</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">React</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">IndexedDB</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            Nocturn OS
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl">
            A fully browser-native operating system concept — complete windowing system, virtual file manager, terminal emulator, and app launcher — built entirely in TypeScript without a single native dependency.
          </p>
        </section>

        {/* MOCKUP */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl overflow-hidden">
            {/* Desktop environment */}
            <div className="relative bg-gradient-to-br from-zinc-900 to-zinc-950 p-4" style={{ minHeight: 360 }}>
              {/* Taskbar */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2 bg-zinc-900/80 backdrop-blur border-t border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-zinc-700 flex items-center justify-center">
                    <span className="text-white text-xs">⌘</span>
                  </div>
                  <div className="h-4 w-px bg-zinc-700"></div>
                  {["Terminal", "Files", "Browser"].map((app) => (
                    <div key={app} className="px-3 py-1 rounded bg-zinc-800 text-zinc-400 text-xs">{app}</div>
                  ))}
                </div>
                <span className="text-zinc-500 text-xs font-mono">11:42 PM</span>
              </div>

              {/* Window 1 — Terminal */}
              <div className="absolute top-6 left-6 w-72 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-3 py-2 bg-zinc-800 border-b border-zinc-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70"></span>
                  <span className="text-zinc-500 text-xs ml-2">Terminal</span>
                </div>
                <div className="p-3 font-mono text-xs space-y-1">
                  <p><span className="text-green-400">~</span> <span className="text-white">ls -la</span></p>
                  <p className="text-zinc-400">drwxr-xr-x  Documents/</p>
                  <p className="text-zinc-400">drwxr-xr-x  Projects/</p>
                  <p className="text-zinc-400">-rw-r--r--  notes.md</p>
                  <p><span className="text-green-400">~</span> <span className="text-white">cat notes.md</span></p>
                  <p className="text-zinc-400"># Ideas for v2...</p>
                  <p className="flex items-center gap-1"><span className="text-green-400">~</span> <span className="w-1.5 h-3 bg-white/70 animate-pulse"></span></p>
                </div>
              </div>

              {/* Window 2 — File manager */}
              <div className="absolute top-8 right-6 w-60 bg-zinc-900 border border-zinc-700 rounded-xl overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-3 py-2 bg-zinc-800 border-b border-zinc-700">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/70"></span>
                  <span className="text-zinc-500 text-xs ml-2">Files — /home</span>
                </div>
                <div className="p-3 space-y-1">
                  {[
                    { icon: "📁", name: "Documents", type: "folder" },
                    { icon: "📁", name: "Projects", type: "folder" },
                    { icon: "📄", name: "notes.md", type: "file" },
                    { icon: "🖼️", name: "screenshot.png", type: "file" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center gap-2 px-2 py-1 rounded hover:bg-zinc-800 cursor-pointer">
                      <span className="text-sm">{item.icon}</span>
                      <span className="text-zinc-300 text-xs">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop icons */}
              <div className="absolute bottom-16 right-6 flex flex-col gap-4 items-center">
                {["🌐", "⚙️", "🎵"].map((icon) => (
                  <div key={icon} className="flex flex-col items-center gap-1 cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center text-lg border border-zinc-700">
                      {icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DETAILS GRID */}
        <section className="px-6 max-w-4xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Role", value: "Solo Developer" },
            { label: "Timeline", value: "6 months" },
            { label: "Scope", value: "Concept / Experiment" },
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
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">The Challenge</p>
            <h2 className="text-white text-2xl font-bold mb-4">How far can the browser really go?</h2>
            <p className="text-white/60 leading-relaxed">
              This started as a question: could a browser tab convincingly simulate a desktop OS with no server, no native code, and no Electron? That meant solving window management, a virtual filesystem, process isolation, and inter-app communication — all in JavaScript.
            </p>
          </div>
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">The Approach</p>
            <h2 className="text-white text-2xl font-bold mb-4">A layered system architecture in the DOM</h2>
            <p className="text-white/60 leading-relaxed">
              Each &quot;app&quot; is a React subtree mounted into a window container managed by a Zustand store acting as the kernel. IndexedDB serves as persistent storage for the virtual filesystem. The terminal interprets a custom command set against this in-memory state.
            </p>
          </div>
        </section>

        {/* FEATURES */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <h2 className="text-white text-3xl font-bold mb-8">System components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Window manager", desc: "Drag, resize, minimize, maximize, and z-order stacking — all via pointer events and a Zustand window registry." },
              { title: "Virtual filesystem", desc: "IndexedDB-backed VFS with POSIX-like paths, file metadata, and read/write/delete operations exposed to all apps." },
              { title: "Terminal emulator", desc: "Interprets a custom shell with 20+ commands including ls, cat, mkdir, rm, cd, and a rudimentary pipe operator." },
              { title: "App launcher", desc: "Spotlight-style fuzzy search launcher that opens apps, searches files, and runs commands from a single keystroke." },
              { title: "Canvas renderer", desc: "Custom Canvas API layer for pixel-level UI effects — scanlines, CRT glow, and the boot animation sequence." },
              { title: "Inter-app messaging", desc: "A simple pub/sub event bus lets apps communicate — the file manager can open files in registered viewer apps." },
            ].map((f) => (
              <div key={f.title} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-5 flex gap-4">
                <div className="w-1.5 flex-shrink-0 bg-amber-500 rounded-full mt-1 self-stretch"></div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* LEARNINGS */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">Reflection</p>
            <h2 className="text-white text-2xl font-bold mb-4">What this project taught me</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Building OS primitives from scratch in the browser is one of the best ways to understand why operating systems are designed the way they are. Every shortcut I tried to take — skipping proper z-index management, using React state instead of a proper store, ignoring event propagation — created bugs that were only fixable by doing it the &quot;right&quot; way.
            </p>
            <p className="text-white/60 leading-relaxed">
              The most valuable insight: complexity budgets are real. Every abstraction layer adds overhead. Nocturn OS works, but it taught me exactly why Electron exists — and why sometimes native is the right call.
            </p>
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
