/**
 * Data galeri foto — dikelompokkan per kategori.
 * Foto hanya ilustrasi untuk keperluan studi kasus.
 */

export type GalleryCategory = "makanan" | "minuman" | "proses" | "suasana";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
}

export const galleryCategoryLabel: Record<GalleryCategory, string> = {
  makanan: "Makanan",
  minuman: "Minuman",
  proses: "Proses Pembuatan",
  suasana: "Suasana Usaha",
};

export const galleryItems: GalleryItem[] = [
  // ---- Makanan ----
  {
    id: "g-ayam-geprek",
    title: "Ayam Geprek Sambal Bawang",
    category: "makanan",
    image:
      "https://images.pexels.com/photos/37320395/pexels-photo-37320395.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-nasi-goreng",
    title: "Nasi Goreng Spesial",
    category: "makanan",
    image:
      "https://images.pexels.com/photos/31052456/pexels-photo-31052456.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-mie-goreng",
    title: "Mie Goreng Sedap",
    category: "makanan",
    image:
      "https://images.pexels.com/photos/37090671/pexels-photo-37090671.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  // ---- Minuman ----
  {
    id: "g-es-teh",
    title: "Es Teh Manis",
    category: "minuman",
    image:
      "https://images.pexels.com/photos/7923465/pexels-photo-7923465.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-es-cokelat",
    title: "Es Cokelat Creamy",
    category: "minuman",
    image:
      "https://images.pexels.com/photos/31569964/pexels-photo-31569964.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-jus-jeruk",
    title: "Jus Jeruk Peras",
    category: "minuman",
    image:
      "https://images.pexels.com/photos/5668181/pexels-photo-5668181.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  // ---- Proses Pembuatan ----
  {
    id: "g-wok",
    title: "Memasak dengan Api Besar",
    category: "proses",
    image:
      "https://images.pexels.com/photos/10324702/pexels-photo-10324702.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-sambal",
    title: "Menyiapkan Sambal Segar",
    category: "proses",
    image:
      "https://images.pexels.com/photos/15661866/pexels-photo-15661866.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-tumis",
    title: "Menumis Bumbu Dapur",
    category: "proses",
    image:
      "https://images.pexels.com/photos/31094827/pexels-photo-31094827.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  // ---- Suasana Usaha ----
  {
    id: "g-interior-1",
    title: "Area Tempat Duduk",
    category: "suasana",
    image:
      "https://images.pexels.com/photos/30242930/pexels-photo-30242930.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-meja-sajian",
    title: "Sajian di Meja Pelanggan",
    category: "suasana",
    image:
      "https://images.pexels.com/photos/37073155/pexels-photo-37073155.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: "g-interior-2",
    title: "Suasana Ruang Makan",
    category: "suasana",
    image:
      "https://images.pexels.com/photos/14590691/pexels-photo-14590691.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];
