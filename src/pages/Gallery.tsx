import { useState } from "react";
import { Images, Utensils, CupSoda, Flame, Store, ZoomIn, type LucideIcon } from "lucide-react";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import {
  galleryItems,
  galleryCategoryLabel,
  type GalleryCategory,
  type GalleryItem,
} from "../data/gallery";

type GalleryFilter = "semua" | GalleryCategory;

const filters: { id: GalleryFilter; label: string; icon: LucideIcon }[] = [
  { id: "semua", label: "Semua Foto", icon: Images },
  { id: "makanan", label: "Makanan", icon: Utensils },
  { id: "minuman", label: "Minuman", icon: CupSoda },
  { id: "proses", label: "Proses Pembuatan", icon: Flame },
  { id: "suasana", label: "Suasana Usaha", icon: Store },
];

/**
 * Halaman Galeri — grid foto per kategori dengan fitur
 * lightbox untuk memperbesar gambar.
 */
export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("semua");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeFilter === "semua"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const countFor = (id: GalleryFilter) =>
    id === "semua"
      ? galleryItems.length
      : galleryItems.filter((item) => item.category === id).length;

  const changeFilter = (id: GalleryFilter) => {
    setActiveFilter(id);
    setLightboxIndex(null);
  };

  const showPrev = () =>
    setLightboxIndex((current) =>
      current === null
        ? null
        : (current - 1 + visibleItems.length) % visibleItems.length
    );

  const showNext = () =>
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % visibleItems.length
    );

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pt-44">
        <div className="pattern-dots absolute right-0 top-10 hidden h-72 w-72 opacity-70 lg:block" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
              Galeri
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Galeri <span className="italic text-secondary">Momen & Sajian</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-primary/70">
              Lihat lebih dekat hidangan kami, proses pembuatannya, dan suasana usaha.
              Klik foto untuk memperbesar.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= GRID GALERI ================= */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Filter kategori */}
          <Reveal className="flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  onClick={() => changeFilter(filter.id)}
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

          {/* Grid foto */}
          <div
            key={activeFilter}
            className="animate-fade-up mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5"
          >
            {visibleItems.map((item, index) => (
              <Reveal key={item.id} delay={index * 60}>
                <button
                  onClick={() => setLightboxIndex(index)}
                  className="group relative block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary"
                  aria-label={`Perbesar foto ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay saat hover */}
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-primary-dark/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-secondary">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                    <span className="px-4 text-center">
                      <span className="block font-display text-sm font-bold text-cream">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[10px] font-semibold uppercase tracking-widest text-cream/70">
                        {galleryCategoryLabel[item.category]}
                      </span>
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <p className="text-sm text-primary/55">
              Total {visibleItems.length} foto ditampilkan. Foto merupakan ilustrasi
              untuk keperluan studi kasus.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Lightbox (modal perbesar foto) */}
      {lightboxIndex !== null && (
        <Lightbox
          items={visibleItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </>
  );
}
