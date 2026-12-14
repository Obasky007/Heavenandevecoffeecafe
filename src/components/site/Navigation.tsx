"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { MagneticCTA } from "./Magnetic";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "/menu" },
  { label: "Our Space", href: "#space" },
  { label: "Visit", href: "#visit" },
];

export function Navigation({ revealed = true }: { revealed?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const previousStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    return () => {
      document.body.style.overflow = previousStyles.overflow;
      document.body.style.position = previousStyles.position;
      document.body.style.top = previousStyles.top;
      document.body.style.width = previousStyles.width;
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [open]);

  function closeMenu(event: MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    const href = event.currentTarget.getAttribute("href");
    if (!href?.startsWith("#")) return;

    event.preventDefault();
    window.setTimeout(() => {
      document.getElementById(href.slice(1))?.scrollIntoView({
        behavior: "smooth",
      });
    }, 0);
  }

  useEffect(() => {
    if (!open) return;

    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusableElements =
      menuRef.current?.querySelectorAll<HTMLElement>(focusableSelector);
    const firstElement = focusableElements?.[0];
    const lastElement = focusableElements?.[focusableElements.length - 1];

    firstElement?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !firstElement || !lastElement) return;
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!revealed}
        inert={!revealed}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-paper/92 backdrop-blur-md border-b hairline"
            : "bg-transparent border-b border-transparent"
        } ${revealed ? "" : "pointer-events-none"}`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? "h-16" : "h-20 md:h-24"
            }`}
          >
            {/* Logo */}
            <a
              href="#top"
              className={`inline-flex shrink-0 items-center gap-3 transition-colors ${
                scrolled ? "text-espresso" : "text-bone"
              }`}
              aria-label="Heaven & Eve — home"
            >
              <Image
                src="/heaven-eve-logo.png"
                alt=""
                width={64}
                height={64}
                className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                priority
              />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-base font-semibold tracking-[0.08em] sm:text-lg">
                  HEAVEN &amp; EVE
                </span>
                <span
                  className={`mt-1.5 text-[0.55rem] uppercase tracking-[0.24em] ${
                    scrolled ? "text-mocha" : "text-bone/75"
                  }`}
                >
                  Coffee Café
                </span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`link-underline text-[0.78rem] tracking-[0.18em] uppercase transition-colors ${
                    scrolled
                      ? "text-espresso/80 hover:text-espresso"
                      : "text-bone/85 hover:text-bone"
                  }`}
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <MagneticCTA href="#visit" variant="solid" cursorLabel="GO">
                Visit Us
              </MagneticCTA>
            </div>

            {/* Mobile trigger */}
            <button
              ref={menuButtonRef}
              className={`lg:hidden group relative p-2 -mr-2 transition-transform duration-300 hover:scale-105 ${
                scrolled ? "text-espresso" : "text-bone"
              }`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls={open ? "mobile-menu" : undefined}
            >
              <span className="absolute inset-0 rounded-full border border-clay/25 bg-clay/10 transition-transform duration-300 group-hover:scale-110" />
              <Menu
                className="relative w-5 h-5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="fixed inset-0 z-[60] h-dvh touch-pan-y overflow-y-auto overscroll-y-contain bg-paper grain [-webkit-overflow-scrolling:touch] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <div className="flex min-h-20 items-center justify-between px-5 pt-[env(safe-area-inset-top)]">
                <a
                  href="#top"
                  aria-label="Heaven & Eve — home"
                  className="flex items-center gap-3 text-espresso"
                  onClick={closeMenu}
                >
                  <Image
                    src="/heaven-eve-logo.png"
                    alt=""
                    width={64}
                    height={64}
                    className="h-12 w-12 object-contain"
                    priority
                  />
                  <span className="flex flex-col leading-none">
                    <span className="font-serif text-base font-semibold tracking-[0.08em]">
                      HEAVEN &amp; EVE
                    </span>
                    <span className="mt-1.5 text-[0.55rem] uppercase tracking-[0.24em] text-mocha">
                      Coffee Café
                    </span>
                  </span>
                </a>
                <button
                  onClick={() => {
                    setOpen(false);
                    menuButtonRef.current?.focus({ preventScroll: true });
                  }}
                  aria-label="Close menu"
                  className="group relative p-2 -mr-2 text-espresso transition-transform duration-300 hover:scale-105"
                >
                  <span className="absolute inset-0 rounded-full border border-clay/25 bg-clay/10 transition-transform duration-300 group-hover:scale-110" />
                  <X
                    className="relative w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <nav className="flex flex-col px-5 pt-5 sm:pt-10">
                {LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={closeMenu}
                    className="font-serif text-3xl py-3 border-b hairline sm:text-5xl sm:py-5"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + i * 0.08,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="text-mocha text-xs align-top mr-3 font-sans tracking-widest">
                      0{i + 1}
                    </span>
                    {l.label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mt-auto px-5 pt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href="#visit"
                  onClick={closeMenu}
                  className="btn-editorial w-full justify-center"
                  data-cursor="cta"
                  data-cursor-label="GO"
                >
                  Visit Heaven & Eve
                </a>
                <p className="mt-6 text-xs tracking-widest uppercase text-mocha">
                  Ketu · Alapere · Lagos
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
