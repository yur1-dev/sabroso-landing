"use client";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export function Reveal({ children, delay = 0, y = 48, className }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.1, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Word-by-word masked headline reveal. Use "\n" for a line break. */
export function Lines({ text, className, delay = 0, italic }: { text: string; className?: string; delay?: number; italic?: string }) {
  const words = text.split(" ").flatMap((w) => (w.includes("\n") ? [w.split("\n")[0] + "\n", w.split("\n")[1]] : [w]));
  const em = italic ? italic.split(" ") : [];
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the unclipped wrapper; observing a translated child inside overflow:hidden never intersects.
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <span ref={ref} className={className} aria-label={text.replace("\n", " ")}>
      {words.map((w, i) => {
        const br = w.endsWith("\n");
        const clean = w.replace("\n", "");
        const isEm = em.includes(clean);
        return (
          <span key={i} aria-hidden>
            <span className="mask">
            <motion.span className={isEm ? "em" : undefined} style={{ display: "inline-block" }}
              initial={{ y: "115%" }} animate={{ y: inView ? 0 : "115%" }}
              transition={{ duration: 1.1, delay: delay + i * 0.07, ease }}>
              {clean}&nbsp;
            </motion.span>
            </span>
            {br && <br />}
          </span>
        );
      })}
    </span>
  );
}

export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.span ref={ref} style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - (r.left + r.width / 2)) * strength); y.set((e.clientY - (r.top + r.height / 2)) * strength); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}
