"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, MapPin, Phone, Clock, Star, ChevronDown, Instagram, Facebook } from "lucide-react";

const services = [
  { name: "Classic Cut", price: "$35", duration: "45 min", desc: "Scissor or clipper cut tailored to your style, finished with a hot towel." },
  { name: "Fade & Taper", price: "$40", duration: "45 min", desc: "Skin to mid fade with sharp lines and precision taper work." },
  { name: "Beard Trim", price: "$25", duration: "30 min", desc: "Shape, line-up, and condition. Keeps your beard clean and intentional." },
  { name: "Cut & Beard Combo", price: "$60", duration: "75 min", desc: "Full cut plus beard service — the complete package." },
  { name: "Hot Towel Shave", price: "$45", duration: "45 min", desc: "Traditional straight razor shave with pre-shave oil and hot towel treatment." },
  { name: "Kids Cut", price: "$25", duration: "30 min", desc: "Relaxed, friendly cuts for kids under 12." },
];

const barbers = [
  { name: "Marcus", title: "Master Barber · 12 yrs", specialty: "Fades & Skin Tapers" },
  { name: "Dean", title: "Senior Barber · 7 yrs", specialty: "Classic Cuts & Beards" },
  { name: "Tomas", title: "Barber · 4 yrs", specialty: "Textured & Curly Hair" },
];

const reviews = [
  { name: "James R.", stars: 5, text: "Best fade I've ever had. Marcus knows exactly what he's doing — every line is razor sharp." },
  { name: "Carlos M.", stars: 5, text: "Been coming here for two years. Never going anywhere else. The hot towel shave is unreal." },
  { name: "Daniel K.", stars: 5, text: "Clean shop, great vibe, no wait time when you book ahead. Dean does my beard perfectly every time." },
];

