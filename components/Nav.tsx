"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { Magnetic } from "./Anim";

const links = [["Experience", "#experience"], ["Menu", "#signatures"], ["KTV", "#ktv"], ["Events", "#events"], ["Contact", "#contact"]];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 500);
    setSolid(y > 60);
  });
  return (
    <>
      <motion.header className={`nav ${solid ? "solid" : ""}`} animate={{ y: hidden && !open ? "-110%" : 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
        <a href="#top" className="brand"><img src="/img/crest-gold.png" alt="" /><span>SABROSO</span></a>
        <nav className="links">{links.map(([l, h]) => <a key={l} href={h}>{l}</a>)}</nav>
        <div className="nav-r">
          <Magnetic><a className="btn sm" href="/app">Order &amp; Reserve</a></Magnetic>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><i className={open ? "x" : ""} /></button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="sheet" initial={{ clipPath: "circle(0% at 95% 4%)" }} animate={{ clipPath: "circle(150% at 95% 4%)" }} exit={{ clipPath: "circle(0% at 95% 4%)" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            {[...links, ["Order & Reserve", "/app"]].map(([l, h], i) => (
              <motion.a key={l} href={h} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.07 }}>{l}</motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
