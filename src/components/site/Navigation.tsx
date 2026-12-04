"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { MagneticCTA } from "./Magnetic";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "#menu" },
  { label: "Our Space", href: "#space" },
  { label: "Visit", href: "#visit" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-bone/92 backdrop-blur-md border-b hairline"
            : "bg-transparent border-b border-transparent"
        }`}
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
              className="inline-flex shrink-0 items-center"
              aria-label="Heaven & Eve — home"
            >
              <Image
                src="/heaven-eve-logo.png"
                alt="Heaven & Eve Coffee Café logo"
                width={64}
                height={64}
                className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                priority
              />
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="link-underline text-[0.78rem] tracking-[0.18em] uppercase text-espresso/80 hover:text-espresso transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <MagneticCTA href="#visit" variant="solid" cursorLabel="GO">
                Visit Us
              </MagneticCTA>
            </div>

            {/* Mobile trigger */}
            <button
              className="md:hidden group relative p-2 -mr-2 text-espresso transition-transform duration-300 hover:scale-105"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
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
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-bone grain md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between h-20 px-5">
              <a href="#top" aria-label="Heaven & Eve — home">
                <Image
                  src="/heaven-eve-logo.png"
                  alt="Heaven & Eve Coffee Café logo"
                  width={64}
                  height={64}
                  className="h-12 w-12 object-contain"
                  priority
                />
              </a>
              <button
                onClick={() => setOpen(false)}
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

            <nav className="flex flex-col px-5 pt-10">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-4xl sm:text-5xl py-5 border-b hairline"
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
              className="px-5 pt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href="#visit"
                onClick={() => setOpen(false)}
                className="btn-editorial w-full justify-center"
                data-cursor="cta"
              >
                Visit Heaven & Eve
              </a>
              <p className="mt-8 text-xs tracking-widest uppercase text-mocha">
                Ketu · Alapere · Lagos
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
