import {
  MapPin,
  Clock,
  MessageCircle,
  Info,
  ExternalLink,
  Car,
  Bike,
  Bus,
  ArrowRight,
} from "lucide-react";
import Reveal from "../components/Reveal";
import type { Page } from "../types";

const operatingDays = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const directionTips = [
  {
    icon: Car,
    title: "Kendaraan Pribadi",
    description:
      "Motor dan mobil dapat parkir di area sekitar lokasi. Cukup mudah dijangkau dari jalur utama kota.",
  },
  {
    icon: Bike,
    title: "Transportasi Online",
    description:
      "Lokasi dapat dicari melalui layanan ojek online favorit Anda dengan nama “Dapur Rasa Nusantara”.",
  },
  {
    icon: Bus,
    title: "Transportasi Umum",
    description:
      "Tersedia rute transportasi umum yang beroperasi di wilayah Tangerang, Banten.",
  },
];

interface LocationProps {
  onNavigate: (page: Page) => void;
}

/**
 * Halaman Lokasi — info lokasi simulasi di Tangerang, Banten,
 * jam operasional, dan placeholder peta Google Maps.
 */
export default function Location({ onNavigate }: LocationProps) {
  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pt-44">
        <div className="pattern-dots absolute right-0 top-10 hidden h-72 w-72 opacity-70 lg:block" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
              Lokasi
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Temukan <span className="italic text-secondary">Lokasi</span> Kami
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-primary/70">
              Kami menunggu kehadiran Anda di dapur kami. Lihat informasi lokasi dan
              jam operasional di bawah ini.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= INFO + PETA ================= */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-5 lg:px-8">
          {/* Kartu informasi */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-3xl border border-primary/10 bg-white p-8 shadow-[0_24px_56px_-28px_rgba(74,44,34,0.35)]">
              <h2 className="font-display text-2xl font-bold text-primary">
                Dapur Rasa Nusantara
              </h2>
              <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-[11px] font-semibold text-secondary">
                <MapPin className="h-3.5 w-3.5" />
                Lokasi simulasi · Tangerang, Banten
              </span>

              {/* Jam operasional */}
              <div className="mt-7">
                <p className="flex items-center gap-2 text-sm font-bold text-primary">
                  <Clock className="h-4 w-4 text-sage-dark" />
                  Jam Operasional
                </p>
                <div className="mt-3 overflow-hidden rounded-2xl border border-primary/10">
                  {operatingDays.map((day, index) => (
                    <div
                      key={day}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                        index % 2 === 0 ? "bg-cream" : "bg-white"
                      }`}
                    >
                      <span className="font-medium text-primary/80">{day}</span>
                      <span className="font-semibold text-primary">09.00 – 21.00 WIB</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp placeholder */}
              <div className="mt-7">
                <p className="flex items-center gap-2 text-sm font-bold text-primary">
                  <MessageCircle className="h-4 w-4 text-sage-dark" />
                  WhatsApp
                </p>
                <p className="mt-2 rounded-2xl bg-cream px-4 py-3 text-sm text-primary/70">
                  0812-xxxx-xxxx{" "}
                  <span className="text-xs text-primary/45">(placeholder — studi kasus)</span>
                </p>
              </div>

              {/* Catatan simulasi */}
              <div className="mt-auto pt-7">
                <div className="flex items-start gap-3 rounded-2xl border border-sage/30 bg-sage-light/60 px-4 py-4">
                  <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sage-dark" />
                  <p className="text-xs leading-relaxed text-primary/70">
                    Alamat jalan, titik koordinat, dan nomor kontak asli sengaja tidak
                    dicantumkan karena lokasi ini bersifat simulasi untuk keperluan
                    studi kasus UMKM.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Placeholder Google Maps */}
          <Reveal delay={120} className="lg:col-span-3">
            <div className="pattern-map-grid relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-3xl bg-sage-light ring-1 ring-primary/10">
              {/* Dekorasi "jalan" */}
              <div className="absolute left-0 top-[30%] h-7 w-full -rotate-2 bg-white/70" />
              <div className="absolute left-0 top-[62%] h-5 w-full rotate-1 bg-white/60" />
              <div className="absolute left-[28%] top-0 h-full w-6 rotate-6 bg-white/60" />
              <div className="absolute right-[18%] top-0 h-full w-8 -rotate-3 bg-white/60" />
              {/* Dekorasi "gedung / area hijau" */}
              <div className="absolute left-[6%] top-[12%] h-24 w-28 rounded-2xl bg-sage/25" />
              <div className="absolute bottom-[16%] left-[10%] h-16 w-24 rounded-2xl bg-sage/20" />
              <div className="absolute right-[8%] top-[14%] h-20 w-32 rounded-2xl bg-secondary/15" />
              <div className="absolute bottom-[12%] right-[24%] h-24 w-24 rounded-2xl bg-sand" />

              {/* Penanda lokasi */}
              <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-6 py-14">
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <span className="animate-ping-soft absolute h-20 w-20 rounded-full bg-secondary/40" />
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl">
                    <MapPin className="h-8 w-8 text-secondary" />
                  </span>
                </div>
                <div className="rounded-2xl bg-white px-5 py-3 text-center shadow-lg">
                  <p className="font-display text-sm font-bold text-primary">
                    Dapur Rasa Nusantara
                  </p>
                  <p className="mt-0.5 text-xs text-primary/60">
                    Tangerang, Banten (lokasi simulasi)
                  </p>
                </div>
              </div>

              {/* Chip jam + tombol peta */}
              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-xs font-semibold text-primary shadow-lg backdrop-blur">
                <Clock className="h-4 w-4 text-sage-dark" />
                Buka setiap hari · 09.00–21.00 WIB
              </div>
              <div className="absolute bottom-5 right-5">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Tangerang%2C+Banten"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-cream shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary"
                >
                  Buka di Google Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-primary/50 shadow-sm">
                Placeholder Peta
              </span>
            </div>
          </Reveal>
        </div>

        {/* ================= CARA MENUJU ================= */}
        <div className="mx-auto mt-16 max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary">
              <span className="h-px w-8 bg-secondary" />
              Cara Menuju
              <span className="h-px w-8 bg-secondary" />
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
              Mudah Dijangkau dari Segala Arah
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {directionTips.map((tip, index) => (
              <Reveal key={tip.title} delay={index * 100} className="h-full">
                <div className="h-full rounded-3xl border border-primary/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(74,44,34,0.35)]">
                  <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-sage-light text-sage-dark">
                    <tip.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-primary">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/65">
                    {tip.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 text-center">
            <button
              onClick={() => onNavigate("kontak")}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-cream shadow-lg shadow-secondary/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95"
            >
              Hubungi Kami
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
