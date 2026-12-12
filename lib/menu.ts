// Real Sabroso menu, transcribed from the client's menu cards.
export type Item = { id: string; name: string; price: number; cat: string; sub?: string; desc?: string; img?: string; tag?: string; price2?: number; note?: string };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const d = (n: string) => `/img/dishes/${n}.jpg`;
const out: Item[] = [];
function add(cat: string, sub: string | undefined, name: string, price: number, extra: Partial<Item> = {}) {
  out.push({ id: slug(cat + "-" + name), name, price, cat, sub, ...extra });
}

// ---- Signature drinks
add("Signature", undefined, "Pistachio Creamcheese", 249, { img: d("pistachio"), tag: "Signature", desc: "Creamy pistachio blend topped with whipped cream and crushed pistachios" });
add("Signature", undefined, "Cinnamon Cold Foam", 199, { img: d("cinnamon"), tag: "Signature", desc: "Espresso under a silky cinnamon cold foam" });
add("Signature", undefined, "Sea-Salt Moch Cloud", 209, { img: d("seasalt"), tag: "Signature", desc: "Mocha with sea-salt cloud and chocolate drizzle" });

// ---- Coffee
const hot = "Hot/Iced Coffee";
add("Coffee", hot, "Americano", 120);
add("Coffee", hot, "Cafe Latte", 180, { note: "hot", desc: "Hot" });
add("Coffee", hot, "Cappuccino", 180);
add("Coffee", hot, "Caramel Macchiato", 185, { img: d("caramel-macchiato") });
add("Coffee", hot, "Hazelnut Latte", 180);
add("Coffee", hot, "Honey Oat Latte", 185, { img: d("honey-oat") });
add("Coffee", hot, "Mocha Latte", 185, { img: d("mocha") });
add("Coffee", hot, "Roasted Almond", 180);
add("Coffee", hot, "Spanish Latte", 180);
add("Coffee", hot, "White Choco Mocha", 185);
add("Coffee", "Non-Coffee", "Horchata", 170);
add("Coffee", "Non-Coffee", "Luscious Chocolate", 170);
const mt = "Matcha Series";
add("Coffee", mt, "Dirty Matcha (milky)", 185);
add("Coffee", mt, "Dirty Matcha (ceremonial)", 210);
add("Coffee", mt, "Matcha Latte (milky)", 170);
add("Coffee", mt, "Matcha Latte (ceremonial)", 185);
add("Coffee", mt, "Matcha Blueberry", 185);
add("Coffee", mt, "Matcha Oreo", 185);
add("Coffee", mt, "Matcha Sea-salt", 185);
add("Coffee", mt, "Strawberry Matcha", 185);
add("Coffee", "Iced Lattes", "Blueberry Latte", 185);
add("Coffee", "Iced Lattes", "Strawberry Latte", 185);

// ---- Refreshers
const ft = "Fresh Fruit Tea (iced)";
add("Refreshers", ft, "Guava Berry Tea", 180);
add("Refreshers", ft, "Honey Peach Tea", 180);
add("Refreshers", ft, "Orange Lemon Basil Tea", 185, { img: d("lemon-basil") });
add("Refreshers", ft, "Orange Mint Ginger Tea", 185);
add("Refreshers", ft, "Lemongrass Orange Mint Tea", 185);
add("Refreshers", ft, "Orange Sunset Tea", 180, { img: d("orange-sunset") });
add("Refreshers", ft, "Passion Fruit Tea", 180);
const ht = "Hot Tea";
add("Refreshers", ht, "Black Tea", 120);
add("Refreshers", ht, "Breakfast Tea", 120);
add("Refreshers", ht, "Chamomile Tea", 120);
add("Refreshers", ht, "Honey Citron Tea", 150);
add("Refreshers", ht, "Jasmine Green Tea", 125);
add("Refreshers", ht, "Pure Green Tea", 125);
const fr = "Frappe";
add("Refreshers", fr, "Almond Frappe", 190);
add("Refreshers", fr, "Blueberry Frappe", 185);
add("Refreshers", fr, "Butterscotch Biscoff", 190);
add("Refreshers", fr, "Caramel Frappe", 190);
add("Refreshers", fr, "Chocolate Frappe", 185);
add("Refreshers", fr, "Cookies and Cream", 185);
add("Refreshers", fr, "Java Chips", 185);
add("Refreshers", fr, "Strawberry Frappe", 185, { img: d("strawberry-frappe") });
const sm = "Seasonal Smoothies";
add("Refreshers", sm, "Watermelon", 185);
add("Refreshers", sm, "Mango", 190);
add("Refreshers", sm, "Banana", 185);

