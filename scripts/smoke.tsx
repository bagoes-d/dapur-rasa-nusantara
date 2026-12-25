/**
 * PENGUJIAN FUNGSIONAL WEBSITE DAPUR RASA NUSANTARA
 * Merender aplikasi secara nyata di jsdom lalu menguji interaksi:
 * navigasi, filter produk & galeri, lightbox, tombol pesan, dan validasi form.
 *
 * Jalankan: node /tmp/smoke.cjs  (hasil bundle dari esbuild)
 */
import "./dom-setup";
import dom from "./dom-setup";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "../src/App";

/* ---------- util pengujian ---------- */
const doc = dom.window.document;
const win = dom.window as unknown as {
  Event: typeof Event;
  MouseEvent: typeof MouseEvent;
  KeyboardEvent: typeof KeyboardEvent;
  HTMLInputElement: object;
  HTMLTextAreaElement: object;
};

const results: Array<{ name: string; ok: boolean; detail?: string }> = [];
let passed = 0;
let failed = 0;

async function test(name: string, fn: () => Promise<boolean | string> | boolean | string) {
  try {
    // penting: fungsi pengujian boleh async, jadi harus di-await agar hasilnya benar
    const outcome = await fn();
    const ok = outcome === true;
    if (ok) passed++;
    else failed++;
    results.push({ name, ok, detail: ok ? undefined : String(outcome) });
    console.log(`${ok ? "✅ LULUS " : "❌ GAGAL"}  ${name}${ok ? "" : `  → ${outcome}`}`);
  } catch (error) {
    failed++;
    const message = error instanceof Error ? error.message : String(error);
    results.push({ name, ok: false, detail: message });
    console.log(`❌ GAGAL  ${name}  → THROW: ${message}`);
    if (error instanceof Error && error.stack) {
      console.log(error.stack.split("\n").slice(1, 6).join("\n"));
    }
  }
}

const all = (selector: string) => Array.from(doc.querySelectorAll(selector));
const byText = (text: string, selector = "button") =>
  all(selector).find((el) => (el.textContent ?? "").trim().includes(text));

