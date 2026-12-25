import { UtensilsCrossed, Clock, MapPin, MessageCircle } from "lucide-react";
import type { Page } from "../types";

const exploreLinks: { id: Page; label: string }[] = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "produk", label: "Produk" },
  { id: "galeri", label: "Galeri" },
  { id: "lokasi", label: "Lokasi" },
  { id: "kontak", label: "Kontak" },
];

const menuLinks = [
  "Ayam Geprek",
  "Nasi Goreng Spesial",
  "Mie Goreng",
  "Es Teh Manis",
  "Es Cokelat",
  "Jus Jeruk",
];

interface FooterProps {
  onNavigate: (page: Page) => void;
}

/**
 * Footer — bagian bawah website berisi identitas usaha,
 * navigasi cepat, menu andalan, dan info kontak.
 */
export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="pattern-diamonds-light bg-primary-dark text-cream/80">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Kolom brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-cream">
                <UtensilsCrossed className="h-6 w-6" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-bold text-cream">Dapur Rasa</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary-light">
                  Nusantara
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cream/65">
              UMKM di bidang makanan dan minuman yang menghadirkan cita rasa
              autentik Nusantara dengan bahan segar dan harga bersahabat.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-cream/85">
              <Clock className="h-4 w-4 text-secondary-light" />
              Buka setiap hari · 09.00–21.00 WIB
            </div>
          </div>

          {/* Kolom navigasi */}
          <div>
            <h3 className="font-display text-base font-bold text-cream">Jelajahi</h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-cream/65 transition-colors hover:text-secondary-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom menu andalan */}
          <div>
            <h3 className="font-display text-base font-bold text-cream">Menu Andalan</h3>
            <ul className="mt-4 space-y-2.5">
              {menuLinks.map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate("produk")}
                    className="text-sm text-cream/65 transition-colors hover:text-secondary-light"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom kontak */}
          <div>
            <h3 className="font-display text-base font-bold text-cream">Hubungi Kami</h3>
            <ul className="mt-4 space-y-4 text-sm text-cream/65">
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                <span>
                  WhatsApp
                  <span className="block text-xs text-cream/45">
                    0812-xxxx-xxxx (placeholder)
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                <span>
                  Tangerang, Banten
                  <span className="block text-xs text-cream/45">
                    Lokasi simulasi untuk studi kasus
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary-light" />
                <span>
                  Senin – Minggu
                  <span className="block text-xs text-cream/45">09.00–21.00 WIB</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Garis pemisah + copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center md:flex-row md:text-left">
          <p className="text-xs text-cream/55">
            © {new Date().getFullYear()} Dapur Rasa Nusantara. Seluruh konten bersifat
            simulasi untuk keperluan studi kasus UMKM.
          </p>
          <p className="text-xs text-cream/55">
            Dibuat dengan semangat kuliner Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}