// ---- Burgers & Wraps
const sauce = "fries on the side with sriracha mayo dip";
add("Burgers & Wraps", "Burgers", "Classic Burger", 199, { img: d("classic-burger"), desc: `Beef patty, tomato, lettuce, cucumber, honey mustard sauce, ${sauce}` });
add("Burgers & Wraps", "Burgers", "Sabroso Burger", 299, { img: d("sabroso-burger"), tag: "House special", desc: `Double beef patty, bacon, cheddar cheese, lettuce, caramelized onion, truffle bbq sauce, ${sauce}` });
add("Burgers & Wraps", "Burgers", "Crispy Chicken Burger", 249, { desc: `Crispy chicken, lettuce, red coleslaw, garlic sauce, ${sauce}` });
add("Burgers & Wraps", "Wraps", "Beef Wrap", 249, { img: d("wraps"), desc: `Marinated savory beef, tomato, lettuce, cucumber, onions, honey garlic sauce, ${sauce}` });
add("Burgers & Wraps", "Wraps", "Chicken Wrap", 229, { desc: `Grilled marinated chicken, tomato, lettuce, cucumber, onions, honey garlic sauce, ${sauce}` });
add("Burgers & Wraps", "Wraps", "Sabroso Wrap", 279, { desc: `Marinated beef and grilled chicken, tomato, lettuce, cucumber, onions, honey garlic sauce, ${sauce}` });

// ---- Pizza (12")
add("Pizza", '12" pizza', 'Chicken BBQ Pizza 12"', 429, { img: d("chicken-bbq-pizza"), desc: "Grilled chicken, mozzarella, red onion, bell peppers, BBQ sauce" });
add("Pizza", '12" pizza', 'Four Cheese Pizza 12"', 399, { desc: "Mozzarella, cheddar, parmesan, cream cheese, with honey sauce" });
add("Pizza", '12" pizza', 'Sabroso Pizza 12"', 469, { img: d("sabroso-pizza"), tag: "House special", desc: "Pepperoni, mozzarella, mushrooms, grilled chicken, beef balls, bell peppers, Sabroso sauce" });
add("Pizza", '12" pizza', 'White Pizza 12"', 429, { img: d("white-pizza"), desc: "Cream cheese, spinach, and garlic white sauce" });

// ---- Premium Plates
const pl = "Entrées";
const plNote = "Comes with buttered vegetables, pickled onion and your choice of mashed potato or garlic rice";
add("Premium Plates", pl, "Lemon Butter Herb Salmon", 459, { img: d("salmon"), desc: "Seared salmon steak seasoned with lemon and garlic salt, basted with butter and rosemary", note: plNote });
add("Premium Plates", pl, "Honey Garlic Grilled Salmon", 459, { desc: "Seared salmon steak seasoned with salt and pepper, coated with honey garlic glaze", note: plNote });
add("Premium Plates", pl, "Mongolian Beef", 399, { img: d("mongolian"), desc: "Slow-cooked marinated beef steak with bell pepper and mushroom", note: plNote });
add("Premium Plates", pl, "Salisbury Steak", 369, { desc: "2pc grilled beef patty topped with mushroom gravy and a sunny egg", note: plNote });
add("Premium Plates", pl, "Chicken Peri-Peri", 399, { desc: "Oven-cooked quarter leg chicken basted with homemade peri-peri, chimichurri on the side", note: plNote });
add("Premium Plates", pl, "Chicken Parmigiana", 369, { img: d("parmigiana"), desc: "Parsley and parm coated crispy chicken fillet with marinara and melted mozzarella", note: plNote });
add("Premium Plates", pl, "Baby Back Ribs in Hickory Sauce", 459, { img: d("ribs"), desc: "Four-hour slow-cooked pork ribs in rich hickory sauce", note: plNote });
add("Premium Plates", pl, "Braised Pork Belly", 369, { desc: "Chinese braised pork belly glazed with Chinese cooking wine reduction, steamed bokchoy", note: plNote });

