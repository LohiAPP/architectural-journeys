import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Magnetic } from "@/components/Magnetic";

export function Nav({ forceSolid = false }: { forceSolid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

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

  const links = [
    { label: "Home", to: "/", isRoute: true },
    { label: "About Us", to: "/#about-us", isRoute: false },
    { label: "Services", to: "/services", isRoute: true },
    { label: "Projects", to: "/projects", isRoute: true },
    { label: "Contact", to: "/#contact", isRoute: false },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 animate-nav-drop transition-all duration-500 ${
        s
          ? "backdrop-blur-xl bg-[var(--cream)]/92 border-b border-[var(--ink)]/10 shadow-sm"
          : ""
      }`}
    >
      <nav
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10 transition-all duration-500 ${
          s ? "py-2 md:py-2.5" : "py-2.5 md:py-3"
        }`}
      >
        <Link to="/" className="group flex items-center gap-3 md:gap-4">
          <img
            src="/logon.png"
            alt="Logo"
            className={`w-auto object-contain transition-all duration-500 group-hover:scale-105 ${
              s ? "h-10 md:h-12" : "h-12 md:h-16"
            }`}
          />
          <div className="flex items-baseline gap-2.5 md:gap-3 mt-0.5">
            <span
              className={`font-serif text-lg md:text-2xl tracking-tight transition-colors duration-500 group-hover:text-[var(--clay)] ${textColor}`}
            >
              Manushyalaya
            </span>
            <span
              className={`text-[9px] md:text-[11px] tracking-[0.35em] uppercase font-medium opacity-80 transition-colors duration-500 ${textColor}`}
            >
              Architects
            </span>
          </div>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((item, idx) => {
            const isActive = item.isRoute && pathname === item.to;
            const linkClass = `relative inline-block text-hairline transition-all duration-300 hover:opacity-100 after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-[1.5px] after:w-full after:origin-left after:bg-[var(--clay)] after:transition-transform after:duration-300 hover:after:scale-x-100 ${
              isActive ? "opacity-100 after:scale-x-100" : "opacity-75 after:scale-x-0"
            } ${textColor}`;

            return (
              <li
                key={item.label}
                className="animate-nav-drop"
                style={{ animationDelay: `${0.08 + idx * 0.06}s` }}
              >
                {item.isRoute ? (
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                ) : (
                  <a href={item.to} className={linkClass}>
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <a href="/#contact">
          <Magnetic
            className={`rounded-full border px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] transition-all duration-300 hover:bg-[var(--clay)] hover:border-[var(--clay)] hover:text-white cursor-pointer ${borderColor} ${textColor}`}
          >
            Enquire
          </Magnetic>
        </a>
      </nav>
    </header>
  );
}