async function click(el: Element | undefined, label = "") {
  if (!el) throw new Error(`Elemen tidak ditemukan: ${label}`);
  await act(async () => {
    el.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

/** Mengisi nilai input/textarea lewat native setter agar onChange React terpicu */
function setValue(selector: string, value: string) {
  const el = doc.querySelector(selector) as HTMLInputElement | HTMLTextAreaElement | null;
  if (!el) throw new Error(`Elemen ${selector} tidak ditemukan di halaman ini`);
  const proto =
    el.tagName === "TEXTAREA" ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
  // gunakan getOwnPropertyDescriptor, JANGAN proto.value (itu akan memanggil getter pada prototype)
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  if (!setter) throw new Error(`Native setter untuk ${selector} tidak tersedia`);
  setter.call(el, value);
  el.dispatchEvent(new win.Event("input", { bubbles: true }));
}

/** Teks gabungan hanya dari kartu produk (mengabaikan footer & navbar) */
const cardText = () =>
  Array.from(doc.querySelectorAll("article"))
    .map((a) => a.textContent ?? "")
    .join(" ");

async function submitForm() {
  const form = doc.querySelector("form");
  if (!form) throw new Error("Formulir tidak ditemukan");
  await act(async () => {
    form.dispatchEvent(new win.Event("submit", { bubbles: true, cancelable: true }));
  });
}

const bodyText = () => (doc.body.textContent ?? "").replace(/\s+/g, " ");

/* ---------- render aplikasi ---------- */
const container = doc.getElementById("root") as HTMLElement;
let root: Root;
await act(async () => {
  root = createRoot(container);
  root.render(<App />);
});

console.log("\n════════ A. NAVIGASI ANTAR HALAMAN ════════");

await test("Halaman awal adalah Beranda dengan hero 'Cita Rasa'", () =>
  bodyText().includes("Cita Rasa") && bodyText().includes("Nusantara")
    ? true
    : "hero beranda tidak muncul");

await test("Navbar memiliki 6 tautan halaman", () => {
  const labels = ["Beranda", "Tentang Kami", "Produk", "Galeri", "Lokasi", "Kontak"];
  const missing = labels.filter((l) => !byText(l, "header button"));
  return missing.length === 0 ? true : `hilang di navbar: ${missing.join(", ")}`;
});

await test("Tombol 'Lihat Menu' pada hero mengarah ke halaman Produk", async () => {
  await click(byText("Lihat Menu"), "tombol Lihat Menu");
  return bodyText().includes("Menu") && doc.querySelectorAll("article").length === 6
    ? true
    : "halaman produk tidak terbuka / kartu tidak 6";
});

await test("Navigasi ke Tentang Kami berfungsi", async () => {
  await click(byText("Tentang Kami", "header button"), "nav Tentang Kami");
  return bodyText().includes("Mengenal Lebih Dekat") && bodyText().includes("Visi")
    ? true
    : "konten Tentang tidak muncul";
});

await test("Navigasi ke Produk berfungsi (6 produk tampil)", async () => {
  await click(byText("Produk", "header button"), "nav Produk");
  const cards = doc.querySelectorAll("article").length;
  return cards === 6 ? true : `kartu produk = ${cards}, seharusnya 6`;
});

await test("Navigasi ke Galeri berfungsi (12 foto tampil)", async () => {
  await click(byText("Galeri", "header button"), "nav Galeri");
  const photos = all('button[aria-label^="Perbesar foto"]').length;
  return photos === 12 ? true : `jumlah foto = ${photos}, seharusnya 12`;
});

await test("Navigasi ke Lokasi berfungsi (jam operasional + 7 hari)", async () => {
  await click(byText("Lokasi", "header button"), "nav Lokasi");
  const rows = all("table, div").filter((el) => /Senin|Minggu/.test(el.textContent ?? "")).length;
  return bodyText().includes("09.00 – 21.00 WIB") && rows > 0
    ? true
    : "jam operasional tidak ditemukan";
});

await test("Navigasi ke Kontak berfungsi (formulir ada)", async () => {
  await click(byText("Kontak", "header button"), "nav Kontak");
  return doc.querySelector("form") ? true : "formulir tidak ditemukan";
});

await test("Footer dapat dipakai berpindah halaman (klik menu andalan → Produk)", async () => {
  await click(byText("Ayam Geprek", "footer button"), "footer Ayam Geprek");
  const cards = doc.querySelectorAll("article").length;
  return cards === 6 ? true : `footer tidak mengarah ke Produk (kartu=${cards})`;
});

console.log("\n════════ B. FILTER KATEGORI PRODUK ════════");

await test("Filter 'Minuman' menampilkan 3 produk dan menyembunyikan makanan", async () => {
  await click(byText("Produk", "header button"), "nav Produk");
  await click(byText("Minuman"), "filter Minuman");
  const cards = doc.querySelectorAll("article").length;
  const text = cardText();
  const ok = cards === 3 && text.includes("Es Teh Manis") && !text.includes("Ayam Geprek");
  return ok ? true : `kartu=${cards}, Ayam Geprek di kartu=${text.includes("Ayam Geprek")}`;
});

await test("Filter 'Makanan' menampilkan 3 produk dan menyembunyikan minuman", async () => {
  await click(byText("Makanan"), "filter Makanan");
  const cards = doc.querySelectorAll("article").length;
  const text = cardText();
  const ok = cards === 3 && text.includes("Ayam Geprek") && !text.includes("Es Teh Manis");
  return ok ? true : `kartu=${cards}, Es Teh Manis di kartu=${text.includes("Es Teh Manis")}`;
});

await test("Filter 'Semua Menu' mengembalikan 6 produk", async () => {
  await click(byText("Semua Menu"), "filter Semua Menu");
  const cards = doc.querySelectorAll("article").length;
  return cards === 6 ? true : `kartu=${cards}, seharusnya 6`;
});

console.log("\n════════ C. TOMBOL 'PESAN SEKARANG' ════════");

await test("'Pesan Sekarang' membawa pengguna ke halaman Kontak", async () => {
  const button = all("article button").find((b) => (b.textContent ?? "").includes("Pesan Sekarang"));
  await click(button, "tombol Pesan Sekarang pada produk");
  return doc.querySelector("form") && bodyText().includes("Kirim Pesan")
    ? true
    : "tidak berpindah ke halaman Kontak";
});

await test("Detail pesanan terisi otomatis (nama produk + harga) di form", () => {
  const subjek = doc.querySelector("#subjek") as HTMLInputElement | null;
  const pesan = doc.querySelector("#pesan") as HTMLTextAreaElement | null;
  const chip = bodyText().includes("Melanjutkan pemesanan");
  const ok =
    Boolean(subjek?.value.includes("Ayam Geprek")) &&
    Boolean(pesan?.value.includes("Rp15.000")) &&
    chip;
  return ok ? true : `subjek="${subjek?.value}", chip=${chip}`;
});

await test("Tombol X pada chip berhasil menghapus info pemesanan", async () => {
  const close = doc.querySelector('button[aria-label="Hapus info pemesanan"]');
  await click(close, "tombol X chip");
  const subjek = doc.querySelector("#subjek") as HTMLInputElement | null;
  return (subjek?.value ?? "") === "" && !bodyText().includes("Melanjutkan pemesanan")
    ? true
    : "chip / subjek tidak terhapus";
});

console.log("\n════════ D. VALIDASI FORMULIR KONTAK ════════");

await test("Formulir dikosongkan lalu submit → ditolak & error tampil", async () => {
  setValue("#nama", "");
  setValue("#email", "");
  setValue("#telepon", "");
  setValue("#subjek", "");
  setValue("#pesan", "");
  await submitForm();
  const errors = all("p").filter((p) => (p.textContent ?? "").match(/wajib diisi|minimal|tidak valid/));
  const rejected = !bodyText().includes("Pesan Terkirim!");
  return errors.length > 0 && rejected
    ? true
    : `jumlah pesan error=${errors.length}, form tetap terkirim=${!rejected}`;
});

await test("Error validasi muncul untuk kelima field (nama, email, telepon, subjek, pesan)", () => {
  const text = bodyText();
  const checks = [
    "Nama minimal 3 karakter",
    "Format email tidak valid",
    "Nomor telepon tidak valid",
    "Subjek pesan wajib diisi",
    "Isi pesan minimal 10 karakter",
  ];
  const missing = checks.filter((msg) => !text.includes(msg));
  return missing.length === 0 ? true : `pesan error hilang untuk: ${missing.join(", ")}`;
});

await test("Email dengan format salah tetap ditolak", async () => {
  setValue("#nama", "Budi Santoso");
  setValue("#email", "email-salah");
  setValue("#telepon", "081234567890");
  setValue("#subjek", "Pertanyaan Menu");
  setValue("#pesan", "Saya ingin menanyakan ketersediaan menu.");
  await submitForm();
  const text = bodyText();
  return text.includes("Format email tidak valid") && !text.includes("Pesan Terkirim!")
    ? true
    : "email tidak valid diterima";
});

await test("Formulir terisi valid berhasil dikirim & konfirmasi tampil", async () => {
  setValue("#email", "budi@example.com");
  await submitForm();
  const text = bodyText();
  return text.includes("Pesan Terkirim!") && text.includes("Budi Santoso")
    ? true
    : "konfirmasi pengiriman tidak muncul";
});

await test("Tombol 'Kirim Pesan Lain' mengembalikan formulir kosong", async () => {
  await click(byText("Kirim Pesan Lain"), "tombol Kirim Pesan Lain");
  const nama = doc.querySelector("#nama") as HTMLInputElement | null;
  return Boolean(doc.querySelector("form")) && (nama?.value ?? "") === ""
    ? true
    : "formulir tidak kembali / masih terisi";
});

console.log("\n════════ E. GALERI: FILTER & LIGHTBOX ════════");

await test("Filter galeri 'Minuman' menampilkan 3 foto", async () => {
  await click(byText("Galeri", "header button"), "nav Galeri");
  await click(byText("Minuman"), "filter galeri Minuman");
  const photos = all('button[aria-label^="Perbesar foto"]').length;
  return photos === 3 ? true : `foto=${photos}, seharusnya 3`;
});

await test("Filter galeri 'Proses Pembuatan' menampilkan 3 foto", async () => {
  await click(byText("Proses Pembuatan"), "filter Proses Pembuatan");
  const photos = all('button[aria-label^="Perbesar foto"]').length;
  return photos === 3 ? true : `foto=${photos}, seharusnya 3`;
});

await test("Filter galeri 'Suasana Usaha' menampilkan 3 foto", async () => {
  await click(byText("Suasana Usaha"), "filter Suasana Usaha");
  const photos = all('button[aria-label^="Perbesar foto"]').length;
  return photos === 3 ? true : `foto=${photos}, seharusnya 3`;
});

await test("Filter galeri 'Semua Foto' mengembalikan 12 foto", async () => {
  await click(byText("Semua Foto"), "filter Semua Foto");
  const photos = all('button[aria-label^="Perbesar foto"]').length;
  return photos === 12 ? true : `foto=${photos}, seharusnya 12`;
});

await test("Klik foto membuka lightbox (modal perbesar)", async () => {
  await click(all('button[aria-label^="Perbesar foto"]')[0], "foto pertama");
  const dialog = doc.querySelector('[role="dialog"]');
  return dialog && bodyText().includes("1 / 12") ? true : "lightbox tidak terbuka";
});

await test("Tombol panah kanan memindahkan ke foto berikutnya (2 / 12)", async () => {
  await click(doc.querySelector('[aria-label="Foto berikutnya"]'), "panah kanan");
  return bodyText().includes("2 / 12") ? true : "indeks foto tidak bertambah";
});

await test("Tombol panah kiri kembali ke foto sebelumnya (1 / 12)", async () => {
  await click(doc.querySelector('[aria-label="Foto sebelumnya"]'), "panah kiri");
  return bodyText().includes("1 / 12") ? true : "indeks foto tidak berkurang";
});

await test("Tombol Escape menutup lightbox", async () => {
  await act(async () => {
    win.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  });
  return doc.querySelector('[role="dialog"]') ? false : true;
});

await test("Tombol X juga dapat menutup lightbox", async () => {
  await click(all('button[aria-label^="Perbesar foto"]')[2], "foto ketiga");
  await click(doc.querySelector('[aria-label="Tutup foto"]'), "tombol X lightbox");
  return doc.querySelector('[role="dialog"]') ? false : true;
});

console.log("\n════════ F. KONTEN & KEBIJAKAN KONTAK ════════");

await test("Halaman Lokasi memuat nama, lokasi, jam, peta placeholder, dan catatan simulasi", async () => {
  await click(byText("Lokasi", "header button"), "nav Lokasi");
  const text = bodyText();
  const checks = [
    "Dapur Rasa Nusantara",
    "Tangerang, Banten",
    "09.00 – 21.00 WIB",
    "Placeholder Peta",
    "simulasi",
  ];
  const missing = checks.filter((c) => !text.includes(c));
  return missing.length === 0 ? true : `konten hilang: ${missing.join(", ")}`;
});

await test("Tidak ada alamat jalan / koordinat yang dikarang", () => {
  const text = bodyText();
  const suspicious = ["Jl. ", "Jalan ", "No. ", "Kecamatan", "Kelurahan", "6.2", "-6.2", "latitude"];
  const found = suspicious.filter((s) => text.includes(s));
  return found.length === 0 ? true : `ditemukan: ${found.join(", ")}`;
});

await test("Nomor WhatsApp sengaja di-mask sebagai placeholder", async () => {
  await click(byText("Kontak", "header button"), "nav Kontak");
  const text = bodyText();
  return text.includes("0812-xxxx-xxxx") && text.includes("placeholder")
    ? true
    : "placeholder WhatsApp tidak ditampilkan dengan benar";
});

await test("Tidak ada akun media sosial fiktif (@handle)", () => {
  const handles = all("*").filter((el) => /^@[A-Za-z0-9_.]+$/.test((el.textContent ?? "").trim()));
  return handles.length === 0 ? true : `ditemukan handle: ${handles.length}`;
});

console.log("\n════════ G. KESEHATAN HALAMAN (tidak kosong) ════════");

const pages: Array<[string, string, string]> = [
  ["Beranda", "Beranda", "Cita Rasa"],
  ["Tentang Kami", "Tentang Kami", "Visi"],
  ["Produk", "Produk", "Ayam Geprek"],
  ["Galeri", "Galeri", "Suasana Usaha"],
  ["Lokasi", "Lokasi", "Jam Operasional"],
  ["Kontak", "Kontak", "Kirim Pesan"],
];

for (const [label, nav, marker] of pages) {
  await test(`Halaman ${label} tidak kosong (>200 karakter)`, async () => {
    await click(byText(nav, "header button"), `nav ${nav}`);
    const text = bodyText();
    const ok = text.length > 200 && text.includes(marker);
    return ok ? true : `panjang teks=${text.length}, penanda "${marker}" ada=${text.includes(marker)}`;
  });
}

await test("Footer selalu hadir di setiap halaman", () => Boolean(doc.querySelector("footer")));

/* ---------- selesai ---------- */
console.log("\n════════════════════════════════════════");
console.log(`TOTAL: ${passed + failed} pengujian`);
console.log(`✅ LULUS: ${passed}`);
console.log(`❌ GAGAL: ${failed}`);
console.log("════════════════════════════════════════");

await act(async () => root!.unmount());

if (failed > 0) process.exit(1);
