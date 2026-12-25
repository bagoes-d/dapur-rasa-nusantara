/**
 * Testimoni simulasi untuk keperluan studi kasus.
 * Nama pelanggan bersifat fiktif.
 */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Rina Wijaya",
    role: "Mahasiswa",
    initials: "RW",
    quote:
      "Ayam gepreknya juara! Sambalnya pedasnya nampol tapi tetap gurih. Porsinya juga bikin kenyang sampai sore.",
  },
  {
    id: "t-2",
    name: "Budi Hartono",
    role: "Karyawan Swasta",
    initials: "BH",
    quote:
      "Nasi goreng spesial di sini rasanya seperti masakan sendiri di rumah, tapi lebih mantap. Tempatnya juga nyaman buat nongkrong.",
  },
  {
    id: "t-3",
    name: "Sari Melati",
    role: "Pelajar",
    initials: "SM",
    quote:
      "Es cokelatnya creamy banget, dan harganya bersahabat untuk kantong pelajar. Pasti balik lagi deh.",
  },
];
