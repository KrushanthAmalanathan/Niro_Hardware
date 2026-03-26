"use client";

import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import Container from "../ui/Container";

type Product = {
  id: string;
  name: string;
  price: string; // keep as string for now (ex: "LKR 2,950")
  tag: string;   // ex: "Fast moving"
  img: string;   // put images in /public/images/products/...
};

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Nippon Weatherbond (1L)",
    price: "Request price",
    tag: "Exterior paint",
    img: "/images/products/sample-1.png",
  },
  {
    id: "p2",
    name: "Bosch Drill Bit Set (X-Line)",
    price: "Request price",
    tag: "Tools",
    img: "/images/products/sample-2.png",
  },
  {
    id: "p3",
    name: "Makita Grinding Disc (4\")",
    price: "Request price",
    tag: "Construction",
    img: "/images/products/sample-3.png",
  },
  {
    id: "p4",
    name: "Hettich Drawer Channel (Pair)",
    price: "Request price",
    tag: "Fittings",
    img: "/images/products/sample-4.png",
  },
  {
    id: "p5",
    name: "3M Masking Tape (24mm)",
    price: "Request price",
    tag: "Finishing",
    img: "/images/products/sample-5.png",
  },
  {
    id: "p6",
    name: "Kansai Putty (1kg)",
    price: "Request price",
    tag: "Wall prep",
    img: "/images/products/sample-6.png",
  },
];

function productHref(id: string) {
  return `/products/${encodeURIComponent(id)}`;
}

function Card({ p }: { p: Product }) {
  return (
    <Link
      href={productHref(p.id)}
      className="group relative w-[280px] shrink-0 rounded-3xl border border-white/10 bg-white/5 p-4 hover:border-white/20 hover:bg-white/10 transition"
      title={p.name}
    >
      <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40">
        <Image
          src={p.img}
          alt={p.name}
          fill
          className="object-cover opacity-90 group-hover:opacity-100 transition"
          sizes="280px"
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="text-xs text-white/60">{p.tag}</div>
        <div className="rounded-full border border-white/10 bg-black/30 px-2 py-1 text-[11px] text-white/70">
          Best seller
        </div>
      </div>

      <div className="mt-2 text-sm font-semibold text-white/90">
        {p.name}
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="text-sm text-white/70">{p.price}</div>
        <div className="text-sm text-white/70 group-hover:text-white transition">
          View →
        </div>
      </div>
    </Link>
  );
}

export default function BestSellersMarquee() {
  const list = [...PRODUCTS, ...PRODUCTS]; // seamless

  return (
   <section className="border-t border-white/10 py-20 md:py-24">
  <Container>

    {/* Header */}
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold md:text-4xl">
          Best sellers
        </h2>

        <p className="mt-3 text-white/70">
          Most requested items this month — ideal for daily site work and home upgrades.
          Ask for bulk pricing or availability.
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          href="/contact"
          className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm hover:bg-white/10"
        >
          Request Bulk Price
        </Link>

        <Link
          href="/products"
          className="rounded-full bg-white text-black px-5 py-2 text-sm font-medium"
        >
          See All Products
        </Link>
      </div>

    </div>

    {/* Product slider */}
    <div className="mt-10">
      {/* your product carousel here */}
    </div>

  </Container>
</section>
  );
}
