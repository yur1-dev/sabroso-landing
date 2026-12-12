"use client";
import Link from "next/link";
import { ktv, peso } from "@/lib/data";
import { byId, featured } from "@/lib/menu";
import { Dish, Icon, PriceTag, Qty } from "@/components/app/ui";

const actions = [
  { href: "/app/menu", icon: "menu", t: "Order food", s: "Dine-in, takeout or to your room" },
  { href: "/app/reserve?type=ktv", icon: "cal", t: "Book a VIP room", s: "3-hour KTV packages" },
  { href: "/app/reserve?type=table", icon: "list", t: "Reserve a table", s: "Pick a date and time" },
];

export default function Home() {
  const picks = featured.map(byId).filter(Boolean) as NonNullable<ReturnType<typeof byId>>[];
  return (
    <div className="a-page">
      <section className="a-hero">
        <img src="/img/cover.jpg" alt="" />
        <div>
          <span className="a-eyebrow">Tarlac City</span>
          <h1>What are we <em>having</em> today?</h1>
        </div>
      </section>

      <section className="a-actions">
        {actions.map((a) => (
          <Link key={a.t} href={a.href} className="a-action">
            <span className="ic"><Icon n={a.icon} size={26} /></span>
            <strong>{a.t}</strong><small>{a.s}</small>
          </Link>
        ))}
      </section>

      <div className="a-sec-h"><h2>Signature picks</h2><Link href="/app/menu">See full menu</Link></div>
      <div className="a-scroller">
        {picks.map((i) => (
          <article key={i.id} className="a-pick">
            <Dish item={i} tall />
            <div className="body">
              <h3>{i.name}</h3>
              <div className="row"><PriceTag item={i} /><Qty id={i.id} /></div>
            </div>
          </article>
        ))}
      </div>

      <div className="a-sec-h"><h2>VIP rooms</h2><Link href="/app/reserve?type=ktv">Book now</Link></div>
      <div className="a-rooms">
        {ktv.rooms.map((r) => (
          <Link key={r.id} href={`/app/reserve?type=ktv&room=${r.id}`} className="a-room">
            <div><h3>{r.name}</h3><p>Up to {r.pax} guests · 3 hours</p></div>
            <div className="p"><b>{peso(r.pkg)}</b><small>package, consumable</small></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
