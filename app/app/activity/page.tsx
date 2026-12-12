"use client";
import Link from "next/link";
import { useState } from "react";
import { peso } from "@/lib/data";
import { useStore } from "@/lib/store";

const t12 = (h: number) => `${h % 12 || 12}:00 ${h % 24 >= 12 ? "PM" : "AM"}`;
const dateTxt = (iso: string) => new Date(iso + "T00:00").toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric" });

export default function Activity() {
  const { bookings, orders, cancelBooking, ready } = useStore();
  const [tab, setTab] = useState<"b" | "o">("b");
  return (
    <div className="a-page a-narrow">
      <h1 className="a-title">Activity</h1>
      <div className="a-seg"><button className={tab === "b" ? "on" : ""} onClick={() => setTab("b")}>Bookings ({bookings.length})</button><button className={tab === "o" ? "on" : ""} onClick={() => setTab("o")}>Orders ({orders.length})</button></div>

      {ready && tab === "b" && (bookings.length === 0 ? (
        <div className="a-empty"><p>No bookings yet.</p><Link className="a-btn" href="/app/reserve">Reserve a table or room</Link></div>
      ) : bookings.map((b) => (
        <article key={b.code} className={`a-card ${b.status === "Cancelled" ? "dim" : ""}`}>
          <div className="a-card-h"><h3>{b.kind === "ktv" ? b.roomName : "Table"} · {b.guests} guests</h3><span className={`a-pill ${b.status.toLowerCase()}`}>{b.status}</span></div>
          <p>{dateTxt(b.date)} · {t12(b.start)} to {t12(b.start + b.hours)} ({b.hours} hrs)</p>
          <p className="a-muted small">{b.code}{b.total ? ` · Package ${peso(b.total)}` : ""}</p>
          {b.status !== "Cancelled" && <button className="a-link" onClick={() => cancelBooking(b.code)}>Cancel booking</button>}
        </article>
      )))}

      {ready && tab === "o" && (orders.length === 0 ? (
        <div className="a-empty"><p>No orders yet.</p><Link className="a-btn" href="/app/menu">Open menu</Link></div>
      ) : orders.map((o) => (
        <article key={o.code} className="a-card">
          <div className="a-card-h"><h3>{o.code}</h3><span className="a-pill confirmed">{o.status}</span></div>
          <p>{o.type === "dine" ? `Table ${o.where}` : o.type === "room" ? o.where : `Pickup ${o.where}`} · {peso(o.total)}</p>
          <p className="a-muted small">{o.lines.map((l) => `${l.qty}× ${l.name}`).join(", ")}</p>
        </article>
      )))}
      <p className="a-muted small a-center">Saved on this device only until accounts and the live system are connected.</p>
    </div>
  );
}
