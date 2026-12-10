"use client";

import {
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  ArrowUpRight,
  Phone,
  Mail,
} from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { MagneticCTA } from "./Magnetic";
import { XBrandIcon } from "./XBrandIcon";

export function Visit() {
  const fullAddress = `${site.location.line1}, ${site.location.line2}, ${site.location.district}, ${site.location.city} ${site.location.postalCode}, ${site.location.country}`;
  const mapQuery = encodeURIComponent(`${site.fullLegalName}, ${fullAddress}`);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section
      id="visit"
      className="relative bg-espresso text-bone grain py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 mb-16 md:mb-24">
          <Reveal className="col-span-12 md:col-span-8">
            <div className="eyebrow flex items-center gap-4 mb-6 !text-latte/80">
              <span className="text-latte/60">— 06</span>
              <span className="w-10 h-px bg-latte/40" />
              <span>Visit</span>
            </div>
            <h2 className="font-serif font-semibold text-bone leading-[1.02] tracking-tight text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.4rem] xl:text-[5rem] max-w-[16ch]">
              Find us in{" "}
              <span className="italic font-light text-clay">Ketu</span>,
              Alapere.
            </h2>
          </Reveal>
          <Reveal
            delay={0.15}
            className="col-span-12 md:col-span-4 self-end"
          >
            <p className="text-bone/70 text-sm md:text-base leading-[1.7] font-light">
              We&rsquo;re tucked off Demurin Street — small signage, warm
              windows. If you can&rsquo;t spot us right away, look for the
              espresso machine glow.
            </p>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal
          delay={0.1}
          className="mb-12 overflow-hidden rounded-[1.25rem] border hairline-light bg-bark/40 md:mb-16"
        >
          <iframe
            src={mapEmbedUrl}
            title="Google Maps showing Heaven & Eve Coffee Café in Lagos"
            className="h-72 w-full border-0 md:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>

        {/* Location and hours */}
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-8">
          {/* Location card */}
          <Reveal className="col-span-12 md:col-span-6">
            <div className="border-t hairline-light pt-6">
              <div className="group flex items-start gap-4 mb-6">
                <MapPin
                  className="w-8 h-8 rounded-full border border-clay/30 bg-clay/10 p-1.5 text-clay mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.65rem] tracking-[0.28em] uppercase text-latte/70 mb-3">
                    Location
                  </p>
                  <address className="font-serif text-bone text-xl md:text-2xl not-italic leading-snug">
                    {site.location.line1}
                    <br />
                    {site.location.line2}
                    <br />
                    {site.location.district}
                    <br />
                    {site.location.city}, {site.location.postalCode}
                    <br />
                    {site.location.country}
                  </address>
                </div>
              </div>
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noreferrer noopener"
                className="group link-underline inline-flex items-center gap-2 text-[0.72rem] tracking-[0.2em] uppercase text-bone mt-2"
              >
                Open in Google Maps
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Hours card */}
          <Reveal
            delay={0.1}
            className="col-span-12 md:col-span-6"
          >
            <div className="border-t hairline-light pt-6">
              <div className="group flex items-start gap-4 mb-6">
                <Clock
                  className="w-8 h-8 rounded-full border border-latte/30 bg-latte/10 p-1.5 text-latte mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-[0.65rem] tracking-[0.28em] uppercase text-latte/70 mb-4">
                    Opening Hours
                  </p>
                  <ul className="space-y-2.5">
                    {site.hours.map((h) => {
                      const hoursText = "note" in h ? h.note : h.time;
                      const isClosed = hoursText === "Closed";

                      return (
                        <li
                          key={h.day}
                          className="flex items-baseline justify-between gap-4 text-sm md:text-[0.95rem] border-b hairline-light pb-2.5 last:border-0"
                        >
                          <span className="text-bone/85 font-light">
                            {h.day}
                          </span>
                          <span
                            className={`font-serif tabular-nums ${
                              isClosed
                                ? "text-latte/50 italic"
                                : "text-bone"
                            }`}
                          >
                            {hoursText}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

        </div>

        {/* Contact options */}
        <Reveal
          delay={0.15}
          className="mt-12 flex flex-wrap items-center gap-3 border-t hairline-light pt-8 md:mt-16 md:gap-4"
        >
          <a
            href={`https://wa.me/${site.contact.whatsapp}`}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-editorial !bg-bone !text-espresso !border-bone hover:!bg-transparent hover:!text-bone"
            data-cursor="cta"
            data-cursor-label="CHAT"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href={`tel:+${site.contact.phone}`}
            className="btn-editorial btn-editorial-outline !text-bone !border-bone/40 hover:!bg-bone hover:!text-espresso"
            data-cursor="cta"
            data-cursor-label="CALL"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1"
            target="_blank"
            rel="noreferrer noopener"
            className="btn-editorial btn-editorial-outline !text-bone !border-bone/40 hover:!bg-bone hover:!text-espresso"
            data-cursor="cta"
            data-cursor-label="EMAIL"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Gmail
          </a>
          <a
            href={site.social.x}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-editorial btn-editorial-outline !text-bone !border-bone/40 hover:!bg-bone hover:!text-espresso"
            data-cursor="cta"
            data-cursor-label="X"
          >
            <XBrandIcon className="h-4 w-4" />
            X
          </a>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-editorial btn-editorial-outline !text-bone !border-bone/40 hover:!bg-bone hover:!text-espresso"
            data-cursor="cta"
            data-cursor-label="IG"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
