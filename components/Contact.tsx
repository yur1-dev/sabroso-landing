"use client";
import { business } from "@/lib/data";
import { Lines, Magnetic, Reveal } from "./Anim";

export default function Contact() {
  const q = encodeURIComponent("Sabroso Cafe and Restaurant, Golden Palm Square Subdivision, Tarlac City");
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Reveal><div className="eyebrow">Find us</div></Reveal>
        <h2 className="xl"><Lines text={"Come hungry.\nStay for the song."} italic="song." /></h2>
        <div className="contact-grid">
          <div>
            <Reveal><p className="addr">{business.address}</p></Reveal>
            <Reveal delay={0.1}><p><a href={`tel:${business.phone.replace(/\s/g, "")}`}>{business.phone}</a><br /><a href={`mailto:${business.email}`}>{business.email}</a></p></Reveal>
            <ul className="socials">
              {business.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" data-hover><span>{s.label}</span><em>{s.handle}</em><b>↗</b></a></li>
              ))}
            </ul>
            <Magnetic><a className="btn" href="/app/reserve">Reserve now</a></Magnetic>
          </div>
          <div className="map"><iframe title="Map" loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} /></div>
        </div>
      </div>
      <footer>
        <img src="/img/logo-gold.png" alt="Sabroso Cafe & Restaurant" />
        <p className="muted small">© {new Date().getFullYear()} Sabroso Cafe and Restaurant · Tarlac City · <a href="/staff">Staff demo</a></p>
      </footer>
    </section>
  );
}
