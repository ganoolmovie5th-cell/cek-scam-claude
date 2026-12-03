import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi cek-scam.id: data yang kami kumpulkan saat kamu cek URL atau lapor penipuan, cookie Google Tag Manager, dan Vercel Analytics.",
  alternates: {
    canonical: "/privasi",
  },
  openGraph: {
    title: "Kebijakan Privasi | cek-scam.id",
    description:
      "Data yang kami kumpulkan saat kamu cek URL atau lapor penipuan, serta cookie analitik yang dipakai.",
    url: `${SITE.url}/privasi`,
    images: ["/opengraph-image"],
  },
};

export default function PrivasiPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Kebijakan Privasi</h1>
        <p className="text-sm text-gray-500 mb-8">Terakhir diperbarui: 3 Desember 2026</p>
        <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 space-y-6 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Data yang kami kumpulkan</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Cek URL:</strong> alamat website yang kamu masukkan dikirim ke server kami, lalu diteruskan ke layanan VirusTotal untuk dianalisis. VirusTotal memiliki kebijakan privasinya sendiri.
              </li>
              <li>
                <strong>Lapor penipuan:</strong> jenis penipuan, nama atau akun pelaku, platform, deskripsi, dan nominal kerugian. Kontak pelapor hanya disimpan jika kamu mengisinya dan tidak memilih anonim. Laporan disimpan di database kami dan baru tampil publik setelah diverifikasi.
              </li>
              <li>
                <strong>Database dan edukasi:</strong> halaman ini hanya menampilkan data. Pencarian dan filter berjalan di browser kamu.
              </li>
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Analitik dan cookie</h2>
            <p>
              Kami memakai Google Tag Manager dan Vercel Analytics untuk menghitung kunjungan dan memahami halaman yang paling sering dibuka. Google Tag Manager dapat memasang cookie untuk tag analitik yang dikonfigurasi di dalamnya, misalnya Google Analytics. Data yang dicatat bersifat agregat: halaman yang dibuka, jenis perangkat, browser, dan perkiraan lokasi. Kamu bisa memblokir cookie lewat pengaturan browser, dan situs tetap berfungsi.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Berbagi data</h2>
            <p>
              Kami tidak menjual data kamu. Data hanya diproses oleh penyedia layanan yang kami pakai: Supabase (penyimpanan laporan), VirusTotal (analisis URL), Google (Tag Manager), dan Vercel (hosting dan analitik).
            </p>
          </section>
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Kontak</h2>
            <p>
              Untuk pertanyaan soal privasi atau permintaan penghapusan laporan, hubungi{" "}
              <a href={`mailto:${SITE.email}`} className="text-red-600 hover:underline">{SITE.email}</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