// ---- Pasta
const pa = "Pasta / Noodles";
add("Pasta", pa, "Chicken Pesto Pasta", 359, { img: d("pesto"), desc: "Linguine in homemade pesto with grilled chicken breast and garlic bread" });
add("Pasta", pa, "Pasta Bolognese", 359, { desc: "Rigatoni in savory, tangy red sauce with beef meatballs and garlic bread" });
add("Pasta", pa, "Toowoomba Pasta", 389, { img: d("toowoomba"), desc: "Linguine in creamy cheesy gochugaru sauce with shrimp, shimeji and garlic bread" });
add("Pasta", pa, "Truffle Pasta", 389, { desc: "Linguine in creamy truffle sauce with shiitake, parmesan and garlic bread" });
add("Pasta", pa, "Tuyo Pasta", 369, { desc: "Linguine in light tuyo sauce with tuyo gourmet on top and garlic bread" });
add("Pasta", pa, "Seafood Cantonegra", 359, { img: d("cantonegra"), desc: "Squid ink egg noodles with sautéed highland vegetables, shrimp and squid" });

// ---- Salads & Soup
add("Salads & Soup", "Salads", "Caesar Salad", 369, { img: d("caesar"), desc: "Romaine, croutons, parmesan, homemade classic caesar dressing" });
add("Salads & Soup", "Salads", "Garden Salad", 369, { img: d("salad-garden"), desc: "Mixed greens, red cabbage, cucumber, carrots, corn, grapes, cherry tomatoes, creamy balsamic" });
add("Salads & Soup", "Salads", "Sabroso Salad", 379, { desc: "Mixed greens with pomelo, ripe mango, walnuts, red cabbage, lemon vinaigrette" });
add("Salads & Soup", "Soup", "Pumpkin Soup", 289, { img: d("soups"), desc: "Fresh pumpkin puree with cream, crispy onion and blanched carrots" });
add("Salads & Soup", "Soup", "Shimeji Mushroom Brocc Soup", 299, { desc: "Creamy soup of fresh shimeji and broccoli, topped with croutons" });
add("Salads & Soup", "Soup", "Seafood Tom Yum", 319, { desc: "Mixed fresh seafoods in classic tom yum soup" });

// ---- Finger Foods
const ff = "Finger foods";
add("Finger Foods", ff, "Crispy Fried Wonton Shrimp", 429, { img: d("wonton-shrimp"), desc: "Shrimp wrapped in wonton, stuffed with mozzarella and capsicum, sweet chili dip" });
add("Finger Foods", ff, "Chicken Wings (6pc)", 329, { desc: "Honey garlic, garlic parmesan, soy garlic, spicy buffalo, yangnyeom, teriyaki or classic with gravy" });
add("Finger Foods", ff, "Fish and Chips", 369, { img: d("fish-chips"), desc: "Whole crispy cream dory with tartar sauce and fries" });
add("Finger Foods", ff, "Sabroso Nacho", 329, { img: d("sabroso-nacho"), tag: "KTV favourite", desc: "Corn chips, ground beef, red cabbage, cucumber, tomato, nacho cheese, garlic sauce, jalapeño, olives" });
add("Finger Foods", ff, "Taco Trio", 299, { img: d("taco-trio"), desc: "Ground beef, red cabbage, cucumber, tomato, lettuce, nacho cheese and garlic sauce" });
add("Finger Foods", ff, "Savory Loaded Fries", 329, { img: d("loaded-fries"), desc: "Crinkle-cut fries with bbq and cheese sauce, topped with bacon bits" });
add("Finger Foods", ff, "Truffle Parmesan Fries", 329, { img: d("truffle-fries"), desc: "Crinkle-cut fries with truffle sauce and parmesan" });

// ---- Breakfast & A la carte
add("Breakfast", "Breakfast plate", "Pinoy Favorites", 329, { img: d("pinoy-favorites"), desc: "Garlic rice, fried egg, longanisa, choice of daing bangus or beef tapa" });
add("Breakfast", "Breakfast plate", "Western Classics", 349, { img: d("western-classics"), desc: "Garlic rice or french toast, scrambled egg, mixed veggies, mashed potato, choice of bacon or sausage" });
add("Breakfast", "À la carte", "Baked Bangus", 399, { desc: "Creamy cheesy baked boneless bangus with tomato and parsley" });
add("Breakfast", "À la carte", "Grilled Squid", 399, { img: d("grilled-squid"), desc: "Stuffed with tomato, onion and herbs, spiced vinegar dip" });
add("Breakfast", "À la carte", "Whole Peri-Peri Chicken", 649, { img: d("peri-peri"), tag: "To share", desc: "Oven-cooked whole chicken basted with homemade peri-peri, chimichurri on the side" });

