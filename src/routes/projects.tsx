import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect, useRef } from 'react';
import { Nav } from '../components/Nav';
import { Footer } from '../components/Footer';
import { CustomCursor } from '../components/CustomCursor';
import { Hero } from '../components/Hero';

export const Route = createFileRoute('/projects')({
  component: ProjectsPage,
});

interface ProjectImage {
  src: string;
  alt: string;
}

interface ProjectItem {
  id: string;
  name: string;
  location: string;
  cover: ProjectImage;
  images: ProjectImage[];
}

const projectsList: ProjectItem[] = [
  {
    id: 'mr-aditya',
    name: 'Mr. Aditya',
    location: 'Hyderabad, India',
    cover: {
      src: '/projects/Mr. Aditya/2 (3).jpeg',
      alt: 'Mr. Aditya — living room and architectural screen partition',
    },
    images: [
      {
        src: '/projects/Mr. Aditya/2 (3).jpeg',
        alt: 'Mr. Aditya — living room and architectural screen partition',
      },
      {
        src: '/projects/Mr. Aditya/2 (2).jpeg',
        alt: 'Mr. Aditya — bedroom suite with integrated daybed nook',
      },
      {
        src: '/projects/Mr. Aditya/2 (1).jpeg',
        alt: 'Mr. Aditya — foyer console and natural teak entryway',
      },
      {
        src: '/projects/Mr. Aditya/2 (4).jpeg',
        alt: 'Mr. Aditya — vanity and floating study workstation',
      },
    ],
  },
  {
    id: 'mr-mansa',
    name: 'Mr. Mansa',
    location: 'Hyderabad, India',
    cover: {
      src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.09.30 PM.jpeg',
      alt: 'Mr. Mansa — formal living lounge and solid teakwood diwan',
    },
    images: [
      {
        src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.09.30 PM.jpeg',
        alt: 'Mr. Mansa — formal living lounge and solid teakwood diwan',
      },
      {
        src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.08.49 PM.jpeg',
        alt: 'Mr. Mansa — mandir sanctuary with backlit fluted marble',
      },
      {
        src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.10.08 PM.jpeg',
        alt: 'Mr. Mansa — transitional threshold with timber and mirror ceiling',
      },
      {
        src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.09.15 PM.jpeg',
        alt: 'Mr. Mansa — twin suite with arched wainscoting',
      },
      {
        src: '/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.10.50 PM.jpeg',
        alt: 'Mr. Mansa — modular kitchen in powder blue and black granite',
      },
    ],
  },
  {
    id: 'my-home-tridaas',
    name: 'My Home Tridaas',
    location: 'Hyderabad, India',
    cover: {
      src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.14.23 PM.jpeg',
      alt: 'My Home Tridaas — dining hall and colonnade of triple Roman arches',
    },
    images: [
      {
        src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.14.23 PM.jpeg',
        alt: 'My Home Tridaas — dining hall and colonnade of triple Roman arches',
      },
      {
        src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.14.44 PM.jpeg',
        alt: 'My Home Tridaas — stepped marble mandir sanctum',
      },
      {
        src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.14.54 PM.jpeg',
        alt: 'My Home Tridaas — entry foyer and meditative Buddha console',
      },
      {
        src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.12.45 PM.jpeg',
        alt: 'My Home Tridaas — master suite with vertical fluted teak cladding',
      },
      {
        src: '/projects/my home tridaas/WhatsApp Image 2026-10-10 at 3.15.14 PM.jpeg',
        alt: 'My Home Tridaas — bedroom with undulating wave headboard',
      },
    ],
  },
];

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return p;
}

