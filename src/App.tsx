import { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Gallery from "./pages/Gallery";
import Location from "./pages/Location";
import Contact from "./pages/Contact";
import type { OrderPrefill, Page } from "./types";
import type { Product } from "./data/products";

/**
 * App — komponen utama yang mengatur navigasi antar 6 halaman
 * (Beranda, Tentang Kami, Produk, Galeri, Lokasi, Kontak)
 * menggunakan state sederhana.
 */
export default function App() {
  const [page, setPage] = useState<Page>("beranda");
  const [orderPrefill, setOrderPrefill] = useState<OrderPrefill | null>(null);

  /** Pindah halaman lewat navbar/footer, lalu kembali ke atas halaman */
  const navigate = useCallback((target: Page) => {
    setPage(target);
    // Data pemesanan dibersihkan jika pindah ke halaman selain Kontak
    setOrderPrefill((current) => (target === "kontak" ? current : null));
    window.scrollTo({ top: 0 });
  }, []);

  /** Tombol "Pesan Sekarang" pada produk → isi formulir Kontak otomatis */
  const handleOrder = useCallback((product: Product) => {
    setOrderPrefill({ name: product.name, price: product.price });
    setPage("kontak");
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar current={page} onNavigate={navigate} />

      <main className="flex-1">
        {page === "beranda" && <Home onNavigate={navigate} onOrder={handleOrder} />}
        {page === "tentang" && <About onNavigate={navigate} />}
        {page === "produk" && <Products onOrder={handleOrder} />}
        {page === "galeri" && <Gallery />}
        {page === "lokasi" && <Location onNavigate={navigate} />}
        {page === "kontak" && (
          <Contact
            orderPrefill={orderPrefill}
            onClearPrefill={() => setOrderPrefill(null)}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
