import { useEffect, useState } from "react";
import { Menu, X, UtensilsCrossed, ShoppingBag } from "lucide-react";
import type { Page } from "../types";

const navLinks: { id: Page; label: string }[] = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang Kami" },
  { id: "produk", label: "Produk" },
  { id: "galeri", label: "Galeri" },
  { id: "lokasi", label: "Lokasi" },
  { id: "kontak", label: "Kontak" },
];

interface NavbarProps {
  current: Page;
  onNavigate: (page: Page) => void;
}

/**
 * Navbar — navigasi utama website, lengkap dengan logo,
 * menu desktop, tombol "Pesan Sekarang", dan menu mobile.
 */
export default function Navbar({ current, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek bayangan pada navbar ketika halaman di-scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goTo = (page: Page) => {
    setOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-cream/95 shadow-[0_4px_30px_-12px_rgba(74,44,34,0.35)] backdrop-blur-md"
          : "bg-cream/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => goTo("beranda")}
          className="group flex items-center gap-3"
          aria-label="Ke halaman beranda"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-cream shadow-lg shadow-secondary/30 transition-transform duration-300 group-hover:-rotate-6">
            <UtensilsCrossed className="h-6 w-6" />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-display text-lg font-bold text-primary">
              Dapur Rasa
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary">
              Nusantara
            </span>
          </span>
        </button>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => goTo(link.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  current === link.id
                    ? "bg-primary text-cream shadow-md shadow-primary/25"
                    : "text-primary/75 hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Tombol CTA desktop */}
        <button
          onClick={() => goTo("kontak")}
          className="hidden items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-cream shadow-lg shadow-secondary/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark lg:inline-flex"
        >
          <ShoppingBag className="h-4 w-4" />
          Pesan Sekarang
        </button>

        {/* Tombol menu mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/10 bg-white text-primary lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Panel menu mobile */}
      {open && (
        <div className="animate-fade-up border-t border-primary/10 bg-cream px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => goTo(link.id)}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    current === link.id
                      ? "bg-primary text-cream"
                      : "text-primary/80 hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => goTo("kontak")}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-cream shadow-lg shadow-secondary/30"
          >
            <ShoppingBag className="h-4 w-4" />
            Pesan Sekarang
          </button>
        </div>
      )}
    </header>
  );
}
