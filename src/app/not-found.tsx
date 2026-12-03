import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description: "Halaman yang kamu cari tidak ada atau sudah dipindahkan.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-20">
      <div className="text-6xl mb-4">🛡</div>
      <h1 className="text-3xl font-black text-gray-900 mb-2">Halaman tidak ditemukan</h1>
      <p className="text-gray-600 mb-6 max-w-md">
        Alamat yang kamu buka tidak ada atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
