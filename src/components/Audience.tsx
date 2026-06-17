"use client";

import RevealOnScroll from "./RevealOnScroll";
import { Target, ShieldAlert, Brain, Zap, Clock, Dumbbell } from "lucide-react";

const bullets = [
  {
    icon: ShieldAlert,
    text: "Passou na escrita mas tem medo de reprovar no físico",
  },
  {
    icon: Target,
    text: "Começa do zero e não sabe nem por onde iniciar o treino",
  },
  {
    icon: Brain,
    text: "Treina por conta mas sente que não evolui e a prova tá chegando",
  },
  {
    icon: Dumbbell,
    text: "Trava em uma prova específica — barra, corrida ou flexão",
  },
  {
    icon: Clock,
    text: "Tem pouco tempo e precisa de um plano objetivo, sem enrolação",
  },
  {
    icon: Zap,
    text: "Quer sair do INAPTO pro APTO com método e acompanhamento real",
  },
];

export default function Audience() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
            Pra quem é
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-6 leading-tight"
            style={{ fontStretch: "125%" }}
          >
            Você já passou na escrita.
            <br />
            <span className="text-accent">Vai deixar o TAF te reprovar?</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <p className="text-muted text-lg max-w-2xl mb-14">
            Se você se reconhece em pelo menos uma dessas situações, o Método
            Bizu foi feito pra você:
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bullets.map((item, i) => (
            <RevealOnScroll key={i} delay={0.1 + i * 0.08}>
              <div className="group flex items-start gap-4 bg-surface rounded-2xl p-6 border border-line/50 transition-all duration-300 hover:border-accent/20 hover:bg-surface/80">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center transition-colors duration-300 group-hover:bg-accent/20">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-bone/90 text-base leading-relaxed pt-1.5">
                  {item.text}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
