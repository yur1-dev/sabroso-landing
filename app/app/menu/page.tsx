"use client";
import { useMemo, useState } from "react";
import { addOns, categories, items } from "@/lib/menu";
import { peso } from "@/lib/data";
import { Dish, Icon, PriceTag, Qty } from "@/components/app/ui";

export default function MenuPage() {
  const [cat, setCat] = useState(categories[0]);
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => (i.name + " " + (i.desc ?? "") + " " + i.cat).toLowerCase().includes(s)) : items.filter((i) => i.cat === cat);
  }, [cat, q]);
  const groups = useMemo(() => {
    const m = new Map<string, typeof items>();
    list.forEach((i) => { const k = q ? "Results" : i.sub ?? " "; m.set(k, [...(m.get(k) ?? []), i]); });
    return [...m.entries()];
  }, [list, q]);

  return (
    <div className="a-page">
      <h1 className="a-title">Menu</h1>
      <label className="a-search"><Icon n="search" size={20} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dishes and drinks" />{q && <button onClick={() => setQ("")} aria-label="Clear"><Icon n="x" size={18} /></button>}</label>
      {!q && (
        <div className="a-chips" role="tablist">
          {categories.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      )}

      {groups.length === 0 && <p className="a-muted">No matches. Try another word.</p>}
      {groups.map(([sub, its]) => (
        <section key={sub}>
          {sub.trim() && <h2 className="a-sub">{sub}</h2>}
          <div className="a-list">
            {its.map((i) => (
              <article key={i.id} className={`a-item ${i.img ? "" : "noimg"}`}>
                {i.img && <Dish item={i} />}
                <div className="info">
                  <h3>{i.name}{i.tag && <em>{i.tag}</em>}</h3>
                  {i.desc && <p>{i.desc}</p>}
                  {i.note && i.note !== "hot" && <p className="n">{i.note}</p>}
                </div>
                <div className="act"><PriceTag item={i} /><Qty id={i.id} /></div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {!q && cat === "Coffee" && (
        <section>
          <h2 className="a-sub">Add-ons</h2>
          <div className="a-addons">{addOns.map((a) => <div key={a.name}><span>{a.name}</span><b>{peso(a.price)}</b></div>)}</div>
          <p className="a-muted">Tell the barista about add-ons when you order.</p>
        </section>
      )}
    </div>
  );
}
