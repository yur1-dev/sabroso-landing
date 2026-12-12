export { items as menuItems, categories as menuCategories } from "./menu";

export const business = {
  name: "Sabroso",
  full: "Sabroso Cafe & Restaurant",
  phone: "0956 685 2332",
  email: "sabroso072026@gmail.com",
  address: "Lot 5 & 6 Blk 2, Golden Palm Square Subdivision, Tarlac City, 2300 Tarlac",
  followers: "2.2K",
  socials: [
    { label: "Facebook", handle: "Sabroso Cafe and Restaurant", href: "https://www.facebook.com/profile.php?id=61591611253974" },
    { label: "Messenger", handle: "Message us", href: "https://m.me/61591611253974" },
    { label: "Instagram", handle: "Coming soon", href: "#" },
    { label: "TikTok", handle: "Coming soon", href: "#" },
  ],
};

// Real VIP room packages from the client's price card.
export type Room = { id: number; name: string; pax: number; pkg: number; rate: number; consumable: number; ext: number };
export const ktv = {
  sessionHours: 3,
  rooms: [
    { id: 1, name: "VIP Room 1", pax: 16, pkg: 8000, rate: 500, consumable: 7500, ext: 1500 },
    { id: 2, name: "VIP Room 2", pax: 12, pkg: 5000, rate: 500, consumable: 4500, ext: 1000 },
    { id: 3, name: "VIP Room 3", pax: 20, pkg: 12000, rate: 1000, consumable: 11000, ext: 2000 },
  ] as Room[],
  inclusions: ["Consumable food and drinks", "3 hours use of the VIP room"],
};

// Events/promos have not been confirmed by the client yet: sample copy.
export const events = [
  { day: "MON–THU", title: "Weekday KTV Special", body: "Sample promo: discounted VIP room package on weekdays.", tag: "Promo" },
  { day: "FRI", title: "Acoustic Night", body: "Sample event: live set, coffee and comfort food.", tag: "Event" },
  { day: "SAT", title: "Barkada Package", body: "Sample promo: food set + room for big groups.", tag: "Promo" },
  { day: "SUN", title: "Family Lunch", body: "Sample event: share plates after church.", tag: "Event" },
];

export const gallery = [
  { src: "/img/cover.jpg", alt: "Sabroso signage", span: "tall" },
  { src: "/img/p3.jpg", alt: "Long table dinner", span: "" },
  { src: "/img/p4.jpg", alt: "Lunch at Sabroso", span: "" },
  { src: "/img/p2.jpg", alt: "Dinner under the arch windows", span: "tall" },
  { src: "/img/p5.jpg", alt: "Table by the glowing sign", span: "" },
  { src: "/img/p1.jpg", alt: "Friends at the long table", span: "" },
];

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");
