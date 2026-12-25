import {
  ChefHat,
  Leaf,
  BadgePercent,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

/**
 * Keunggulan usaha — dipakai di halaman Home dan Tentang Kami.
 */
export interface Advantage {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const advantages: Advantage[] = [
  {
    icon: ChefHat,
    title: "Rasa Autentik Nusantara",
    description:
      "Bumbu diolah dengan resep khas Indonesia yang dijaga keaslian rasanya, mirip masakan rumahan.",
  },
  {
    icon: Leaf,
    title: "Bahan Segar & Berkualitas",
    description:
      "Bahan dipilih setiap hari untuk memastikan setiap sajian tetap segar dan lezat.",
  },
  {
    icon: BadgePercent,
    title: "Harga Bersahabat",
    description:
      "Mulai Rp5.000, cocok untuk pelajar, mahasiswa, maupun keluarga tanpa mengorbankan kualitas.",
  },
  {
    icon: HeartHandshake,
    title: "Pelayanan Cepat & Ramah",
    description:
      "Dilayani dengan senyum dan disajikan tanpa menunggu lama, meski sedang ramai.",
  },
];
