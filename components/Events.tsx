"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import { events } from "@/lib/data";
import { Lines, Reveal } from "./Anim";

export default function Events() {
  const wrap = useRef<HTMLDivElement>(null);
  return (
    <section id="events" className="events">
      <div className="wrap">
        <Reveal><div className="eyebrow">Events & promos</div></Reveal>
        <h2><Lines text="Always something on." italic="on." /></h2>
        <p className="muted small">Sample listings. Staff can edit these from the dashboard, and they update here and on every social post.</p>
      </div>
      <div className="drag" ref={wrap}>
        <motion.div className="drag-track" drag="x" dragConstraints={wrap} dragElastic={0.12} data-hover>
          {events.map((e, i) => (
            <motion.article key={e.title} className="ev" whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <span className="n">0{i + 1}</span>
              <div className="tag">{e.tag}</div>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <div className="day">{e.day}</div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <p className="muted small center hint">← drag →</p>
    </section>
  );
}
