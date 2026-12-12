"use client";
import Link from "next/link";
import { useState } from "react";
import { ktv, peso } from "@/lib/data";
import { byId } from "@/lib/menu";
import { useStore, type Order } from "@/lib/store";
import { Dish, Icon, Qty } from "@/components/app/ui";

const types = [
  { k: "dine", t: "Dine-in", ph: "Table number" },
  { k: "room", t: "To my KTV room", ph: "Room" },
  { k: "pickup", t: "Pickup", ph: "Pickup time (e.g. 6:30 PM)" },
] as const;

export default function Cart() {
  const { cart, total, count, placeOrder } = useStore();
  const [type, setType] = useState<Order["type"]>("dine");
  const [where, setWhere] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState<Order | null>(null);
  const t = types.find((x) => x.k === type)!;
  const ok = name.trim() && phone.trim().length >= 7 && where.trim();

  if (done)
    return (
      <div className="a-page a-center">
        <div className="a-check"><Icon n="check" size={40} /></div>
        <h1 className="a-title">Order sent to the kitchen</h1>
        <p className="a-muted">Order <b>{done.code}</b> · {peso(done.total)} · {done.type === "dine" ? `Table ${done.where}` : done.type === "room" ? done.where : `Pickup ${done.where}`}</p>
        <p className="a-muted small">Demo only. In the live system this prints at the kitchen and joins your table or room bill.</p>
        <div className="a-row"><Link className="a-btn" href="/app/activity">View activity</Link><Link className="a-btn ghost" href="/app/menu">Order more</Link></div>
      </div>
    );

  if (count === 0)
    return (
      <div className="a-page a-center">
        <h1 className="a-title">Your order is empty</h1>
        <p className="a-muted">Browse the menu and tap + on anything you like.</p>
        <Link className="a-btn" href="/app/menu">Open menu</Link>
      </div>
    );

  return (
    <div className="a-page a-narrow">
      <Link href="/app/menu" className="a-back"><Icon n="back" size={20} /> Menu</Link>
      <h1 className="a-title">Your order</h1>
      <div className="a-lines">
        {Object.keys(cart).map((id) => { const i = byId(id)!; return (
          <div key={id} className="a-line">
            {i.img ? <Dish item={i} /> : <div className="a-dish"><img className="ph" src="/img/crest.png" alt="" /></div>}
            <div className="info"><h3>{i.name}</h3><b>{peso(i.price * cart[id])}</b></div>
            <Qty id={id} />
          </div>
        ); })}
      </div>

      <h2 className="a-sub">How would you like it?</h2>
      <div className="a-seg three">{types.map((x) => <button key={x.k} className={type === x.k ? "on" : ""} onClick={() => { setType(x.k); setWhere(""); }}>{x.t}</button>)}</div>
      {type === "room" ? (
        <div className="a-field"><select value={where} onChange={(e) => setWhere(e.target.value)}><option value="">Select your room</option>{ktv.rooms.map((r) => <option key={r.id}>{r.name}</option>)}</select></div>
      ) : (
        <div className="a-field"><input value={where} onChange={(e) => setWhere(e.target.value)} placeholder={t.ph} /></div>
      )}
      <div className="a-two">
        <div className="a-field"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" autoComplete="name" /></div>
        <div className="a-field"><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" inputMode="tel" autoComplete="tel" /></div>
      </div>

      <div className="a-total"><span>Total</span><strong>{peso(total)}</strong></div>
      <button className="a-btn full" disabled={!ok} onClick={() => setDone(placeOrder({ type, where, name, phone }))}>Place order</button>
      <p className="a-muted small a-center">Pay at the counter or on your room bill.</p>
    </div>
  );
}
