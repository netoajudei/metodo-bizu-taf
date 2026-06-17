"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { whatsappLink } from "@/data/site";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pulse stops after 10s
  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 10000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          aria-label="Fale conosco pelo WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] hover:scale-110 active:scale-95 transition-all duration-300"
        >
          {/* Pulse ring */}
          {pulse && (
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
          )}

          {/* WhatsApp icon */}
          <svg
            viewBox="0 0 32 32"
            fill="white"
            className="w-8 h-8 relative z-10"
          >
            <path d="M16.004 2.667c-7.364 0-13.337 5.973-13.337 13.333 0 2.347.613 4.64 1.78 6.66L2.667 29.333l6.84-1.793A13.28 13.28 0 0016.004 29.333c7.36 0 13.329-5.973 13.329-13.333S23.364 2.667 16.004 2.667zm0 24.4a11.04 11.04 0 01-5.627-1.54l-.4-.24-4.16 1.093 1.113-4.067-.267-.42a11.01 11.01 0 01-1.693-5.893c0-6.1 4.967-11.067 11.067-11.067S27.1 9.9 27.1 16s-4.96 11.067-11.096 11.067zm6.067-8.287c-.333-.167-1.967-.973-2.273-1.08-.307-.113-.527-.167-.747.167-.22.333-.86 1.08-1.053 1.3-.193.22-.387.247-.72.08-.333-.167-1.407-.52-2.68-1.653-.993-.88-1.66-1.973-1.853-2.307-.193-.333-.02-.513.147-.68.147-.147.333-.387.5-.58.167-.193.22-.333.333-.553.113-.22.06-.413-.027-.58-.087-.167-.747-1.8-1.027-2.467-.267-.647-.54-.56-.747-.567h-.64c-.22 0-.58.08-.88.413-.3.333-1.153 1.127-1.153 2.747s1.18 3.187 1.347 3.407c.167.22 2.32 3.547 5.627 4.973.787.34 1.4.54 1.88.693.79.253 1.507.22 2.073.133.633-.093 1.967-.8 2.247-1.58.28-.78.28-1.447.193-1.58-.08-.14-.3-.22-.633-.387z" />
          </svg>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
