// ✏️ CLIENT EDITS THIS FILE to add / remove jewellery.
// 1) Put the photo in /public/products (e.g. ring-01.jpg)  2) Add a line below with image: "/products/ring-01.jpg"
export const WHATSAPP = "917209961727"; // <- shop WhatsApp number with country code, no + or spaces
export const CATEGORIES = ["All", "Gold", "Diamond", "Wedding", "Exclusive"] as const;

export type Product = {
  id: string; name: string; category: Exclude<(typeof CATEGORIES)[number], "All">;
  metal: string; weight?: string; price?: string; description?: string; image?: string;
};

export const PRODUCTS: Product[] = [
  { id: "r1", name: "Rose Gold Solitaire Ring", category: "Diamond", metal: "18K Rose Gold", weight: "5.2 g", description: "Pink centre stone with pavé diamonds along the band." },
  { id: "n1", name: "Temple Gold Necklace", category: "Gold", metal: "22K Gold", weight: "32 g", description: "Traditional temple design, hand finished." },
  { id: "b1", name: "Bridal Kundan Set", category: "Wedding", metal: "22K Gold", weight: "58 g", description: "Necklace, earrings and maang tikka." },
  { id: "e1", name: "Diamond Drop Earrings", category: "Diamond", metal: "18K White Gold", weight: "4.1 g" },
  { id: "c1", name: "Heritage Gold Bangles (Pair)", category: "Gold", metal: "22K Gold", weight: "40 g" },
  { id: "x1", name: "Signature Collection Pendant", category: "Exclusive", metal: "18K Gold + Diamonds", weight: "6.8 g", description: "Made to order. Visit the store to customise." },
];
