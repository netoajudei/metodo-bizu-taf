"use client";

import { plans } from "@/data/plans";
import { whatsappLink } from "@/data/site";
import RevealOnScroll from "./RevealOnScroll";
import { Check } from "lucide-react";

export default function Plans() {
  return (
    <section id="planos" className="py-24 md:py-32 bg-surface">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4 text-center">
            Investimento
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-16 leading-tight text-center"
            style={{ fontStretch: "125%" }}
          >
            Escolha seu{" "}
            <span className="text-accent">plano</span>
          </h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <RevealOnScroll key={plan.name} delay={0.1 + i * 0.1}>
              <div
                className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 h-full ${
                  plan.highlighted
                    ? "bg-bg border-accent/40 shadow-[0_0_80px_-20px_rgba(230,169,61,0.2)]"
                    : "bg-bg border-line/50 hover:border-line"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase bg-accent text-bg px-4 py-1 rounded-full font-bold">
                      Mais escolhido
                    </span>
                  </div>
                )}

                <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted mb-2">
                  {plan.name}
                </p>

                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-sm text-muted">R$</span>
                  <span
                    className={`font-display text-4xl font-bold ${
                      plan.highlighted ? "text-accent" : "text-bone"
                    }`}
                    style={{ fontStretch: "125%" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-muted text-sm">{plan.period}</span>
                </div>

                <p className="text-muted text-sm mb-8">{plan.description}</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.highlighted ? "text-accent" : "text-muted"
                        }`}
                      />
                      <span className="text-bone/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-3.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                    plan.highlighted
                      ? "bg-accent text-bg hover:bg-accent-deep hover:shadow-[0_0_40px_rgba(230,169,61,0.3)]"
                      : "border border-line text-bone hover:border-bone/30"
                  }`}
                >
                  Quero este plano
                </a>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
