"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Lines, Reveal } from "./Anim";

const panels = [
  { id: "cafe", n: "01", title: "Café", text: "Single-origin pours, Spanish lattes and pastries. Bring a laptop or a best friend.", img: "/img/p4.jpg", pos: "50% 60%" },
  { id: "resto", n: "02", title: "Restaurant", text: "Filipino favourites made for sharing. Long tables, warm light, no rush.", img: "/img/p2.jpg", pos: "50% 55%" },
  { id: "ktv", n: "03", title: "KTV", text: "Private rooms, three-hour sessions, food and drinks brought to your door.", img: "", pos: "" },
];

export default function Venues() {
  const [active, setActive] = useState(1);
  return (
    <section className="wrap venues">
      <Reveal><div className="eyebrow">Three ways to spend your day</div></Reveal>
      <h2><Lines text="Pick your mood." italic="mood." /></h2>
      <div className="accordion">
        {panels.map((p, i) => (
          <motion.div key={p.id} className={`panel ${active === i ? "on" : ""} ${p.id}`} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}
            animate={{ flexGrow: active === i ? 3.2 : 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} data-hover>
            {p.img ? <img src={p.img} alt="" style={{ objectPosition: p.pos }} loading="lazy" /> : <div className="neon"><div className="eq">{Array.from({ length: 18 }).map((_, k) => <i key={k} style={{ animationDelay: `${(k * 0.13) % 1.2}s` }} />)}</div></div>}
            <div className="panel-shade" />
            <span className="pn">{p.n}</span>
            <h3 className="vert">{p.title}</h3>
            <div className="panel-body">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
