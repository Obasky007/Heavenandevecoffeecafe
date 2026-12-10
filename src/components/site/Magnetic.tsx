"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number; // 0..1, how much the element follows the cursor
  as?: "div" | "button" | "a";
  href?: string;
  onClick?: () => void;
  "data-cursor"?: string;
  "data-cursor-label"?: string;
};

export function Magnetic({
  children,
  className,
  strength = 0.12,
  as = "div",
  href,
  onClick,
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLDivElement | HTMLButtonElement | HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function onMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  const sharedProps = {
    className,
    style: { x: sx, y: sy },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    onClick,
    ...rest,
  };

  if (as === "a") {
    return (
      <motion.a
        ref={(element) => {
          ref.current = element;
        }}
        href={href}
        {...sharedProps}
      >
        {children}
      </motion.a>
    );
  }

  if (as === "button") {
    return (
      <motion.button
        ref={(element) => {
          ref.current = element;
        }}
        type="button"
        {...sharedProps}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      ref={(element) => {
        ref.current = element;
      }}
      {...sharedProps}
    >
      {children}
    </motion.div>
  );
}

// Convenience wrapper for the editorial CTA button — composes Magnetic + the
// .btn-editorial style. Use this for the primary CTAs (VISIT US, EXPLORE MENU, etc).
export function MagneticCTA({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  cursorLabel = "VISIT",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  className?: string;
  cursorLabel?: string;
}) {
  const cls = `btn-editorial ${variant === "outline" ? "btn-editorial-outline" : ""} ${className}`;
  return (
    <Magnetic
      as={href ? "a" : "button"}
      href={href}
      onClick={onClick}
      className={cls}
      strength={0.12}
      data-cursor="cta"
      data-cursor-label={cursorLabel}
    >
      <span className="group">{children}</span>
      <span className="inline-block w-4 h-px bg-current opacity-60" aria-hidden />
    </Magnetic>
  );
}
