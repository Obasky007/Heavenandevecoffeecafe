"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Desktop-only custom cursor.
//   default   → small dot + thin ring
//   image     → ring grows, shows "VIEW"
//   cta       → ring grows slightly and shows the CTA label
// Hides on touch devices and when the mouse leaves the window.
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "image" | "cta">("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.3 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.3 });

  useEffect(() => {
    // Only enable on fine-pointer devices (desktop).
    // Defer the setState to a microtask so it's not a synchronous
    // state update inside an effect (avoids cascading renders).
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    queueMicrotask(() => {
      setEnabled(true);
      document.documentElement.classList.add("cursor-host");
    });

    function onMove(e: PointerEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement | null;
      if (!el) return;
      const tagged = el.closest("[data-cursor]");
      const tag = tagged?.getAttribute("data-cursor") || "";
      if (tag === "image") {
        setVariant("image");
        setLabel("VIEW");
      } else if (tag === "cta" || tag.length > 0) {
        setVariant("cta");
        setLabel(tagged?.getAttribute("data-cursor-label") || "");
      } else {
        setVariant("default");
        setLabel("");
      }
    }
    function onLeave() {
      setVisible(false);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("cursor-host");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize =
    variant === "image" ? 84 : variant === "cta" ? 56 : 36;
  const ringLabel = variant === "image" ? "VIEW" : label;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: variant === "image" ? 0 : variant === "cta" ? 0.6 : 1,
        }}
        transition={{ duration: 0.25 }}
      />
      <motion.div
        className="cursor-ring"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            variant === "image"
              ? "rgba(43,26,18,0.92)"
              : variant === "cta"
                ? "rgba(184,92,59,0.14)"
                : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {ringLabel}
      </motion.div>
    </>
  );
}
