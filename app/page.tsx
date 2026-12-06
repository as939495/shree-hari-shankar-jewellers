"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { WHATSAPP } from "@/data/products";
const Experience = dynamic(() => import("../components/Experience"), { ssr: false });

const ADDRESS = "RPS Nagar, Kaliket Nagar, Mainpura, Patna, Bihar 801503";
const PHONE_TEXT = "+91 72099 61727";

export default function Page() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Shree Hari Shankar Jewellers, " + ADDRESS)}`;
  return (
    <main>
      <Experience />

      <section className="story">
        <h2>Made slowly, to be kept for generations.</h2>
        <p>At Shree Hari Shankar Jewellers, every piece begins as a sketch and ends in the hands of a master craftsman. Gold, diamond and bridal jewellery, made with care for the moments your family will remember.</p>
        <Link href="/collection" className="btn">View our collection</Link>
      </section>

      <section className="visit">
        <small>Visit our store</small>
        <h2>Come see it in person.</h2>
        <address>{ADDRESS}</address>
        <div className="actions">
          <a className="btn" href={maps} target="_blank" rel="noreferrer">Get directions</a>
          <a className="btn ghost" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello, I would like to visit your store.")}`} target="_blank" rel="noreferrer">WhatsApp us</a>
          <a className="btn ghost" href={`tel:+${WHATSAPP}`}>Call {PHONE_TEXT}</a>
        </div>
      </section>

      <footer className="foot">
        <img src="/logo-dark.png" alt="Shree Hari Shankar Jewellers" />
        <p>© {new Date().getFullYear()} Shree Hari Shankar Jewellers. All rights reserved.</p>
      </footer>
    </main>
  );
}
