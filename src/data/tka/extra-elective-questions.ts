import type { TkaQuestion } from "@/lib/tka/scoring";

/**
 * Verified G12 TKA elective questions ingested from /workspace/pilar-compass-catalogue/new-sources.json:
 * - Bahasa Indonesia Tingkat Lanjut: defantri.com (2026)
 * - Bahasa Inggris Tingkat Lanjut: defantri.com (2026)
 * - Antropologi: ambisbelajar.com (2026)
 * - Informatika: sonora.id (2025)
 */
export const GRADE12_EXTRA_ELECTIVE_QUESTIONS: TkaQuestion[] = [
  {
    "id": "bil-l-01",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati wacana berikut ini! \n Perubahan iklim merupakan fenomena global yang semakin mendapat perhatian masyarakat internasional. Laporan Intergovernmental Panel on Climate Change (IPCC) menyebutkan bahwa kenaikan suhu bumi terutama disebabkan oleh emisi gas rumah kacA Kondisi ini memicu berbagai masalah, seperti cuaca ekstrem, krisis pangan, dan banjir rob di daerah pesisir.\n\n Untuk menghadapi tantangan tersebut, pemerintah mendorong program mitigasi dan adaptasi. Mitigasi dilakukan dengan mengurangi penggunaan bahan bakar fosil, mengganti energi dengan sumber terbarukan, serta memperluas penghijauan kotA Adaptasi dilakukan dengan menyesuaikan pola tanam, membangun tanggul laut, dan mengelola air secara efisien.\n\n Selain itu, regulasi yang ketat diperlukan agar aktivitas industri tidak merusak lingkungan. Namun, regulasi akan berjalan efektif jika ada kolaborasi antara pemerintah, swasta, dan masyarakat. Kesadaran publik juga sangat penting, misalnya dengan mengurangi plastik sekali pakai, menggunakan transportasi umum, serta mendukung produk ramah lingkungan.\n\n Melalui kombinasi mitigasi, adaptasi, regulasi, dan kolaborasi, diharapkan Indonesia dapat lebih siap menghadapi dampak perubahan iklim yang semakin kompleks.\n\n \n Sumber wacana di atas ditulis sebagai bahan soal try out dengan inspirasi dari laporan Intergovernmental Panel on Climate Change (IPCC), Kementerian Lingkungan Hidup dan Kehutanan RI, serta beberapa publikasi lingkungan dari WHO, Kompas, dan BBC dengan beberapa perubahan.\n \n\nManakah pasangan kata berikut yang keduanya merupakan kata serapan dalam wacana?...",
    "choices": [
      "Mitigasi-rob",
      "daptasi-tanggul",
      "fisien-regulasi",
      "Ramah-adaptasi",
      "Krisis-pesisir"
    ],
    "key": 2,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): C. fisien-regulasi",
    "source": "latihan"
  },
  {
    "id": "bil-l-02",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks berikut ini! \n Dalam dekade terakhir, gaya hidup modern telah memengaruhi pola kesehatan masyarakat. Tingginya konsumsi makanan cepat saji dan minuman tinggi gula berhubungan erat dengan meningkatnya kasus obesitas. Kondisi ini bukan hanya masalah penampilan, tetapi juga faktor risiko bagi penyakit serius seperti diabetes mellitus tipe 2 dan penyakit kardiovaskular.\n\n Menurut laporan World Health Organization (WHO, 2023), lebih dari 1 miliar orang di dunia mengalami obesitas, termasuk anak-anak dan remaja. WHO menekankan pentingnya intervensi sejak dini melalui promosi pola makan sehat dan aktivitas fisik teratur. Misalnya, program kampanye kesehatan yang mengedukasi masyarakat tentang pentingnya membaca label gizi sebelum membeli produk makanan.\n\n \nSelain pola makan, aspek kesehatan mental juga tidak boleh diabaikan. Tekanan dari pekerjaan, tuntutan akademis, hingga pengaruh media sosial dapat memicu stres kronis. Jika tidak ditangani, stres berpotensi menimbulkan gangguan tidur, penurunan imunitas, hingga depresi. Oleh karena itu, praktik relaksasi seperti meditasi, yoga, atau teknik pernapasan dalam dianjurkan untuk menjaga keseimbangan mental.\n\n Pemerintah, tenaga medis, dan masyarakat perlu bekerja sama dalam mendorong penerapan prinsip preventif. Fokus utama adalah mencegah penyakit muncul, bukan hanya mengobati setelah terjadi. Dengan langkah komprehensif, mulai dari edukasi, regulasi makanan, hingga akses olahraga publik yang memadai, diharapkan derajat kesehatan masyarakat dapat meningkat. Jika kesadaran kolektif terbentuk, maka visi hidup sehat seutuhnya bukan sekadar wacana, melainkan realitas yang bisa dicapai bersama.\n\n \n Kata serapan komprehensif yang terdapat pada paragraf terakhir memiliki arti...",
    "choices": [
      "Langkah yang sederhana dan praktis",
      "Upaya yang menyeluruh dan mencakup banyak aspek",
      "Program yang bersifat sementara dan terbatas",
      "Tindakan darurat yang dilakukan saat krisis",
      "Metode tunggal yang fokus pada satu bidang"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Upaya yang menyeluruh dan mencakup banyak aspek",
    "source": "latihan"
  },
  {
    "id": "bil-l-03",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah wacana berikut ini! \n Indonesia dikenal sebagai negara dengan keragaman budaya yang luar biasa. Berdasarkan data Badan Pusat Statistik (BPS, 2020), terdapat lebih dari 1.300 suku bangsa yang tersebar di seluruh nusantara. Keberagaman ini tidak hanya terlihat dari bahasa daerah, tetapi juga dari tradisi, pakaian, hingga pola interaksi sosial.\n\n \nSalah satu contoh adalah Suku Dayak di Kalimantan yang dikenal memiliki upacara adat untuk menjaga hubungan harmonis dengan alam. Upacara tersebut menunjukkan nilai spiritualitas dan filosofi hidup yang menekankan keseimbangan. Di sisi lain, Suku Minangkabau di Sumatra Barat memiliki sistem kekerabatan matrilineal, yaitu garis keturunan yang ditarik dari pihak ibu.\n\n \nDalam kehidupan modern, beberapa istilah sering digunakan untuk menggambarkan identitas budaya, tetapi tidak semuanya tepat secara kebahasaan. Misalnya, istilah komonitas sering muncul di media sosial. Padahal, bentuk baku yang benar adalah komunitas. Contoh lain adalah penggunaan kata tradisionalisme untuk merujuk pada cara hidup yang mempertahankan tradisi. Kata ini baku karena sesuai dengan kaidah serapan dari bahasa Inggris traditionalism.\n\n \nMelalui pelestarian bahasa dan penggunaan istilah yang baku, masyarakat dapat menghargai kekayaan budaya tanpa kehilangan makna aslinya. Oleh sebab itu, memahami perbedaan antara kata baku dan tidak baku menjadi penting, terutama dalam konteks akademis. Kesalahan penggunaan kata bisa memengaruhi pemahaman dan menimbulkan interpretasi yang keliru terhadap identitas suku bangsa di Indonesia.\n\n Sumber: Badan Pusat Statistik (BPS), Sensus Penduduk 2020. \n\n \nKata spiritualitas pada paragraf kedua termasuk kata...",
    "choices": [
      "aku, karena sesuai aturan serapan bahasa Indonesia",
      "Tidak baku, karena seharusnya spriritual",
      "Tidak baku, karena bukan berasal dari bahasa Indonesia",
      "aku, karena hanya digunakan dalam bahasa daerah",
      "Tidak baku, karena hanya dipakai dalam bahasa lisan"
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): A. aku, karena sesuai aturan serapan bahasa Indonesia",
    "source": "latihan"
  },
  {
    "id": "bil-l-04",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati teks berikut ini! \n Sore itu, rumah sederhana di ujung gang tampak hangat oleh cahaya lampu bohlam kuning lima belas watt. Ibu sedang menyiapkan makan malam di dapur, aroma sayur bening bercampur wangi nasi baru saja matang memenuhi ruangan. Ayah duduk di kursi kayu tua peningalan kakek, sembari membaca buku dengan kacamata tebalnya.\n\n Rani, anak sulung yang duduk di kelas dua belas SMA, baru saja pulang dari perpustakaan sekolah. Ia langsung membantu ibu memotong cabai dan bawang tanpa dimintA Sementara itu, Dimas, adiknya yang masih kelas lima SD, sibuk menyusun balok mainan di ruang tamu. Sesekali ia berlari ke dapur sambil bertanya kapan makan malam siap.\n\n \nSuasana riang semakin terasa ketika ayah menutup bukunya dan mengajak Dimas bercandA Rani tersenyum melihat keceriaan itu. Dalam hati ia merasa keluarganya sederhana, tetapi penuh kasih sayang. Meski rumah mereka kecil, setiap anggota keluarga saling melengkapi dan membuat kehidupan terasa indah.\n\n \nKata-kata \"lampu bohlam kuning lima belas watt\",\"kursi kayu tua\", dan \"rumah kecil\", menunjukkan latar...",
    "choices": [
      "Keluarga yang tinggal di kota besar",
      "Kehidupan rumah sederhana",
      "Keluarga yang hidup dalam kemiskinan",
      "Lingkungan keluarga yang mewah",
      "Kehidupan keluarga yang penuh perjuangan"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Kehidupan rumah sederhana",
    "source": "latihan"
  },
  {
    "id": "bil-l-05",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks narasi berikut dengan seksama! \n Hari itu hujan turun deras, membuat halaman sekolah becek dan licin. Nisa berjalan tergesa menuju kelas sambil menutupi kepalanya dengan buku. Di tengah jalan, ia terpeleset dan buku-bukunya jatuh berantakan. Sebelum sempat berdiri, Raka datang menghampiri. Dengan cekatan, ia memunguti buku-buku itu tanpa diminta.\n\n \"Lain kali hati-hati, Nis. Lantai licin begini bahaya,\" ucap Raka sambil menepuk bahu sahabatnya. Nisa tersenyum malu. \"Makasih ya, Ka. Aku memang ceroboh,\" jawabnya lirih.\n\n \nRaka tidak menanggapi dengan keluhan. Justru ia menawarkan payung kecil miliknya. \"Kamu pakai saja. Aku sudah terbiasa hujan-hujanan,\" katanya ringan. Nisa sempat menolak, tetapi Raka bersikeras. Akhirnya mereka berjalan berdua, berbagi payung sempit itu hingga tiba di kelas.\n\n \nDi dalam kelas, Raka masih menunjukkan kepeduliannya. Ia membantu Nisa mengeringkan buku catatannya yang basah dengan tisu. \"Sayang kalau rusak, ini kan catatanmu yang paling lengkap,\" ujarnya. Nisa terharu, merasa betapa beruntungnya memiliki sahabat yang tidak hanya hadir ketika suasana ceria, tetapi juga siap menolong saat keadaan sulit.\n\n \nSejak kejadian itu, Nisa bertekad untuk lebih hati-hati dan belajar meneladani sikap Raka yang penuh perhatian. Persahabatan mereka semakin erat, bukan hanya karena tawa yang dibagi, tetapi juga karena kepedulian sederhana yang tulus.\n\n \nPerilaku Nisa yang tergesa-gesa hingga terpeleset mencerminkan bahwa ia...",
    "choices": [
      "Hati-hati dan penuh pertimbangan",
      "eroboh dan kurang memperhatikan sekitar",
      "Sabar meski menghadapi kesulitan",
      "erani mengambil risiko yang besar",
      "Rajin dan disiplin dalam segala hal"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. eroboh dan kurang memperhatikan sekitar",
    "source": "latihan"
  },
  {
    "id": "bil-l-06",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Perhatikan penggalan paragraf berikut ini! \n \"Desa Sukamaju saat ini menghadapi masalah serius terkait ketersediaan akses air bersih.Banyak warga di desa tersebut mengeluhkan kesulitan dalam memperoleh akses air bersih untuk kebutuhan sehari-hari. Kondisi ini disebabkan oleh terbatasnya sumber air yang layak dan kurangnya infrastruktur penyaluran air bersih di wilayah tersebut. Pemerintah setempat berjanji akan segera mengambil langkah untuk mengatasi masalah ini guna meningkatkan kualitas hidup masyarakat desa.\"\n\n \nKosakata \"akses air bersih\" menggambarkan fenomena sosial berupa...",
    "choices": [
      "pembangunan infrastruktur yang merata",
      "ketimpangan sosial dan kebutuhan dasar yang belum terpenuhi",
      "peningkatan ekonomi masyarakat",
      "aktivitas perdagangan yang maju",
      "saluran untuk meningkatkan kebersihan"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. ketimpangan sosial dan kebutuhan dasar yang belum terpenuhi",
    "source": "latihan"
  },
  {
    "id": "bil-l-07",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Perhatikan kalimat berita berikut: \n Pemerintah kota menyiapkan anggaran khusus untuk renovasi sekolah.\n\n Proses renovasi akan dimulai bulan depan.\n \n Sekolah dasar di wilayah tersebut mengalami kerusakan parah setelah banjir besar.\n\n Kepala sekolah berharap renovasi mempercepat pemulihan fasilitas belajar.\n \nSusunlah kalimat-kalimat di atas agar menjadi kerangka isi teks berita yang runtut!...",
    "choices": [
      "3 - 1 - 2 - 4",
      "1 - 3 - 4 - 2",
      "4 - 2 - 3 - 1",
      "2 - 1 - 4 - 3",
      "1 - 2 - 3 - 4"
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): A. 3 - 1 - 2 - 4",
    "source": "latihan"
  },
  {
    "id": "bil-l-08",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks berikut! \n Perkembangan teknologi transportasi telah mengubah cara manusia melakukan aktivitas sehari-hari. Pada awalnya, manusia hanya mengandalkan hewan dan berjalan kaki untuk berpindah tempat. Kemudian, ditemukan kendaraan sederhana seperti gerobak dan perahu yang memanfaatkan tenaga hewan maupun tenaga manusia Seiring waktu, penemuan mesin uap pada abad ke-18 membawa revolusi besar dengan hadirnya kereta api dan kapal uap yang mempercepat perjalanan jarak jauh. Di abad ke-20, mobil dan pesawat terbang mulai menjadi moda transportasi utama yang menghubungkan berbagai daerah dan negara dengan cepat. Saat ini, teknologi transportasi terus berkembang dengan penggunaan kendaraan listrik dan konsep transportasi cerdas yang ramah lingkungan dan efisien. Transformasi teknologi transportasi ini tidak hanya memudahkan mobilitas tetapi juga berdampak pada aspek ekonomi, sosial, serta lingkungan.\n\n \nUrutan logis informasi yang benar sesuai teks di atas adalah...",
    "choices": [
      "Penemuan mesin uap $\\rightarrow$ kendaraan listrik $\\rightarrow$ transportasi sederhana $\\rightarrow$ mobil dan pesawat",
      "Manusia berjalan kaki $\\rightarrow$ gerobak dan perahu $\\rightarrow$ mesin uap $\\rightarrow$ mobil dan pesawat $\\rightarrow$ kendaraan listrik dan transportasi cerdas",
      "Transportasi cerdas $\\rightarrow$ kendaraan listrik $\\rightarrow$ pesawat $\\rightarrow$ kereta api $\\rightarrow$ berjalan kaki",
      "Mobil dan pesawat $\\rightarrow$ mesin uap $\\rightarrow$ transportasi sederhana $\\rightarrow$ kendaraan listrik → kereta api",
      "Kereta api $\\rightarrow$ mesin uap $\\rightarrow$ berjalan kaki $\\rightarrow$ kendaraan listrik $\\rightarrow$ mobil dan pesawat"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Manusia berjalan kaki $\\rightarrow$ gerobak dan perahu $\\rightarrow$ mesin uap $\\rightarrow$ mobil dan pesawat $\\rightarrow$ kendaraan listrik dan transportasi cerdas",
    "source": "latihan"
  },
  {
    "id": "bil-l-09",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks berikut! \n Revolusi teknologi informasi telah mengubah wajah dunia dalam berbagai bidang, termasuk pendidikan, ekonomi, dan komunikasi. Dengan internet dan perangkat digital, akses terhadap sumber belajar menjadi lebih mudah dan cepat. Namun, kemajuan tersebut juga membawa tantangan baru, seperti meningkatnya kasus penyebaran informasi yang tidak benar atau hoaks. Informasi yang salah ini dapat menimbulkan kebingungan, ketidakpercayaan, bahkan konflik di masyarakat jika tidak disikapi dengan bijak. Oleh sebab itu, kemampuan literasi digital menjadi hal yang tidak bisa diabaikan, terutama bagi generasi muda agar mampu menyaring, menganalisis, dan menggunakan informasi secara tepat. Selain itu, regulasi yang ketat dari pemerintah dan pengelola platform digital juga diperlukan untuk mengendalikan arus informasi agar tetap sehat dan kredibel. Dengan sinergi antara peningkatan literasi individu dan pengawasan konten digital, tantangan di era informasi dapat diatasi sehingga masyarakat dapat memanfaatkan teknologi dengan optimal dan aman.\n \nIde pokok yang tersirat dalam teks tersebut adalah...",
    "choices": [
      "Pentingnya kolaborasi antara literasi digital dan pengaturan konten dalam mengatasi hoaks.",
      "Kemajuan teknologi digital hanya membawa dampak positif tanpa resiko.",
      "Regulator perlu memberlakukan sensor ketat terhadap semua konten digital.",
      "Hoaks merupakan bentuk kesalahan yang tak dapat dicegah di dunia digital.",
      "Internet adalah satu-satunya sumber belajar yang dapat diandalkan pada masa kini."
    ],
    "key": 4,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): E. Internet adalah satu-satunya sumber belajar yang dapat diandalkan pada masa kini.",
    "source": "latihan"
  },
  {
    "id": "bil-l-10",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks berikut! \n Di sebuah desa yang terkenal dengan pembuat jam pasirnya, hiduplah Kakek Bima Ia membuat jam pasir yang selalu akurat, dan semua orang membelinya namun, Bima tak pernah menjual jam pasir rusak miliknya yang hanya berisi pasir hitam, dan butirannya tak pernah jatuh. Suatu hari, seorang anak bernama Leo menemukan jam itu. \"Mengapa Kakek tidak memperbaikinya?\" tanya Leo. Bima hanya tersenyum. \"Jam ini bukan tentang waktu yang diukur, Nak. Ia adalah pengingat bahwa tidak semua hal perlu bergerak untuk memiliki makna\" Kata-kata itu berulang di kepala Leo. Beberapa tahun kemudian, ketika ia merasa hidupnya mandek karena tak kunjung berhasil, Leo kembali mengingat jam pasir Kakek BimA Ia akhirnya mengerti, bahwa keberhasilan tidak selalu diukur dari seberapa cepat ia maju, tetapi dari kebijaksanaan yang ia kumpulkan saat ia berdiam diri.\n\n \nDari cerita di atas, manakah pesan moral yang paling dalam dan relevan untuk disimpulkan?...",
    "choices": [
      "Keberhasilan bisa datang dari hal-hal yang tidak terduga",
      "Perjalanan hidup tidak selalu harus diukur dengan kecepatan.",
      "Terkadang, hal yang tidak sempurna memiliki nilai tersendiri.",
      "Setiap individu memiliki makna unik dalam kehidupannya.",
      "Proses pendewasaan diri seringkali membutuhkan jeda."
    ],
    "key": 4,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): E. Proses pendewasaan diri seringkali membutuhkan jeda.",
    "source": "latihan"
  },
  {
    "id": "bil-l-11",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati teks ekplanasi berikut! \n Gempa bumi terjadi pada Rabu, 20 Agustus 2025, pukul 19:54:56 WIB Berdasarkan informasi dari Badan Meteorologi, Klimatologi, dan Geofisika (BMKG), lokasi pusat gempa bumi terletak pada koordinat 6,52°LS – 107,25° BT, di sebelah tenggara Kabupaten Bekasi, Jawa Barat, dengan magnitudo M4,7 pada kedalaman 10 km.\n\n Menurut The United States Geological Survey (USGS) Amerika Serikat, pusat gempa bumi berada pada koordinat 6,451° LS – 107,246° BT, dengan magnitudo M4,9 pada kedalaman 35 km.\n\n \nMenurut Geo Forschungs Zentrum (GFZ) di Jerman, pusat gempa bumi berada pada koordinat 6,68° LS – 107,02° BT, dengan magnitudo M4,9 pada kedalaman 10 km.Lokasi pusat gempa bumi berada di darat, dengan morfologi wilayah terdekat didominasi oleh dataran, berombak, bergelombang, hingga pegunungan. Litologi penyusun wilayah ini terdiri atas batuan sedimen berumur Tersier, batuan gunung api berumur Kuarter, serta endapan aluvium berumur Resen. Batuan yang telah mengalami pelapukan dan/atau sedimen permukaan berpotensi memperkuat guncangan gempa bumi.\n\n \nSecara umum, kekerasan batuan permukaan dipengaruhi oleh umur dan jenis batuan. Batuan yang berumur lebih muda atau yang telah mengalami pelapukan mempunyai kekerasan lebih rendah begitu juga sebaliknyA Berdasarkan data tapak lokal (Vs30), wilayah terdekat dengan pusat gempa bumi diklasifikasikan ke dalam kelas tanah C (Tanah Sangat Padat dan Batuan Lunak), kelas tanah D (Tanah Sedang), dan kelas tanah E (Tanah Lunak). Keberadaan kelas tanah yang lebih lunak ini berarti bahwa potensi guncangan gempa bumi di area tersebut bisa terasa lebih intens.\n\n \nAnalisis parameter sumber gempa bumi menunjukkan bahwa gempa ini diakibatkan oleh sesar naik pada zona Sesar Baribis.\n\n \nHingga laporan ini dibuat tidak ada informasi terkait kerusakan bangunan dan korban jiwa akibat kejadian gempa bumi ini. Guncangan gempa bumi ini dirasakan dengan intensitas III-IV MMI (Modified Mercalli Intensity) di Bekasi, dan III MMI di Purwakarta, Jakarta, Depok, Cikarang, dan Bandung. Daerah ini terletak pada Kawasan Rawan Bencana Gempa Bumi Menengah. Kejadian gempa bumi ini tidak menyebabkan tsunami karena lokasi gempa bumi berpusat di darat.\n\n Sumber: https://geologi.esdm.go.id/media-center/analisis-geologi-kejadian-gempa-bumi-di-tenggara-kab-bekasi-20-agustus-2025 \n\n \nHubungan sebab akibat yang tepat dari kutipan teks eksplanasi tersebut adalah...",
    "choices": [
      "Guncangan gempa bumi akibat terjadinya pergeseran lempeng di laut.",
      "Gempa tidak menyebabkan tsunami karena pusat gempa berada di darat.",
      "Gempa bumi berpotensi menimbulkan tsunami karena magnitudonya besar",
      "Karena berada di pegunungan, gempa bumi tidak menimbulkan korban jiwa",
      "Gempa bumi terjadi karena adanya curah hujan tinggi di wilayah Bekasi."
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Gempa tidak menyebabkan tsunami karena pusat gempa berada di darat.",
    "source": "latihan"
  },
  {
    "id": "bil-l-12",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati kutipan opini berikut! \n Dalam minggu-minggu terakhir berbagai media massa ramai membicarakan soal royalti lagu (dan musik). Royalti itu menyangkut pembayaran atas hak kekayaan intelektual kepada para pencipta lagu dan pemegang hak cipta lagu. Sementara keramaian itu dipicu oleh LMKN (Lembaga Manajemen Kolektif Nasional) dan LMK (Lembaga Manajemen Kolektif) yang mendadak gencar melakukan penagihan kepada berbagai institusi dan perseorangan. Siapa pun yang ditengarai menyiarkan atau menyanyikan ulang lagu (dan musik) seseorang dalam koridor \"penggunaan komersial\" diganjar kewajiban bayar.\n\n Penggunaan komersial itu mencakup penyiaran, seperti radio, televisi, streaming, kelab malam, diskotek, dan bioskop. Lalu, pertunjukan atau peragaan langsung seperti konser, karaoke, serta live music di bar dan kafe. Termasuk penggandaan dan distribusi musik dalam bentuk CD, vinyl, digital, dan seterusnya.\n\n Tindakan LMKN dan LMK ini dianggap sah karena bersandar kepada PP (Peraturan Pemerintah) No. 56 Tahun 2021 yang dikeluarkan Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan Republik Indonesia.\n\n Sayangmya, apa yang dilakukan LMKN dan LMK terindikasi sembarangan, mulai dari pencatatan pemilik hak cipta lagu, tempat penyiaran lagu, sampai jumlah uang royalti lagu. Hal-hal miring itu menimbulkan banyak sekali klaim dan menghadirkan polemik. Kerja sembarangan itu lantas menghasilkan hal-hal yang ganjil, seperti pengamen yang tak berani menyanyikan lagu Indonesia yang sedang populer.\n\n \n Restoran, toko, warung, bahkan bus malam yang enggan memutar musik, padahal musik (dan lagu) adalah ruh dari perjalanan. Mereka takut tersodok Undang-undang No. 28 Tahun 2014 yang bermuara dengan \"bayar, bayar, bayar\". \n\n \nUntung kekisruhan itu disadari sehingga semua aturan yang berkelindan dicabut pada 21 Agustus 2025 untuk diperbaiki. \n\n Sumber: https://www.kompas.id/artikel/dari-royalti-sampai-sertifikasi?open_from=Opini_Page \n \n\n \nBagaimana hubungan antar paragraf dalam kutipan teks tentang polemik royalti lagu tersebut?...",
    "choices": [
      "Paragraf pertama menjelaskan keramaian isu royalti lagu, sedangkan paragraf kedua berisi penjelasan mengenai bentuk-bentuk penggunaan komersial. Hubungan antarparagraf tersebut menunjukkan hubungan penambahan.",
      "Paragraf pertama menjelaskan tentang isu royalti yang cukup ramai, sedangkan paragraf ketiga menjelaskan tidakan LMKN dan LMK sah secara hukum. Hubungan antarparagraf pertama dan ketiga menunjukkan sebab akibat.",
      "Paragraf kedua menguraikan berbagai bentuk penggunaan komersial musik, sedangkan paragraf ketiga menjelaskan dasar hukum yang mendukung tindakan LMKN dan LMK. Hubungan antarparagraf tersebut berupa pertentangan.",
      "Paragraf ketiga menyatakan tindakan LMKN dan LMK sah berdasarkan PP No. 56 Tahun 2021, tetapi paragraf keempat menunjukkan banyaknya masalah dalam pelaksanaannya. Hubungan antarparagraf ketiga dan keempat perbandingan.",
      "Paragraf keempat memaparkan kekacauan akibat tindakan LMKN dan LMK yang sembarangan, sedangkan paragraf terakhir menjelaskan pencabutan aturan untuk diperbaiki. Hubungan antarparagraf tersebut menyatakan tujuan."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): A. Paragraf pertama menjelaskan keramaian isu royalti lagu, sedangkan paragraf kedua berisi penjelasan mengenai bentuk-bentuk penggunaan komersial. Hubungan antarparagraf tersebut menunjukkan hubungan penambahan.",
    "source": "latihan"
  },
  {
    "id": "bil-l-13",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah kutipan teks prosedur berikut dengan saksama! \n \n Tips Mengelola Koleksi Buku Pribadi \n\n Punya koleksi buku yang menumpuk, tetapi selalu kesulitan untuk mencari judul tertentu saat diperlukan? Alhasil, buku-buku itu jadi sia-sia saat benar-benar dibutuhkan. Padahal, menyiapkan koleksi buku sesuai selera anggota keluarga dan menatanya dengan rapi adalah strategi sederhana yang dapat menumbuhkan membaca. Dari rumah, kebiaasaan itu bisa tumbuh menjadi budaya. Salah satu aspek penting dalam menyediakan koleksi pribadi adalah memastikan buku tersusun rapi, sistematis, dan mudah ditemukan kembali. Berikut adalah beberapa tips untuk menyusun koleksi buku di perpustakaan pribadi. \n Langkah yang dapat dilakukan oleh pemilik koleksi buku adalah katalogisasi buku sejak awal bahkan untuk koleksi kecil sekalipun. Tujuan utama katalogisasi agar memudahkan temu kembali secara efektif dan efisien. Dengan katalog yang rapi, seorang pemilik bisa langsung menemukan buku yang ia butuhkan tanpa harus membongkar seluruh rak.\n\n \nBagi yang lebih menyukai keindahan visual, penataan bisa dilakukan berdasarkan warna sampul atau ukuran buku. Metode ini mungkin terdengar sederhana, tetapi efektif menciptakan kesan rapi. Untuk buku cerita anak, bisa ditata sesuai dengan sampulnya karena lebih menarik.\n\n \nUntuk yang ingin lebih sistematis, pemilik koleksi dapat memanfaatkan sistem klasifikasi Desimal Dewey (Dewey Decimal Classification/DDC). Sistem ini diperkenalkan pustakawan Melvil Dewey pada tahun 1876 di perpustakaan Amherst College dan hingga kini dipakai di hampir seluruh perpustakaan di dunia.\n\n \nPrinsipnya sederhana, koleksi buku dibagi ke dalam sepuluh kategori besar, mulai dari 000 (pengetahuan umum), 100 (filsafat dan psikologi), 200 (agama), hingga 900 (sejarah dan geografi). Setiap kategori kemudian dipecah lagi menjadi subkategori yang lebih spesifik. Sebagai pustakawan amatir, pemilik koleksi pribadi cukup memahami sepuluh kategori besar yang dibedakan dari digit pertama kode DDC tersebut.\n\n Diadaptasi dari: https://www.kompas.id/artikel/tips-mengelola-koleksi-buku-pribadi?open_from=Pendidikan_ _Kebudayaan_Page \n \n\n \nBerdasarkan alur teks, prediksi petunjuk yang dapat diterapkan pada teks prosedur tersebut adalah...",
    "choices": [
      "ontoh daftar katalog DDC yang dibuat oleh perpustakaan umum.",
      "Panduan praktis penggunaan kategori DDC untuk koleksi pribadi",
      "Penjelasan tentang kelemahan sistem DDC dalam katalogisasi buku.",
      "Prosedur mengintegrasikan katalog DDC dengan aplikasi digital.",
      "ontoh penerapan katalogisasi DDC yang dibuat oleh mahasiswa."
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Panduan praktis penggunaan kategori DDC untuk koleksi pribadi",
    "source": "latihan"
  },
  {
    "id": "bil-l-14",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah kutipan berikut dengan saksama! \n Pulau Baru ini Muncul di Alaska Akibat Pencairan Gletser \n\n Observatorium bumi milik Badan Antariksa Amerika Serikat (NASA) mengumumkan kemunculan sebuah pulau baru di Alaska setelah Gletser Alsek terlepas dari daratan gunung kecil Prow Knob di Danau Alsek. Citra satelit LANSat 9, yang diambil pada Agustus lalu, menunjukkan gletser tersebut kini benar-benar terputus dari Prow Knob. Perubahan ini menandai gletser di tenggara Alaska terus menipis dan mundur. \nPenulis sains di Observatorium Bumi NASA, Lindsey Doermann, menyatakan bahwa di sepanjang dataran pesisir Tenggara Alaska, air dengan cepat menggantikan es. Menurutnya, gletser di Alaska menipis dan mundur dengan air lelehan membentuk danau proglasial. Di hamparan air yang terus bertambah, sebuah pulau baru muncul. \n Awalnya Prow Knob merupakan daratan seluas sekitar lima kilometer persegi. Prow Knob dikelilingi Gletser Alsek yang bercabang dua. Pada awal abad ke-20, gletser itu bahkan masih membentang melintasi Danau Alsek hingga sejauh Gateway Knob, sekitar lima kilometer di sebelah barat Prow Knob. \n\n \nDaratan Prow Knob pertama kali dipotret dari udara oleh seorang ahli gletser bernama Austin Post pada tahun 1960. Kemudian Post memberi nama Prow Knob karena meihat bentuk daratan tersebut menyerupai haluan kapal. Bersama Mauri Pelto, professor ilmu lingkungan di Nichols College pernah memprediksi Gletser Alsek akan melepaskan Prow Knob pada tahun 2020. Kenyataannya, prediksi ini terjadi pada tahun 2025, tepatnya antara 13 Juli hingga 6 Agustus 2025. Fenomena ini menambah bukti dampak pemanasan global. Menurut catatan, 2024 menjadi tahun terpanas sejak pencatatan suhu global dimulai. Adapun 2025 diisi serangkaian bulan terpanas yang hampir memecahkan rekor itu.\n\n Diadaptasi dari https://www.tempo.co/sains/pulau-baru-ini-muncul-di-alaska-akibat-pencairan-gletser-2069920 \n\n \nBerdasarkan teks tersebut, kalimat prediksi peristiwa alam selanjutnya yang sesuai adalah...",
    "choices": [
      "Jika gletser di Alaska terus mencair dan mundur, maka volume air danau akan bertambah dan daratan baru lain berpotensi muncul di sekitarnya.",
      "pabila pulau baru seperti Prow Knob semakin sering terbentuk, ekosistem perairan akan bertambah namun habitat aslinya tidak akan terganggu.",
      "Kalau pencairan gletser terus meluas di Alaska, maka garis pantai memang akan bertambah, tetapi tidak mempengaruhi kehidupan manusia.",
      "Ketika air dengan cepat menggantikan es di sekitar Alaska, maka danau proglasial semakin luas dan daratan akan semakin mengecil dan terisolasi.",
      "Meskipun fenomena pemisahan Prow Knob dari Gletser Alsek terjadi di banyak lokasi, maka peta Alaska hanya sedikit mengalami perubahan."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): A. Jika gletser di Alaska terus mencair dan mundur, maka volume air danau akan bertambah dan daratan baru lain berpotensi muncul di sekitarnya.",
    "source": "latihan"
  },
  {
    "id": "bil-l-15",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati kutipan novel berikut! \n Maka dalam rangka menjadi pintar menurut harapan Van der Wijk, Rumondt berangkat ke rumah Oosthout di Nylandweg (kini Jl. Cipaganti), sekitar seratus meter di bawah Boenderan Siam (kini menjadi pompa bensin Jl. Jurang).\n\n \n\"Barangkali ini berguna buat Anda,\" kata Rumondt memulai arah percakapannya tentang kedatangannya ke sini. \"Ternyata Piet Hein mati karena tertancap oleh pecahan kaca. Bukan Rob Verschoor yang menikamnya.\"\n\n \nOosthout memandang tajam muka Rumondt. Kekuatannya menguji orang melebihi orang-orang lain dalam melakukan interogasi. Oleh kekuatan itu Rumondt terkalahkan. Rumondt mengalihkan bola matanya. Dan melalui perubahan itu Oosthout menyimpulkan sesuatu yang janggal di balik penampilan Rumondt.\n\n \n\"Kenapa tiba-tiba Anda berubah?\"\n\n\"Sebab saya harus bersaksi yang sebenarnya, bahwa saya tidak melihat Rob Verschoor membunuh karyawan saya Piet Hein.\"\n\n\"Soal bersaksi, itu di pengadilan, bukan di rumah saya.\"\n\nRumondt seperti orang linglung. \"Ya, benar juga.\"\n\n\"Kalau Anda mengaku itu benar, ya sudah, kita jumpa di pengadilan.’\n\n \nRumondt tergagap. Tapi akhirnya dia memakai jurus akhir dari permainan ini. Katanya, \"Terus terang saya mewakili Van der Wijk. Dia meminta Anda untuk menghentikan perkara. Segala hal yang berhubungan dengan jasa, Van der Wijk akan menyelesaikan.\"\n\n \nOosthout meraba-raba keuntungan. Dia tersenyum. \"Saya ini jaksa penuntut. Sebetulnya perkara yang akan dikorek adalah latar hubungan Rob Verschoor dengan pribumi yang tinggal di depan paviliunnya. Ini perkara yang unik, bahwa orang Belanda bisa dengan cepat berubah melupakan kebelandaannya. Saya melihat hubungan politik, bukan budaya seperti diduga orang.\"\n\n \n\"Hubungan apapun itu, Van der Wijk berharap Anda dapat berlaku tengah-tengah.\" Rumondt pun mewujudkan permainan itu, mengeluarkan sebuah amplop besar yang ditaruhnya di atas meja. \"Ini dari Van der Wijk.\"\n\n Remy Sylado, Parijs Van Java (Darah, Keringat, Air mata) \n\n \nRangkaian peristiwa dalam kutipan novel menunjukkan perkembangan situasi tokoh Oosthout. Jika Oosthout menerima amplop itu, kelanjutan cerita yang paling mungkin adalah....",
    "choices": [
      "Kasus pembunuhan Piet Hein dihentikan begitu saja tanpa pengadilan.",
      "Oosthout menutup perkara karena tidak menemukan bukti pembunuhan.",
      "Oosthout menggunakan amplop itu sebagai bukti suap dari Van der Wijk.",
      "Keberpihakan Oosthout terhadap Rumond dalam kasus pembunuhan itu.",
      "Rumondt mendapat dukungan Oosthout dan batal menjadi saksi kunci."
    ],
    "key": 2,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): C. Oosthout menggunakan amplop itu sebagai bukti suap dari Van der Wijk.",
    "source": "latihan"
  },
  {
    "id": "bil-l-16",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah kutipan cerpen berikut! \n Oni bertanya-tanya dalam hati, mengapa orangtuanya begitu tega melarangnya makan ikan? Sejak ia mampu mengingat, aroma gurih ikan goreng yang menguar dari dapur tetangga membuatnya menelan ludah. Bahkan bekal makanan milik kawannya ketika ia masih duduk di taman kanak-kanak dulu masih terhidu di hidungnya. Ia hanya mampu meneguk liur melihat kotak makan mereka berisi abon, tuna goreng, teri bakar, atau kakap berkuah santan. Lebih anehnya lagi, ibu dan ayahnya punya kolam besar berisi sepuluh ikan koi sepanjang lengan orang dewasa. Terkadang mereka berbicara dengan hewan-hewan air itu.\n\n Seketika pintu terkuak. Lamunan Oni buyar. Ibu muncul dari balik pintu dengan nampan berisi makanan dan buah-buahan serta susu. \n\n \n\"Sudah bangun? Perutnya tidak mulas lagi, kan?\"\n \nIbu duduk di tubir ranjang. Ia mematikan kipas angin tak jauh dari jangkauannya.\n\n \nKala ibu menyuapinya, Oni menggeleng. Ia masih ingat botol hitam berisi cairan warna hijau. Sekarang ibu mau memberinya makanan. Ia cemas. Jangan-jangan makanan itu membuat perutnya mulas lagi. \n\n\"Sayang, kalau kau tak makan, kau akan kekurangan energi.\" \n\n \nOni memalingkan wajah. Ia tak mau menatap perempuan yang telah melahirkannya itu.\n\n\"Kenapa? Apa perutmu masih sakit?\" \n\n \n\"Oni mau makan asal dengan satu syarat!\" \n\n\"Apa?\" \n\n\"Ikan! Oni mau ikan panggang!\" \n\n \nIbu tersentak. Ia diam seribu bahasa. Dengan lembut ibu menjelaskan bahwa sejak kecil ia alergi terhadap ikan. \n\n\"Kata siapa? Tadi Oni makan ikan bersama kawan-kawan dan Oni baik-baik saja!\" \n\n \n\"Tapi, kau memang tidak boleh makan ikan.\" \n\n\"Mengapa Ibu dan Ayah selalu melarang Oni makan ikan? Padahal, Oni sering memakannya bersama Caca dan kawan-kawan di warung Bi Inah dan Oni tidak alergi sedikit pun!\" \n\n \n\"Kau makan ikan? Sudah berapa kali!\" \n\nMata ibu membola. Oni menatapnya. \n\n\"Ya, sudah tiga kali Oni melanggar aturan Ayah dan Ibu!\" balasnya. \n\n \nOni tak tahu bahwa sejak beberapa hari lalu setelah ia makan ikan bersama Caca dan kawan-kawannya, punggung ibu dan ayah bersisik. \n\n Moh. Tsabit Husain, Mereka Melarang Oni Makan Ikan \n\n \nRelevansi kutipan cerpen tersebut dengan kehidupan sehari-hari adalah pentingnya...",
    "choices": [
      "menyembunyikan rahasia dari anak agar anak mau menurut.",
      "menjelaskan alasan larangan agar anak tidak salah paham.",
      "melarang anak dengan cara-cara keras agar ia merasa takut.",
      "memberi anak kesempatan mencoba meskipun berisiko fatal.",
      "memberikan hukuman yang berat agar anak menjadi patuh."
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. menjelaskan alasan larangan agar anak tidak salah paham.",
    "source": "latihan"
  },
  {
    "id": "bil-l-17",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati kutipan teks informasi sastrawan berikut! \n Aoh K. Hadimaja atau Aoh Kartahadimadja, (15 September 1911 – 17 Maret 1973), adalah seorang penulis Indonesia. Sastrawan yang kadang-kadang menuliskan namanya dengan Aoh K. Hadimaja atau A.K. Hadimaja itu tak lain abang (lain ibu) dari penyair Ramadhan KH. Meninggalkan seorang isteri dan 4 orang anak, Aoh telah meninggal dalam usia 62 tahun hari Sabtu pagi 17 Maret 1973, di rumahnya di Cipete Jakarta dan dimakamkan di Karet—di mana Chairil Anwar, Trisno Anwar, Trisno Sumardjo, Usmar Ismail, dan Djamaluddin Malik bersemayam.\n\n Walaupun oleh kalangan sastra karangan-karangan Aoh umumnya dinilai sebagai tidak terlalu menonjol, agaknya ia telah bekerja keras. Sebagian besar dari waktunya ia pergunakan untuk menulis, sampai-sampai ia pun lama membujang. Dan perjaka tua yang tahun 1959–1970 menjadi penyiar BBC London untuk kegiatan-kegiatan kebudayaan Indonesia itu, ketika kawin terpaksa diwakili adiknya Ramadhan KH yang kemudian mengantarkan sang pengantin puteri dari Bandung ke London menemui suaminya. Penyakit paru-paru (konon plus jantung dan darah tinggi) telah lama diidapnya. Pada 1937 ia pernah beristirahat di sanatorium Cisarua. Di sinilah calon pengarang tamatan MULO yang lahir di Bandung tanggal 15 September 1911 dan sempat menjadi employee perkebunan Parakan Salak Sukabumi itu, banyak membaca buku sastra dan agama - terutama karangan-karangan HAMKA, yang kemudian dikatakannya sebagai gurunya.\n\n Di zaman Jepang ia bergabung dengan seniman-seniman dalam Pusat Kebudayaan Jepang di Harmoni Jakarta. Duduk semeja dengan D. Djajakusuma, saat itu ia sempat bertekad membuat tulisan-tulisan di bawah tanah menyongsong kelahiran Republik Indonesia. Hasil perlawatannya ke Sumatra (1950-1952) di mana ia banyak berdiskusi dengan pengarang-pengarang muda di sana, dibukukan dalam Beberapa Paham Angkatan 45 yang terbit tahun 1952. Dan tahun itu juga, sementara ia bekerja sebagai penterjemah di Sticusa Amsterdam (1952–1956), bukunya Manusia dan Tanahnya diterbitkan. Sebagai wartawan PIA dan Star Weekly, tahun 1957 Aoh menghadiri upacara proklamasi kemerdekaan Malaya di Kuala Lumpur. Di tengah kesibukannya sebagai redaksi Pustaka Jaya, sepanjang tahun 1972 ia sempat menulis telaah puisi untuk rubrik Khatulistiwa dari harian Indonesia Raya. Tahun itu terbit dua buah bukunya, masing-masing Seni Mengarang, dan Aliran Klasik, Roulantik dan Realisme dalam Kesusasteraan, di samping membimbing kedua puterinya menulis puisi ba",
    "choices": [
      "eliau sangat terkenal dan dapat disejajarkan dengan Chairil Anwar dalam hal kepopuleran.",
      "oh. K. Hadimaja dikenal sebagai sastrawan produktif yang menonjol dalam sastra Indonesia.",
      "oh K. Hadimaja hanya menghasilkan sebuah buku sehingga bukan sastrawan produktif.",
      "Walaupun karyanya dianggap tidak terlalu menonjol, beliau tetap bekerja keras dalam dunia sastra.",
      "alam dunia sastra Aoh K. Hadimaja tidak memiliki hubungan dengan tokoh sastrawan Ramadhan KH."
    ],
    "key": 3,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): D. Walaupun karyanya dianggap tidak terlalu menonjol, beliau tetap bekerja keras dalam dunia sastra.",
    "source": "latihan"
  },
  {
    "id": "bil-l-18",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Bacalah teks argumentasi berikut dengan cermat! \n Dewasa ini dunia pendidikan bertrANSformasi sangat cepat dan digitalisasi memainkan peran utama di dalamnya. Adopsi teknologi digital oleh dunia pendidikan dimulai semenjak kemajuan teknologi informasi dan internet bertumbuh besar sejak akhir dekade 1990-an. Pada era kenormalan baru pascapandemi Covid 19, inovasi digital telah menjadi kekuatan baru yang terbukti mampu meningkatkan kualitas dan relevANSi pembelajaran, memperkuat inklusi, dan meningkatkan administrasi dan tata kelola pendidikan. Namun, di sisi lain, digitalisasi pendidikan menghadapi sejumlah tantangan serius yang perlu dihadapi dan diselesaikan dengan serius oleh pemerintah.\n\n Pertama , penyebaran kepemilikan perangkat digital (ponsel pintar) tidak merata. Sebagian besar siswa di sekolah-sekolah dan kampus di wilayah Indonesia bagian timur dan daerah 3T (Tertinggal, Terdepan dan Terluar) tidak memiliki perangkat digital yang memadai dan terkini. Mereka juga tidak memiliki biaya modal dan biaya rutin untuk pengadaan dan pemeliharaan perangkat digital di semua tingkat sistem pendidikan tidak diperhitungkan secara memadai dalam anggaran pendidikan. Kedua , tingkat penetrasi internet per awal 2024 mencapai 79,5 persen dari total populasi nasional, dengan penetrasi paling rendah di Pulau Sulawesi (68,35 persen), Maluku dan Papua (69,91 persen). Akses internet yang belum merata dan kecepatannya yang rendah membuat banyak sekolah dan lembaga pendidikan Indonesia tidak dapat melakukan digitalisasi pendidikan secara leluasa. Ketiga , faktor kesenjangan sosial-budaya. Biasanya, anak-anak penyandang disabilitas, anak perempuan, anak-anak yang berasal dari keluarga miskin, anak-anak yang tinggal di daerah pedesaan mengalami di sisi yang salah dari kesenjangan digital. Keempat , lemahnya penjagaan keamanan data. Di banyak sekolah, asesmen formatif dan sumatif, tak lebih dari sekadar kegiatan formalitas. Para siswa bisa berbagi jawaban soal ujian dengan bebas teman-temannya melalui ponsel pintar, karena sekolah tak memiliki sistem penjagaan keamanan data digital.\n\n Diadaptasi dari: https://timesindonesia.co.id/kopi-times/506151/tantangan-dan-peluang-digitalisasi-pendidikan-di-indonesia \n\n \nKalimat pembuka teks \"Dewasa ini dunia pendidikan bertransformasi sangat cepat dan digitalisasi memainkan peran utama di dalamnya\" dinilai sesuai dengan alasan...",
    "choices": [
      "Menggunakan ragam bahasa tidak resmi dan tidak baku.",
      "Mengandung istilah digitalisasi yang terlalu luas maknanya.",
      "Menggambarkan konteks pokok pembahasan secara ringkas.",
      "Memiliki struktur kalimat yang tidak efektif dan berulang.",
      "Menggambarkan topik yang tidak sesuai dengan pembahasan."
    ],
    "key": 2,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): C. Menggambarkan konteks pokok pembahasan secara ringkas.",
    "source": "latihan"
  },
  {
    "id": "bil-l-19",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati kutipan novel berikut! \n Ulung Timur adalah tikus yang lincah. Semenjak sering kena hinaan di tiap belokan jalan, mata dan kakinya jadi terlatih untuk bisa menyelinap, menjauh dari kerumunan orang-orang.\n\n Itu yang terjadi saat Timmy dan Ibu pergi meninggalkannya, membawa sepeda hendak dijual pagi itu. Satu-satunya waktu ia memperlihatkan diri ke orang-orang, adalah saat ingin bermain video games di dekat rumah.\nIa harus pandai-pandai menengok rumah makan murah, apakah sedang ramai orang atau tidak. Jika sepi, ia baru berani membeli makanan. Kalau ramai, pasti rumah makan itu jadi ruang pengadilan baginya. Orang-orang akan menatap dengan sinis.\n\n \nLama-lama, si remaja tanggung ini punya dua jenis permainan. Pertama yang ada di gadgetnya. Kedua, permainan bersembunyi dan menghindari orang-orang.\n\n \nSaat pertama kali Algojo Raja-Raja menyidak rumah mereka, Ulung sudah hendak kabur duluan, tapi Ibu melarangnya dengan gelengan tipis. Jika ia kabur betulan, itu sama saja dengan meminta para Algojo itu mengeksekusinya di tempat.\n\n \nSaat Ibu dan Ulung dibawa pergi bersembunyi oleh orang-orang Prof. Terang, insting menyelinapnya itu tetap tajam. Meski sudah di tempat aman, ia tetap menghafal lorong-lorong, pintu, benda-benda yang ada di tempat persembunyian itu. \n\n \nEntah bagaimana, instingnya mengatakan bahwa tempat yang dikatakan aman oleh Prof. terang ini, satu waktu bisa saja berubah jadi tak aman. Dan terbukti, ia dan Ibu akhirnya tertangkap oleh Algojo-Algojo itu. Mereka lalu dibawa entah ke mana, pingsan, disuntikkan sesuatu, terbangun, dan dibawa ke pinggir laut menanti antrean masuk ke kapal di depan.\n\n J.S. Khairen, Bungkam Suara \n\n \nBagian teks yang menggambarkan karakter Ulung Timur dengan bukti dan alasan yang sesai adalah...",
    "choices": [
      "Lincah -- \"Mata dan kakinya jadi terlatih untuk bisa menyelinap, menjauh dari kerumunan orang-orang\" –- gerakan cekatan dan terlatih.",
      "erinsting tajam --\"Jika sepi, ia baru berani membeli makanan. Kalau ramai, pasti rumah makan itu jadi ruang pengadilan baginya\" – selalu waspada.",
      "Menghindari keramaian --\"Ulung sudah hendak kabur duluan, tapi Ibu melarangnya dengan gelengan tipis\" – lebih memilih menyendiri.",
      "Pemalu -- \"Ia memperlihatkan diri ke orang-orang hanya untuk bermain video games di dekat rumah\" – ia merasa minder dan takut.",
      "Mudah ciriga -- \"Ia tetap menghafal lorong-lorong, pintu, benda-benda yang ada di tempat persembunyian itu\" – tidak mudah percaya."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): A. Lincah -- \"Mata dan kakinya jadi terlatih untuk bisa menyelinap, menjauh dari kerumunan orang-orang\" –- gerakan cekatan dan terlatih.",
    "source": "latihan"
  },
  {
    "id": "bil-l-20",
    "skillId": "bil_wacana",
    "type": "pg",
    "stem": "Cermati puisi berikut! \n Aroma Dendeng Kotoklema di Rantang Opu Sidiq \n\n Karya: Riki Dhamparan Putra \n\n \nAmpunilah aroma belalang di rantang Opu Sidiq\n\nSebab ia mengandung candu laki-laki\n\ndarah laut yang panas\n\njantung matahari\n\nmata lamafa yang awas membunuh buih\n\n hingga ke batas yang paling jauh \n \nAmpunilah bukit-bukit yang melepuh\n\ngurun-gurun bugil\n\njalan kampung yang rusak\n\narwah-arwah yang memberkahi persabungan\n\n dengan ludah sirih dan tuak kecut\n\n Dan di atas semua itu ampunilah garam\n\nAmpunilah buah asam\n\nAmpunilah golok yang mencincang daging di tatakan kayu\n\nTangan yang melumat bumbu dengan sebuah penggiling batu\n\n Ampunilah menu makan siang kami yang sederhana\n\nDendeng paus musim lefa\n\n Juli 2013 \n \n\n \nSecara keseluruhan, respon emosional pembaca terhadap puisi ini akan cenderung...",
    "choices": [
      "angga atas kemewahan kehidupan masyarakat.",
      "Sedih dan prihatin melihat kerasnya kehidupan.",
      "Gembira meskipun hidup dalam kesederhanaan.",
      "amai karena suasana desa yang terasa tentram.",
      "Tenang karena merupakan aktivitas sehari-hari"
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA BI Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA BI Lanjut 2026): B. Sedih dan prihatin melihat kerasnya kehidupan.",
    "source": "latihan"
  },
  {
    "id": "enl-l-02",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 1 to 5! \n \n Balancing Our Online and Offline Selves \n \n \n \n In today's world, the line between our online and offline lives is becoming less clear. Many people create ideal versions of themselves on social media, which often do not fully match who they really are. This difference is called \" digital dissonance \"—the gap between how we present ourselves online and who we truly are in real life. This can affect our mental health and the quality of our relationships.\n\n First, the pressure to keep a perfect online image can cause stress, anxiety, and low self-esteem. When we compare ourselves to the happy and successful posts of others, we may feel like we are not good enough. It is important to remember that what we see online is only a small part of someone's life, not the whole story. Reminding ourselves of this can reduce the harmful effects of unrealistic comparisons and improve our self-worth.\n\n \n Second, carefully crafted online personas can reduce honesty in real-life interactions. People might act differently online to gain approval or likes. This can harm genuine communication and relationships. Over time, this may create distance between friends or family members who feel they no longer know the \"real\" person behind the screen.\n\n To address this, we need to be mindful and responsible when using digital platforms. Being mindful means paying attention to whether our online behavior reflects our true values. It means thinking carefully before posting, being honest about our experiences, and understanding that social media is not the only way to measure success. Practicing digital mindfulness can help us use technology in a healthier, more balanced way.\n \n\n By staying true to ourselves both online and offline, we can enjoy the benefits of technology without losing our authenticity. This balance helps us build better self-confidence and stronger, more meaningful relationships. In a connected world, being mindful of how we present ourselves online leads to a more honest and peaceful life.\n\n Adapted from: https://medium.com/@alextimofte/the-vanishing-line-where-our-online-and-offline-selves-meet-90188f187b42 \n \n\n \n Which option indicates that the text represents only a single viewpoint?",
    "choices": [
      "The text discusses only the negative effects of social media.",
      "The text only discusses the history of digital dissonance.",
      "The text only emphasizes the solution for mental illness.",
      "The text presents problems without solutions.",
      "The text provide less factual evidence."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. The text discusses only the negative effects of social media.",
    "source": "latihan"
  },
  {
    "id": "enl-l-06",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 6 to 10! \n \n Do Electric Vehicles Shape a Sustainable Future? \n \n \n \n The growing popularity of electric vehicles (EVs) has sparked global discussions about their role in shaping a sustainable future. As nations strive to reduce carbon emissions and transition to cleaner energy sources, EVs have been widely promoted as a practical alternative to traditional gasoline-powered cars. However, despite their many benefits, the future of electric vehicles remains a topic of debate due to various challenges that must still be addressed.\n\n \n On the one hand, the advantages of electric vehicles are clear. EVs produce zero tailpipe emissions, which means they do not release harmful gases such as carbon dioxide or nitrogen oxide that contribute to air pollution and climate change. Furthermore, they are quieter, reducing noise pollution in cities. As battery technology improves, EVs can travel longer distances, making them more convenient for everyday use. Additionally, governments around the world are offering financial incentives, including tax breaks and subsidies, to encourage people to buy electric cars, making them more affordable than ever before.\n\n \n On the other hand, there are still several drawbacks to consider. One major concern is the limited availability of charging stations, especially in rural or remote areas, which makes long-distance travel more difficult. Charging times can also be inconvenient compared to the quick refueling of conventional cars. Another issue is the environmental cost of battery production. Mining for lithium and other rare materials used in EV batteries can harm ecosystems and involve high energy use. Moreover, disposing of used batteries poses a long-term environmental risk unless proper recycling methods are widely adopted.\n\n \n In conclusion, while electric vehicles offer a promising solution to some of the world's most pressing environmental problems, their future success depends on addressing current limitations. Investment in charging infrastructure, sustainable battery production, and public awareness will be essential to ensure that EVs are not only clean but also practical and accessible for everyone. The future of transportation may well be electric, but it will require careful planning and cooperation among governments, industries, and individuals to realize its full potential.\n\n Adapted from:\n\nSME News Service. (2025, July 12). Electric vehicles: The road ahead - Benefits, drawbacks and what the futur",
    "choices": [
      "They help reduce noise and air pollution.",
      "They require no energy to produce batteries.",
      "Their battery production is cheaper and more efficient.",
      "They can be charged easily anywhere, even in rural areas.",
      "They release carbon dioxide that contributes to global warming."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. They help reduce noise and air pollution.",
    "source": "latihan"
  },
  {
    "id": "enl-l-11",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 11 to 15! \n \n The Rise of Finfluencers \n \n \n \n In today's rapidly evolving digital age, understanding personal finance has become essential—yet many still find investing, budgeting, and growing wealth difficult to grasp. That's where financial influencers, or \"finfluencers,\" play a crucial role. These individuals simplify complex financial topics, making them accessible to a broader audience and empowering people to make informed financial choices.\n\n Finfluencers share useful advice on managing money, from saving and investing to tackling debt. Unlike conservative advisors, they utilize social media and create short videos as tools to educate followers. A study in 2023 found that 76% of people learn faster through visual and short form content vs. traditional articles. Therefore, whether you're just starting to study the stock market or trying to structure monthly budget, finfluencers provide real, practical, and easy-to-understand insights.\n\n One of the major advantages of following finfluencers is their openness. Many share their personal experiences, including financial wins and setbacks, which builds authenticity and trust. A survey in 2024 reveals that 78% of consumers trust 'people like themselves' or relatable experts over corporations. This shows their authenticity will drive positive result. Furthermore, they also stay current with economic trends, cryptocurrency updates, and passive income ideas, which help their audiences stay ahead in a shifting financial landscape.\n\n Additionally, finfluencers serve as motivation by sharing relatable success stories and encouraging habits like saving for early retirement or building financial independence. Some even help protect their followers by debunking financial myths and warning against high-risk ventures like meme stocks and speculative crypto schemes.\n\n With the right guidance, you can become more financially empowered. There's no need to navigate your financial journey alone when credible, expert advice is just a scroll away. Start learning from finfluencers today and begin shaping a more secure financial future.\n\n \n Adapted from:\n https://artafinance.com/insights/gen-z-in-crisis-money-mental-health-and-the-fight-for-stability#whats-fueling-the-crisis\n\n https://www.wesleyan.co.uk/the-next-step/blog/detail/financial-influencers\n\n https://dfpi.ca.gov/news/insights/social-media-finfluencers-who-should-you-trust/\n\n https://www.simplyacademy.com/news-post/the-impact-of-finfluencers-on-th",
    "choices": [
      "have used social media frequently in recent years and trust them more.",
      "are facing more complicated financial issues that are difficult to tackle.",
      "anticipate a financial change which require guidance from finfluencers.",
      "no longer believe in traditional advisors because they are out of date.",
      "enjoy finfluencers' short contents and think they have things in common."
    ],
    "key": 4,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): E. enjoy finfluencers' short contents and think they have things in common.",
    "source": "latihan"
  },
  {
    "id": "enl-l-12",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 11 to 15! \n \n The Rise of Finfluencers \n \n \n \n In today's rapidly evolving digital age, understanding personal finance has become essential—yet many still find investing, budgeting, and growing wealth difficult to grasp. That's where financial influencers, or \"finfluencers,\" play a crucial role. These individuals simplify complex financial topics, making them accessible to a broader audience and empowering people to make informed financial choices.\n\n Finfluencers share useful advice on managing money, from saving and investing to tackling debt. Unlike conservative advisors, they utilize social media and create short videos as tools to educate followers. A study in 2023 found that 76% of people learn faster through visual and short form content vs. traditional articles. Therefore, whether you're just starting to study the stock market or trying to structure monthly budget, finfluencers provide real, practical, and easy-to-understand insights.\n\n One of the major advantages of following finfluencers is their openness. Many share their personal experiences, including financial wins and setbacks, which builds authenticity and trust. A survey in 2024 reveals that 78% of consumers trust 'people like themselves' or relatable experts over corporations. This shows their authenticity will drive positive result. Furthermore, they also stay current with economic trends, cryptocurrency updates, and passive income ideas, which help their audiences stay ahead in a shifting financial landscape.\n\n Additionally, finfluencers serve as motivation by sharing relatable success stories and encouraging habits like saving for early retirement or building financial independence. Some even help protect their followers by debunking financial myths and warning against high-risk ventures like meme stocks and speculative crypto schemes.\n\n With the right guidance, you can become more financially empowered. There's no need to navigate your financial journey alone when credible, expert advice is just a scroll away. Start learning from finfluencers today and begin shaping a more secure financial future.\n\n \n Adapted from:\n https://artafinance.com/insights/gen-z-in-crisis-money-mental-health-and-the-fight-for-stability#whats-fueling-the-crisis\n\n https://www.wesleyan.co.uk/the-next-step/blog/detail/financial-influencers\n\n https://dfpi.ca.gov/news/insights/social-media-finfluencers-who-should-you-trust/\n\n https://www.simplyacademy.com/news-post/the-impact-of-finfluencers-on-th",
    "choices": [
      "Many social media channels invite finfluencers to their programme.",
      "Finfluencers' contents used to get a little hype in social media.",
      "Most of the people remain think financial issues are negligible.",
      "Most audience are already well informed about personal finance.",
      "urrent financial topics rarely become trending in social media."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. Many social media channels invite finfluencers to their programme.",
    "source": "latihan"
  },
  {
    "id": "enl-l-13",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 11 to 15! \n \n The Rise of Finfluencers \n \n \n \n In today's rapidly evolving digital age, understanding personal finance has become essential—yet many still find investing, budgeting, and growing wealth difficult to grasp. That's where financial influencers, or \"finfluencers,\" play a crucial role. These individuals simplify complex financial topics, making them accessible to a broader audience and empowering people to make informed financial choices.\n\n Finfluencers share useful advice on managing money, from saving and investing to tackling debt. Unlike conservative advisors, they utilize social media and create short videos as tools to educate followers. A study in 2023 found that 76% of people learn faster through visual and short form content vs. traditional articles. Therefore, whether you're just starting to study the stock market or trying to structure monthly budget, finfluencers provide real, practical, and easy-to-understand insights.\n\n One of the major advantages of following finfluencers is their openness. Many share their personal experiences, including financial wins and setbacks, which builds authenticity and trust. A survey in 2024 reveals that 78% of consumers trust 'people like themselves' or relatable experts over corporations. This shows their authenticity will drive positive result. Furthermore, they also stay current with economic trends, cryptocurrency updates, and passive income ideas, which help their audiences stay ahead in a shifting financial landscape.\n\n Additionally, finfluencers serve as motivation by sharing relatable success stories and encouraging habits like saving for early retirement or building financial independence. Some even help protect their followers by debunking financial myths and warning against high-risk ventures like meme stocks and speculative crypto schemes.\n\n With the right guidance, you can become more financially empowered. There's no need to navigate your financial journey alone when credible, expert advice is just a scroll away. Start learning from finfluencers today and begin shaping a more secure financial future.\n\n \n Adapted from:\n https://artafinance.com/insights/gen-z-in-crisis-money-mental-health-and-the-fight-for-stability#whats-fueling-the-crisis\n\n https://www.wesleyan.co.uk/the-next-step/blog/detail/financial-influencers\n\n https://dfpi.ca.gov/news/insights/social-media-finfluencers-who-should-you-trust/\n\n https://www.simplyacademy.com/news-post/the-impact-of-finfluencers-on-th",
    "choices": [
      "follow finfluencers in transforming their finance condition.",
      "join the trend by watching more finfluencers in social media.",
      "tackle their own finance problems by becoming finfluencer.",
      "learn how to be a reputable and knowledgeable finfluencer.",
      "create more short-form contents about financial independence."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. follow finfluencers in transforming their finance condition.",
    "source": "latihan"
  },
  {
    "id": "enl-l-16",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 16 to 20! \n \n Urban Farming: Vertical Garden as an Alternative \n \n \n \n As urban populations grow and farmland becomes scarcer, vertical farming has emerged as an innovative solution to food production challenges. Vertical farming involves growing crops in stacked layers, often in controlled indoor environments using hydroponics or aeroponics. This method promises many benefits, but it also comes with some drawbacks that must be considered.\n\n One major advantage of vertical farming is its efficient use of space. Since crops are grown vertically rather than horizontally, this system is ideal for cities where land is limited. It allows fresh produce to be grown close to consumers, reducing transportation costs and carbon emissions. Additionally, vertical farms can operate year-round, independent of seasonal changes, ensuring a steady supply of food.\n\n Another benefit is the reduced environmental impact compared to traditional farming. Vertical gardens use up to 90% less water because they recycle water within the system. They also eliminate the need for chemical pesticides and herbicides, resulting in cleaner water systems and healthier ecosystems. Moreover, since crops don't require soil, there is no risk of soil degradation or erosion.\n\n However, there are also notable disadvantages to vertical farming. One of the biggest concerns is the high initial cost of setting up a vertical farm. These systems require advanced technology, LED lighting, climate control, and automation, which can be expensive to install and maintain. In addition, vertical farming uses a significant amount of electricity, especially for lighting, which may offset some of its environmental benefits if the energy is not sourced from renewable resources.\n\n Despite these challenges, vertical farming remains a promising option for sustainable agriculture, especially in urban areas. While it may not fully replace traditional farming, it offers a way to grow food more efficiently in the face of population growth and climate change. As technology improves and costs decrease, vertical farming could play a key role in feeding future generations in a more sustainable way.\n\n Adapted from:\n (n.d.). Advantages and disadvantages of vertical farming. Agri Planting. https://agriplanting.com/advantages-and-disadvantages-of-vertical-farming/\n\n Glover, E., & Urwin, M. (2024, January 5). Is vertical farming the future of agriculture? Inside the growing tech industry changing the way we cul",
    "choices": [
      "It uses more land than traditional farming.",
      "It requires a large amount of electricity.",
      "It pollutes water sources with pesticides.",
      "It can only grow crops in certain seasons.",
      "It increases transportation costs."
    ],
    "key": 1,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): B. It requires a large amount of electricity.",
    "source": "latihan"
  },
  {
    "id": "enl-l-21",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 21 to 25! \n \n Fast Fashion: Convenience at a Cost \n \n \n \n Fast fashion refers to the production of inexpensive clothing in response to rapidly changing trends. It allows people to buy stylish clothes quickly and at low prices. In many cities, young people enjoy following online trends and changing their outfits often. But this lifestyle choice comes with serious consequences, especially for the environment.\n\n Supporters of fast fashion argue that it makes clothing more accessible. In the past, many people could only afford new clothes a few times a year. Now, with lower prices and faster delivery, fashion feels more democratic. Some businesses are even trying to reduce waste by reusing materials or selling secondhand clothing. These small steps are part of what is called a \"circular economy,\" where products are reused or recycled instead of thrown away. If supported by technology and better systems, this approach could help reduce the negative impact of fast fashion.\n\n However, the problems linked to fast fashion are still severe. The fashion industry is responsible for around 8–10% of global carbon emissions and about 20% of industrial water pollution. Producing just one cotton shirt uses up enough water to supply a person with drinking water for two years. Many fast fashion items are made from materials that are not biodegradable, meaning they stay in landfills for hundreds of years. Because these clothes are often low in quality, people wear them only a few times before discarding them. In some countries, clothing consumption has grown by over 50% in the last decade, while the average use of each item has fallen sharply.\n\n Finding a balance between style and responsibility is not easy. Recycling clothes remains a challenge, and not all donated clothes are reused. Still, changes are possible. Some governments are starting to create rules that make companies more responsible for waste. Education also plays an important role. If more people understand the impact of their shopping habits, they may begin to choose better quality items and buy fewer things. In the end, fashion can still be fun—but it must also be fair and sustainable.\n\n Source: Long, X. (2025). How does fast fashion affect the environment? Economics Observatory. https://www.economicsobservatory.com/how-does-fast-fashion-affect-the-environment \n \n\n \n \n According to the text, what is one environmental impact caused by fast fashion?...",
    "choices": [
      "It makes clothes more affordable for many people.",
      "It encourages people to recycle their old clothes.",
      "It produces a significant amount of water pollution.",
      "It produces appealing but low-quality clothing.",
      "It encourages the emergence of the \"circular economy\"."
    ],
    "key": 2,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): C. It produces a significant amount of water pollution.",
    "source": "latihan"
  },
  {
    "id": "enl-l-23",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 21 to 25! \n \n Fast Fashion: Convenience at a Cost \n \n \n \n Fast fashion refers to the production of inexpensive clothing in response to rapidly changing trends. It allows people to buy stylish clothes quickly and at low prices. In many cities, young people enjoy following online trends and changing their outfits often. But this lifestyle choice comes with serious consequences, especially for the environment.\n\n Supporters of fast fashion argue that it makes clothing more accessible. In the past, many people could only afford new clothes a few times a year. Now, with lower prices and faster delivery, fashion feels more democratic. Some businesses are even trying to reduce waste by reusing materials or selling secondhand clothing. These small steps are part of what is called a \"circular economy,\" where products are reused or recycled instead of thrown away. If supported by technology and better systems, this approach could help reduce the negative impact of fast fashion.\n\n However, the problems linked to fast fashion are still severe. The fashion industry is responsible for around 8–10% of global carbon emissions and about 20% of industrial water pollution. Producing just one cotton shirt uses up enough water to supply a person with drinking water for two years. Many fast fashion items are made from materials that are not biodegradable, meaning they stay in landfills for hundreds of years. Because these clothes are often low in quality, people wear them only a few times before discarding them. In some countries, clothing consumption has grown by over 50% in the last decade, while the average use of each item has fallen sharply.\n\n Finding a balance between style and responsibility is not easy. Recycling clothes remains a challenge, and not all donated clothes are reused. Still, changes are possible. Some governments are starting to create rules that make companies more responsible for waste. Education also plays an important role. If more people understand the impact of their shopping habits, they may begin to choose better quality items and buy fewer things. In the end, fashion can still be fun—but it must also be fair and sustainable.\n\n \n Source: Long, X. (2025). How does fast fashion affect the environment? Economics Observatory. https://www.economicsobservatory.com/how-does-fast-fashion-affect-the-environment \n \n\n \n \n The text discusses the phenomenon of fast fashion. Which of the following flowcharts best reflects the structure of the te",
    "choices": [
      "",
      "",
      "",
      "",
      ""
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. ",
    "source": "latihan"
  },
  {
    "id": "enl-l-25",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 21 to 25! \n \n Fast Fashion: Convenience at a Cost \n \n \n \n Fast fashion refers to the production of inexpensive clothing in response to rapidly changing trends. It allows people to buy stylish clothes quickly and at low prices. In many cities, young people enjoy following online trends and changing their outfits often. But this lifestyle choice comes with serious consequences, especially for the environment.\n\n Supporters of fast fashion argue that it makes clothing more accessible. In the past, many people could only afford new clothes a few times a year. Now, with lower prices and faster delivery, fashion feels more democratic. Some businesses are even trying to reduce waste by reusing materials or selling secondhand clothing. These small steps are part of what is called a \"circular economy,\" where products are reused or recycled instead of thrown away. If supported by technology and better systems, this approach could help reduce the negative impact of fast fashion.\n\n However, the problems linked to fast fashion are still severe. The fashion industry is responsible for around 8–10% of global carbon emissions and about 20% of industrial water pollution. Producing just one cotton shirt uses up enough water to supply a person with drinking water for two years. Many fast fashion items are made from materials that are not biodegradable, meaning they stay in landfills for hundreds of years. Because these clothes are often low in quality, people wear them only a few times before discarding them. In some countries, clothing consumption has grown by over 50% in the last decade, while the average use of each item has fallen sharply.\n\n Finding a balance between style and responsibility is not easy. Recycling clothes remains a challenge, and not all donated clothes are reused. Still, changes are possible. Some governments are starting to create rules that make companies more responsible for waste. Education also plays an important role. If more people understand the impact of their shopping habits, they may begin to choose better quality items and buy fewer things. In the end, fashion can still be fun—but it must also be fair and sustainable.\n\n Source: Long, X. (2025). How does fast fashion affect the environment? Economics Observatory. https://www.economicsobservatory.com/how-does-fast-fashion-affect-the-environment \n \n\n \nWhich fact in the text best supports this opinion?...",
    "choices": [
      "Some businesses now reuse materials and promote secondhand clothing to reduce waste.",
      "Many people enjoy following online trends and buying new clothes at low prices.",
      "lothing consumption has risen while the average use of each item has gone down.",
      "Producing cotton shirts consumes large amounts of water and affects global resources.",
      "Governments are beginning to make fashion companies more responsible for waste."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. Some businesses now reuse materials and promote secondhand clothing to reduce waste.",
    "source": "latihan"
  },
  {
    "id": "enl-l-26",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 26 to 30! \n \n The Influence of Buy Now Pay Later (BNPL) Existence on the Level of Impulsive Buying Behavior in Society \n \n \n \n The impact of the Buy Now Pay Later (BNPL) system is evident in individual behaviors, where it can ease payments in urgent situations, particularly when buying necessary items rather than merely desired ones, especially when financial conditions are inadequate. This phenomenon is notably prevalent among individuals aged 18 to 21 years, as late adolescents are still influenced by various internal and external psychological factors, which hampers their ability to self-regulate.\n\n \n The findings from a study highlight the significant impact of BNPL on impulsive buying behavior among e-commerce users in Indonesia. The increasing integration of pay later options within e-commerce platforms offers a convenient solution for users to defer payments. This convenience, while beneficial for those in need of flexible financial solutions , inadvertently encourages users to make more impulsive purchases, driven by the perceived ease and lack of immediate financial commitment.\n\n \n One notable aspect observed in the study is the correlation between gender and shopping frequency, with women showing a higher tendency for frequent shopping compared to men. Women, for example, tend to be more responsive to promotions and discounts, especially in ecommerce, where targeted advertisements are tailored to attract shoppers with offers that appeal to their preferences.\n\n \n Additionally, the convenience of shopping from home and the availability of various options for household, personal care, and family needs align more closely with women's purchasing behavior patterns. Technological advancements in online transactions have made shopping easier and more accessible than ever before. Features like BNPL not only add flexibility but also make the purchasing process more seamless.\n\n \n To wrap up, the BNPL system has two sides: the positive aspect, which assists users in acquiring essential products during financial crises and represents an innovation in payment methods; and the negative aspect, where this system may encourage consumerist behavior and lead to impulsive buying tendencies within society.\n\n https://journal.unm.ac.id/index.php/JE3S/article/download/4659/2722 \n \n \n Which statement supports the study result about BNPL impact on consumerism?",
    "choices": [
      "Simplified payments via BNPL can prompt impulsive purchases.",
      "dults who manage spending well are the main BNPL users.",
      "NPL drives customers to seek unnecessary promotions.",
      "Payment preferences such as BNPL affects global economic conditions.",
      "NPL offers a convenient lifestyle for young adults aged 18-21 years old."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. Simplified payments via BNPL can prompt impulsive purchases.",
    "source": "latihan"
  },
  {
    "id": "enl-l-27",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 26 to 30! \n \n The Influence of Buy Now Pay Later (BNPL) Existence on the Level of Impulsive Buying Behavior in Society \n \n \n \n The impact of the Buy Now Pay Later (BNPL) system is evident in individual behaviors, where it can ease payments in urgent situations, particularly when buying necessary items rather than merely desired ones, especially when financial conditions are inadequate. This phenomenon is notably prevalent among individuals aged 18 to 21 years, as late adolescents are still influenced by various internal and external psychological factors, which hampers their ability to self-regulate.\n\n \n The findings from a study highlight the significant impact of BNPL on impulsive buying behavior among e-commerce users in Indonesia. The increasing integration of pay later options within e-commerce platforms offers a convenient solution for users to defer payments. This convenience, while beneficial for those in need of flexible financial solutions , inadvertently encourages users to make more impulsive purchases, driven by the perceived ease and lack of immediate financial commitment.\n\n \n One notable aspect observed in the study is the correlation between gender and shopping frequency, with women showing a higher tendency for frequent shopping compared to men. Women, for example, tend to be more responsive to promotions and discounts, especially in ecommerce, where targeted advertisements are tailored to attract shoppers with offers that appeal to their preferences.\n\n \n Additionally, the convenience of shopping from home and the availability of various options for household, personal care, and family needs align more closely with women's purchasing behavior patterns. Technological advancements in online transactions have made shopping easier and more accessible than ever before. Features like BNPL not only add flexibility but also make the purchasing process more seamless.\n\n \n To wrap up, the BNPL system has two sides: the positive aspect, which assists users in acquiring essential products during financial crises and represents an innovation in payment methods; and the negative aspect, where this system may encourage consumerist behavior and lead to impulsive buying tendencies within society.\n\n https://journal.unm.ac.id/index.php/JE3S/article/download/4659/2722 \n \n \n Which of the following ideas could be effectively added before the conclusion to strengthen the writer's argument?",
    "choices": [
      "NPL is also influenced by seasonal changes such as end-of-year sales or the holiday season.",
      "Many BNPL companies have experienced rapid growth and have expanded into international markets.",
      "NPL allows consumers to purchase goods and services and defer payment over time.",
      "The growing use of BNPL reflects broader shifts in consumer culture and financial habits.",
      "The concept of BNPL offers consumers an alternative to traditional credit."
    ],
    "key": 3,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): D. The growing use of BNPL reflects broader shifts in consumer culture and financial habits.",
    "source": "latihan"
  },
  {
    "id": "enl-l-28",
    "skillId": "enl_reading",
    "type": "pg",
    "stem": "Text for questions 26 to 30! \n \n The Influence of Buy Now Pay Later (BNPL) Existence on the Level of Impulsive Buying Behavior in Society \n \n \n \n The impact of the Buy Now Pay Later (BNPL) system is evident in individual behaviors, where it can ease payments in urgent situations, particularly when buying necessary items rather than merely desired ones, especially when financial conditions are inadequate. This phenomenon is notably prevalent among individuals aged 18 to 21 years, as late adolescents are still influenced by various internal and external psychological factors, which hampers their ability to self-regulate.\n\n \n The findings from a study highlight the significant impact of BNPL on impulsive buying behavior among e-commerce users in Indonesia. The increasing integration of pay later options within e-commerce platforms offers a convenient solution for users to defer payments. This convenience, while beneficial for those in need of flexible financial solutions , inadvertently encourages users to make more impulsive purchases, driven by the perceived ease and lack of immediate financial commitment.\n\n \n One notable aspect observed in the study is the correlation between gender and shopping frequency, with women showing a higher tendency for frequent shopping compared to men. Women, for example, tend to be more responsive to promotions and discounts, especially in ecommerce, where targeted advertisements are tailored to attract shoppers with offers that appeal to their preferences.\n\n \n Additionally, the convenience of shopping from home and the availability of various options for household, personal care, and family needs align more closely with women's purchasing behavior patterns. Technological advancements in online transactions have made shopping easier and more accessible than ever before. Features like BNPL not only add flexibility but also make the purchasing process more seamless.\n\n \nTo wrap up, the BNPL system has two sides: the positive aspect, which assists users in acquiring essential products during financial crises and represents an innovation in payment methods; and the negative aspect, where this system may encourage consumerist behavior and lead to impulsive buying tendencies within society.\n\n https://journal.unm.ac.id/index.php/JE3S/article/download/4659/2722 \n \n \n Why did the writer choose to present both the benefits and drawbacks of the Buy Now Pay Later system?",
    "choices": [
      "To analyze and inform readers about the dual impact of the BNPL system, especially in the context of e-commerce in Indonesia.",
      "To expose the downside of BNPL, where the ease and convenience of deferred payment can lead to impulsive buying behavior.",
      "To generalize the concept of the Buy Now Pay Later (BNPL) system and its tremendous effect on Indonesian e-commerce.",
      "To evaluate the effectiveness of the Buy Now Pay Later (BNPL) system on the economic growth in Indonesia.",
      "To convince the readers to use the Buy Now Pay Later (BNPL) system as the ultimate payment system in Indonesia."
    ],
    "key": 0,
    "hint": "Baca kembali kalimat utama dan kata kunci pada wacana (Defantri TKA EN Lanjut 2026).",
    "explanation": "Kunci jawaban (Defantri TKA EN Lanjut 2026): A. To analyze and inform readers about the dual impact of the BNPL system, especially in the context of e-commerce in Indonesia.",
    "source": "latihan"
  },
  {
    "id": "ant-l-01",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Sebuah komunitas adat di pedalaman masih menjalankan upacara panen yang diwariskan secara turun-temurun. Mereka memiliki keyakinan bahwa kegiatan tersebut merupakan bentuk penghormatan terhadap alam dan leluhur. Seorang peneliti ingin mempelajari kebiasaan tersebut tanpa memberikan penilaian berdasarkan kebudayaan pribadinya.\n Pendekatan yang paling tepat dilakukan peneliti adalah ....",
    "choices": [
      "Membandingkan kebiasaan masyarakat tersebut dengan budaya modern dan menentukan mana yang lebih baik.",
      "Menganggap tradisi tersebut sebagai penghambat perkembangan masyarakat.",
      "Memahami tradisi berdasarkan sudut pandang masyarakat yang menjalankannya serta mengkaji hubungannya dengan kehidupan mereka.",
      "Meminta masyarakat meninggalkan tradisi agar lebih mudah mengikuti perkembangan teknologi.",
      "Mengabaikan sistem kepercayaan karena tidak dapat dibuktikan melalui pengukuran ilmiah."
    ],
    "key": 2,
    "hint": "Pahami konsep Prinsip Dasar Antropologi dalam perspektif antropologi.",
    "explanation": "Prinsip antropologi mengutamakan pemahaman kebudayaan berdasarkan konteks dan sudut pandang masyarakat yang menjalankannya.",
    "source": "latihan"
  },
  {
    "id": "ant-l-02",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Seorang peneliti mempelajari bentuk tengkorak manusia purba yang ditemukan di sebuah situs penggalian. Ia juga meneliti pola kehidupan masyarakat pada masa tersebut melalui benda peninggalan dan struktur tempat tinggal yang ditemukan.\n Cabang antropologi yang paling berkaitan dengan kajian tersebut secara berurutan adalah ....",
    "choices": [
      "Antropologi ragawi dan arkeologi.",
      "Etnologi bahasa dan antropologi sosial.",
      "Antropologi budaya dan etnologi bahasa.",
      "Arkeologi dan antropologi linguistik.",
      "Antropologi sosial dan antropologi ekonomi."
    ],
    "key": 0,
    "hint": "Pahami konsep Ruang Lingkup Antropologi dalam perspektif antropologi.",
    "explanation": "Antropologi ragawi mengkaji aspek biologis manusia, sedangkan arkeologi mempelajari kehidupan masa lalu melalui peninggalan material.",
    "source": "latihan"
  },
  {
    "id": "ant-l-03",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Pada awal perkembangannya, kajian antropologi banyak dilakukan untuk mempelajari kehidupan kelompok masyarakat yang dianggap berbeda oleh bangsa-bangsa Eropa. Seiring perkembangan ilmu pengetahuan, antropologi mulai digunakan untuk memahami berbagai persoalan masyarakat, termasuk perkotaan, pendidikan, kesehatan, dan perubahan budaya.\n Kesimpulan yang paling tepat mengenai perkembangan antropologi adalah ....",
    "choices": [
      "Antropologi hanya mempelajari masyarakat yang tinggal di daerah terpencil.",
      "Antropologi berkembang dari kajian masyarakat tertentu menjadi ilmu yang mempelajari manusia dan kebudayaannya secara lebih luas.",
      "Antropologi hanya digunakan untuk meneliti peninggalan manusia purba.",
      "Antropologi tidak mengalami perkembangan karena objek kajiannya selalu sama.",
      "Antropologi modern hanya membahas perbedaan bahasa antarkelompok."
    ],
    "key": 1,
    "hint": "Pahami konsep Sejarah dan Perkembangan Antropologi dalam perspektif antropologi.",
    "explanation": "Antropologi berkembang menjadi ilmu yang mempelajari manusia, kebudayaan, dan kehidupan sosial dalam berbagai konteks.",
    "source": "latihan"
  },
  {
    "id": "ant-l-04",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Di sebuah desa pesisir, masyarakat memiliki kebiasaan melaksanakan upacara sebelum melaut. Kebiasaan tersebut berkaitan dengan kepercayaan, hubungan antarnelayan, pembagian pekerjaan, serta cara masyarakat menjaga lingkungan laut.\n Jika menggunakan pendekatan holistik, seorang antropolog sebaiknya ....",
    "choices": [
      "Mengamati upacara tanpa memperhatikan kehidupan masyarakat lainnya.",
      "Hanya mempelajari kepercayaan masyarakat terhadap laut.",
      "Mengkaji hubungan antara kepercayaan, sistem sosial, kegiatan ekonomi, dan lingkungan masyarakat.",
      "Membatasi penelitian pada jumlah nelayan yang mengikuti upacara.",
      "Menganggap kegiatan ekonomi sebagai satu-satunya faktor pembentuk tradisi. B. Etnografi"
    ],
    "key": 2,
    "hint": "Pahami konsep Prinsip Holistik dalam Antropologi dalam perspektif antropologi.",
    "explanation": "Pendekatan holistik menghubungkan berbagai unsur kehidupan, seperti kepercayaan, ekonomi, hubungan sosial, dan lingkungan.",
    "source": "latihan"
  },
  {
    "id": "ant-l-05",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Seorang mahasiswa melakukan penelitian terhadap kehidupan pedagang di pasar tradisional. Selama beberapa bulan, ia mengamati aktivitas jual beli, berinteraksi dengan pedagang, mengikuti kegiatan pasar, serta mencatat kebiasaan dan hubungan sosial yang terbentuk.\n Metode penelitian yang digunakan mahasiswa tersebut adalah ....",
    "choices": [
      "Eksperimen laboratorium.",
      "Penelitian etnografi.",
      "Survei statistik.",
      "Penelitian kepustakaan murni.",
      "Eksperimen kuantitatif."
    ],
    "key": 1,
    "hint": "Pahami konsep Pengertian Etnografi dalam perspektif antropologi.",
    "explanation": "Etnografi merupakan metode penelitian yang mempelajari kehidupan dan kebudayaan suatu kelompok melalui pengamatan serta keterlibatan langsung.",
    "source": "latihan"
  },
  {
    "id": "ant-l-06",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Peneliti ingin memahami kebiasaan masyarakat nelayan dalam membagi hasil tangkapan. Ia tidak cukup hanya membaca laporan atau mewawancarai kepala desa, tetapi juga perlu mengetahui praktik yang berlangsung dalam kehidupan sehari-hari.\n Tindakan yang paling tepat dilakukan peneliti adalah ....",
    "choices": [
      "Mengumpulkan informasi hanya dari media sosial.",
      "Mengamati kegiatan nelayan secara langsung dan melakukan wawancara dengan berbagai pihak yang terlibat.",
      "Menggunakan pendapat pribadi sebagai dasar kesimpulan.",
      "Membandingkan pendapatan nelayan tanpa mempelajari kebiasaan sosialnya.",
      "Menghindari interaksi dengan masyarakat agar tidak mengetahui kebiasaan mereka."
    ],
    "key": 1,
    "hint": "Pahami konsep Metode Penelitian Etnografi dalam perspektif antropologi.",
    "explanation": "Observasi langsung dan wawancara dengan berbagai anggota masyarakat membantu memperoleh informasi yang lebih mendalam.",
    "source": "latihan"
  },
  {
    "id": "ant-l-07",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Sebuah penelitian etnografi menunjukkan bahwa masyarakat di suatu daerah memiliki kebiasaan memberikan makanan kepada tetangga ketika menyelenggarakan acara keluarga. Kebiasaan tersebut menjadi sarana menjaga hubungan sosial dan memperkuat solidaritas.\n Pemerintah desa ingin menggunakan hasil penelitian tersebut untuk merancang program pemberdayaan masyarakat.\n Pemanfaatan hasil penelitian yang paling tepat adalah ....",
    "choices": [
      "Menghapus kebiasaan tersebut karena dianggap tidak berhubungan dengan pembangunan.",
      "Menggunakan hasil penelitian untuk memahami pola solidaritas masyarakat sebelum merancang kegiatan bersama.",
      "Memaksakan tradisi tersebut kepada seluruh warga tanpa mempertimbangkan kondisi mereka.",
      "Menganggap hasil penelitian berlaku sama untuk seluruh masyarakat Indonesia.",
      "Menggunakan hasil penelitian hanya untuk menentukan kelompok masyarakat yang paling berpengaruh."
    ],
    "key": 1,
    "hint": "Pahami konsep Pemanfaatan Hasil Penelitian Etnografi dalam perspektif antropologi.",
    "explanation": "Hasil etnografi dapat digunakan sebagai dasar memahami hubungan sosial sebelum merancang program pemberdayaan.",
    "source": "latihan"
  },
  {
    "id": "ant-l-08",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Seorang peneliti melakukan penelitian di sebuah desa dan menemukan bahwa sebagian besar warga masih menggunakan bahasa daerah dalam kegiatan sehari-hari. Ia kemudian menyimpulkan bahwa seluruh masyarakat di kabupaten tersebut tidak menggunakan bahasa Indonesia dalam komunikasi keluarga.\n Penilaian yang tepat terhadap kesimpulan tersebut adalah ....",
    "choices": [
      "Tepat karena penelitian etnografi selalu mewakili seluruh penduduk.",
      "Tepat karena kebiasaan satu desa pasti sama dengan desa lainnya.",
      "Kurang tepat karena hasil penelitian pada satu komunitas tidak dapat langsung digeneralisasikan kepada seluruh masyarakat tanpa bukti tambahan.",
      "Kurang tepat karena penelitian etnografi tidak dapat digunakan untuk mempelajari bahasa.",
      "Tepat karena penggunaan bahasa tidak dipengaruhi lingkungan sosial. C. Masyarakat Multikultural"
    ],
    "key": 2,
    "hint": "Pahami konsep Sikap Kritis terhadap Hasil Etnografi dalam perspektif antropologi.",
    "explanation": "Temuan dari satu komunitas tidak otomatis menggambarkan seluruh masyarakat yang lebih luas. Kesimpulan harus mempertimbangkan konteks dan cakupan penelitian.",
    "source": "latihan"
  },
  {
    "id": "ant-l-09",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Indonesia memiliki masyarakat dengan latar belakang suku, agama, bahasa, dan adat istiadat yang beragam. Dalam suatu lingkungan perumahan, warga yang berasal dari berbagai daerah bekerja sama membersihkan lingkungan dan membantu tetangga yang sedang mengalami kesulitan.\n Perilaku tersebut mencerminkan ....",
    "choices": [
      "Penyeragaman kebudayaan dalam masyarakat.",
      "Sikap eksklusif berdasarkan identitas kelompok.",
      "Kehidupan multikultural yang didukung toleransi dan kerja sama.",
      "Penghapusan seluruh tradisi daerah.",
      "Pemisahan masyarakat berdasarkan asal daerah."
    ],
    "key": 2,
    "hint": "Pahami konsep Keberagaman Masyarakat Indonesia dalam perspektif antropologi.",
    "explanation": "Kerja sama antarwarga dengan latar belakang berbeda merupakan wujud kehidupan multikultural yang menghargai keberagaman.",
    "source": "latihan"
  },
  {
    "id": "ant-l-10",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Di sebuah kota, pemerintah memberikan kesempatan kepada berbagai kelompok etnis untuk mempertahankan bahasa, kesenian, dan tradisi masing-masing. Pemerintah juga menyediakan ruang bagi kelompok tersebut untuk berpartisipasi dalam pengambilan keputusan publik.\n Kebijakan tersebut paling mencerminkan prinsip ....",
    "choices": [
      "Asimilasi paksa, yaitu menghilangkan identitas budaya kelompok minoritas.",
      "Multikulturalisme yang mengakui keberagaman dan memberikan kesempatan partisipasi yang setara.",
      "Segregasi, yaitu pemisahan kelompok masyarakat berdasarkan identitas budaya.",
      "Etnosentrisme, yaitu menganggap kebudayaan sendiri paling unggul.",
      "Diskriminasi, yaitu membatasi hak kelompok tertentu."
    ],
    "key": 1,
    "hint": "Pahami konsep Jenis Multikulturalisme dalam perspektif antropologi.",
    "explanation": "Multikulturalisme mengakui keberadaan kelompok budaya yang berbeda dan mendorong kesetaraan serta partisipasi masyarakat.",
    "source": "latihan"
  },
  {
    "id": "ant-l-11",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Dalam sebuah kelompok diskusi sekolah, siswa berasal dari berbagai latar belakang budaya. Suatu ketika, terjadi kesalahpahaman karena salah satu siswa menafsirkan kebiasaan temannya secara negatif berdasarkan stereotip yang berkembang di lingkungannya.\n Upaya paling tepat untuk mengatasi persoalan tersebut adalah ....",
    "choices": [
      "Menghindari komunikasi dengan siswa yang memiliki kebiasaan berbeda.",
      "Meminta seluruh siswa mengikuti kebiasaan kelompok mayoritas.",
      "Membangun dialog, saling mengenal latar belakang budaya, dan menghindari prasangka.",
      "Memisahkan kelompok diskusi berdasarkan suku masing-masing.",
      "Membatasi kegiatan yang melibatkan siswa dari berbagai daerah. D. Perubahan Sosial Budaya"
    ],
    "key": 2,
    "hint": "Pahami konsep Tantangan Masyarakat Multikultural dalam perspektif antropologi.",
    "explanation": "Dialog dan pemahaman lintas budaya dapat mengurangi prasangka serta mencegah konflik akibat perbedaan.",
    "source": "latihan"
  },
  {
    "id": "ant-l-12",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Masyarakat di sebuah desa dahulu melakukan transaksi jual beli secara langsung di pasar. Setelah jaringan internet berkembang, sebagian pedagang mulai memasarkan produknya melalui aplikasi digital. Pembeli juga dapat memesan barang tanpa harus datang ke pasar.\n Fenomena tersebut menunjukkan perubahan sosial budaya karena ....",
    "choices": [
      "Seluruh kebiasaan lama masyarakat harus dihilangkan.",
      "Teknologi mengubah pola interaksi dan kegiatan ekonomi masyarakat.",
      "Masyarakat tidak lagi membutuhkan hubungan sosial.",
      "Perubahan hanya terjadi pada alat yang digunakan, bukan kehidupan sosial.",
      "Semua pedagang pasti memperoleh keuntungan yang sama."
    ],
    "key": 1,
    "hint": "Pahami konsep Konsep Perubahan Sosial Budaya dalam perspektif antropologi.",
    "explanation": "Teknologi digital mengubah cara masyarakat berkomunikasi, berdagang, dan melakukan aktivitas ekonomi.",
    "source": "latihan"
  },
  {
    "id": "ant-l-13",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Sebuah desa mulai memiliki akses internet yang lebih baik. Anak-anak dapat mengikuti pembelajaran daring, pedagang mempromosikan produk lokal melalui media sosial, dan warga lebih mudah memperoleh informasi.\n Namun, sebagian generasi muda mulai jarang menggunakan bahasa daerah dan tidak lagi tertarik mengikuti kegiatan adat.\n Pernyataan yang paling tepat berdasarkan ilustrasi tersebut adalah ....",
    "choices": [
      "Perubahan sosial budaya selalu menghasilkan dampak positif.",
      "Perubahan sosial budaya hanya berdampak pada kegiatan ekonomi.",
      "Perubahan sosial budaya dapat memberikan manfaat sekaligus menimbulkan tantangan terhadap pelestarian identitas lokal.",
      "Teknologi digital selalu menyebabkan hilangnya seluruh kebudayaan tradisional.",
      "Masyarakat harus menolak seluruh perkembangan teknologi untuk mempertahankan budaya."
    ],
    "key": 2,
    "hint": "Pahami konsep Dampak Perubahan Sosial Budaya dalam perspektif antropologi.",
    "explanation": "Perubahan sosial budaya dapat memberikan kemudahan sekaligus menimbulkan tantangan bagi keberlanjutan budaya lokal.",
    "source": "latihan"
  },
  {
    "id": "ant-l-14",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Masyarakat di suatu wilayah mulai menggunakan sistem pertanian modern. Sebagian petani menerima teknologi tersebut karena dapat membantu meningkatkan produktivitas. Sementara itu, kelompok lainnya tetap mempertahankan pengetahuan pertanian tradisional yang dianggap sesuai dengan kondisi lingkungan setempat.\n Sikap yang paling tepat dalam menghadapi perubahan tersebut adalah ....",
    "choices": [
      "Menolak seluruh teknologi baru karena bertentangan dengan tradisi.",
      "Menghilangkan seluruh pengetahuan lokal agar proses modernisasi berjalan cepat.",
      "Memilih teknologi yang sesuai dengan kebutuhan masyarakat tanpa mengabaikan pengetahuan lokal.",
      "Memaksa semua petani menggunakan metode yang sama.",
      "Menganggap pengetahuan tradisional tidak memiliki manfaat dalam pertanian modern. E. Antropologi Sosial dan Antropologi Budaya"
    ],
    "key": 2,
    "hint": "Pahami konsep Respons Masyarakat terhadap Perubahan dalam perspektif antropologi.",
    "explanation": "Perubahan sebaiknya disesuaikan dengan kebutuhan masyarakat dan tetap mempertimbangkan manfaat pengetahuan tradisional.",
    "source": "latihan"
  },
  {
    "id": "ant-l-15",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Antropologi sosial mempelajari hubungan antarmanusia, kelompok sosial, lembaga, dan sistem kehidupan masyarakat. Sementara itu, antropologi budaya lebih menekankan kajian terhadap nilai, kepercayaan, simbol, pengetahuan, dan praktik budaya.\n Berdasarkan perbedaan tersebut, pasangan objek kajian yang paling tepat adalah ....",
    "choices": [
      "Antropologi sosial: hubungan kekerabatan; antropologi budaya: makna upacara adat.",
      "Antropologi sosial: struktur batuan; antropologi budaya: kondisi cuaca.",
      "Antropologi sosial: susunan genetik; antropologi budaya: bentuk tengkorak manusia.",
      "Antropologi sosial: pergerakan planet; antropologi budaya: perubahan iklim.",
      "Antropologi sosial: jenis tanah; antropologi budaya: struktur bangunan modern."
    ],
    "key": 0,
    "hint": "Pahami konsep Antropologi Sosial dan Antropologi Budaya dalam perspektif antropologi.",
    "explanation": "Hubungan kekerabatan merupakan objek kajian sosial, sedangkan makna upacara adat berkaitan dengan kajian budaya.",
    "source": "latihan"
  },
  {
    "id": "ant-l-16",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Di sebuah daerah, program kesehatan masyarakat mengalami kendala karena sebagian warga masih memiliki kepercayaan tertentu mengenai penyebab penyakit. Tim kesehatan kemudian bekerja sama dengan antropolog untuk mempelajari pandangan masyarakat sebelum menyusun metode penyuluhan.\n Penerapan antropologi dalam kasus tersebut bertujuan ....",
    "choices": [
      "Menghapus seluruh kepercayaan masyarakat tanpa melakukan kajian.",
      "Memahami nilai dan kepercayaan masyarakat agar program kesehatan dapat disampaikan secara tepat.",
      "Menggantikan tenaga kesehatan dengan peneliti budaya.",
      "Membuktikan bahwa seluruh kepercayaan tradisional tidak benar.",
      "Menghindari keterlibatan tokoh masyarakat dalam program kesehatan."
    ],
    "key": 1,
    "hint": "Pahami konsep Antropologi Terapan dalam perspektif antropologi.",
    "explanation": "Antropologi terapan membantu memahami kepercayaan dan kebiasaan masyarakat agar program kesehatan lebih sesuai dengan kondisi sosial budaya.",
    "source": "latihan"
  },
  {
    "id": "ant-l-17",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Sebuah kawasan wisata budaya mengalami peningkatan jumlah pengunjung. Kondisi tersebut meningkatkan pendapatan masyarakat, tetapi juga menimbulkan masalah berupa perubahan fungsi rumah adat, meningkatnya sampah, dan berkurangnya keterlibatan warga dalam kegiatan tradisional.\n Jika menggunakan pendekatan antropologi terapan, langkah paling tepat adalah ....",
    "choices": [
      "Meningkatkan jumlah wisatawan tanpa mempertimbangkan dampak sosial budaya.",
      "Menghentikan seluruh kegiatan pariwisata tanpa melibatkan masyarakat.",
      "Melibatkan masyarakat dalam pengelolaan wisata dengan mempertimbangkan nilai budaya, kepentingan ekonomi, dan kelestarian lingkungan.",
      "Mengubah rumah adat menjadi bangunan modern agar menarik wisatawan.",
      "Menyerahkan seluruh pengelolaan budaya kepada pihak luar. F. Kearifan Lokal dan Tradisi Lisan"
    ],
    "key": 2,
    "hint": "Pahami konsep Studi Kasus Antropologi Sosial Budaya dalam perspektif antropologi.",
    "explanation": "Pengembangan pariwisata berbasis budaya perlu melibatkan masyarakat dan mempertimbangkan aspek sosial, ekonomi, serta lingkungan.",
    "source": "latihan"
  },
  {
    "id": "ant-l-18",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Masyarakat di suatu daerah memiliki aturan adat yang melarang penebangan pohon di kawasan mata air. Aturan tersebut diwariskan dari generasi ke generasi karena masyarakat meyakini bahwa kelestarian hutan berhubungan erat dengan ketersediaan air untuk kehidupan mereka.\n Contoh tersebut merupakan bentuk kearifan lokal yang berfungsi untuk ....",
    "choices": [
      "Membatasi seluruh aktivitas ekonomi masyarakat tanpa alasan.",
      "Menjaga keseimbangan lingkungan melalui pengetahuan dan aturan yang berkembang dalam masyarakat.",
      "Menggantikan seluruh kebijakan pemerintah mengenai lingkungan.",
      "Mendorong masyarakat meninggalkan wilayah tempat tinggalnya.",
      "Menghilangkan hubungan masyarakat dengan alam."
    ],
    "key": 1,
    "hint": "Pahami konsep Pengertian dan Bentuk Kearifan Lokal dalam perspektif antropologi.",
    "explanation": "Aturan adat tersebut mencerminkan pengetahuan lokal untuk menjaga sumber daya alam dan keberlanjutan lingkungan.",
    "source": "latihan"
  },
  {
    "id": "ant-l-19",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Di sebuah daerah, orang tua sering menceritakan legenda asal-usul terbentuknya sebuah danau kepada anak-anak. Cerita tersebut disampaikan secara turun-temurun dan mengandung pesan mengenai pentingnya menjaga alam serta menghormati sesama manusia.\n Fungsi tradisi lisan berdasarkan ilustrasi tersebut adalah ....",
    "choices": [
      "Menyampaikan informasi ekonomi secara formal.",
      "Menghibur masyarakat tanpa memiliki nilai sosial.",
      "Mewariskan pengetahuan, identitas budaya, dan nilai moral antargenerasi.",
      "Menggantikan seluruh bentuk pendidikan formal.",
      "Membatasi penyebaran informasi mengenai sejarah masyarakat."
    ],
    "key": 2,
    "hint": "Pahami konsep Jenis dan Fungsi Tradisi Lisan dalam perspektif antropologi.",
    "explanation": "Legenda dan cerita rakyat menjadi sarana pewarisan nilai moral, pengetahuan, serta identitas budaya.",
    "source": "latihan"
  },
  {
    "id": "ant-l-20",
    "skillId": "ant_dasar",
    "type": "pg",
    "stem": "Generasi muda di sebuah desa mulai jarang mengenal cerita rakyat dan kesenian tradisional daerahnya. Sebagian besar lebih tertarik pada konten hiburan digital dari luar negeri. Untuk menghadapi keadaan tersebut, komunitas budaya setempat membuat dokumentasi cerita rakyat dalam bentuk video, mengadakan pertunjukan seni, dan mengunggahnya melalui media sosial.\n Strategi tersebut menunjukkan bahwa pelestarian kearifan lokal dapat dilakukan dengan cara ....",
    "choices": [
      "Menolak seluruh bentuk teknologi komunikasi modern.",
      "Menghilangkan unsur tradisional agar budaya lebih mudah diterima.",
      "Memanfaatkan teknologi sebagai sarana memperkenalkan dan mewariskan budaya lokal kepada generasi berikutnya.",
      "Membatasi generasi muda menggunakan media digital.",
      "Mengganti seluruh cerita rakyat dengan cerita populer dari luar negeri. G."
    ],
    "key": 2,
    "hint": "Pahami konsep Tantangan Kearifan Lokal di Era Modern dalam perspektif antropologi.",
    "explanation": "Teknologi dapat dimanfaatkan sebagai media dokumentasi, publikasi, dan pewarisan budaya lokal kepada generasi muda.",
    "source": "latihan"
  },
  {
    "id": "inf-l-01",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Profesi bidang IT yang bertugas melakukan pengujian perangkat lunak dan bertanggung jawab atas kebenaran serta fungsinya. Profesi itu adalah ….",
    "choices": [
      "System analyst atau system integrator",
      "Konsultan IT",
      "Computer network atau data communication",
      "Software engineer",
      "Software tester"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. Software tester",
    "source": "latihan"
  },
  {
    "id": "inf-l-02",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "perangkat lunak yang telah direkomendasikannya disebut ….",
    "choices": [
      "Computer network atau data communication engineer",
      "Software tester",
      "System analyst atau system integrator",
      "Software engineer",
      "Konsultan IT"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. Konsultan IT",
    "source": "latihan"
  },
  {
    "id": "inf-l-03",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Berikut merupakan aturan - aturan presentasi yang baik, kecuali..",
    "choices": [
      "bercerita",
      "mengesankan",
      "tidak ada jawaban yang benar",
      "deskriptif",
      "informatif"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. deskriptif",
    "source": "latihan"
  },
  {
    "id": "inf-l-04",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Kegiatan mengikuti langkah - langkah atau tahapan - tahapan yang telah dibuat untuk menyelesaikan permasalahan tertentu disebut dengan...",
    "choices": [
      "abstraksi",
      "pengenalan pola",
      "algoritma",
      "dekomposisi",
      "tidak ada jawaban yang benar"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. algoritma",
    "source": "latihan"
  },
  {
    "id": "inf-l-05",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Contoh aplikasi yang berguna untuk mengetahui kesuburan tanah, informasi harga pasar, dan infromasi pengelolaan tanaman merupakan salah satu contoh pemnafaatan TIK dan informatika dibidang ….",
    "choices": [
      "Pendidikan",
      "Peternakan",
      "Perbankan",
      "Pertanian",
      "Transportasi"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. Pertanian",
    "source": "latihan"
  },
  {
    "id": "inf-l-06",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Instruksi kode program printf di gunakan untuk...",
    "choices": [
      "terminate program",
      "running program",
      "menampilkan nilai/teks/kata/kalimat",
      "menyimpan nilai/teks/kata/kalimat ke dalam suatu variabel",
      "membuat variabel baru"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. menampilkan nilai/teks/kata/kalimat",
    "source": "latihan"
  },
  {
    "id": "inf-l-07",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "1) Abstraksi 2) Dekomposisi 3) Pengenalan Pola 4) Desain algoritma Urutan yang benar dalam berpikir komputasi adalah ….",
    "choices": [
      "2,3,1,4",
      "2,4,3,1",
      "1,3,2,4",
      "3,1,4,2",
      "1,2,3,4"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. 2,3,1,4",
    "source": "latihan"
  },
  {
    "id": "inf-l-08",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Do...while merupakan instruksi untuk...",
    "choices": [
      "pengulangan",
      "selection process",
      "seleksi",
      "sequence process",
      "urutan langkah"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. pengulangan",
    "source": "latihan"
  },
  {
    "id": "inf-l-09",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Mengembangkan petunjuk pemecahan permasalahan yang sama tahapan demi tahapan sehingga orang lain bias menggunakan tahapan tersebut untuk menyelesaikan permasalahan yang sama disebut dengan ….",
    "choices": [
      "Semuanya benar",
      "Dekomposisi",
      "Desain algoritma",
      "Pengenalan pola",
      "Abstraksi"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. Desain algoritma",
    "source": "latihan"
  },
  {
    "id": "inf-l-10",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Segala kegiatan yang terkait dengan pemrosesan, manipulasi, pengelolaan transfer informasi antar media disebut....",
    "choices": [
      "teknologi informasi",
      "teknologi komunikasi",
      "teknologi informasi dan komunikasi",
      "system komunikasi",
      "system informasi"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. teknologi informasi dan komunikasi",
    "source": "latihan"
  },
  {
    "id": "inf-l-11",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Bilangan 1, 2, 3, ..., 15 disusun pada persegi 4x4. Untuk i = 1, 2, 3, 4, misalkan bi adalah jumlah bilangan pada baris ke-1 dan ki adalah jumlah bilangan pada kolom ke - i. Misalkan pula d1 dan d2 adalah jumlah bilangan pada kedua diagonal. Susunan tersebut dapat disebut Antimagic jika b1, b2, b3, b4, k1, k2, k3, k4, d1, d2 dapat disusun menjadi sepuluh bilangan berurutan. Tentukan bilangan terbesar di antara sepuluh bilangan berurutan tersebut yang dapat diperoleh dari sebuah Antimagic.",
    "choices": [
      "38",
      "39",
      "40",
      "41",
      "42"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. 39",
    "source": "latihan"
  },
  {
    "id": "inf-l-12",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Diketahui himpunan kosong A dan B yang dapat ditambahkan bilangan bulat dari i dengan 1 <= i <= 30. Bilangan i akan dimasukkan ke himpunan A dan B dengan syarat berikut: Bilangan yang telah dimasukkan ke himpunan yang satu tidak dapat dimasukkan ke himpunan bilangan lainnya. Hasil perkalian dua bilangan yang berada di himpunan yang sama setelah dimodulo 31 akan selalu menghasilkan bilangan yang berada di himpunan A. Hasil perkalian dua bilangan yang berada di himpunan yang saling beda setelah dimodulo 31 akan selalu menghasilkan bilangan yang berada di himpunan B. Bilangan 1 berada di himpunan A Maka banyaknya anggota himpunan A dan B berturut-turut adalah:",
    "choices": [
      "11 dan 19",
      "12 dan 18",
      "13 dan 17",
      "14 dan 16",
      "15 dan 15"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. 15 dan 15",
    "source": "latihan"
  },
  {
    "id": "inf-l-13",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Kwak bertanya pada 120 orang untuk menebak sebuah angka yang merupakan permutasi dari 12345 yang sedang dipikirkannya. Setiap orang mencoba menebak permutasi yang benar. 10 orang menebak sebuah permutasi dan berbeda dengan yang dipikirkan oleh Kwak dalam 5 tempat (contoh apabila angka yang dipikirkan Kwak adalah 54321, kemudian seseorang menebak 12345, maka orang tersebut salah dalam 5 tempat). 45 orang menebak sebuah permutasi dan berbeda dengan yang dipikirkan oleh Kwak dalam 4 tempat . 45 orang menebak dan berbeda dalam 3 tempat. 15 orang yang menebak dan berbeda dalam 2 tempat. M merupakan bilangan yang menyatakan banyaknya orang yang berhasil menebak angka yang dipikirkan oleh Kwak dengan benar (tidak ada tempat yang salah), dan N merupakan bilangan yang menyatakan banyaknya orang yang menebak sebuah permutasi dan berbeda dengan yang dipikirkan oleh Kwak dalam 1 tempat. Berapakah nilai M=N?",
    "choices": [
      "5",
      "3",
      "2",
      "1",
      "0"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. 5",
    "source": "latihan"
  },
  {
    "id": "inf-l-14",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Masih berkaitan dengan soal di atas, berapa banyak kemungkinan susunan permutasi yang berbeda dan tidak ada digit yang benar penempatannya (berbeda dalam 5 tempat)?",
    "choices": [
      "119",
      "60",
      "44",
      "24",
      "10"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. 44",
    "source": "latihan"
  },
  {
    "id": "inf-l-15",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Sebuah bus sedang beroperasi dengan mengangkut kurang dari 100 penumpang. Pada pemberhentian A, terdapat tepat 3/4 dari penumpang yang ada di dalam bus turun dan 7 penumpang baru naik ke dalam bus. Hal yang sama terjadi juga pada dua perhentian berikutnya, yaitu perhentian B dan C. Berapa banyak penumpang yang turun pada perhentian C?",
    "choices": [
      "6",
      "7",
      "8",
      "9",
      "20"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. 9",
    "source": "latihan"
  },
  {
    "id": "inf-l-17",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Pak Dengklek mengumpulkan sejumlah bebek, satu di antaranya adalah Kwak. Mereka diminta untuk berbaris secara memanjang ke samping. Pak Dengklek ingin mengetes kemampuan bebeknya dengan menyebutkan sebuah angka mulai dari bebek paling kiri sampai bebek paling kanan dengan urutan angka 1, 4, 7, 10, 13, ... dan saat giliran Kwak, dia menyebutkan angka 46. Proses ini diulangi mulai dari bebek paling kanan sampai bebek paling kiri dengan urutan angka 1, 6, 11, 16, ... dan saat giliran Kwak, dia menyebutkan angka 46 lagi. Berapakah jumlah bebek yang ada dalam barisan?",
    "choices": [
      "23",
      "24",
      "25",
      "26",
      "27"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. 25",
    "source": "latihan"
  },
  {
    "id": "inf-l-18",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Tahun ini Pak Dengklek ditunjuk menjadi ketua panitia Olimpiade Internasional Bebek (OIB). Untuk memberikan pengalaman kepada bebek-bebeknya, Pak Dengklek berencana memilih 10 dari 15 bebek yang dimilikinya untuk menjadi peserta. Tentunya kita tahu bahwa di antara 15 bebek tersebut, ada empat bebek kesayangan Pak Dengklek, yaitu Kwak, Kwik, Kwek dan Kwok. Kwak dan Kwik harus dipilih untuk menjadi peserta lomba karena keduanya yang paling pintar. Sedangkan Kwek dan Kwok tidak bisa dipilih sebab saat ini sedang sakit. Ada berapa banyak cara memilih bebek-bebek sebagai peserta OIB?",
    "choices": [
      "303",
      "286",
      "196",
      "165",
      "120"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. 165",
    "source": "latihan"
  },
  {
    "id": "inf-l-19",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Pak Dengklek akan kembali ke kotanya dari Yogyakarta setelah meninjau lokasi yang akan digunakan untuk Olimpiade Internasional Bebek (OIB). Dia membawa oleh-oleh dari Yogyakarta untuk ketiga bebeknya yaitu Kwak, Kwik, dan Kwek. Tapi sayangnya dia hanya mendapatkan jatah 20 kg bagasi, jika barang bawaannya melebihi dari jatah, Pak Dengklek harus membayar biaya tambahan untuk berat sisanya. Masing-masing oleh-oleh memiliki berat tertentu. Gabungan oleh-oleh untuk Kwak dan Kwik jika ditimbang memiliki berat 13 kg. Gabungan oleh-oleh untuk Kwak dan Kwek jika ditimbang memiliki berat 21 kg. Gabungan oleh-oleh untuk Kwik dan Kwek jika ditimbang memiliki berat 32 kg. Berapakah tambahan berat bagasi yang harus dibayar Pak Dengklek?",
    "choices": [
      "13",
      "33",
      "14",
      "46",
      "66"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. 13",
    "source": "latihan"
  },
  {
    "id": "inf-l-20",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Di akhir pekan ini Pak Dengklek mendapatkan 5 email dari Koleganya yang harus dia baca satu persatu sesuai dengan aturan berikut: Email Pak Adi akan dibaca paling akhir Email Pak Budi akan dibaca lebih dahulu sebelum email Pak Adi, tetapi bukan email yang pertama kali dibaca. Email Pak Carli dan Pak Dudung dibacakan secara berurutan antara email Pak Eman dan Pak Budi Email siapakah yang pertama kali dibaca oleh Pak Dengklek?",
    "choices": [
      "Pak Adi",
      "Pak Budi",
      "Pak Carli",
      "Pak Dudung",
      "Pak Eman"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. Pak Eman",
    "source": "latihan"
  },
  {
    "id": "inf-l-21",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Profesi bidang IT yang bertugas merancang arsitektur dan pembangunan jaringan serta melakukan perawatan dan pengelolaan jaringan dalam suatu perusahaan. Profesi itu adalah ….",
    "choices": [
      "Konsultasn IT",
      "Computer network atau data communication engineer",
      "Software tester",
      "System analyst atau system integrator",
      "Software engineer"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. Computer network atau data communication engineer",
    "source": "latihan"
  },
  {
    "id": "inf-l-22",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Salah satu aturan dalam presentasi yang baik adalah hanya informasi yang dibutuhkan saja yang disajikan dalam presentasi dan informasi yang disajikan pun harus tetap memperhatikan HAKI (Hak Kekayaan Intelektual). Hal tersebut memenuhi salah satu aturan presentasi yaitu...",
    "choices": [
      "tidak ada jawaban yang benar",
      "Mengesankan",
      "bercerita",
      "menghibur",
      "Informatif"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. tidak ada jawaban yang benar",
    "source": "latihan"
  },
  {
    "id": "inf-l-24",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Kemampuan melihat persamaan, perbedaan pola dan keteraturan dalam data yang nantinya akan dipergunakan dalam membuat penyajian data disebut dengan ….",
    "choices": [
      "Semuanya benar",
      "Abstraksi",
      "Dekomposisi",
      "Pengenalan pola",
      "Desain algoritma"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. Pengenalan pola",
    "source": "latihan"
  },
  {
    "id": "inf-l-25",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Cara yang dapat digunakan untuk mendukung pemecahan masalah yang ditemui sehingga menghasilkan solusi berbasis komputer dalam permasalahan sehari-hari disebut ….",
    "choices": [
      "Brainware",
      "Aplikasi computer",
      "Perangkat computer",
      "Computational thinking",
      "Suatu disiplin ilmu"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. Computational thinking",
    "source": "latihan"
  },
  {
    "id": "inf-l-26",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "E-government menjadi pemanfaatan teknologi informasi dan komunikasi pada pemerintah memiliki arti ….",
    "choices": [
      "Hubungan antara pemerintah dengan pihak lain",
      "Hubungan antara pemerintah dengan pengusaha",
      "Hubungan antara pemerintah dengan pemerintah",
      "Hubungan antara pemerintah dengan masayarakat",
      "Penggunaan teknologi informasi yang berkenaan dengan pemerintahan"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. Penggunaan teknologi informasi yang berkenaan dengan pemerintahan",
    "source": "latihan"
  },
  {
    "id": "inf-l-27",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Berikut ini yang bukan merupakan manfaat yang diperoleh dengan pemanfaatan e-learning dalam kegiatan belajar mengajar adalah ….",
    "choices": [
      "Lebih menghemat biaya",
      "Tidak memerlukan jaringan internet",
      "Guru dan siswa tidak harus bertatap muka",
      "Mempersingkat waktu pembelajaran",
      "Mempermudah interaksi antara peserta didik dan materi"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. Tidak memerlukan jaringan internet",
    "source": "latihan"
  },
  {
    "id": "inf-l-28",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Pemanfaatan TIK dalam bidang industry dan manufaktur yang berperan pada tahap produksi produk menggunakan robot yang dikendalikan komputer dapat menggunakan program ….",
    "choices": [
      "CAd.",
      "CNC",
      "CAc.",
      "DSR",
      "SPECT"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. CNC",
    "source": "latihan"
  },
  {
    "id": "inf-l-29",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Aturan Presentasi yang baik dengan memberikan konten visual seperti gambar, grafik, video, bahasa tubuh, dan gestur disebut...",
    "choices": [
      "bercerita",
      "mengesankan",
      "informatif",
      "tidak ada jawaban yang benar",
      "deskriptif"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. mengesankan",
    "source": "latihan"
  },
  {
    "id": "inf-l-30",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Salah satu contoh pemanfaatan TIK dalam bidang pendidikan adalah e-learning. E-learning adalah ….",
    "choices": [
      "Tidak ada jawaban yang benar",
      "Surat elektronik",
      "Membaca buku elektronik",
      "Kegiatan pembelajaran elektronik",
      "Perpustakaan elektronik"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. Kegiatan pembelajaran elektronik",
    "source": "latihan"
  },
  {
    "id": "inf-l-31",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Salah satu ciri dari algoritma yang baik adalah…",
    "choices": [
      "Rumit dan fleksibel",
      "Tidak memiliki struktur",
      "Efisien dan mudah dipahami",
      "Mengandalkan tebakan",
      "Bergantung pada perangkat keras"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. Efisien dan mudah dipahami",
    "source": "latihan"
  },
  {
    "id": "inf-l-32",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Jenis topologi jaringan di mana semua perangkat terhubung ke satu kabel pusat disebut…",
    "choices": [
      "Star",
      "Ring",
      "Bus",
      "Mesh",
      "Hybrid"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. Bus",
    "source": "latihan"
  },
  {
    "id": "inf-l-33",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Perintah “jika… maka…” dalam algoritma dikenal dengan istilah…",
    "choices": [
      "Perulangan",
      "Percabangan",
      "Fungsi",
      "Rekursi",
      "Dekomposisi"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. Percabangan",
    "source": "latihan"
  },
  {
    "id": "inf-l-34",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Yang termasuk sistem operasi berbasis open source adalah…",
    "choices": [
      "Windows",
      "MacOS",
      "Linux",
      "MS-DOS",
      "Android"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. Linux",
    "source": "latihan"
  },
  {
    "id": "inf-l-35",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Alamat IP statis biasanya digunakan untuk…",
    "choices": [
      "Komputer rumahan",
      "Server jaringan",
      "Pengguna Wi-Fi umum",
      "Penggunaan pribadi",
      "Browser"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. Server jaringan",
    "source": "latihan"
  },
  {
    "id": "inf-l-36",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Tujuan dari pembuatan partisi pada hardisk adalah…",
    "choices": [
      "Mempercepat akses RAM",
      "Menghemat daya komputer",
      "Membagi ruang penyimpanan",
      "Menambah ukuran hardisk",
      "Menghapus virus"
    ],
    "key": 2,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: C. Membagi ruang penyimpanan",
    "source": "latihan"
  },
  {
    "id": "inf-l-37",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Dekomposisi dalam berpikir komputasional berarti…",
    "choices": [
      "Membuat kesimpulan dari data",
      "Membagi masalah menjadi bagian-bagian kecil",
      "Menyaring informasi penting",
      "Menghafal langkah-langkah program",
      "Menyusun urutan kejadian"
    ],
    "key": 1,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: B. Membagi masalah menjadi bagian-bagian kecil",
    "source": "latihan"
  },
  {
    "id": "inf-l-38",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Contoh nyata penggunaan algoritma dalam kehidupan sehari-hari adalah…",
    "choices": [
      "Menonton film",
      "Menyusun jadwal pelajaran",
      "Membaca buku",
      "Mengisi daya ponsel",
      "Memasak menggunakan resep"
    ],
    "key": 4,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: E. Memasak menggunakan resep",
    "source": "latihan"
  },
  {
    "id": "inf-l-39",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Fungsi dari NIC (Network Interface Card) adalah…",
    "choices": [
      "Menghubungkan komputer ke jaringan",
      "Menyimpan file jaringan",
      "Menyaring virus dari data",
      "Memproses data secara paralel",
      "Memperkuat sinyal Wi-Fi"
    ],
    "key": 0,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: A. Menghubungkan komputer ke jaringan",
    "source": "latihan"
  },
  {
    "id": "inf-l-40",
    "skillId": "inf_dasar",
    "type": "pg",
    "stem": "Komponen sistem komputer yang bertugas menerima masukan dari pengguna disebut…",
    "choices": [
      "Output device",
      "Processor",
      "Software",
      "Input device",
      "Storage"
    ],
    "key": 3,
    "hint": "Ingat konsep dasar berpikir komputasional, algoritma, jaringan, dan rekayasa perangkat lunak.",
    "explanation": "Kunci jawaban: D. Input device",
    "source": "latihan"
  }
];
