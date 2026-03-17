"use client";

import Link from "next/link";
import WebGLShader from "@/components/ui/web-gl-shader";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { Github, Linkedin, Instagram } from "lucide-react";

export default function Home() {
  return (
    <>
      <WebGLShader />
      <main className="relative z-10">

        {/* HERO */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="border border-[#27272a] p-2 max-w-3xl mx-auto w-full">
            <div className="border border-[#27272a] py-10 overflow-hidden relative flex flex-col items-center">
              <h1 className="text-white text-center text-7xl font-extrabold tracking-tighter md:text-[clamp(2rem,8vw,7rem)] px-4">
                Design is Everything
              </h1>
              <p className="text-white/60 text-center text-sm lg:text-lg px-6 mt-4 max-w-xl">
                I build beautiful, performant web experiences that blend design and engineering — from concept to deployment.
              </p>
              <div className="my-8 flex items-center justify-center gap-1">
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <p className="text-xs text-green-500">Available for New Projects</p>
              </div>
              <LiquidButton 
                size="xl" 
                className="text-white border border-white/20 rounded-full"
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Let&apos;s Go
              </LiquidButton>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="py-24 px-6">
          <div className="bg-black/50 backdrop-blur-md rounded-2xl max-w-2xl mx-auto p-8">
            <h2 className="text-white text-3xl font-bold mb-4">About me</h2>
            <p className="text-white/70 text-base leading-relaxed">
              I&apos;m a full-stack developer and designer with a passion for crafting interfaces that feel alive. I work across the entire stack — from pixel-perfect UIs to scalable back-end systems — and I care deeply about the details that make products memorable.
            </p>
            <p className="text-white/70 text-base leading-relaxed mt-4">
              When I&apos;m not shipping code, I&apos;m exploring generative art, WebGL shaders, and the intersection of creative technology and human experience.
            </p>
          </div>
        </section>

        {/* WORK */}
        <section className="py-24 px-6 max-w-5xl mx-auto">
          <h2 className="text-white text-3xl font-bold mb-10">Selected work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Link href="/demos/barbershop" className="block group bg-zinc-950/60 backdrop-blur-sm border border-amber-500/30 rounded-xl p-6 hover:border-amber-500/60 transition-colors md:col-span-3">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-white font-semibold text-lg">NoirCut Barbershop <span className="text-amber-400 text-xs font-normal ml-2 align-middle uppercase tracking-widest">Live Demo</span></h3>
                <span className="text-xs bg-amber-400/10 text-amber-400 px-2 py-1 rounded-full">Demo Site</span>
              </div>
              <p className="text-white/60 text-sm mb-4">
                A full premium barbershop website — hero, services, team, reviews, booking form, FAQ, and contact. Built to showcase real client-ready work.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Next.js</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Tailwind</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">TypeScript</span>
              </div>
              <span className="text-amber-400/70 group-hover:text-amber-400 text-sm transition-colors">View demo →</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-zinc-950/60 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-2">Aether Dashboard</h3>
              <p className="text-white/60 text-sm mb-4">
                A real-time analytics dashboard with live data streaming and interactive 3D visualizations.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Next.js</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Three.js</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">WebSockets</span>
              </div>
              <Link href="/work/aether-dashboard" className="text-white/50 hover:text-white text-sm transition-colors">View project →</Link>
            </div>

            <div className="bg-zinc-950/60 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-2">Lumina Commerce</h3>
              <p className="text-white/60 text-sm mb-4">
                A headless e-commerce platform with sub-100ms page loads and a custom CMS built for content teams.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">React</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Shopify</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Tailwind</span>
              </div>
              <Link href="/work/lumina-commerce" className="text-white/50 hover:text-white text-sm transition-colors">View project →</Link>
            </div>

            <div className="bg-zinc-950/60 backdrop-blur-sm border border-zinc-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-2">Nocturn OS</h3>
              <p className="text-white/60 text-sm mb-4">
                A browser-based operating system concept with a windowing system, file manager, and terminal emulator.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">TypeScript</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Zustand</span>
                <span className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded-full">Canvas API</span>
              </div>
              <Link href="/work/nocturn-os" className="text-white/50 hover:text-white text-sm transition-colors">View project →</Link>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 px-6 text-center">
          <h2 className="text-white text-3xl font-bold mb-4">Let&apos;s work together</h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            Have a project in mind or just want to say hello? My inbox is always open.
          </p>
          <a
            href="mailto:anthonycilmi4@gmail.com"
            className="text-white underline underline-offset-4 hover:text-white/70 transition-colors text-lg"
          >
            anthonycilmi4@gmail.com
          </a>
          <div className="mt-4">
            <a
              href="https://wa.me/34664538128"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              WhatsApp: +34 664 53 81 28
            </a>
          </div>
          <div className="mt-8 flex justify-center gap-6">
            <a href="https://github.com/anthonycilmi4" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={20} className="text-white/60 hover:text-white transition-colors" />
            </a>
            <a href="https://www.linkedin.com/in/anthony-cilmi-6168492ab/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} className="text-white/60 hover:text-white transition-colors" />
            </a>
            <a href="https://www.instagram.com/toniq.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={20} className="text-white/60 hover:text-white transition-colors" />
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
