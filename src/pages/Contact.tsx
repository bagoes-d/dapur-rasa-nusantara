import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Info,
  Send,
  CheckCircle2,
  X,
  ShoppingBag,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { formatPrice } from "../data/products";
import type { OrderPrefill } from "../types";

const contactInfo = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "0812-xxxx-xxxx",
    note: "Placeholder — belum terhubung",
  },
  {
    icon: Mail,
    label: "Email",
    value: "halo@dapurrasanusantara.example",
    note: "Placeholder — studi kasus",
  },
  {
    icon: MapPin,
    label: "Alamat",
    value: "Tangerang, Banten",
    note: "Lokasi simulasi",
  },
  {
    icon: Clock,
    label: "Jam Operasional",
    value: "Setiap Hari · 09.00–21.00 WIB",
    note: "Termasuk hari libur nasional",
  },
];

/** Nilai awal formulir */
const emptyForm = {
  nama: "",
  email: "",
  telepon: "",
  subjek: "",
  pesan: "",
};

type FormValues = typeof emptyForm;
type FormErrors = Partial<Record<keyof FormValues, string>>;

interface ContactProps {
  orderPrefill: OrderPrefill | null;
  onClearPrefill: () => void;
}

/**
 * Halaman Kontak — informasi kontak (placeholder) dan
 * formulir pesan dengan validasi sederhana.
 */
