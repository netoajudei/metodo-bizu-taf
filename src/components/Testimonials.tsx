"use client";

import { testimonials } from "@/data/testimonials";
import RevealOnScroll from "./RevealOnScroll";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="aprovadas" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Prova social
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-16 leading-tight"
            style={{ fontStretch: "125%" }}
          >
            Quem já vestiu a{" "}
            <span className="text-accent">farda</span>
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={i} delay={0.1 + i * 0.1}>
              <div className="group relative bg-surface rounded-2xl border border-line/50 p-8 transition-all duration-300 hover:border-accent/20">
                <Quote className="w-8 h-8 text-accent/20 mb-4" />
                <p className="text-bone/90 text-lg leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="font-mono text-sm font-bold text-accent">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-bone font-semibold text-sm">
                      {t.name}
                    </p>
                    <p className="font-mono text-xs tracking-wider uppercase text-muted">
                      {t.corporation}
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
