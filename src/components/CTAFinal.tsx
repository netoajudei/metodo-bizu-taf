"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { whatsappLink } from "@/data/site";
import RevealOnScroll from "./RevealOnScroll";

export default function CTAFinal() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-bg/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg" />
      </div>

      {/* Accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/10 rounded-full blur-[150px] z-[1]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <RevealOnScroll>
          <div className="flex justify-center gap-1.5 mb-8">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="w-px h-8 bg-accent/40 origin-bottom"
              />
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h2
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mb-6 leading-tight"
            style={{ fontStretch: "125%" }}
          >
            A farda te espera.
            <br />
            <span className="text-accent drop-shadow-[0_0_30px_rgba(230,169,61,0.3)]">
              O preparo começa agora.
            </span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={0.2}>
          <p className="text-bone/70 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Cada dia que passa é um dia a menos até o TAF. Não espere se sentir
            pronto — comece, e a gente te prepara no caminho.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.3}>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-16 items-center justify-center gap-3 rounded-full bg-accent px-10 text-bg font-bold text-lg transition-all duration-300 hover:bg-accent-deep hover:shadow-[0_0_60px_rgba(230,169,61,0.5)] active:scale-[0.97]"
          >
            <span>Quero começar agora</span>
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
