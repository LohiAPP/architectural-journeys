import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Magnetic } from "@/components/Magnetic";

export function Nav({ forceSolid = false }: { forceSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (forceSolid) return;
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [forceSolid]);

  const s = forceSolid || scrolled;
  const textColor = s ? "text-[var(--ink)]" : "text-[var(--cream)]";
  const borderColor = s ? "border-[var(--ink)]" : "border-[var(--cream)]";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${s ? "backdrop-blur-xl bg-[var(--cream)]/90 border-b border-[var(--ink)]/10" : ""}`}>
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-2.5 md:px-10 md:py-3">
        <Link to="/" className="flex items-center gap-3 md:gap-4">
          <img src="/logon.png" alt="Logo" className="h-12 md:h-16 w-auto object-contain transition-all duration-500" />
          <div className="flex items-baseline gap-2.5 md:gap-3 mt-0.5">
            <span className={`font-serif text-lg md:text-2xl tracking-tight transition-colors duration-500 ${textColor}`}>Manushyalaya</span>
            <span className={`text-[9px] md:text-[11px] tracking-[0.35em] uppercase font-medium opacity-80 transition-colors duration-500 ${textColor}`}>
              Architects
            </span>
          </div>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {["Home", "About Us", "Services", "Projects", "Contact"].map(l => {
            const isServices = l === "Services";
            const isProjects = l === "Projects";
            return (
              <li key={l}>
                {isServices ? (
                  <Link to="/services" className={`text-hairline opacity-70 transition-all duration-500 hover:opacity-100 ${textColor}`}>
                    {l}
                  </Link>
                ) : isProjects ? (
                  <Link to="/projects" className={`text-hairline opacity-70 transition-all duration-500 hover:opacity-100 ${textColor}`}>
                    {l}
                  </Link>
                ) : (
                  <a href={`/#${l.toLowerCase().replace(" ", "-")}`} className={`text-hairline opacity-70 transition-all duration-500 hover:opacity-100 ${textColor}`}>
                    {l}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <Magnetic className={`rounded-full border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-colors duration-500 ${borderColor} ${textColor}`}>
          Enquire
        </Magnetic>
      </nav>
    </header>
  );
}
