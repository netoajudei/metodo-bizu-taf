"use client";

import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { value: 500, suffix: "+", label: "Alunos preparados" },
  { value: 94, suffix: "%", label: "Taxa de aprovação" },
  { value: 12, suffix: "", label: "Anos de experiência" },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Photo */}
          <RevealOnScroll>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-line/50 group">
              <Image
                src="/images/alessandra.png"
                alt="Alessandra Dias"
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
              {/* Decorative frame */}
              <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-accent/40 rounded-tl-lg" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-accent/40 rounded-br-lg" />
            </div>
          </RevealOnScroll>

          {/* Info */}
          <div>
            <RevealOnScroll>
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4">
                Quem prepara você
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1}>
              <h2
                className="font-display text-3xl md:text-4xl font-bold uppercase tracking-tight mb-6 leading-tight"
                style={{ fontStretch: "125%" }}
              >
                Alessandra
                <br />
                <span className="text-accent">Dias</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delay={0.15}>
              <p className="text-muted leading-relaxed mb-4">
                Especialista em preparação física para o TAF de concursos
                policiais. Formada em Educação Física, com pós em Treinamento
                Esportivo. Já preparou mais de 500 candidatos — homens e
                mulheres — do zero absoluto até o APTO.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <p className="text-bone/80 leading-relaxed mb-10 border-l-2 border-accent/40 pl-4 italic">
                &ldquo;Eu sei o que é olhar pra barra e achar que nunca vai
                conseguir. E sei exatamente como fazer você chegar lá.&rdquo;
              </p>
            </RevealOnScroll>

            {/* Stats */}
            <RevealOnScroll delay={0.25}>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center bg-bg rounded-xl p-4 border border-line/30"
                  >
                    <div className="font-mono text-3xl md:text-4xl font-bold text-accent">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
