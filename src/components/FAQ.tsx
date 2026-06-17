"use client";

import { useState } from "react";
import { faq } from "@/data/faq";
import RevealOnScroll from "./RevealOnScroll";
import { ChevronDown } from "lucide-react";

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faq)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-line/50 last:border-0">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex items-center justify-between w-full py-6 text-left group"
      >
        <span className="text-bone font-medium text-lg pr-4 group-hover:text-accent transition-colors duration-300">
          {item.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-muted flex-shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-accent" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-60 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-muted leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <RevealOnScroll>
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-accent mb-4 text-center">
            Dúvidas
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight mb-16 leading-tight text-center"
            style={{ fontStretch: "125%" }}
          >
            Perguntas{" "}
            <span className="text-accent">frequentes</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <div className="bg-surface rounded-2xl border border-line/50 px-8">
            {faq.map((item, i) => (
              <AccordionItem
                key={i}
                item={item}
                isOpen={openIndex === i}
                onToggle={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
