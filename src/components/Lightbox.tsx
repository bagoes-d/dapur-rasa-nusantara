import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryCategoryLabel, type GalleryItem } from "../data/gallery";

interface LightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/**
 * Lightbox — modal untuk memperbesar foto galeri.
 * Mendukung tombol panah keyboard (kiri/kanan) dan Escape untuk menutup.
 */
export default function Lightbox({ items, index, onClose, onPrev, onNext }: LightboxProps) {
  const item = items[index];

  // Navigasi keyboard + kunci scroll halaman saat modal terbuka
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-primary-dark/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Foto ${item.title}`}
    >
      {/* Tombol tutup */}
      <button
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20"
        aria-label="Tutup foto"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Tombol sebelumnya */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20"
        aria-label="Foto sebelumnya"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Tombol berikutnya */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20"
        aria-label="Foto berikutnya"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Konten foto */}
      <figure
        className="animate-zoom-in max-h-full w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[75vh] w-full rounded-2xl object-contain"
        />
        <figcaption className="mt-4 text-center">
          <p className="font-display text-lg font-bold text-cream">{item.title}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-widest text-cream/60">
            {galleryCategoryLabel[item.category]} · {index + 1} / {items.length}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