export default function BarbershopDemo() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans">

      {/* Portfolio badge */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white/80 hover:text-white text-xs px-4 py-2 rounded-full transition-colors"
        >
          <ArrowLeft size={12} />
          Portfolio demo — back to site
        </Link>
      </div>

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <span className="font-black tracking-[0.2em] uppercase text-sm">Noir<span className="text-amber-400">Cut</span></span>
        <nav className="hidden md:flex items-center gap-8 text-white/60 text-sm">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#team" className="hover:text-white transition-colors">Team</a>
          <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>
        <a
          href="#booking"
          className="bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold px-5 py-2.5 rounded-full transition-colors tracking-wide uppercase"
        >
          Book Now
        </a>
      </header>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(180,130,40,0.08),transparent_70%)]"></div>
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 40px)" }}
        ></div>

        <p className="text-amber-400 text-xs tracking-[0.4em] uppercase mb-6">Established 2014 · Downtown</p>
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-none mb-6 text-white">
          NOIR<br />
          <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}>CUT</span>
        </h1>
        <p className="text-white/50 text-base md:text-lg max-w-md mb-10 leading-relaxed">
          Premium barbershop for the modern man. Sharp cuts, clean lines, no compromises.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="#booking"
            className="bg-amber-400 hover:bg-amber-300 text-black font-bold px-8 py-4 rounded-full transition-colors tracking-wide uppercase text-sm"
          >
            Book an Appointment
          </a>
          <a href="#services" className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
            See Services <ChevronDown size={14} />
          </a>
        </div>

        {/* Floating stats */}
        <div className="mt-24 flex gap-12 md:gap-20">
          {[["1,200+", "Happy Clients"], ["10+", "Years Open"], ["3", "Master Barbers"]].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="text-white text-2xl md:text-3xl font-black">{val}</p>
              <p className="text-white/40 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3">What We Offer</p>
            <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight">Services & Pricing</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
            {services.map((s) => (
              <div key={s.name} className="bg-[#0f0f0f] p-7 hover:bg-[#141414] transition-colors group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-white font-bold text-lg group-hover:text-amber-400 transition-colors">{s.name}</h3>
                  <span className="text-amber-400 font-black text-lg">{s.price}</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed mb-4">{s.desc}</p>
                <span className="text-white/20 text-xs">{s.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <div className="overflow-hidden border-y border-white/5 py-4 bg-amber-400/5">
        <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {Array(3).fill(["PRECISION CUTS", "CLASSIC SHAVES", "BEARD GROOMING", "FRESH FADES", "BOOK TODAY"]).flat().map((t, i) => (
            <span key={i} className="text-white/20 text-xs tracking-[0.3em] uppercase">{t} ·</span>
          ))}
        </div>
      </div>

      {/* TEAM */}
      <section id="team" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3">The Crew</p>
            <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight">Meet Your Barbers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {barbers.map((b) => (
              <div key={b.name} className="group relative overflow-hidden rounded-2xl border border-white/5 bg-[#0f0f0f]">
                {/* Photo placeholder */}
                <div className="aspect-[3/4] bg-gradient-to-br from-zinc-800 to-zinc-950 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-zinc-700 flex items-center justify-center text-3xl font-black text-zinc-500">
                      {b.name[0]}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-white text-xl font-black">{b.name}</h3>
                  <p className="text-white/40 text-xs mt-1 mb-3">{b.title}</p>
                  <span className="text-xs bg-amber-400/10 text-amber-400 px-3 py-1 rounded-full">{b.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-28 px-6 bg-[#080808]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-3">Client Love</p>
            <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight">What They Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <div key={r.name} className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-7">
                <div className="flex gap-0.5 mb-5">
                  {Array(r.stars).fill(null).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6">&ldquo;{r.text}&rdquo;</p>
                <p className="text-white/40 text-xs font-semibold">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-28 px-6">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-4">Ready?</p>
          <h2 className="text-white text-4xl md:text-5xl font-black tracking-tight mb-4">Book Your Seat</h2>
          <p className="text-white/40 text-sm mb-10">Pick a time that works for you. Walk-ins welcome when available.</p>

          <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-8 text-left space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/40 text-xs uppercase tracking-wider block mb-2">First Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 transition-colors" placeholder="James" />
              </div>
              <div>
                <label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Last Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 transition-colors" placeholder="Rivera" />
              </div>
            </div>
            <div>
              <label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Service</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 transition-colors appearance-none">
                {services.map((s) => (
                  <option key={s.name} value={s.name} className="bg-zinc-900">{s.name} — {s.price}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Date</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 transition-colors" />
              </div>
              <div>
                <label className="text-white/40 text-xs uppercase tracking-wider block mb-2">Barber</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 transition-colors appearance-none">
                  <option className="bg-zinc-900">No preference</option>
                  {barbers.map((b) => (
                    <option key={b.name} className="bg-zinc-900">{b.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <button className="w-full bg-amber-400 hover:bg-amber-300 text-black font-black py-4 rounded-xl transition-colors tracking-wide uppercase text-sm">
              Confirm Booking
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-[#080808]">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-white text-3xl font-black tracking-tight mb-10">FAQ</h2>
          {[
            { q: "Do I need to book in advance?", a: "Booking ahead is recommended, especially on weekends. Walk-ins are welcome based on availability." },
            { q: "How long does a typical appointment take?", a: "Most cuts run 30–45 minutes. Combo services like cut + beard can take up to 75 minutes." },
            { q: "What forms of payment do you accept?", a: "Cash, card, and contactless payment. Tipping via card is available." },
            { q: "Do you do kids' cuts?", a: "Yes — relaxed, patient cuts for kids under 12 at a reduced rate of $25." },
          ].map((faq, i) => (
            <div key={i} className="border-b border-white/5">
              <button
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span className="text-white font-semibold text-sm">{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`text-white/40 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <p className="text-white/50 text-sm pb-5 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / LOCATION */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-amber-400 text-xs tracking-[0.3em] uppercase mb-4">Find Us</p>
            <h2 className="text-white text-4xl font-black tracking-tight mb-8">Visit the Shop</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">142 Black Oak Avenue</p>
                  <p className="text-white/40 text-sm">Downtown, New York, NY 10001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Mon – Sat: 9am – 8pm</p>
                  <p className="text-white/40 text-sm">Sunday: 10am – 5pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={18} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a href="tel:+12125550193" className="text-white font-semibold hover:text-amber-400 transition-colors">
                    (212) 555-0193
                  </a>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-10">
              <a href="#" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm">
                <Instagram size={16} /> Instagram
              </a>
              <a href="#" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm">
                <Facebook size={16} /> Facebook
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden aspect-square flex items-center justify-center relative">
            <div
              className="absolute inset-0 opacity-10"
              style={{ backgroundImage: "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, #fff 0px, #fff 1px, transparent 1px, transparent 32px)" }}
            ></div>
            <div className="relative flex flex-col items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.6)] animate-pulse"></div>
              <p className="text-white/30 text-xs">142 Black Oak Ave, NY</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8 px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-black tracking-[0.2em] uppercase text-sm">Noir<span className="text-amber-400">Cut</span></span>
        <p className="text-white/20 text-xs">© 2025 NoirCut Barbershop. All rights reserved.</p>
        <p className="text-white/20 text-xs">Demo built by <span className="text-white/40">Anthony Cilmi</span></p>
      </footer>

      <style jsx global>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
