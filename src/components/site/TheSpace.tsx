"use client";

import { IMG } from "@/lib/images";
import { Reveal } from "./Reveal";
import { MagneticCTA } from "./Magnetic";

const STRIP = [
  { img: IMG.spaceStrip1, alt: "Café interior detail — warm wood and daylight" },
  { img: IMG.spaceStrip2, alt: "A quiet corner with seating and plants" },
  { img: IMG.spaceStrip3, alt: "Counter and seating, natural light" },
  { img: IMG.spaceStrip4, alt: "The espresso machine at work" },
  { img: IMG.spaceStrip5, alt: "Detail — hands, cup, table" },
];

export function TheSpace() {
  return (
    <section
      id="space"
      className="relative bg-espresso text-bone grain overflow-hidden"
    >
      {/* Top padding + section label */}
      <div className="pt-24 md:pt-36 pb-10 md:pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="eyebrow flex items-center gap-4 !text-latte/80">
              <span className="text-latte/60">— 04</span>
              <span className="w-10 h-px bg-latte/40" />
              <span>The Space</span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed image moment with overlaid headline */}
      <div className="relative mx-4 h-[70svh] min-h-[460px] overflow-hidden rounded-[1.25rem] sm:mx-8 md:mx-10 md:h-[88svh]">
        <div className="absolute inset-0">
          <img
            src={IMG.spaceFull}
            alt="The café — warm wood, low light, the kind of room you settle into"
            className="w-full h-full object-cover"
            loading="lazy"
            data-cursor="image"
          />
        </div>
        {/* Grade for headline legibility — only on the lower-left */}
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent md:bg-gradient-to-r md:from-espresso/85 md:via-espresso/30 md:to-transparent" />

        {/* Headline + supporting copy overlaid */}
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-12 pb-10 md:pb-16">
            <div className="max-w-2xl">
              <Reveal
                as="h2"
                className="font-serif font-semibold text-bone leading-[0.98] tracking-tight text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.2rem]"
              >
                Come for the coffee.{" "}
                <span className="italic font-light text-latte">
                  Stay for the atmosphere.
                </span>
              </Reveal>
              <Reveal
                as="p"
                delay={0.08}
                className="mt-6 text-bone/80 text-sm md:text-base leading-[1.7] font-light max-w-md"
              >
                The room is small on purpose. Warm wood, low light, plants in
                the corners, and a counter where you can watch your coffee
                being made. It fills up slowly and empties even slower.
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Automatically scrolling detail strip — candid moments from the space */}
      <div className="py-16 md:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-8 md:mb-10">
          <Reveal>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <p className="text-bone/65 text-sm md:text-base font-light max-w-xs leading-relaxed">
                Small moments from inside the room — daylight, hands, the
                counter, the corners.
              </p>
              <span className="text-[0.62rem] tracking-[0.2em] uppercase text-latte/60 flex-shrink-0">
                Little moments, on repeat
              </span>
            </div>
          </Reveal>
        </div>
        <div
          className="space-marquee relative"
          role="region"
          aria-label="Automatically scrolling café photo gallery"
          tabIndex={0}
        >
          <div
            className="space-marquee-track flex w-max"
          >
            {[false, true].map((duplicate) => (
              <div
                key={String(duplicate)}
                className="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4"
                aria-hidden={duplicate}
              >
                {STRIP.map((s, i) => (
                  <div
                    key={`${duplicate}-${i}`}
                    className="img-hover relative h-[200px] w-[280px] flex-shrink-0 bg-bark md:h-[260px] md:w-[360px]"
                  >
                    <img
                      src={s.img}
                      alt={duplicate ? "" : s.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      data-cursor="image"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA strip */}
      <div className="pb-24 md:pb-32">
        <Reveal
          delay={0.1}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pt-10 border-t hairline-light"
        >
          <p className="text-bone/80 text-base md:text-lg font-light max-w-md leading-relaxed">
            The room is best experienced in person. Come sit for an hour.
          </p>
          <MagneticCTA
            href="#visit"
            variant="solid"
            cursorLabel="GO"
            className="!bg-bone !text-espresso !border-bone hover:!bg-transparent hover:!text-bone"
          >
            Visit Heaven & Eve
          </MagneticCTA>
        </Reveal>
      </div>
    </section>
  );
}
