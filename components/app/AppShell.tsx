"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreProvider, useStore } from "@/lib/store";
import { peso } from "@/lib/data";
import { Icon } from "./ui";

const tabs = [
  { href: "/app", label: "Home", icon: "home" },
  { href: "/app/menu", label: "Menu", icon: "menu" },
  { href: "/app/reserve", label: "Reserve", icon: "cal" },
  { href: "/app/activity", label: "Activity", icon: "list" },
];

function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { count, total } = useStore();
  const active = (h: string) => (h === "/app" ? path === "/app" : path.startsWith(h));
  const showBar = count > 0 && path !== "/app/cart" && !path.startsWith("/app/reserve");
  return (
    <div className="a-root">
      <header className="a-top">
        <Link href="/app" className="a-brand"><img src="/img/crest-gold.png" alt="" /><span>Sabroso</span></Link>
        <nav className="a-links">
          {tabs.map((t) => <Link key={t.href} href={t.href} className={active(t.href) ? "on" : ""}>{t.label}</Link>)}
        </nav>
        <div className="a-top-r">
          <Link href="/" className="a-site">Website</Link>
          <Link href="/app/cart" className="a-cart" aria-label="Open order">
            <Icon n="bag" />{count > 0 && <i>{count}</i>}
          </Link>
        </div>
      </header>
      <main className="a-main">{children}</main>
      {showBar && (
        <Link href="/app/cart" className="a-bar">
          <span><b>{count}</b> {count === 1 ? "item" : "items"}</span><span>View order</span><strong>{peso(total)}</strong>
        </Link>
      )}
      <nav className="a-tabs" aria-label="Main">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href} className={active(t.href) ? "on" : ""}><Icon n={t.icon} /><span>{t.label}</span></Link>
        ))}
      </nav>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return <StoreProvider><Shell>{children}</Shell></StoreProvider>;
}
