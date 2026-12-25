/**
 * Tipe data global untuk seluruh website.
 * Sengaja dipisah agar mudah dibaca pemula.
 */

/** Daftar halaman website (dipakai oleh navbar & footer) */
export type Page = "beranda" | "tentang" | "produk" | "galeri" | "lokasi" | "kontak";

/** Data produk yang dibawa ke halaman Kontak saat tombol "Pesan Sekarang" diklik */
export interface OrderPrefill {
  name: string;
  price: number;
}

/** Kategori filter di halaman Produk */
export type CategoryFilter = "semua" | "makanan" | "minuman";
