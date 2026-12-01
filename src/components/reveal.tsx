"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/** Fades/slides a single block in as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers a grid of children in as the grid enters the viewport. */
export function RevealStagger({
  children,
  className = "",
}: {
  children: ReactNode[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  // Dec 2026 - was `children.map(...)`, which only unwraps the *top-level*
  // array React builds from this component's JSX children. Passing two
  // sibling expressions where one is itself an array (e.g.
  // `{items.map(...)}{<SomeCard />}`) nests that array one level deep, so
  // the whole array of items got wrapped as a single grid cell instead of
  // one cell each - caught on the coffee page's formats grid (George's
  // screenshot showed exactly that: all formats stacked into the first
  // cell, the following element alone in the second). Children.toArray
  // flattens any such nesting and assigns stable keys, so every call site
  // gets one grid cell per real element regardless of how its JSX groups
  // them.
  const items = Children.toArray(children);
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
      }}
    >
      {items.map((child, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: reduce ? {} : { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
