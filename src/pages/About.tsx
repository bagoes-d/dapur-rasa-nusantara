import {
  Target,
  ListChecks,
  CheckCircle2,
  ShieldCheck,
  Heart,
  ReceiptText,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { advantages } from "../data/advantages";
import type { Page } from "../types";

const aboutImageMain =
  "https://images.pexels.com/photos/37205607/pexels-photo-37205607.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const aboutImageSmall =
  "https://images.pexels.com/photos/41305393/pexels-photo-41305393.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";

const missionPoints = [
  "Menyajikan hidangan berkualitas dengan bahan segar dan terpilih.",
  "Menjaga kebersihan dan higienitas di seluruh proses pengolahan.",
  "Memberikan pelayanan ramah, cepat, dan mengutamakan kepuasan pelanggan.",
  "Mendukung produsen dan pemasok lokal di sekitar area usaha.",
  "Terus berinovasi tanpa meninggalkan cita rasa autentik Nusantara.",
];

const commitments = [
  {
    icon: UtensilsCrossed,
    title: "Kualitas di Setiap Porsi",
    description:
      "Rasa dan kesegaran bahan diperiksa sebelum setiap pesanan keluar dari dapur.",
  },
  {
    icon: ShieldCheck,
    title: "Kebersihan & Higienitas",
    description:
      "Dapur dan peralatan dibersihkan secara rutin mengikuti standar kebersihan.",
  },
  {
    icon: Heart,
    title: "Pelayanan Sepenuh Hati",
    description:
      "Setiap pelanggan dilayani dengan ramah, cepat, dan penuh perhatian.",
  },
  {
    icon: ReceiptText,
    title: "Harga Jujur & Transparan",
    description:
      "Harga ditampilkan apa adanya, sesuai kualitas sajian yang Anda terima.",
  },
];

interface AboutProps {
  onNavigate: (page: Page) => void;
}

/**
 * Halaman Tentang Kami — cerita usaha, visi & misi,
 * keunggulan, dan komitmen kualitas.
 */
export default function About({ onNavigate }: AboutProps) {
  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="relative overflow-hidden pb-16 pt-32 lg:pt-44">
        <div className="pattern-dots absolute right-0 top-10 hidden h-72 w-72 opacity-70 lg:block" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
              Tentang Kami
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Mengenal Lebih Dekat{" "}
              <span className="italic text-secondary">Dapur Rasa Nusantara</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-primary/70">
              Dari dapur kecil yang penuh semangat, kami menghadirkan kelezatan
              masakan Indonesia untuk menemani setiap hari pelanggan kami.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= CERITA ================= */}
      <section className="pb-20 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
          {/* Kolase gambar */}
          <Reveal className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="pattern-diamonds absolute -left-8 -top-8 h-44 w-44 rounded-3xl" />
              <img
                src={aboutImageMain}
                alt="Aneka hidangan khas Indonesia dari Dapur Rasa Nusantara"
                className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-[0_40px_80px_-30px_rgba(74,44,34,0.5)]"
              />
              <img
                src={aboutImageSmall}
                alt="Menghaluskan bumbu secara tradisional"
                className="absolute -bottom-10 -right-4 aspect-square w-36 rounded-3xl border-4 border-cream object-cover shadow-xl sm:-right-8 sm:w-48"
              />
              <div className="absolute -left-3 top-8 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
                <p className="font-display text-sm font-bold text-secondary">
                  Dari Dapur Rumah
                </p>
                <p className="text-xs text-primary/60">untuk semua orang</p>
              </div>
            </div>
          </Reveal>

          {/* Teks cerita */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
                <span className="h-px w-8 bg-secondary" />
                Cerita Kami
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
                Berawal dari Kecintaan pada Masakan Indonesia
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-primary/70">
                <p>
                  Dapur Rasa Nusantara berawal dari dapur rumah dan kecintaan pada
                  kuliner Indonesia. Kami percaya bahwa kelezatan tidak harus mahal —
                  cukup bahan segar, resep yang tepat, dan proses memasak yang penuh
                  ketelitian.
                </p>
                <p>
                  Dari menu sederhana seperti ayam geprek dan nasi goreng, kami
                  menghadirkan cita rasa autentik Nusantara dengan sentuhan yang
                  konsisten di setiap porsi. Setiap sambal digiling fresh, setiap
                  nasi dimasak pulen, dan setiap minuman dibuat saat dipesan.
                </p>
                <p>
                  Sebagai UMKM di bidang makanan dan minuman, kami terus belajar dan
                  berkembang. Bagi kami, setiap piring yang keluar dari dapur adalah
                  perwakilan dari nama baik Dapur Rasa Nusantara.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= VISI & MISI ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Arah Kami
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Visi & Misi
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {/* Visi */}
            <Reveal className="h-full">
              <div className="pattern-diamonds h-full rounded-3xl bg-sand p-8 lg:p-10">
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-secondary text-cream shadow-lg shadow-secondary/30">
                  <Target className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-primary">Visi</h3>
                <p className="mt-4 font-display text-xl italic leading-relaxed text-primary/80">
                  “Menjadi UMKM kuliner yang dikenal luas karena cita rasa autentik
                  Nusantara, kualitas bahan, serta pelayanan yang hangat dan
                  profesional.”
                </p>
              </div>
            </Reveal>

            {/* Misi */}
            <Reveal delay={120} className="h-full">
              <div className="h-full rounded-3xl border border-primary/10 bg-cream p-8 lg:p-10">
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-sage text-cream shadow-lg shadow-sage/30">
                  <ListChecks className="h-6 w-6" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold text-primary">Misi</h3>
                <ul className="mt-5 space-y-3.5">
                  {missionPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-primary/75">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sage" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Keunggulan Kami
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Yang Membuat Kami Berbeda
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => (
              <Reveal key={item.title} delay={index * 100} className="h-full">
                <div className="h-full rounded-3xl border border-primary/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(74,44,34,0.35)]">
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

      {/* ================= KOMITMEN ================= */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Komitmen Kami
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Komitmen pada Kualitas & Pelayanan
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-primary/65">
              Empat janji yang kami pegang di setiap langkah operasional usaha.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 100} className="h-full">
                <div className="h-full rounded-3xl bg-sand p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(74,44,34,0.35)]">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-sage-light text-sage-dark">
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

          <Reveal className="mt-14 text-center">
            <button
              onClick={() => onNavigate("produk")}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-cream shadow-lg shadow-secondary/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95"
            >
              Lihat Menu Kami
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
