"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useState } from "react";
import { Coffee, Sparkles } from "lucide-react";
import { IMG } from "@/lib/images";
import { MagneticCTA } from "./Magnetic";
import { Reveal } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const INTRO_SEEN_KEY = "heaven-eve-home-intro-seen";

export function Hero({ onReveal }: { onReveal?: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const isRevealed = revealed || prefersReducedMotion;

  useEffect(() => {
    if (isRevealed) onReveal?.();
  }, [isRevealed, onReveal]);

  useEffect(() => {
    if (prefersReducedMotion) {
      sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    }
  }, [prefersReducedMotion]);

  useLayoutEffect(() => {
    if (sessionStorage.getItem(INTRO_SEEN_KEY) !== "true") return;

    const frame = window.requestAnimationFrame(() => setRevealed(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;

    if (!isRevealed) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
    };
  }, [isRevealed]);

  function revealHero() {
    sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    setRevealed(true);
  }

  return (
    <section
      id="top"
      className={`relative isolate bg-paper ${isRevealed ? "" : "z-40"}`}
    >
      {/* Reserved hero position. The fixed intro video animates into this space. */}
      <div className="sticky top-0 z-0 h-[72svh] min-h-[360px] max-h-[780px] overflow-hidden bg-bark md:h-[78svh]">
        <motion.div
          className={
            isRevealed
              ? "absolute inset-x-0 top-0 z-10 h-[72svh] min-h-[360px] max-h-[780px] overflow-hidden bg-bark md:h-[78svh]"
              : "fixed inset-x-0 top-0 z-40 h-[100svh] min-h-[360px] overflow-hidden bg-bark"
          }
          initial={
            prefersReducedMotion
              ? false
              : { height: "100svh", opacity: 0, clipPath: "inset(0 0 100% 0)" }
          }
          animate={
            isRevealed
              ? { height: "72svh", opacity: 1, clipPath: "inset(0 0 0% 0)" }
              : { height: "100svh", opacity: 1, clipPath: "inset(0 0 0% 0)" }
          }
          transition={{
            height: { duration: prefersReducedMotion ? 0 : 1.35, ease: EASE },
            opacity: { duration: prefersReducedMotion ? 0 : 0.55, ease: EASE },
            clipPath: { duration: prefersReducedMotion ? 0 : 1.15, ease: EASE },
          }}
        >
          <video
            src="/hero-coffee.mp4"
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              if (video.duration > 0) {
                window.setTimeout(revealHero, Math.min(video.duration * 500, 8000));
              }
            }}
            onTimeUpdate={(event) => {
              const video = event.currentTarget;
              if (video.duration > 0 && video.currentTime >= video.duration / 2) {
                revealHero();
              }
            }}
            onError={revealHero}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/10 to-espresso/70" />

          <motion.div
            className="absolute inset-x-0 bottom-0 z-10 px-4 pb-8 text-center sm:px-8 md:pb-12 lg:px-12"
            initial={false}
            animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EASE }}
          >
            <motion.h1 className="mx-auto max-w-[18ch] text-balance font-serif text-bone leading-none tracking-tight text-[clamp(2rem,7.2vw,5rem)]">
              <motion.span
                className="inline-block font-semibold"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.75,
                  ease: EASE,
                  delay: prefersReducedMotion ? 0 : 0.55,
                }}
              >
                Coffee, food{" "}
              </motion.span>
              <motion.span
                className="inline-block font-light italic text-latte"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.75,
                  ease: EASE,
                  delay: prefersReducedMotion ? 0 : 0.72,
                }}
              >
                &amp; a little{" "}
              </motion.span>
              <motion.span
                className="inline-block font-semibold"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.75,
                  ease: EASE,
                  delay: prefersReducedMotion ? 0 : 0.89,
                }}
              >
                escape.
              </motion.span>
            </motion.h1>
          </motion.div>
        </motion.div>

        {/* Static place-holder beneath the animated intro. */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "linear-gradient(135deg, #2b1b13, #7a5a43)" }}
        />
      </div>

      <motion.div
        className="relative z-10 bg-paper grain py-16 sm:py-20 md:py-28 overflow-hidden"
        inert={!isRevealed}
        initial={false}
        animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: EASE }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-12 gap-y-12 md:gap-x-8 items-center">
            <Reveal className="hidden md:block md:col-span-3 lg:col-span-3">
              <Polaroid
                src={IMG.sigCoffee}
                alt="Barista pulling a fresh espresso shot at the counter"
                caption="the pour"
                className="polaroid-float-left"
              />
            </Reveal>

            <Reveal
              className="col-span-12 md:col-span-6 lg:col-span-6 text-center flex flex-col items-center"
              delay={0.08}
            >
              <span className="group relative inline-flex items-center justify-center w-12 h-12 mb-7 rounded-full border hairline text-coffee transition-transform duration-300 hover:scale-105">
                <Coffee
                  className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <Sparkles
                  className="absolute -top-1 -right-1 w-4 h-4 text-clay transition-transform duration-300 group-hover:scale-125"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>

              <p className="text-espresso max-w-md text-base md:text-lg leading-[1.7] font-light">
                A small café tucked into Ketu — built for slow mornings,
                quiet work, and conversations that run long past the last
                cup.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-9">
                <MagneticCTA href="/menu" variant="solid" cursorLabel="MENU">
                  Explore Menu
                </MagneticCTA>
                <MagneticCTA href="#visit" variant="outline" cursorLabel="GO">
                  Visit Heaven &amp; Eve
                </MagneticCTA>
              </div>
            </Reveal>

            <Reveal
              className="hidden md:block md:col-span-3 lg:col-span-3"
              delay={0.16}
            >
              <Polaroid
                src={IMG.menuLatte}
                alt="Latte with latte art in a ceramic cup"
                caption="the cup"
                className="polaroid-float-right"
              />
            </Reveal>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Polaroid-style accent — a small framed photo with a caption,
   styled like a stuck-on print from the reference composition. ── */
function Polaroid({
  src,
  alt,
  caption,
  className,
}: {
  src: string;
  alt: string;
  caption: string;
  className: string;
}) {
  return (
    <figure
      className={`img-hover relative bg-ivory p-3 pb-12 shadow-[0_18px_40px_-18px_rgba(26,18,12,0.45)] ${className}`}
      data-cursor="image"
    >
      <div className="aspect-[3/4] overflow-hidden bg-paper">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <figcaption className="absolute bottom-3 left-3 right-3 text-center font-serif italic text-coffee text-sm">
        {caption}
      </figcaption>
    </figure>
  );
}
