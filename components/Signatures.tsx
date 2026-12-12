"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { byId, featured } from "@/lib/menu";
import { peso } from "@/lib/data";
import { Lines, Reveal } from "./Anim";

function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 18 });
  return (
    <motion.article className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - 0.5); y.set((e.clientY - r.top) / r.height - 0.5); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.article>
  );
}

export default function Signatures() {
  const picks = featured.map(byId).filter((i): i is NonNullable<ReturnType<typeof byId>> => !!i);
  return (
    <section id="signatures" className="sig">
      <div className="wrap" style={{ paddingBottom: 30 }}>
        <Reveal><div className="eyebrow">From our kitchen</div></Reveal>
        <h2><Lines text="Dishes worth the trip." italic="worth" /></h2>
        <Reveal delay={0.1}><p className="muted big">Burgers, pizza, premium plates, pasta, finger foods and a full coffee bar. Order from your table or your room, or pick up on the way.</p></Reveal>
      </div>
      <div className="sig-track">
        {picks.map((i) => (
          <Tilt key={i.id} className="sig-card">
            <div className="ph"><span className="lab l">Sabroso</span><span className="lab r">[ {i.cat} ]</span><img src={i.img} alt={i.name} loading="lazy" /></div>
            <div className="b">
              <h3>{i.name}</h3>
              <p>{i.desc}</p>
              <div className="pr"><b>{peso(i.price)}</b><a href="/app/menu" data-hover>Order in app →</a></div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
