import type { Metadata } from "next";
import Link from "next/link";
import { SCHOOL } from "@/config/school";

export const metadata: Metadata = {
  title: `Kebijakan Privasi · ${SCHOOL.productName}`,
  description: `Data apa yang disimpan ${SCHOOL.productName} dan bagaimana data itu digunakan.`,
};

const sectionStyle = { marginTop: 28 } as const;
const listStyle = { marginTop: 8, paddingLeft: 20, lineHeight: 1.7 } as const;

export default function PrivacyPage() {
  return (
    <div className="page-wrap" style={{ paddingTop: 48, paddingBottom: 64, maxWidth: 760 }}>
      <p className="eyebrow">{SCHOOL.productName} · {SCHOOL.name}</p>
      <h1 className="page-title" style={{ marginTop: 8 }}>
        Kebijakan Privasi
      </h1>
      <p className="lede" style={{ marginTop: 12 }}>
        {SCHOOL.productName} adalah alat belajar untuk siswa {SCHOOL.name}: latihan TKA dan OSN,
        pencari lomba, buku pelajaran, dan kalkulator kecocokan universitas. Halaman ini menjelaskan
        data apa yang kami simpan dan untuk apa data itu dipakai.
      </p>

      <section style={sectionStyle}>
        <h2>Data yang kami simpan</h2>
        <ul style={listStyle}>
          <li>
            <strong>Email sekolah (@{SCHOOL.emailDomain})</strong>, dari akun Google atau kode
            masuk 6 digit yang dikirim ke email tersebut. Hanya akun @{SCHOOL.emailDomain} yang
            bisa masuk.
          </li>
          <li>
            <strong>Nama tampilan dan profil belajar</strong>, seperti nama, umur, kelas, dan mata
            pelajaran pilihan yang kamu isi saat onboarding, serta foto profil jika kamu
            mengunggahnya.
          </li>
          <li>
            <strong>Nilai latihan dan aktivitas belajar</strong>, seperti pelajaran yang
            diselesaikan, XP, penguasaan materi, hasil tryout dan latihan OSN, streak, serta
            catatan aktivitas di dalam aplikasi.
          </li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2>Untuk apa data digunakan</h2>
        <ul style={listStyle}>
          <li>Mengenali akunmu dan menjaga progres belajarmu tetap tersimpan.</li>
          <li>Menampilkan progres, streak, dan peringkat di papan peringkat sekolah dan kelas.</li>
          <li>Membantu guru dan admin sekolah melihat perkembangan belajar siswa.</li>
          <li>Mengirim kode masuk 6 digit ke email sekolahmu.</li>
        </ul>
      </section>

      <section style={sectionStyle}>
        <h2>Login dengan Google</h2>
        <p style={{ marginTop: 8, lineHeight: 1.7 }}>
          Jika kamu masuk dengan Google, kami hanya menerima alamat email, nama, dan foto profil
          dasar dari akun Google-mu untuk membuat sesi masuk. Kami tidak membaca email, Drive,
          atau data Google lainnya.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2>Berbagi data</h2>
        <p style={{ marginTop: 8, lineHeight: 1.7 }}>
          Kami <strong>tidak menjual</strong> data siswa dan <strong>tidak membagikannya kepada
          pihak ketiga</strong> untuk iklan atau pemasaran. Data hanya disimpan di penyedia
          hosting dan basis data yang menjalankan {SCHOOL.productName}.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2>Cookie</h2>
        <p style={{ marginTop: 8, lineHeight: 1.7 }}>
          Kami memakai cookie sesi yang diperlukan agar kamu tetap masuk. Cookie ini tidak dipakai
          untuk pelacakan iklan.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2>Pertanyaan atau penghapusan data</h2>
        <p style={{ marginTop: 8, lineHeight: 1.7 }}>
          Untuk pertanyaan tentang data pribadimu atau untuk meminta data dihapus, hubungi{" "}
          <a href={`mailto:${SCHOOL.contactEmail}`}>{SCHOOL.contactEmail}</a>.
        </p>
      </section>

      <div style={{ marginTop: 36 }}>
        <Link href="/" className="btn-primary">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
