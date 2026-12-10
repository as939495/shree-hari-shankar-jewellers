// ✏️ CLIENT EDITS THIS FILE to add / remove jewellery.
// 1) Put the photo in /public/products (e.g. ring-01.jpg)  2) Add a line below with image: "/products/ring-01.jpg"
export const WHATSAPP = "917209961727"; // <- shop WhatsApp number with country code, no + or spaces
export const CATEGORIES = ["All", "Gold", "Silver", "Diamond", "Wedding", "Exclusive"] as const;

export type Product = {
  id: string; name: string; category: Exclude<(typeof CATEGORIES)[number], "All">;
  metal: string; weight?: string; price?: string; description?: string; image?: string;
};

export const PRODUCTS: Product[] = [
  { id: "g1", name: "Gold Necklace", category: "Gold", metal: "Gold", description: "Elegant layered chain necklace with a butterfly charm.", image: "/products/gold-necklace.jpg" },
  { id: "g2", name: "18K Rose Gold Fancy Chain", category: "Gold", metal: "18K Rose Gold", weight: "19.860 g", description: "Premium craftsmanship with assured purity.", image: "/products/rose-gold-fancy-chain.jpg" },
  { id: "g3", name: "18K 750 Rose Gold Bracelet", category: "Gold", metal: "18K 750 Rose Gold", weight: "15.550 g", description: "Durable, reliable and crafted to perfection.", image: "/products/rose-gold-bracelet.jpg" },
  { id: "g4", name: "18K 750 HUID Ladies Fancy Chain", category: "Gold", metal: "18K 750 HUID Gold", description: "Lightweight, durable everyday luxury.", image: "/products/ladies-fancy-chain.jpg" },
  { id: "g5", name: "Traditional Pendant", category: "Gold", metal: "22K 916 Gold", description: "Handcrafted perfection for every occasion.", image: "/products/traditional-pendant.jpg" },
  { id: "w1", name: "Antique Tika", category: "Wedding", metal: "22K 916 Gold", weight: "8.870 g", description: "Traditional elegance for every occasion.", image: "/products/antique-tika.jpg" },
  { id: "w2", name: "Antique Nath", category: "Wedding", metal: "22K Gold", weight: "5.400 g", description: "Exquisite craftsmanship with pearls and coloured stones.", image: "/products/antique-nath.jpg" },
  { id: "s1", name: "925 Silver Gents Bracelet", category: "Silver", metal: "925 Silver", description: "Pure 925 silver, expertly crafted.", image: "/products/silver-lion-bracelet.jpg" },
  { id: "s2", name: "Silver Payal (Anklet Pair)", category: "Silver", metal: "Pure Silver", weight: "Net 56.670 g", description: "A touch of tradition in every step.", image: "/products/silver-payal.jpg" },
  { id: "s3", name: "Silver Chain", category: "Silver", metal: "Premium Silver", description: "Timeless style, everyday elegance.", image: "/products/silver-chain.jpg" },
];
