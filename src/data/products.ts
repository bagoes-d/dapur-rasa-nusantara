/**
 * Data produk Dapur Rasa Nusantara.
 * Harga dalam Rupiah. Gambar hanya untuk keperluan studi kasus.
 */

export interface Product {
  id: string;
  name: string;
  category: "makanan" | "minuman";
  price: number;
  description: string;
  image: string;
  badge?: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "ayam-geprek",
    name: "Ayam Geprek",
    category: "makanan",
    price: 15000,
    description:
      "Ayam crispy renyah digeprek bersama sambal bawang pedas gurih, disajikan hangat dengan nasi pulen. Level pedas bisa disesuaikan.",
    image:
      "https://images.pexels.com/photos/37320406/pexels-photo-37320406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Best Seller",
    featured: true,
  },
  {
    id: "nasi-goreng-spesial",
    name: "Nasi Goreng Spesial",
    category: "makanan",
    price: 18000,
    description:
      "Nasi goreng khas rumahan dengan bumbu rempah pilihan, telur mata sapi, dan topping melimpah. Porsi kenyang, rasa mantap.",
    image:
      "https://images.pexels.com/photos/8570300/pexels-photo-8570300.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Favorit",
    featured: true,
  },
  {
    id: "mie-goreng",
    name: "Mie Goreng",
    category: "makanan",
    price: 13000,
    description:
      "Mie goreng sedap dimasak dengan sayuran segar dan bumbu yang wangi. Pas untuk makan siang maupun teman santai sore.",
    image:
      "https://images.pexels.com/photos/37338513/pexels-photo-37338513.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    featured: true,
  },
  {
    id: "es-teh-manis",
    name: "Es Teh Manis",
    category: "minuman",
    price: 5000,
    description:
      "Teh hitam pilihan diseduh pekat, disajikan dingin dengan gula pas. Manisnya pas dan menyegarkan setiap tegukan.",
    image:
      "https://images.pexels.com/photos/38560523/pexels-photo-38560523.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "es-cokelat",
    name: "Es Cokelat",
    category: "minuman",
    price: 10000,
    description:
      "Cokelat pekat berpadu susu segar dan es serut. Legit, creamy, dan bikin nagih — pas untuk pelepas dahaga.",
    image:
      "https://images.pexels.com/photos/32469289/pexels-photo-32469289.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    badge: "Favorit",
    featured: true,
  },
  {
    id: "jus-jeruk",
    name: "Jus Jeruk",
    category: "minuman",
    price: 8000,
    description:
      "Jeruk peras asli tanpa pemanis buatan, disajikan dingin. Segar alami dan kaya vitamin C untuk menemani hari Anda.",
    image:
      "https://images.pexels.com/photos/30900665/pexels-photo-30900665.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

/** Format angka menjadi teks harga Rupiah, contoh: 15000 -> "Rp15.000" */
export const formatPrice = (value: number): string =>
  `Rp${value.toLocaleString("id-ID")}`;
