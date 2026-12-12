"use client";
import { Lines, Magnetic, Reveal } from "./Anim";

const thumbs = [["pistachio", "Pistachio"], ["sabroso-pizza", "Sabroso Pizza"], ["sabroso-burger", "Sabroso Burger"]];

export default function AppCta() {
  return (
    <section id="app" className="wrap appcta">
      <div>
        <Reveal><div className="eyebrow">The Sabroso app</div></Reveal>
        <h2><Lines text="Order and reserve from your phone." italic="phone." /></h2>
        <ul>
          {["Browse the full menu with photos and prices", "Book a VIP room or table in under a minute", "Order to your table, your KTV room, or for pickup", "See your bookings and orders in one place"].map((t, i) => (
            <Reveal key={t} delay={i * 0.08}><li><i>✓</i>{t}</li></Reveal>
          ))}
        </ul>
        <div className="row">
          <Magnetic><a className="btn" href="/app">Open the app</a></Magnetic>
          <Magnetic><a className="btn ghost" href="/app/reserve?type=ktv">Book a VIP room</a></Magnetic>
        </div>
      </div>
      <Reveal>
        <div className="phone" aria-hidden>
          <div className="ph-top"><img src="/img/crest-gold.png" alt="" />Sabroso</div>
          <div className="ph-hero"><img src="/img/cover.jpg" alt="" /><span>What are we having today?</span></div>
          <div className="ph-act"><div>Order food</div><div>VIP room</div><div>Table</div></div>
          <div className="ph-row">{thumbs.map(([f, n]) => <div key={f}><img src={`/img/dishes/${f}.jpg`} alt="" /><small>{n}</small></div>)}</div>
          <div className="ph-bar"><span>2 items</span><span>View order</span></div>
        </div>
      </Reveal>
    </section>
  );
}
