"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { byId } from "./menu";

export type Booking = { code: string; kind: "ktv" | "table"; roomId?: number; roomName?: string; date: string; start: number; hours: number; guests: number; name: string; phone: string; total?: number; status: "Pending" | "Confirmed" | "Cancelled"; created: number };
export type Order = { code: string; type: "dine" | "pickup" | "room"; where: string; lines: { id: string; name: string; qty: number; price: number }[]; total: number; name: string; phone: string; status: "Sent to kitchen"; created: number };

type Ctx = {
  cart: Record<string, number>; count: number; total: number;
  add: (id: string, d?: number) => void; clear: () => void;
  bookings: Booking[]; orders: Order[];
  addBooking: (b: Omit<Booking, "code" | "status" | "created">) => Booking;
  cancelBooking: (code: string) => void;
  placeOrder: (o: Omit<Order, "code" | "status" | "created" | "lines" | "total">) => Order;
  ready: boolean;
};
const C = createContext<Ctx>(null as never);
export const useStore = () => useContext(C);
const KEY = "sabroso-app-v1";
const code = (p: string) => p + "-" + Math.floor(1000 + Math.random() * 9000);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(KEY) || "{}"); setCart(s.cart ?? {}); setBookings(s.bookings ?? []); setOrders(s.orders ?? []); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify({ cart, bookings, orders })); }, [cart, bookings, orders, ready]);

  const add = useCallback((id: string, d = 1) => setCart((c) => { const q = Math.max(0, (c[id] ?? 0) + d); const n = { ...c, [id]: q }; if (!q) delete n[id]; return n; }), []);
  const clear = useCallback(() => setCart({}), []);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(cart).reduce((s, [id, q]) => s + (byId(id)?.price ?? 0) * q, 0);

  const addBooking: Ctx["addBooking"] = (b) => { const nb: Booking = { ...b, code: code("SAB"), status: "Pending", created: Date.now() }; setBookings((x) => [nb, ...x]); return nb; };
  const cancelBooking = (c: string) => setBookings((x) => x.map((b) => (b.code === c ? { ...b, status: "Cancelled" } : b)));
  const placeOrder: Ctx["placeOrder"] = (o) => {
    const lines = Object.entries(cart).map(([id, qty]) => ({ id, qty, name: byId(id)?.name ?? id, price: byId(id)?.price ?? 0 }));
    const no: Order = { ...o, lines, total, code: code("ORD"), status: "Sent to kitchen", created: Date.now() };
    setOrders((x) => [no, ...x]); setCart({}); return no;
  };

  const v = useMemo(() => ({ cart, count, total, add, clear, bookings, orders, addBooking, cancelBooking, placeOrder, ready }), [cart, count, total, bookings, orders, ready]); // eslint-disable-line react-hooks/exhaustive-deps
  return <C.Provider value={v}>{children}</C.Provider>;
}
