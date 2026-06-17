"use client";

import Image from "next/image";
import { steps } from "@/data/steps";
import RevealOnScroll from "./RevealOnScroll";

export default function Steps() {
  return (
    <section id="etapas" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
            O desafio
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-tight"
            style={{ fontStretch: "125%" }}
          >
            As etapas do{" "}
            <span className="text-accent">TAF</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <p className="text-muted text-lg max-w-2xl mb-16">
            Cada prova mede uma capacidade física diferente. A gente prepara
            você para todas elas — com metas claras e progressão real.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <RevealOnScroll key={step.number} delay={0.1 + i * 0.08}>
              <div className="group relative bg-bg rounded-2xl border border-line/50 overflow-hidden transition-all duration-500 hover:border-accent/30 hover:shadow-[0_0_60px_-15px_rgba(230,169,61,0.15)]">
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                  {/* Step number overlay */}
                  <div className="absolute top-4 left-4 font-mono text-xs tracking-[0.2em] uppercase text-bone/70 bg-bg/60 backdrop-blur-sm px-3 py-1 rounded-full">
                    Etapa {step.number}
                  </div>
                  {/* Metric overlay */}
                  <div className="absolute bottom-4 right-4 text-right">
                    <span className="font-mono text-3xl font-bold text-accent drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                      {step.metric}
                    </span>
                    <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-bone/60">
                      {step.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-bone font-semibold text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Bottom tick marks */}
                  <div className="flex gap-1.5 mt-5">
                    {Array.from({ length: 8 }).map((_, j) => (
                      <div
                        key={j}
                        className="h-1 flex-1 rounded-full bg-line/50 transition-colors duration-500 group-hover:bg-accent/20"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={0.4}>
          <p className="text-center text-muted text-sm mt-10 font-mono tracking-wide uppercase">
            * Provas variam por edital. Adaptamos ao seu concurso.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
