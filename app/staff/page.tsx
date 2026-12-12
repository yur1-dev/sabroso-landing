"use client";
import { useEffect, useState } from "react";
import { ktv, peso } from "@/lib/data";
import { items as menuItems } from "@/lib/menu";
import { fmtClock } from "@/lib/useTimer";

const TOTAL = ktv.sessionHours * 3600;
const items = menuItems;

type Room = { id: number; name: string; left: number; running: boolean; used: boolean; ext: number; orders: Record<string, number> };
const fresh = (): Room[] => ktv.rooms.map((r) => ({ id: r.id, name: r.name, left: TOTAL, running: false, used: false, ext: 0, orders: {} }));
const label = (r: Room) => (!r.used ? "Available" : r.left === 0 ? "Time's up" : r.left <= 600 ? "10 min left" : r.left <= 1800 ? "30 min left" : r.running ? "In session" : "Paused");

export default function Staff() {
  const [rooms, setRooms] = useState<Room[]>(fresh());
  const [speed, setSpeed] = useState(60);
  const [closed, setClosed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setRooms((rs) => rs.map((r) => (r.running ? { ...r, left: Math.max(0, r.left - speed) } : r))), 1000);
    return () => clearInterval(id);
  }, [speed]);

  const up = (id: number, f: (r: Room) => Room) => setRooms((rs) => rs.map((r) => (r.id === id ? f(r) : r)));
  const rm = (r: Room) => ktv.rooms.find((x) => x.id === r.id)!;
  const bill = (r: Room) => rm(r).pkg + r.ext * rm(r).ext + Object.entries(r.orders).reduce((s, [n, q]) => s + (items.find((i) => i.name === n)?.price ?? 0) * q, 0);
  const active = rooms.filter((r) => r.used).length;
  const live = rooms.reduce((s, r) => s + (r.used ? bill(r) : 0), 0);

  return (
    <main className="staff">
      <div className="staff-top">
        <div><div className="eyebrow">Staff demo</div><h1>KTV Floor</h1></div>
        <div className="row">
          <button className="btn sm ghost" onClick={() => setSpeed(speed === 60 ? 1 : 60)}>Speed: {speed}×</button>
          <a className="btn sm ghost" href="/">← Website</a>
        </div>
      </div>
      <div className="kpis">
        <div className="kpi"><small>Rooms in use</small><strong>{active} / {rooms.length}</strong></div>
        <div className="kpi"><small>Open bills</small><strong>{peso(live)}</strong></div>
        <div className="kpi"><small>Closed today</small><strong>{peso(closed)}</strong></div>
        <div className="kpi"><small>Session length</small><strong>{ktv.sessionHours} hrs</strong></div>
      </div>
      <div className="board">
        {rooms.map((r) => {
          const cls = !r.used ? "" : r.left <= 600 ? "hot" : r.left <= 1800 ? "warn" : "live";
          const total = TOTAL + r.ext * 3600;
          return (
            <div key={r.id} className={`rc ${cls}`}>
              <div className="rc-h"><h3>{r.name}</h3><span className={`pill ${r.used ? (r.left <= 600 ? "last10" : r.left <= 1800 ? "last30" : "") : ""}`}>{label(r)}</span></div>
              <div className="clock">{fmtClock(r.left)}</div>
              <div className="bar"><i style={{ width: `${r.used ? (r.left / total) * 100 : 100}%` }} /></div>
              <div className="row">
                {!r.used ? <button className="btn sm" onClick={() => up(r.id, (x) => ({ ...x, used: true, running: true, left: TOTAL }))}>Check in</button> : <>
                  <button className="btn sm ghost" onClick={() => up(r.id, (x) => ({ ...x, running: !x.running }))}>{r.running ? "Pause" : "Resume"}</button>
                  <button className="btn sm ghost" onClick={() => up(r.id, (x) => ({ ...x, left: x.left + 3600, ext: x.ext + 1 }))}>+1 hour</button>
                  <button className="btn sm" onClick={() => { setClosed((c) => c + bill(r)); up(r.id, () => fresh().find((f) => f.id === r.id)!); }}>Check out</button>
                </>}
              </div>
              {r.used && <>
                <div className="chips">
                  {items.filter((i) => ["Finger Foods", "Bottled Drinks", "Bundles"].includes(i.cat)).slice(0, 10).map((i) => <button key={i.name} onClick={() => up(r.id, (x) => ({ ...x, orders: { ...x.orders, [i.name]: (x.orders[i.name] ?? 0) + 1 } }))}>+ {i.name}</button>)}
                </div>
                <div className="bill">
                  <div><span>Package ({ktv.sessionHours} hrs, consumable)</span><span>{peso(rm(r).pkg)}</span></div>
                  {r.ext > 0 && <div><span>Extension × {r.ext}</span><span>{peso(r.ext * rm(r).ext)}</span></div>}
                  {Object.entries(r.orders).map(([n, q]) => <div key={n}><span>{q}× {n}</span><span>{peso((items.find((i) => i.name === n)?.price ?? 0) * q)}</span></div>)}
                  <div className="t"><span>Total</span><span>{peso(bill(r))}</span></div>
                </div>
              </>}
            </div>
          );
        })}
      </div>
      <p className="muted small center" style={{ marginTop: 30 }}>Real VIP package rates. Demo only, nothing is saved.</p>
    </main>
  );
}
