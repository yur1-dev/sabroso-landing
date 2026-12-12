import type { Metadata } from "next";
import AppShell from "@/components/app/AppShell";
import "./app.css";

export const metadata: Metadata = { title: "Sabroso · Order & Reserve", description: "Order food, book a VIP KTV room or reserve a table at Sabroso Cafe & Restaurant, Tarlac City." };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
