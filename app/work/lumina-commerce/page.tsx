import WebGLShader from "@/components/ui/web-gl-shader";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export default function LuminaCommerce() {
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
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">React</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Shopify</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Tailwind</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">GraphQL</span>
            <span className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">Sanity CMS</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            Lumina Commerce
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl">
            A headless e-commerce platform that decouples the storefront from Shopify&apos;s monolith — delivering sub-100ms page loads, a custom editorial CMS, and full design freedom.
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
              <span className="ml-4 text-zinc-500 text-xs bg-zinc-800 px-3 py-1 rounded">lumina.store</span>
            </div>
            {/* Storefront mockup */}
            <div className="p-6">
              {/* Nav bar */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-800">
                <span className="text-white font-bold tracking-widest text-sm uppercase">Lumina</span>
                <div className="flex gap-6 text-zinc-400 text-xs">
                  <span>Collections</span><span>About</span><span>Journal</span>
                </div>
                <div className="flex gap-3 text-zinc-400 text-xs">
                  <span>Search</span><span>Cart (2)</span>
                </div>
              </div>
              {/* Product grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "Onyx Capsule Tee", price: "$68", tag: "New" },
                  { name: "Slate Overshirt", price: "$145", tag: "Bestseller" },
                  { name: "Void Cargo Pant", price: "$195", tag: null },
                ].map((product) => (
                  <div key={product.name} className="group cursor-pointer">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl aspect-[3/4] mb-3 flex items-end p-3 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/30 to-transparent"></div>
                      {product.tag && (
                        <span className="absolute top-3 left-3 text-xs bg-white text-black px-2 py-0.5 rounded-full font-medium">
                          {product.tag}
                        </span>
                      )}
                      <div className="relative w-full h-2/3 flex items-center justify-center">
                        <div className="w-16 h-20 bg-zinc-700/50 rounded-lg"></div>
                      </div>
                    </div>
                    <p className="text-white text-sm font-medium">{product.name}</p>
                    <p className="text-zinc-400 text-sm">{product.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DETAILS GRID */}
        <section className="px-6 max-w-4xl mx-auto mb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Role", value: "Full-Stack Developer" },
            { label: "Timeline", value: "3 months" },
            { label: "Result", value: "92 Lighthouse score" },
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
            <h2 className="text-white text-2xl font-bold mb-4">Shopify&apos;s theme system was a ceiling</h2>
            <p className="text-white/60 leading-relaxed">
              The brand needed editorial-quality pages, bespoke animations, and a design system that felt entirely their own — impossible inside Liquid templates. On top of that, the default storefront was loading 4MB of JavaScript on every page visit, costing them mobile conversions.
            </p>
          </div>
          <div className="bg-black/50 backdrop-blur-md border border-zinc-800 rounded-2xl p-8">
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-4">The Solution</p>
            <h2 className="text-white text-2xl font-bold mb-4">Headless React front, Shopify back</h2>
            <p className="text-white/60 leading-relaxed">
              Used Shopify&apos;s Storefront API via GraphQL as a pure commerce engine — cart, checkout, inventory — while a Next.js frontend handles everything visible. Sanity CMS gives the content team full editorial control without touching code. Result: 94ms average first load.
            </p>
          </div>
        </section>

        {/* METRICS */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <h2 className="text-white text-3xl font-bold mb-8">Outcomes</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { metric: "94ms", label: "Avg. first load" },
              { metric: "92", label: "Lighthouse score" },
              { metric: "+34%", label: "Mobile conversion" },
              { metric: "0", label: "Shopify theme deps" },
            ].map((item) => (
              <div key={item.label} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-6 text-center">
                <p className="text-white text-3xl font-extrabold mb-2">{item.metric}</p>
                <p className="text-zinc-500 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="px-6 max-w-4xl mx-auto mb-20">
          <h2 className="text-white text-3xl font-bold mb-8">Key features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Instant page transitions", desc: "Next.js App Router with prefetching makes every navigation feel instant — no spinner, no flash." },
              { title: "Sanity editorial CMS", desc: "Content team edits product stories, lookbooks, and landing pages live with real-time preview." },
              { title: "Shopify Storefront API", desc: "Cart, checkout, and inventory are all Shopify-native — no custom checkout to maintain or secure." },
              { title: "Optimistic cart UI", desc: "Cart updates immediately on click — the network request happens in the background without blocking interaction." },
              { title: "ISR product pages", desc: "Incremental Static Regeneration keeps product pages blazing fast while reflecting inventory changes within 60 seconds." },
              { title: "Design system", desc: "A fully custom component library built in Tailwind with dark/light mode, type scale, and animation tokens." },
            ].map((f) => (
              <div key={f.title} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-5 flex gap-4">
                <div className="w-1.5 flex-shrink-0 bg-purple-500 rounded-full mt-1 self-stretch"></div>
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
