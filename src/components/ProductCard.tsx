import { Utensils, CupSoda, ShoppingBag } from "lucide-react";
import { formatPrice, type Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  onOrder: (product: Product) => void;
}

/**
 * ProductCard — kartu produk berisi gambar, nama, deskripsi,
 * harga, dan tombol "Pesan Sekarang".
 */
export default function ProductCard({ product, onOrder }: ProductCardProps) {
  const isMakanan = product.category === "makanan";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-primary/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-20px_rgba(74,44,34,0.4)]">
      {/* Gambar produk */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-semibold text-cream shadow-lg shadow-secondary/40">
            {product.badge}
          </span>
        )}
        <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1.5 text-[11px] font-semibold text-primary backdrop-blur-sm">
          {isMakanan ? (
            <Utensils className="h-3.5 w-3.5 text-secondary" />
          ) : (
            <CupSoda className="h-3.5 w-3.5 text-sage-dark" />
          )}
          {isMakanan ? "Makanan" : "Minuman"}
        </span>
      </div>

      {/* Detail produk */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-bold text-primary">{product.name}</h3>
        <p className="text-sm leading-relaxed text-primary/65">{product.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <span className="font-display text-2xl font-bold text-secondary">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => onOrder(product)}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-cream transition-all duration-200 hover:bg-secondary hover:shadow-lg hover:shadow-secondary/30 active:scale-95"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Pesan Sekarang
          </button>
        </div>
      </div>
    </article>
  );
}
