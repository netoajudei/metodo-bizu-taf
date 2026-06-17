"use client";

import RevealOnScroll from "./RevealOnScroll";
import AnimatedCounter from "./AnimatedCounter";
import { Smartphone, FileSpreadsheet, Play, Users } from "lucide-react";

const benefits = [
  {
    icon: Smartphone,
    title: "Na palma da mão",
    description:
      "Treinos disponíveis 24h no seu celular. Treina onde quiser, na hora que puder.",
  },
  {
    icon: FileSpreadsheet,
    title: "Planilha completa",
    description:
      "Plano de treino passo a passo com progressão semanal. Sem adivinhação, só execução.",
  },
  {
    icon: Play,
    title: "Vídeo aulas",
    description:
      "Cada exercício com demonstração em vídeo. Execução correta desde o primeiro dia.",
  },
  {
    icon: Users,
    title: "Pra ele e pra ela",
    description:
      "Treinos adaptados aos critérios masculinos e femininos de cada edital.",
  },
];

export default function Benefits() {
  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        {/* Social proof counter */}
        <RevealOnScroll>
          <div className="text-center mb-16">
            <div className="inline-flex items-baseline gap-2">
              <span className="font-mono text-5xl md:text-7xl font-bold text-accent">
                <AnimatedCounter value={500} prefix="+" />
              </span>
            </div>
            <p
              className="font-display text-xl md:text-2xl font-bold uppercase tracking-tight text-bone mt-2"
              style={{ fontStretch: "125%" }}
            >
              Bizurados aprovados
            </p>
            <p className="text-muted mt-1">
              e contando. O método funciona — os números provam.
            </p>
          </div>
        </RevealOnScroll>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <RevealOnScroll key={b.title} delay={0.1 + i * 0.1}>
              <div className="group text-center p-6 rounded-2xl border border-line/30 bg-bg transition-all duration-300 hover:border-accent/20">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5 transition-colors duration-300 group-hover:bg-accent/20">
                  <b.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-bone text-lg mb-2">
                  {b.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {b.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
