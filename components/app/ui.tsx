"use client";
import { useStore } from "@/lib/store";
import type { Item } from "@/lib/menu";
import { peso } from "@/lib/data";

const P: Record<string, string> = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  menu: "M7 2v8a3 3 0 0 0 3 3v9M4 2v6a3 3 0 0 0 3 3M10 2v8M17 2c-2 2-3 5-3 8s1 4 3 4v8",
  cal: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  list: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  bag: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2",
  back: "M15 5l-7 7 7 7",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "M5 12l5 5 9-10",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  x: "M6 6l12 12M18 6L6 18",
};
export function Icon({ n, size = 22 }: { n: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={P[n]} />
    </svg>
  );
}

export function Qty({ id, big }: { id: string; big?: boolean }) {
  const { cart, add } = useStore();
  const q = cart[id] ?? 0;
  if (!q) return <button className={`a-add ${big ? "big" : ""}`} onClick={() => add(id)} aria-label="Add to order"><Icon n="plus" size={big ? 20 : 18} />{big && <span>Add</span>}</button>;
  return (
    <div className="a-qty">
      <button onClick={() => add(id, -1)} aria-label="Remove one"><Icon n="minus" size={16} /></button>
      <span>{q}</span>
      <button onClick={() => add(id)} aria-label="Add one"><Icon n="plus" size={16} /></button>
    </div>
  );
}

export function Dish({ item, tall }: { item: Item; tall?: boolean }) {
  return (
    <div className={`a-dish ${tall ? "tall" : ""}`}>
      {item.img ? <img src={item.img} alt={item.name} loading="lazy" /> : <img className="ph" src="/img/crest.png" alt="" loading="lazy" />}
    </div>
  );
}

export function PriceTag({ item }: { item: Item }) {
  return <b className="a-price">{peso(item.price)}{item.price2 ? <small> / {peso(item.price2)}</small> : null}</b>;
}
