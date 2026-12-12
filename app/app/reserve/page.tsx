"use client";
import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ktv, peso } from "@/lib/data";
import { useStore, type Booking } from "@/lib/store";
import { Icon } from "@/components/app/ui";

const hash = (s: string) => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return (x >>> 0) / 4294967295; };
const t12 = (h: number) => `${h % 12 || 12}:00 ${h % 24 >= 12 ? "PM" : "AM"}`;
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Form() {
  const sp = useSearchParams();
  const { addBooking } = useStore();
  const [kind, setKind] = useState<"ktv" | "table">(sp.get("type") === "table" ? "table" : "ktv");
  const [roomId, setRoomId] = useState(Number(sp.get("room")) || 2);
  const [days, setDays] = useState<Date[]>([]);
  const [di, setDi] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [guests, setGuests] = useState(6);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState<Booking | null>(null);

  useEffect(() => { const t = new Date(); setDays(Array.from({ length: 14 }, (_, i) => { const d = new Date(t); d.setDate(t.getDate() + i); return d; })); }, []);
  const room = ktv.rooms.find((r) => r.id === roomId)!;
  const hours = kind === "ktv" ? ktv.sessionHours : 2;
  const starts = kind === "ktv" ? [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] : [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  const day = days[di];
  const key = day ? iso(day) : "";
  const taken = (h: number) => hash(key + kind + (kind === "ktv" ? roomId : "t") + h) < 0.27;
  const max = kind === "ktv" ? room.pax : 30;
  const g = Math.min(guests, max);
  const ok = start !== null && !!day && name.trim() !== "" && phone.trim().length >= 7;
  const dateLabel = useMemo(() => day?.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" }) ?? "", [day]);

  if (done)
    return (
      <div className="a-page a-center">
        <div className="a-check"><Icon n="check" size={40} /></div>
        <h1 className="a-title">You're on the list, {done.name.split(" ")[0]}</h1>
        <p>{done.kind === "ktv" ? done.roomName : `Table for ${done.guests}`} · {dateLabel} · {t12(done.start)} to {t12(done.start + done.hours)}</p>
        <div className="a-code">{done.code}</div>
        <p className="a-muted small">Demo only. In the live system you get a confirmation text and the room is blocked on the staff board.</p>
        <div className="a-row"><Link className="a-btn" href="/app/activity">View my bookings</Link><button className="a-btn ghost" onClick={() => { setDone(null); setStart(null); }}>Book another</button></div>
      </div>
    );

  return (
    <div className="a-page a-reserve">
      <div className="a-form">
        <h1 className="a-title">Reserve</h1>
        <div className="a-seg"><button className={kind === "ktv" ? "on" : ""} onClick={() => { setKind("ktv"); setStart(null); }}>VIP KTV room</button><button className={kind === "table" ? "on" : ""} onClick={() => { setKind("table"); setStart(null); }}>Table</button></div>

        {kind === "ktv" && <>
          <h2 className="a-sub">1 · Choose your room</h2>
          <div className="a-roompick">
            {ktv.rooms.map((r) => (
              <button key={r.id} className={roomId === r.id ? "on" : ""} onClick={() => { setRoomId(r.id); setStart(null); }}>
                <strong>{r.name}</strong><span>Up to {r.pax} guests</span><b>{peso(r.pkg)}</b><small>{peso(r.rate)} room + {peso(r.consumable)} consumable</small>
              </button>
            ))}
          </div>
          <p className="a-muted small">Includes consumable food and drinks and {ktv.sessionHours} hours use of the room. Extra hours are {peso(room.ext)} per hour (consumable).</p>
        </>}

        <h2 className="a-sub">{kind === "ktv" ? "2" : "1"} · Pick a date</h2>
        <div className="a-days">
          {days.map((d, i) => <button key={i} className={di === i ? "on" : ""} onClick={() => { setDi(i); setStart(null); }}><small>{DOW[d.getDay()]}</small><strong>{d.getDate()}</strong></button>)}
        </div>

        <h2 className="a-sub">{kind === "ktv" ? "3" : "2"} · Start time <span className="a-muted">({hours} hours)</span></h2>
        <div className="a-slots">
          {starts.map((h) => <button key={h} disabled={taken(h)} className={start === h ? "on" : ""} onClick={() => setStart(h)}>{t12(h)}</button>)}
        </div>
        <p className="a-muted small">Greyed-out times are taken. Availability is a demo until connected to the live schedule.</p>

        <h2 className="a-sub">{kind === "ktv" ? "4" : "3"} · Guests</h2>
        <div className="a-step"><button onClick={() => setGuests(Math.max(1, g - 1))} aria-label="Fewer"><Icon n="minus" size={18} /></button><span>{g}</span><button onClick={() => setGuests(Math.min(max, g + 1))} aria-label="More"><Icon n="plus" size={18} /></button><small className="a-muted">max {max}</small></div>

        <h2 className="a-sub">{kind === "ktv" ? "5" : "4"} · Your details</h2>
        <div className="a-two">
          <div className="a-field"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" /></div>
          <div className="a-field"><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Mobile number" inputMode="tel" autoComplete="tel" /></div>
        </div>
      </div>

      <aside className="a-summary">
        <div className="a-eyebrow">Your booking</div>
        <h3>{kind === "ktv" ? room.name : "Table"}</h3>
        <dl>
          <dt>Date</dt><dd>{dateLabel || "—"}</dd>
          <dt>Starts</dt><dd>{start !== null ? t12(start) : "Pick a time"}</dd>
          <dt>Ends</dt><dd>{start !== null ? t12(start + hours) : "—"}</dd>
          <dt>Guests</dt><dd>{g}</dd>
          {kind === "ktv" && <><dt>Package</dt><dd>{peso(room.pkg)}</dd></>}
        </dl>
        <button className="a-btn full" disabled={!ok} onClick={() => setDone(addBooking({ kind, roomId: kind === "ktv" ? roomId : undefined, roomName: kind === "ktv" ? room.name : undefined, date: key, start: start!, hours, guests: g, name, phone, total: kind === "ktv" ? room.pkg : undefined }))}>Confirm reservation</button>
        {kind === "ktv" && <p className="a-muted small">Package is settled at the venue and applies to your food and drinks.</p>}
      </aside>
    </div>
  );
}

export default function Reserve() {
  return <Suspense fallback={<div className="a-page"><h1 className="a-title">Reserve</h1></div>}><Form /></Suspense>;
}
