"use client";
import { motion } from "framer-motion";
import { gallery } from "@/lib/data";
import { Lines, Reveal } from "./Anim";

export default function Gallery() {
  return (
    <section className="wrap gallery">
      <Reveal><div className="eyebrow">Moments</div></Reveal>
      <h2><Lines text="Good food, better company." italic="better" /></h2>
      <div className="masonry">
        {gallery.map((g, i) => (
          <motion.figure key={g.src} className={g.span} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1, delay: (i % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }} data-hover>
            <img src={g.src} alt={g.alt} loading="lazy" />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
