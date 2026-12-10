"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { IMG } from "@/lib/images";
import { MENU_CATEGORIES } from "@/lib/menu";
import { Reveal, Stagger, StaggerItem } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FullMenu() {
  const prefersReducedMotion = useReducedMotion();
  const [preview, setPreview] = useState<{
    category: string;
    image: string;
    name: string;
  } | null>(null);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: EASE }}
      className="menu-ambient min-h-screen overflow-x-clip bg-paper text-espresso grain"
    >
      <nav
        aria-label="Full menu navigation"
        className="sticky top-0 z-30 border-b hairline bg-paper/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-3 px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:text-clay focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay sm:text-xs"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <span className="h-6 w-px shrink-0 bg-espresso/15" aria-hidden="true" />
          <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            {MENU_CATEGORIES.map((category, index) => (
              <a
                key={category.name}
                href={`#menu-category-${index}`}
                className="shrink-0 rounded-full px-3 py-2 text-[0.6rem] uppercase tracking-[0.12em] text-espresso/70 transition-colors hover:bg-clay/10 hover:text-espresso focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-clay sm:text-[0.65rem]"
              >
                {category.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-16 sm:px-8 sm:pt-24 md:pb-28 lg:px-12 lg:pt-32">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-8">
            <p className="eyebrow mb-6 flex items-center gap-4">
              <span className="text-mocha">— The counter</span>
              <span className="h-px w-10 bg-mocha/40" />
              <span>Made for good moments</span>
            </p>
            <h1 className="max-w-[12ch] font-serif text-[clamp(3.2rem,10vw,8rem)] font-medium leading-[0.88] tracking-tight text-espresso">
              The full{" "}
              <span className="font-light italic text-clay">menu.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-4 md:pb-2">
            <p className="max-w-sm text-base font-light leading-[1.8] text-espresso/70 md:text-lg">
              From a carefully made coffee to a plate worth staying for. Find
              your favourite, then make a little time to enjoy it.
            </p>
          </Reveal>
        </div>

        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 28, clipPath: "inset(12% 0 0 0)" }
          }
          animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
          transition={{
            duration: prefersReducedMotion ? 0 : 1.2,
            delay: prefersReducedMotion ? 0 : 0.2,
            ease: EASE,
          }}
          className="relative mt-14 h-[42svh] min-h-[280px] max-h-[560px] overflow-hidden rounded-[1.25rem] bg-bark sm:mt-20 md:h-[54svh]"
          data-cursor="image"
        >
          <motion.img
            src={IMG.hero}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/65 via-espresso/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 md:bottom-14 md:left-14">
            <p className="text-[0.6rem] uppercase tracking-[0.25em] text-bone/75 sm:text-xs">
              Coffee · Food · Good moments
            </p>
            <p className="mt-3 max-w-lg font-serif text-2xl leading-tight text-bone sm:text-4xl md:text-5xl">
              Come for the coffee. Stay for a little longer.
            </p>
          </div>
        </motion.div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {MENU_CATEGORIES.map((category, index) => {
          const activePreview =
            preview?.category === category.name ? preview : null;

          return (
            <motion.section
              key={category.name}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.7,
                ease: EASE,
              }}
              className="scroll-mt-20 border-t hairline py-16 sm:py-20 md:py-28"
              aria-labelledby={`menu-category-${index}`}
            >
            <div className="grid grid-cols-1 items-center gap-9 md:gap-12 lg:grid-cols-12 lg:gap-16">
              <motion.figure
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.94,
                        clipPath: "inset(8% 8% 0 0)",
                      }
                }
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.15,
                  ease: EASE,
                }}
                className={`group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-paper md:aspect-[5/4] lg:col-span-5 lg:aspect-[4/5] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
                data-cursor="image"
              >
                <motion.img
                  key={activePreview?.image ?? category.image}
                  src={activePreview?.image ?? category.image}
                  alt={category.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EASE }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent" />
                <figcaption className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                  <span className="block text-[0.62rem] uppercase tracking-[0.22em] text-bone/75">
                    0{index + 1} <span className="mx-2 text-bone/50">/</span>{" "}
                    {category.eyebrow}
                  </span>
                  <motion.span
                    key={activePreview?.name ?? category.name}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 block max-w-[18ch] font-serif text-xl leading-tight text-bone sm:text-2xl"
                  >
                    {activePreview?.name ?? category.name}
                  </motion.span>
                </figcaption>
              </motion.figure>

              <div
                className={`lg:col-span-7 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <Reveal>
                  <p className="eyebrow mb-4">{category.eyebrow}</p>
                  <h2
                    id={`menu-category-${index}`}
                    className="font-serif text-3xl font-medium leading-[1.02] tracking-tight text-espresso sm:text-4xl md:text-5xl"
                  >
                    {category.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm font-light leading-[1.7] text-espresso/65 sm:text-base">
                    {category.description}
                  </p>
                </Reveal>

                <Stagger className="mt-8 overflow-hidden rounded-[1.25rem] border hairline bg-bone/55 px-3 py-1 sm:mt-10 sm:px-5">
                  {category.items.map((item) => (
                    <StaggerItem key={item.name}>
                      <button
                        type="button"
                        aria-label={`Preview ${item.name}`}
                        aria-pressed={
                          preview?.category === category.name &&
                          preview.name === item.name
                        }
                        onMouseEnter={() => {
                          setPreview({
                            category: category.name,
                            image: item.image ?? category.image,
                            name: item.name,
                          });
                        }}
                        onClick={() => {
                          setPreview({
                            category: category.name,
                            image: item.image ?? category.image,
                            name: item.name,
                          });
                        }}
                        onMouseLeave={() => {
                          setPreview((active) =>
                            active?.category === category.name ? null : active,
                          );
                        }}
                        onFocus={() => {
                          setPreview({
                            category: category.name,
                            image: item.image ?? category.image,
                            name: item.name,
                          });
                        }}
                        onBlur={() => {
                          setPreview((active) =>
                            active?.category === category.name ? null : active,
                          );
                        }}
                        data-cursor="image"
                        className="group/menu-item relative flex w-full items-baseline gap-3 border-b hairline bg-transparent px-2 py-4 text-left transition-all duration-300 last:border-b-0 hover:-translate-y-0.5 hover:bg-bone/85 hover:px-4 hover:shadow-[0_10px_24px_-20px_rgba(26,18,12,0.55)] focus-visible:bg-bone/85 focus-visible:px-4 sm:py-[1.15rem]"
                      >
                        <span className="relative text-sm font-light leading-relaxed text-espresso transition-colors duration-300 group-hover/menu-item:text-clay sm:text-base">
                          <span className="absolute -left-2 top-1/2 h-px w-0 -translate-y-1/2 bg-clay transition-all duration-300 group-hover/menu-item:-left-3 group-hover/menu-item:w-2" />
                          {item.name}
                        </span>
                        <span className="min-w-3 flex-1 border-b border-dotted border-espresso/20" />
                        {item.price && (
                          <span className="shrink-0 rounded-full border border-transparent px-1.5 font-serif text-sm tabular-nums text-coffee transition-all duration-300 group-hover/menu-item:border-clay/20 group-hover/menu-item:bg-clay/10 group-hover/menu-item:px-3 group-hover/menu-item:text-clay sm:text-base">
                            {item.price}
                          </span>
                        )}
                      </button>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
            </motion.section>
          );
        })}
      </div>

      <footer className="border-t hairline bg-paper/50 py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 text-xs tracking-[0.12em] text-mocha sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <span className="font-serif text-sm tracking-[0.08em]">
            HEAVEN &amp; EVE COFFEE CAFÉ
          </span>
          <span>Ketu · Alapere · Lagos</span>
        </div>
      </footer>
    </motion.main>
  );
}
