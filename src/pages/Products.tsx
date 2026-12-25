import { useState } from "react";
import { LayoutGrid, Utensils, CupSoda, Info, type LucideIcon } from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import { products, type Product } from "../data/products";
import type { CategoryFilter } from "../types";

const filters: { id: CategoryFilter; label: string; icon: LucideIcon }[] = [
  { id: "semua", label: "Semua Menu", icon: LayoutGrid },
  { id: "makanan", label: "Makanan", icon: Utensils },
  { id: "minuman", label: "Minuman", icon: CupSoda },
];

interface ProductsProps {
  onOrder: (product: Product) => void;
}

/**
 * Halaman Produk — daftar makanan & minuman lengkap
 * dengan filter kategori dan tombol "Pesan Sekarang".
 */
export default function Products({ onOrder }: ProductsProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("semua");

  const visibleProducts =
    activeFilter === "semua"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const countFor = (id: CategoryFilter) =>
    id === "semua" ? products.length : products.filter((p) => p.category === id).length;

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pt-44">
        <div className="pattern-dots absolute right-0 top-10 hidden h-72 w-72 opacity-70 lg:block" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
              Produk Kami
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Menu <span className="italic text-secondary">Lezat</span> dari Dapur Kami
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-primary/70">
              Semua hidangan dibuat fresh setiap hari. Pilih kategori di bawah untuk
              melihat menu makanan atau minuman.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= DAFTAR PRODUK ================= */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Filter kategori */}
          <Reveal className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                    isActive
                      ? "bg-primary text-cream shadow-lg shadow-primary/25"
                      : "border border-primary/15 bg-white text-primary/70 hover:border-secondary hover:text-secondary"
                  }`}
                >
                  <filter.icon className="h-4 w-4" />
                  {filter.label}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? "bg-secondary text-cream" : "bg-primary/10 text-primary/60"
                    }`}
                  >
                    {countFor(filter.id)}
                  </span>
                </button>
              );
            })}
          </Reveal>

          {/* Grid produk — diberi key agar animasi berulang saat filter berganti */}
          <div
            key={activeFilter}
            className="animate-fade-up mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 80} className="h-full">
                <ProductCard product={product} onOrder={onOrder} />
              </Reveal>
            ))}
          </div>

          {/* Catatan informasi */}
          <Reveal className="mt-14">
            <div className="mx-auto flex max-w-3xl items-start gap-4 rounded-2xl border border-sage/30 bg-sage-light/60 px-6 py-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" />
              <p className="text-sm leading-relaxed text-primary/75">
                Semua harga dalam Rupiah dan dapat berubah sewaktu-waktu. Tombol{" "}
                <span className="font-semibold text-primary">“Pesan Sekarang”</span>{" "}
                akan mengarahkan Anda ke halaman Kontak dengan detail pesanan yang
                sudah terisi otomatis — catatan: fitur pesan masih berupa{" "}
                <span className="font-semibold text-primary">placeholder</span> karena
                website ini adalah studi kasus.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
