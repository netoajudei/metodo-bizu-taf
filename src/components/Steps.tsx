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
          <p className="text-muted text-lg max-w-2xl mb-20">
            Cada prova mede uma capacidade física diferente. A gente prepara
            você para todas elas — com metas claras e progressão real.
          </p>
        </RevealOnScroll>

        {/* Steps alternating */}
        <div className="space-y-16 md:space-y-24">
          {steps.map((step, i) => {
            const isEven = i % 2 === 0;

            return (
              <RevealOnScroll key={step.number} delay={0.1}>
                <div
                  className={`flex flex-col gap-8 md:gap-12 items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Image */}
                  <div className="relative w-full md:w-1/2 flex-shrink-0">
                    <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-line/30">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      {/* Subtle gradient overlay at bottom */}
                      <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />

                      {/* Step number badge */}
                      <div className="absolute top-5 left-5 font-mono text-xs tracking-[0.2em] uppercase text-bone/80 bg-bg/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-line/30">
                        Etapa {step.number}
                      </div>

                      {/* Metric overlay bottom */}
                      <div className="absolute bottom-5 left-5">
                        <span className="font-mono text-5xl md:text-6xl font-bold text-accent drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
                          {step.metric}
                        </span>
                        <span className="block font-mono text-[10px] tracking-[0.25em] uppercase text-bone/60 mt-1">
                          {step.metricLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="w-full md:w-1/2 flex flex-col justify-center">
                    {/* Large background number */}
                    <span className="font-mono text-[120px] md:text-[160px] font-bold leading-none text-line/15 select-none -mb-12 md:-mb-16">
                      {step.number}
                    </span>

                    <h3
                      className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-bone mb-4 relative z-10"
                      style={{ fontStretch: "125%" }}
                    >
                      {step.title}
                    </h3>

                    <p className="text-muted text-lg leading-relaxed relative z-10 max-w-md">
                      {step.description}
                    </p>

                    {/* Tick marks */}
                    <div className="flex gap-1.5 mt-8 max-w-xs">
                      {Array.from({ length: 10 }).map((_, j) => (
                        <div
                          key={j}
                          className="h-1 flex-1 rounded-full bg-line/40"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll delay={0.2}>
          <p className="text-center text-muted text-sm mt-20 font-mono tracking-wide uppercase">
            * Provas variam por edital. Adaptamos ao seu concurso.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
