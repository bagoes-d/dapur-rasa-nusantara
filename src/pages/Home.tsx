import {
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Clock,
  Star,
  MessageCircle,
} from "lucide-react";
import Reveal from "../components/Reveal";
import ProductCard from "../components/ProductCard";
import { products, type Product } from "../data/products";
import { advantages } from "../data/advantages";
import { testimonials } from "../data/testimonials";
import type { Page } from "../types";

const heroImage =
  "https://images.pexels.com/photos/37052500/pexels-photo-37052500.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const heroImageSmall =
  "https://images.pexels.com/photos/31052456/pexels-photo-31052456.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const heroStats = [
  { value: "6", label: "Menu Andalan" },
  { value: "Rp5rb", label: "Harga Mulai Dari" },
  { value: "7 Hari", label: "Buka Setiap Minggu" },
];

interface HomeProps {
  onNavigate: (page: Page) => void;
  onOrder: (product: Product) => void;
}

/**
 * Halaman Home — hero, keunggulan, produk unggulan,
 * testimoni simulasi, dan call to action.
 */
export default function Home({ onNavigate, onOrder }: HomeProps) {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden pb-24 pt-32 lg:pb-28 lg:pt-44">
        {/* Dekorasi latar */}
        <div className="pattern-dots absolute right-0 top-16 hidden h-80 w-80 opacity-70 lg:block" />
        <div className="absolute -left-24 top-40 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:gap-12 lg:px-8">
          {/* Teks hero */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
                <Sparkles className="h-4 w-4" />
                UMKM Kuliner Indonesia · Tangerang, Banten
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 font-display text-4xl font-bold leading-[1.15] text-primary sm:text-5xl xl:text-[3.6rem]">
                Cita Rasa <span className="italic text-secondary">Nusantara</span>,
                Hadir di Setiap Sajian
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-primary/70">
                Dapur Rasa Nusantara adalah usaha makanan dan minuman yang menghadirkan
                hidangan khas Indonesia — dari ayam geprek yang pedas nampol hingga es
                cokelat yang creamy. Semua dibuat fresh setiap hari dengan bahan
                terpilih dan harga yang bersahabat.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate("produk")}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-secondary/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95"
                >
                  Lihat Menu
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onNavigate("kontak")}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 bg-white/70 px-7 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:border-primary hover:bg-primary hover:text-cream active:scale-95"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Pesan Sekarang
                </button>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="border-l-2 border-secondary/40 pl-4">
                    <dt className="font-display text-2xl font-bold text-primary sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-primary/60">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Visual hero */}
          <Reveal delay={200} className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full border-2 border-secondary/30" />
              <div className="pattern-diamonds absolute -bottom-8 -right-8 h-44 w-44 rounded-3xl" />
              <img
                src={heroImage}
                alt="Aneka sajian khas Dapur Rasa Nusantara"
                className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-[0_40px_80px_-30px_rgba(74,44,34,0.5)]"
              />
              <img
                src={heroImageSmall}
                alt="Nasi goreng spesial dengan telur mata sapi"
                className="absolute -bottom-10 -left-4 aspect-square w-36 rounded-3xl border-4 border-cream object-cover shadow-xl sm:-left-10 sm:w-48"
              />
              {/* Kartu melayang: jam operasional */}
              <div className="animate-float-slow absolute -right-3 top-10 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-light text-sage-dark">
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold text-primary">
                    Buka Setiap Hari
                  </span>
                  <span className="block text-xs text-primary/60">09.00–21.00 WIB</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Kenapa Kami
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Keunggulan Dapur Rasa Nusantara
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Empat alasan mengapa pelanggan betah kembali ke dapur kami.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <Reveal key={item.title} delay={index * 100} className="h-full">
                <div className="h-full rounded-3xl border border-primary/10 bg-cream p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(74,44,34,0.35)]">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/65">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRODUK UNGGULAN ================= */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                <span className="h-px w-8 bg-secondary" />
                Menu Andalan
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
                Produk Unggulan Kami
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-primary/65">
                Sajian paling dicari pelanggan — dibuat fresh, disajikan hangat, dan
                selalu konsisten rasanya.
              </p>
            </div>
            <button
              onClick={() => onNavigate("produk")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary/15 px-6 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:border-secondary hover:bg-secondary hover:text-cream"
            >
              Lihat Semua Menu
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.id} delay={index * 100} className="h-full">
                <ProductCard product={product} onOrder={onOrder} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONI ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Testimoni
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Kata Pelanggan Kami
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Kesan pelanggan setelah mencoba sajian dari dapur kami.
            </p>
            <span className="mt-4 inline-block rounded-full bg-sand px-4 py-1.5 text-[11px] font-medium text-primary/60">
              Testimoni simulasi untuk keperluan studi kasus
            </span>
          </Reveal>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.id} delay={index * 120} className="h-full">
                <figure className="flex h-full flex-col rounded-3xl border border-primary/10 bg-cream p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(74,44,34,0.35)]">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-primary/75">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-primary/10 pt-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage text-sm font-bold text-cream">
                      {item.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-primary">
                        {item.name}
                      </span>
                      <span className="block text-xs text-primary/55">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="pb-20 pt-20 lg:pb-28 lg:pt-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <div className="pattern-diamonds-light relative overflow-hidden rounded-[2.5rem] bg-primary-dark px-6 py-16 text-center text-cream sm:px-12 lg:py-20">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-secondary/25 blur-3xl" />
              <div className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-sage/25 blur-3xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-cream/85">
                  <MessageCircle className="h-4 w-4 text-secondary-light" />
                  Siap melayani Anda setiap hari
                </span>
                <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-bold leading-snug sm:text-4xl">
                  Siap Mencoba Cita Rasa Nusantara?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cream/70">
                  Pesan sekarang dan rasakan sendiri kelezatan hidangan khas Indonesia
                  yang dibuat dengan sepenuh hati.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    onClick={() => onNavigate("kontak")}
                    className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 text-sm font-semibold text-cream shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Pesan Sekarang
                  </button>
                  <button
                    onClick={() => onNavigate("produk")}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-cream/30 px-7 py-3 text-sm font-semibold text-cream transition-all duration-200 hover:border-cream hover:bg-cream hover:text-primary active:scale-95"
                  >
                    Lihat Menu
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