// ---- Rice
add("Rice", "Rice bowls", "Beef Rice Bowl", 229, { img: d("beef-bowl"), desc: "Braised beef with vegetable rice" });
add("Rice", "Rice bowls", "Chicken Rice Bowl", 199, { desc: "Chicken katsu with vegetable rice" });
add("Rice", "Rice bowls", "Pork Rice Bowl", 199, { img: d("pork-bowl"), desc: "Crispy pork belly with vegetable rice" });
add("Rice", "Rice bowls", "Shrimp Rice Bowl", 219, { img: d("shrimp-bowl"), desc: "Crispy fried wonton shrimp with vegetable rice" });
add("Rice", "Rice platter", "Curry Rice", 319, { img: d("curry-rice"), desc: "Curry umami rice topped with crispy pork and onions" });
add("Rice", "Rice platter", "Mi Goreng Rice", 299, { img: d("mi-goreng"), desc: "Savory kepap manis rice with fried egg, cucumber, tomatoes and chicharap" });
add("Rice", "Rice platter", "Pineapple Rice", 349, { img: d("pineapple-rice"), desc: "Sweet and tangy rice with shrimp and mixed veggies" });
add("Rice", "Rice platter", "Steamed Rice Platter", 269);
add("Rice", "Rice platter", "Steamed Rice Cup", 60);
add("Rice", "Rice platter", "Garlic Rice Cup", 65);

// ---- Bundles
add("Bundles", "Pulutan", "Pulutan Platter A", 549, { desc: "Chicken wings, 3 flavors (12 pc)" });
add("Bundles", "Pulutan", "Pulutan Platter B", 649, { desc: "Garlic nuts, chicharap, fritos calamari, shanghai rolls" });
add("Bundles", "Food sets", "Food Set A (good for 10)", 4500, { desc: "Chicken peri-peri, fish and chips, grilled squid, chicken wings, Toowoomba pasta, Sabroso nacho, Sabroso pizza, four cheese pizza, truffle fries, 2 steamed rice platters, 2 Coke 1.5L" });
add("Bundles", "Food sets", "Food Set B (good for 5)", 3000, { desc: "Wonton shrimp, baked fish, chicken wings, seafood cantonegra, white pizza, savory loaded fries, Sabroso nacho, steamed rice platter, Coke 1.5L" });

// ---- Bottled drinks
add("Bottled Drinks", "Beer & cocktails", "Red Horse", 129, { price2: 699, desc: "Bottle / bucket" });
add("Bottled Drinks", "Beer & cocktails", "San Mig Apple", 119, { price2: 649, desc: "Bottle / bucket" });
add("Bottled Drinks", "Beer & cocktails", "San Mig Light", 119, { price2: 649, desc: "Bottle / bucket" });
add("Bottled Drinks", "Beer & cocktails", "Smirnoff Mule", 119, { price2: 649, desc: "Bottle / bucket" });
add("Bottled Drinks", "Softdrinks", "Coke (1.5L)", 160);
add("Bottled Drinks", "Softdrinks", "Royal (1.5L)", 160);
add("Bottled Drinks", "Softdrinks", "Sprite (1.5L)", 160);

export const items = out;
export const categories = ["Signature", "Coffee", "Refreshers", "Burgers & Wraps", "Pizza", "Premium Plates", "Pasta", "Salads & Soup", "Finger Foods", "Breakfast", "Rice", "Bundles", "Bottled Drinks"];
export const addOns = [
  { name: "Oat Milk (add)", price: 40 }, { name: "Oat Milk (change milk)", price: 50 }, { name: "Whole Milk (add)", price: 40 },
  { name: "Whip Cream", price: 30 }, { name: "Sauce / Syrup", price: 30 }, { name: "Strawberry Pearls / Choco Chips", price: 35 }, { name: "Espresso Shot", price: 60 },
];
export const byId = (id: string) => items.find((i) => i.id === id);
export const featured = ["signature-pistachio-creamcheese", "pizza-sabroso-pizza-12", "burgers-wraps-sabroso-burger", "premium-plates-baby-back-ribs-in-hickory-sauce", "pasta-toowoomba-pasta", "finger-foods-sabroso-nacho", "signature-sea-salt-moch-cloud", "breakfast-whole-peri-peri-chicken"];
