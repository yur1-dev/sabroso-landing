"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Magnetic } from "./Anim";

const ease = [0.16, 1, 0.3, 1] as const;
const micro = ["Cafe & Restaurant", "Tarlac City", "VIP KTV Rooms", "Dine-in · Takeout"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const markY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  return (
    <section ref={ref} id="top" className="hero3">
      <div className="h2-bg"><div className="grain" /></div>

      <motion.div className="shell h3-top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9, duration: 1 }}>
        {micro.map((m) => <span key={m}>{m}</span>)}
      </motion.div>

      <div className="h3-stage">
        <motion.div className="h3-arch" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ delay: 1.7, duration: 1.6, ease: [0.76, 0, 0.24, 1] }}>
          <motion.img src="/img/facade.jpg" alt="Sabroso Cafe & Restaurant storefront" style={{ y: imgY }} />
        </motion.div>

        <motion.div className="shell h3-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 1, ease }}>
          <div className="h3-left">
            <h1>Food, coffee and <em>karaoke,</em> under one roof.</h1>
            <p>Your morning espresso, your family dinner and a three-hour night in a private VIP room.</p>
            <div className="row">
              <Magnetic><a className="btn sm" href="/app/reserve">Reserve a table or room</a></Magnetic>
              <Magnetic><a className="btn sm ghost" href="/app/menu">Order food</a></Magnetic>
            </div>
          </div>
          <div className="h3-right">
            <span className="tag">[ 3-hour sessions ]</span>
            <strong>VIP KTV ROOMS</strong>
            <p>Order food, book a room and see your bookings in the Sabroso app.</p>
            <a href="/app" className="link">Open the app →</a>
          </div>
        </motion.div>
      </div>

      <motion.div className="shell h3-mark" style={{ y: markY }} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 1.4, ease }}>
        <svg viewBox="0 0 1000 92" role="img" aria-label="Sabroso">
          <defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ecd8"/><stop offset="1" stopColor="#c9a965"/></linearGradient></defs>
          <text x="0" y="88" fontSize="118" textLength="1000" lengthAdjust="spacingAndGlyphs">SABROSO</text>
        </svg>
      </motion.div>

      <motion.div className="h2-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3, duration: 1 }}>
        <div><span className="k">Services</span><span className="v">Dine-in · Takeout · Reservations</span></div>
        <div><span className="k">Find us</span><span className="v">Golden Palm Square, Tarlac City</span></div>
        <a className="app" href="/app">Order &amp; reserve in the app <i>→</i></a>
      </motion.div>
    </section>
  );
}
