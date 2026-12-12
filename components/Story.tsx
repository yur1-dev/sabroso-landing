"use client";
import { animate, motion, useInView, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Lines, Reveal } from "./Anim";

function Count({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const txt = useTransform(v, (n) => n.toFixed(decimals) + suffix);
  useEffect(() => { if (inView) animate(v, to, { duration: 2, ease: [0.16, 1, 0.3, 1] }); }, [inView, to, v]);
  return <motion.span ref={ref}>{txt}</motion.span>;
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 90]);
  return (
    <section id="experience" className="wrap story" ref={ref}>
      <div className="story-text">
        <Reveal><div className="eyebrow">Our story</div></Reveal>
        <h2><Lines text="A table for every mood, a room for every night." italic="every" /></h2>
        <Reveal delay={0.1}>
          <p className="muted big">Sabroso means <em>delicious</em>, and that's the promise. Start the day with a slow coffee, gather the family over a long lunch, then take the party to a private VIP karaoke room. One roof, three moods, zero reason to go anywhere else.</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="stats">
            <div><strong><Count to={2.2} suffix="K" decimals={1} /></strong><span>neighbours following us</span></div>
            <div><strong><Count to={3} /></strong><span>hours per KTV session</span></div>
            <div><strong><Count to={1} /></strong><span>roof, three experiences</span></div>
          </div>
        </Reveal>
      </div>
      <div className="story-img">
        <motion.div className="frame a" style={{ y: y1 }}><img src="/img/p3.jpg" alt="Dinner at Sabroso" loading="lazy" /></motion.div>
        <motion.div className="frame b" style={{ y: y2 }}><img src="/img/p4.jpg" alt="Lunch at Sabroso" loading="lazy" /></motion.div>
      </div>
    </section>
  );
}
