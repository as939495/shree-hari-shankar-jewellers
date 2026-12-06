"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, WHATSAPP, type Product } from "@/data/products";

function Photo({ p }: { p: Product }) {
  const [bad, setBad] = useState(!p.image);
  return bad ? <div className="ph"><span>{p.category}</span></div> : <img src={p.image} alt={p.name} loading="lazy" onError={() => setBad(true)} />;
}

export default function Collection() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<Product | null>(null);
  const list = useMemo(() => PRODUCTS.filter(p => cat === "All" || p.category === cat), [cat]);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const wa = (p: Product) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hello, I am interested in: ${p.name}`)}`;

  return (
    <main className="col">
      <header className="col-head">
        <Link href="/"><img src="/logo-dark.png" alt="Shree Hari Shankar Jewellers" /></Link>
        <h1>Our Collection</h1>
        <p>Hand-crafted gold, diamond and bridal jewellery.</p>
        <div className="pills">{CATEGORIES.map(c => <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}</div>
      </header>
      <section className="grid">
        {list.map(p => (
          <article key={p.id} className="card" onClick={() => setOpen(p)}>
            <div className="ph-wrap"><Photo p={p} /></div>
            <h3>{p.name}</h3>
            <p>{p.metal}{p.weight ? ` · ${p.weight}` : ""}</p>
          </article>
        ))}
        {!list.length && <p className="empty">No items in this category yet.</p>}
      </section>
      <footer className="col-foot"><Link href="/">← Back to home</Link></footer>

      {open && (
        <div className="modal" onClick={() => setOpen(null)}>
          <div className="sheet" onClick={e => e.stopPropagation()}>
            <button className="x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="ph-wrap big"><Photo p={open} /></div>
            <div className="info">
              <small>{open.category}</small>
              <h2>{open.name}</h2>
              <p>{open.description ?? "Visit our store to see this piece in person."}</p>
              <ul><li>Metal: {open.metal}</li>{open.weight && <li>Weight: {open.weight}</li>}{open.price && <li>Price: {open.price}</li>}</ul>
              <a className="btn" href={wa(open)} target="_blank" rel="noreferrer">Enquire on WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
