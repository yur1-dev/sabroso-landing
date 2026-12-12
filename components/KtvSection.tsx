"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { ktv, peso } from "@/lib/data";
import { fmtClock, useCountdown } from "@/lib/useTimer";
import { Lines, Magnetic, Reveal } from "./Anim";

const TOTAL = ktv.sessionHours * 3600;
const R = 150, C = 2 * Math.PI * R;
const label: Record<string, string> = { ready: "Ready to start", live: "Session live", last30: "30 minutes left", last10: "10 minutes left", over: "Time's up" };

export default function KtvSection() {
  const { left, setLeft, running, setRunning, status } = useCountdown(TOTAL, 60);
  const [roomId, setRoomId] = useState(2);
  const room = ktv.rooms.find((r) => r.id === roomId)!;
  const progress = Math.min(left / TOTAL, 1);
  return (
    <section id="ktv" className="ktv">
      <div className="glow" />
      <div className="wrap ktv-in">
        <div className="ktv-copy">
          <Reveal><div className="eyebrow">VIP KTV rooms</div></Reveal>
          <h2><Lines text="Three hours. Your room. Your night." italic="Your" /></h2>
          <Reveal delay={0.1}><p className="muted big">Every VIP room is a full {ktv.sessionHours}-hour session with consumable food and drinks included. We keep the clock, warn you at 30 and 10 minutes, and you can extend by the hour.</p></Reveal>
          <div className="rooms">
            {ktv.rooms.map((r) => (
              <button key={r.id} className={roomId === r.id ? "on" : ""} onClick={() => setRoomId(r.id)}>
                <strong>{r.name}</strong><span className="pkg">{peso(r.pkg)}</span><small>Up to {r.pax} guests</small>
              </button>
            ))}
          </div>
          <div className="room-detail">
            <div><span>Room rate</span><b>{peso(room.rate)}</b></div>
            <div><span>Consumable food &amp; drinks</span><b>{peso(room.consumable)}</b></div>
            <div><span>Extra hour (consumable)</span><b>{peso(room.ext)}</b></div>
          </div>
          <Reveal delay={0.15}><Magnetic><a className="btn" href={`/app/reserve?type=ktv&room=${room.id}`}>Book {room.name}</a></Magnetic></Reveal>
        </div>
        <Reveal className="ktv-clock">
          <div className="dial">
            <svg viewBox="0 0 340 340">
              <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0d894" /><stop offset="1" stopColor="#b9705a" /></linearGradient></defs>
              <circle cx="170" cy="170" r={R} className="track" />
              <motion.circle cx="170" cy="170" r={R} className={`arc ${status}`} strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - progress) }} transition={{ duration: 0.9, ease: "linear" }} transform="rotate(-90 170 170)" />
            </svg>
            <div className="dial-in">
              <small>{room.name}</small>
              <div className="clock">{fmtClock(left)}</div>
              <span className={`pill ${status}`}>{label[status]}</span>
            </div>
          </div>
          <div className="row center-row">
            <button className="btn sm" onClick={() => setRunning(!running)}>{running ? "Pause" : left === TOTAL ? "Check in" : "Resume"}</button>
            <button className="btn sm ghost" onClick={() => setLeft((l) => l + 3600)}>+1 hour</button>
            <button className="btn sm ghost" onClick={() => { setRunning(false); setLeft(TOTAL); }}>Reset</button>
          </div>
          <p className="muted small center">Live demo at 60× speed. Real sessions run in real time.</p>
        </Reveal>
      </div>
    </section>
  );
}
