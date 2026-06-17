"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { whatsappLink } from "@/data/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.55, 0.85]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const scrollToSection = () => {
    const el = document.getElementById("metodo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY, scale: bgScale }}
      >
        <Image
          src="/images/hero-bg.png"
          alt="Atleta na pista ao pôr do sol"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
      </motion.div>

      {/* Dark overlay with gradient */}
      <motion.div
        className="absolute inset-0 z-[1] bg-bg"
        style={{ opacity: overlayOpacity }}
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-bg/60 via-transparent to-bg/60" />

      {/* Ambient accent glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/8 rounded-full blur-[150px] z-[2]" />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
        style={{ y: contentY }}
      >
        {/* Kicker */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xs md:text-sm tracking-[0.25em] uppercase text-muted mb-6"
        >
          Preparação Física &middot; TAF &middot; PM / PC
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-tight leading-[0.92] mb-4"
          style={{ fontStretch: "125%" }}
        >
          Método{" "}
          <span className="text-accent drop-shadow-[0_0_30px_rgba(230,169,61,0.4)]">
            Bizu
          </span>
          <br />
          Pro TAF
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight text-bone/60 mb-8"
          style={{ fontStretch: "125%" }}
        >
          Do zero à{" "}
          <span className="text-accent">farda</span>
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-lg md:text-xl text-bone/70 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Pare de treinar sem direção. Treino individual com método, planilha e
          vídeo aula pra você sair de{" "}
          <span className="text-bone">iniciante</span> a{" "}
          <span className="text-accent font-semibold">APTO</span> em 12 semanas.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex h-14 items-center justify-center gap-2 rounded-full bg-accent px-8 text-bg font-bold text-base transition-all duration-300 hover:bg-accent-deep hover:shadow-[0_0_50px_rgba(230,169,61,0.4)] active:scale-[0.97]"
          >
            <span>Quero começar agora</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
          <button
            onClick={scrollToSection}
            className="inline-flex h-14 items-center justify-center rounded-full border border-bone/20 px-8 text-bone/80 font-medium text-base transition-all duration-300 hover:border-bone/40 hover:text-bone backdrop-blur-sm active:scale-[0.97]"
          >
            Ver como funciona
          </button>
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-bg via-bg/80 to-transparent z-[3]" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-bone/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-accent/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