export default function Contact({ orderPrefill, onClearPrefill }: ContactProps) {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastSentName, setLastSentName] = useState("");

  // Isi otomatis subjek & pesan ketika pengguna menekan "Pesan Sekarang" di halaman produk
  useEffect(() => {
    if (orderPrefill) {
      setValues((prev) => ({
        ...prev,
        subjek: `Pemesanan: ${orderPrefill.name}`,
        pesan: `Halo, saya ingin memesan ${orderPrefill.name} (${formatPrice(
          orderPrefill.price
        )}). Mohon informasi ketersediaannya.`,
      }));
    }
  }, [orderPrefill]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Hapus pesan error pada field yang sedang diedit
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  /** Validasi sederhana semua field formulir */
  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (values.nama.trim().length < 3) {
      nextErrors.nama = "Nama minimal 3 karakter.";
    }
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
      nextErrors.email = "Format email tidak valid (contoh: nama@email.com).";
    }
    if (!/^[0-9+\-\s()]{9,16}$/.test(values.telepon.trim())) {
      nextErrors.telepon = "Nomor telepon tidak valid (9–16 digit).";
    }
    if (values.subjek.trim().length === 0) {
      nextErrors.subjek = "Subjek pesan wajib diisi.";
    }
    if (values.pesan.trim().length < 10) {
      nextErrors.pesan = "Isi pesan minimal 10 karakter.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setLastSentName(values.nama.trim());
    setSubmitted(true);
    setValues(emptyForm);
    onClearPrefill();
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-primary placeholder:text-primary/35 outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/25 ${
      hasError ? "border-red-400" : "border-primary/15"
    }`;

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="relative overflow-hidden pb-12 pt-32 lg:pt-44">
        <div className="pattern-dots absolute right-0 top-10 hidden h-72 w-72 opacity-70 lg:block" />
        <div className="relative mx-auto max-w-3xl px-5 text-center lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-white px-4 py-2 text-xs font-semibold text-secondary shadow-sm">
              Kontak
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
              Hubungi <span className="italic text-secondary">Dapur Rasa Nusantara</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-base leading-relaxed text-primary/70">
              Ada pertanyaan, saran, atau ingin memesan? Kirimkan pesan Anda melalui
              formulir di halaman ini.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= INFO KONTAK + FORMULIR ================= */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-5 lg:px-8">
          {/* Kolom informasi kontak */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-3xl border border-primary/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(74,44,34,0.35)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary/50">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-primary">{item.value}</p>
                    <p className="mt-0.5 text-xs text-primary/50">{item.note}</p>
                  </div>
                </div>
              ))}

              {/* Catatan placeholder */}
              <div className="flex items-start gap-3 rounded-3xl border border-sage/30 bg-sage-light/60 p-5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-sage-dark" />
                <p className="text-xs leading-relaxed text-primary/70">
                  Seluruh informasi kontak di halaman ini adalah{" "}
                  <span className="font-semibold text-primary">placeholder/simulasi</span>{" "}
                  untuk keperluan studi kasus. Nomor WhatsApp asli, email, dan akun media
                  sosial tidak dicantumkan.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Kolom formulir */}
          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-3xl border border-primary/10 bg-white p-8 shadow-[0_24px_56px_-28px_rgba(74,44,34,0.35)] lg:p-10">
              {/* Chip info pemesanan dari halaman produk */}
              {orderPrefill && !submitted && (
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary-light/60 px-4 py-3.5">
                  <p className="flex items-center gap-2 text-sm text-primary">
                    <ShoppingBag className="h-4 w-4 text-secondary" />
                    Melanjutkan pemesanan:{" "}
                    <span className="font-bold">
                      {orderPrefill.name} ({formatPrice(orderPrefill.price)})
                    </span>
                  </p>
                  <button
                    onClick={() => {
                      onClearPrefill();
                      setValues((prev) => ({ ...prev, subjek: "", pesan: "" }));
                    }}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-primary/60 transition hover:bg-white/70 hover:text-secondary"
                    aria-label="Hapus info pemesanan"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {submitted ? (
                /* ---------- Panel konfirmasi ---------- */
                <div className="animate-fade-up flex flex-col items-center py-10 text-center">
                  <span className="flex h-18 w-18 items-center justify-center rounded-full bg-sage-light text-sage-dark">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-primary">
                    Pesan Terkirim!
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-primary/70">
                    Terima kasih, <span className="font-semibold">{lastSentName}</span>.
                    Pesan Anda telah kami terima{" "}
                    <span className="italic">(simulasi untuk studi kasus)</span>. Tim
                    kami akan segera menindaklanjuti.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-cream shadow-lg shadow-secondary/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                /* ---------- Formulir pesan ---------- */
                <form onSubmit={handleSubmit} noValidate>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Kirim Pesan
                  </h2>
                  <p className="mt-1.5 text-sm text-primary/60">
                    Kolom bertanda <span className="text-secondary">*</span> wajib diisi.
                  </p>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    {/* Nama */}
                    <div>
                      <label htmlFor="nama" className="mb-2 block text-sm font-semibold text-primary">
                        Nama <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="nama"
                        name="nama"
                        type="text"
                        value={values.nama}
                        onChange={handleChange}
                        placeholder="Nama lengkap Anda"
                        className={inputClass(Boolean(errors.nama))}
                      />
                      {errors.nama && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.nama}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-semibold text-primary">
                        Email <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={values.email}
                        onChange={handleChange}
                        placeholder="nama@email.com"
                        className={inputClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>

                    {/* Nomor telepon */}
                    <div>
                      <label htmlFor="telepon" className="mb-2 block text-sm font-semibold text-primary">
                        Nomor Telepon <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="telepon"
                        name="telepon"
                        type="tel"
                        value={values.telepon}
                        onChange={handleChange}
                        placeholder="08xxxxxxxxxx"
                        className={inputClass(Boolean(errors.telepon))}
                      />
                      {errors.telepon && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.telepon}</p>
                      )}
                    </div>

                    {/* Subjek */}
                    <div>
                      <label htmlFor="subjek" className="mb-2 block text-sm font-semibold text-primary">
                        Subjek <span className="text-secondary">*</span>
                      </label>
                      <input
                        id="subjek"
                        name="subjek"
                        type="text"
                        value={values.subjek}
                        onChange={handleChange}
                        placeholder="Contoh: Pemesanan Ayam Geprek"
                        className={inputClass(Boolean(errors.subjek))}
                      />
                      {errors.subjek && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.subjek}</p>
                      )}
                    </div>

                    {/* Isi pesan */}
                    <div className="sm:col-span-2">
                      <label htmlFor="pesan" className="mb-2 block text-sm font-semibold text-primary">
                        Isi Pesan <span className="text-secondary">*</span>
                      </label>
                      <textarea
                        id="pesan"
                        name="pesan"
                        rows={5}
                        value={values.pesan}
                        onChange={handleChange}
                        placeholder="Tulis pesan Anda di sini..."
                        className={`${inputClass(Boolean(errors.pesan))} resize-none`}
                      />
                      {errors.pesan && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">{errors.pesan}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-cream shadow-lg shadow-secondary/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary-dark active:scale-95 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
