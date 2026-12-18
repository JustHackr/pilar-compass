import Link from "next/link";
import { SCHOOL } from "@/config/school";

export default function NotFound() {
  return (
    <div className="page-wrap" style={{ paddingTop: 64, paddingBottom: 64, maxWidth: 600 }}>
      <p className="eyebrow">{SCHOOL.productName} · 404</p>
      <h1 className="page-title" style={{ marginTop: 8 }}>
        Halaman tidak ditemukan
      </h1>
      <p className="lede" style={{ marginTop: 12, marginBottom: 24 }}>
        Tautan yang kamu buka tidak tersedia atau sudah dipindahkan. Kembali ke beranda untuk
        melanjutkan belajar di {SCHOOL.productName}.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link href="/" className="btn-primary">
          Kembali ke Beranda
        </Link>
        <Link href="/tka" className="btn-secondary">
          Latihan TKA
        </Link>
        <Link href="/osn" className="btn-secondary">
          Bank Soal OSN
        </Link>
      </div>
    </div>
  );
}
