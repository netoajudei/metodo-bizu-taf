import { SITE } from "@/data/site";
import { Globe, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line/50 bg-surface">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo / Name */}
          <div className="text-center md:text-left">
            <p
              className="font-display text-xl font-bold uppercase tracking-tight text-bone"
              style={{ fontStretch: "125%" }}
            >
              Alessandra <span className="text-accent">Dias</span>
            </p>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted mt-1">
              Preparação TAF &middot; PM &amp; PC
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6">
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted hover:text-accent transition-colors duration-300"
            >
              <Globe className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${SITE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-muted hover:text-accent transition-colors duration-300"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className="text-muted hover:text-accent transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 my-8">
          <div className="h-px flex-1 bg-line/50" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="w-px h-2 bg-line/50" />
          ))}
          <div className="h-px flex-1 bg-line/50" />
        </div>

        <p className="text-center text-muted text-xs font-mono tracking-wider uppercase">
          &copy; {new Date().getFullYear()} {SITE.name}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