function ProjectsPage() {
  const p = useScrollProgress();
  const [viewer, setViewer] = useState<{ project: ProjectItem; index: number } | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!viewer) {
      document.body.style.overflow = 'unset';
      return;
    }
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewer(null);
      } else if (e.key === 'ArrowRight') {
        setViewer((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.project.images.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setViewer((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.project.images.length) % prev.project.images.length,
              }
            : null
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKey);
    };
  }, [viewer]);

  const goPrev = () => {
    setViewer((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.project.images.length) % prev.project.images.length,
          }
        : null
    );
  };

  const goNext = () => {
    setViewer((prev) =>
      prev ? { ...prev, index: (prev.index + 1) % prev.project.images.length } : null
    );
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <main className="relative bg-[var(--cream)] text-[var(--ink)] min-h-screen">
      <CustomCursor />
      <div
        className="fixed left-0 top-0 z-[60] h-[2px] bg-[var(--clay)]"
        style={{ width: `${p * 100}%` }}
      />
      <Nav />

      {/* Hero Section */}
      <Hero
        image="/projects/Mr.Mansa/WhatsApp Image 2026-10-10 at 3.09.30 PM.jpeg"
        eyebrow="INTERIOR STUDIO"
        titleLine1={
          <>
            Projects <span className="text-[var(--clay)] italic">& Portfolios.</span>
          </>
        }
        titleLine2={null}
        titleClassName="text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05]"
        centered={false}
        description="A quiet modernism rooted in place, craftsmanship, and material honesty across our commissions."
        buttonText=""
      />

      {/* Unified Multi-Column Editorial Project Grid */}
      <section className="bg-[var(--cream)] px-6 py-24 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-14 md:mb-20 border-b border-[var(--ink)]/15 pb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-hairline text-[var(--ink-soft)]">Portfolio Archive</p>
              <h2 className="font-display text-3xl md:text-5xl mt-3">Selected Works</h2>
            </div>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--ink-soft)]">
              0{projectsList.length} Commissions
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:gap-x-10 md:gap-y-20">
            {projectsList.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setViewer({ project, index: 0 })}
                className="group block w-full text-left cursor-pointer focus:outline-none"
                aria-label={`Open ${project.name} gallery`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--sand)]">
                  <img
                    src={project.cover.src}
                    alt={project.cover.alt}
                    loading="lazy"
                    sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-500 opacity-100 md:opacity-0 md:group-hover:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-6 transition-all duration-500 opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                    <h3 className="font-display text-2xl md:text-3xl text-[var(--cream)]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[var(--cream)]/80">
                      {project.location}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Project Gallery / Lightbox (No Blur) */}
      {viewer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${viewer.project.name} gallery`}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0e0e0e] text-[var(--cream)] p-4 sm:p-8"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-[0.24em] text-[var(--cream)]/70">
              {viewer.project.name} — {viewer.project.location}
            </div>
            <button
              type="button"
              onClick={() => setViewer(null)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--cream)]/25 text-xl text-[var(--cream)] hover:border-[var(--cream)] hover:bg-[var(--cream)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              aria-label="Close gallery"
            >
              ×
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative my-auto flex flex-1 items-center justify-center overflow-hidden py-4"
            onClick={() => setViewer(null)}
          >
            <img
              key={viewer.project.images[viewer.index].src}
              src={viewer.project.images[viewer.index].src}
              alt={viewer.project.images[viewer.index].alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[75vh] w-auto max-w-[78vw] sm:max-w-[68vw] object-contain transition-opacity duration-300 animate-in fade-in"
            />

            {/* Next Image Peek on the Right */}
            {viewer.project.images.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="group absolute right-0 top-1/2 -translate-y-1/2 h-[46vh] sm:h-[58vh] w-10 sm:w-20 md:w-28 lg:w-36 overflow-hidden opacity-45 hover:opacity-85 transition-all duration-300 cursor-pointer"
                aria-label="Preview and open next photograph"
                title="Next photograph"
              >
                <img
                  src={viewer.project.images[(viewer.index + 1) % viewer.project.images.length].src}
                  alt={viewer.project.images[(viewer.index + 1) % viewer.project.images.length].alt}
                  className="h-full w-full object-cover object-left transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            )}

            {viewer.project.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="hidden sm:flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-[var(--cream)]/25 bg-[#0e0e0e]/80 text-xl text-[var(--cream)] hover:border-[var(--cream)] hover:bg-[var(--cream)] hover:text-[var(--ink)] transition-colors cursor-pointer z-10"
                  aria-label="Previous photograph"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="hidden sm:flex absolute right-12 sm:right-24 md:right-32 lg:right-40 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-[var(--cream)]/25 bg-[#0e0e0e]/80 text-xl text-[var(--cream)] hover:border-[var(--cream)] hover:bg-[var(--cream)] hover:text-[var(--ink)] transition-colors cursor-pointer z-10"
                  aria-label="Next photograph"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Bottom Bar: Project Name, Location & Counter */}
          <div className="flex items-baseline justify-between gap-4 border-t border-[var(--cream)]/15 pt-4 pr-16">
            <div>
              <p className="font-display text-xl md:text-2xl text-[var(--cream)]">
                {viewer.project.name}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--cream)]/65 mt-0.5">
                {viewer.project.location}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {viewer.project.images.length > 1 && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--cream)]/25 text-base text-[var(--cream)]"
                    aria-label="Previous photograph"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--cream)]/25 text-base text-[var(--cream)]"
                    aria-label="Next photograph"
                  >
                    ›
                  </button>
                </div>
              )}
              <span className="text-xs uppercase tracking-[0.24em] text-[var(--cream)]/75">
                {viewer.index + 1} / {viewer.project.images.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
