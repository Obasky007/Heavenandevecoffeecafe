"use client";

import { IMG } from "@/lib/images";
import { Reveal } from "./Reveal";

type Sig = {
  num: string;
  label: string;
  title: string;
  copy: string;
  img: string;
  alt: string;
  variant: "tall-left" | "wide-right" | "tall-right" | "wide-left";
};

const SIGNATURES: Sig[] = [
  {
    num: "01",
    label: "Coffee",
    title: "Pulled by hand, every cup.",
    copy: "Single house roast — full-bodied, low bitterness, dialed in fresh every morning. Espresso, cappuccino, long black, and a slow brew if you've got the time.",
    img: IMG.sigCoffee,
    alt: "Barista pulling a fresh espresso shot at the counter",
    variant: "tall-left",
  },
  {
    num: "02",
    label: "Breakfast",
    title: "Plates that earn the morning.",
    copy: "A short breakfast menu that changes with what's good on the day — eggs, toast, fruit, something sweet. Nothing fussy. Everything warm.",
    img: IMG.sigBreakfast,
    alt: "Breakfast spread on the table — flat lay, natural light",
    variant: "wide-right",
  },
  {
    num: "03",
    label: "Pastries",
    title: "Baked in-house, served warm.",
    copy: "Croissants, tea cake, and a rotating selection of small bakes — laminated properly, proofed overnight, pulled from the oven through the morning.",
    img: IMG.sigPastries,
    alt: "Torn croissant, flaky layers, close up",
    variant: "tall-right",
  },
  {
    num: "04",
    label: "Drinks",
    title: "Cold, pressed, poured fresh.",
    copy: "Freshly pressed juices, iced coffees, and a small list of non-alcoholic drinks built for Lagos afternoons — bright, cold, and not too sweet.",
    img: IMG.sigDrinks,
    alt: "Iced latte in a tall glass, daylight",
    variant: "wide-left",
  },
];

// Fixed class strings so Tailwind's JIT detects them.
const IMG_CLASSES: Record<Sig["variant"], string> = {
  "tall-left":
    "md:col-span-5 md:col-start-1 md:order-1 aspect-[4/5]",
  "wide-right":
    "md:col-span-7 md:col-start-6 md:order-2 aspect-[16/11]",
  "tall-right":
    "md:col-span-5 md:col-start-8 md:order-2 aspect-[4/5]",
  "wide-left":
    "md:col-span-7 md:col-start-1 md:order-1 aspect-[16/11]",
};

const TXT_CLASSES: Record<Sig["variant"], string> = {
  "tall-left":
    "md:col-span-6 md:col-start-7 md:order-2",
  "wide-right":
    "md:col-span-4 md:col-start-1 md:order-1",
  "tall-right":
    "md:col-span-6 md:col-start-1 md:order-1",
  "wide-left":
    "md:col-span-4 md:col-start-9 md:order-2",
};

export function Signature() {
  return (
    <section
      id="experience"
      className="relative bg-espresso text-bone grain py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 mb-16 md:mb-24">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="eyebrow flex items-center gap-4 mb-6 !text-latte/80">
              <span className="text-latte/60">— 02</span>
              <span className="w-10 h-px bg-latte/40" />
              <span>Signature Experience</span>
            </div>
            <h2 className="font-serif font-semibold text-bone leading-[1.02] tracking-tight text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.2rem] max-w-[14ch]">
              Four things we{" "}
              <span className="italic font-light text-clay">
                do properly.
              </span>
            </h2>
          </Reveal>
          <Reveal
            delay={0.15}
            className="col-span-12 md:col-span-4 self-end"
          >
            <p className="text-bone/70 text-sm md:text-base leading-[1.7] font-light">
              We&rsquo;re a small café, so we&rsquo;d rather do a few things
              well than offer everything. Here&rsquo;s what&rsquo;s on the
              counter most days.
            </p>
          </Reveal>
        </div>

        {/* Editorial compositions */}
        <div className="flex flex-col gap-20 md:gap-32">
          {SIGNATURES.map((s, i) => (
            <SignatureRow key={s.num} sig={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SignatureRow({ sig, index }: { sig: Sig; index: number }) {
  return (
    <div className="grid grid-cols-12 gap-y-6 md:gap-x-10 items-center relative">
      {/* Image */}
      <Reveal
        className={`col-span-12 ${IMG_CLASSES[sig.variant]} img-hover relative bg-bark`}
        delay={index * 0.05}
      >
        <img
          src={sig.img}
          alt={sig.alt}
          className="w-full h-full object-cover"
          data-cursor="image"
        />
        {/* Number badge — large, contemporary */}
        <span className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-espresso/65 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.25em] text-bone backdrop-blur-sm">
          <span className="font-serif text-clay text-base leading-none">
            {sig.num}
          </span>
          <span className="opacity-70">/ {sig.label}</span>
        </span>
      </Reveal>

      {/* Text */}
      <div className={`col-span-12 ${TXT_CLASSES[sig.variant]}`}>
        <Reveal delay={index * 0.05 + 0.08}>
          <p className="text-[0.7rem] tracking-[0.28em] uppercase text-clay mb-4">
            {sig.label}
          </p>
          <h3 className="font-serif font-medium text-bone text-2xl sm:text-3xl md:text-4xl lg:text-[2.7rem] leading-[1.05] tracking-tight mb-6">
            {sig.title}
          </h3>
          <p className="text-bone/70 text-sm md:text-base leading-[1.7] font-light max-w-md">
            {sig.copy}
          </p>
          <a
            href="#menu"
            className="link-underline inline-block mt-8 text-[0.72rem] tracking-[0.2em] uppercase text-bone"
          >
            See on the menu
          </a>
        </Reveal>
      </div>
    </div>
  );
}
