"use client";

import RevealOnScroll from "./RevealOnScroll";
import { ClipboardCheck, Route, Trophy } from "lucide-react";

const methodSteps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Avaliação + edital",
    description:
      "Entendo seu nível atual e o edital do seu concurso. A partir daí, monto um plano focado exatamente nas provas que você vai enfrentar — sem treino genérico.",
  },
  {
    number: "02",
    icon: Route,
    title: "Planilha + vídeo aulas",
    description:
      "Você recebe sua planilha de treino com progressão semanal e vídeo aulas demonstrando cada exercício. Tudo no celular, pra treinar onde e quando puder.",
  },
  {
    number: "03",
    icon: Trophy,
    title: "12 semanas até o APTO",
    description:
      "Progressão real, semana a semana. Simulados periódicos pra medir sua evolução. Em 12 semanas, mesmo saindo do zero, você chega no padrão da prova.",
  },
];

export default function Method() {
  return (
    <section id="metodo" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
            O método
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-16 leading-tight"
            style={{ fontStretch: "125%" }}
          >
            De iniciante a{" "}
            <span className="text-accent">APTO</span>
            <br />
            em 3 passos
          </h2>
        </RevealOnScroll>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-line via-accent/20 to-line" />

          <div className="space-y-12 md:space-y-20">
            {methodSteps.map((step, i) => (
              <RevealOnScroll key={step.number} delay={0.1 + i * 0.15}>
                <div
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Card */}
                  <div className="flex-1 bg-surface rounded-2xl border border-line/50 p-8 transition-all duration-300 hover:border-accent/20">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <step.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted">
                          Passo {step.number}
                        </p>
                        <h3 className="text-bone font-semibold text-xl">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Center node */}
                  <div className="hidden md:flex flex-shrink-0 w-14 h-14 items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-bg border-2 border-accent/40 flex items-center justify-center">
                      <span className="font-mono text-sm font-bold text-accent">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1 hidden md:block" />
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
