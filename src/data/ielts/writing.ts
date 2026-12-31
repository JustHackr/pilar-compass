import type { IeltsPracticeSet } from "./types";

const TASK1_RUBRIC = [
  {
    criterionEn: "Task Achievement",
    criterionId: "Task Achievement",
    bandHintEn: "Did you give a clear overview of the main trends or stages, without listing every number?",
    bandHintId: "Apakah kamu memberi overview tren atau tahap utama, tanpa mendaftar setiap angka?",
  },
  {
    criterionEn: "Coherence and Cohesion",
    criterionId: "Coherence and Cohesion",
    bandHintEn: "Are the body paragraphs grouped, with accurate comparison language?",
    bandHintId: "Apakah paragraf isi dikelompokkan, dengan bahasa perbandingan yang akurat?",
  },
  {
    criterionEn: "Lexical Resource",
    criterionId: "Lexical Resource",
    bandHintEn: "Did you use precise trend or process vocabulary and avoid repeating rose / then?",
    bandHintId: "Apakah kamu memakai kosakata tren atau proses yang tepat dan menghindari pengulangan rose / then?",
  },
  {
    criterionEn: "Grammatical Range and Accuracy",
    criterionId: "Grammatical Range and Accuracy",
    bandHintEn: "Did you control comparatives, time phrases, and articles while checking numbers?",
    bandHintId: "Apakah kamu menguasai bentuk perbandingan, frasa waktu, dan artikel sambil mengecek angka?",
  },
];

const TASK2_RUBRIC = [
  {
    criterionEn: "Task Response",
    criterionId: "Task Response",
    bandHintEn: "Did you answer every part of the question and keep a clear position?",
    bandHintId: "Apakah kamu menjawab setiap bagian pertanyaan dan menjaga posisi yang jelas?",
  },
  {
    criterionEn: "Coherence and Cohesion",
    criterionId: "Coherence and Cohesion",
    bandHintEn: "Does each paragraph have one main idea, with logical links rather than a list?",
    bandHintId: "Apakah setiap paragraf punya satu ide utama, dengan hubungan logis bukan daftar?",
  },
  {
    criterionEn: "Lexical Resource",
    criterionId: "Lexical Resource",
    bandHintEn: "Did you paraphrase the question and use topic vocabulary accurately?",
    bandHintId: "Apakah kamu memparafrase pertanyaan dan memakai kosakata topik secara akurat?",
  },
  {
    criterionEn: "Grammatical Range and Accuracy",
    criterionId: "Grammatical Range and Accuracy",
    bandHintEn: "Did you mix complex sentences with accurate simple ones, and check agreement?",
    bandHintId: "Apakah kamu mencampur kalimat kompleks dengan kalimat sederhana yang akurat, dan mengecek kesesuaian?",
  },
];

export const IELTS_WRITING_SETS: IeltsPracticeSet[] = [
  {
    id: "writing-task1-cycling",
    sectionId: "writing",
    kind: "writing",
    titleEn: "Writing Task 1 · City cycling trips",
    titleId: "Writing Task 1 · Perjalanan sepeda kota",
    ledeEn: "Academic Task 1 line-graph prompt with a model outline and band self-check.",
    ledeId: "Prompt grafik garis Academic Task 1 dengan kerangka model dan cek mandiri band.",
    writing: {
      task: 1,
      prompt:
        "The line graph below shows the number of weekday cycling trips in three districts of a coastal city from 2010 to 2024. Harbour rose from 4,200 trips in 2010 to 9,800 in 2024. Hilltown stayed near 3,000 until 2016, then climbed to 6,100. Airport Road fell from 5,500 to 2,400 over the same period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
      outlineEn: [
        "Introduction: paraphrase the graph — weekday cycling trips in Harbour, Hilltown, and Airport Road, 2010–2024.",
        "Overview: Harbour and Hilltown rose overall, while Airport Road declined; Harbour finished highest.",
        "Body 1: Harbour’s steady climb and Hilltown’s late rise after 2016.",
        "Body 2: Airport Road’s fall, with a comparison against the two growing districts.",
      ],
      outlineId: [
        "Pengantar: parafrase grafik — perjalanan sepeda hari kerja di Harbour, Hilltown, dan Airport Road, 2010–2024.",
        "Overview: Harbour dan Hilltown naik secara keseluruhan, sementara Airport Road turun; Harbour berakhir tertinggi.",
        "Isi 1: kenaikan stabil Harbour dan kenaikan Hilltown yang terlambat setelah 2016.",
        "Isi 2: penurunan Airport Road, dengan perbandingan terhadap dua distrik yang tumbuh.",
      ],
      rubric: TASK1_RUBRIC,
    },
  },
  {
    id: "writing-task1-paper",
    sectionId: "writing",
    kind: "writing",
    titleEn: "Writing Task 1 · Recycled paper process",
    titleId: "Writing Task 1 · Proses kertas daur ulang",
    ledeEn: "Academic Task 1 process prompt with a stage-by-stage outline.",
    ledeId: "Prompt proses Academic Task 1 dengan kerangka tahap demi tahap.",
    writing: {
      task: 1,
      prompt:
        "The diagram shows how used office paper is recycled into new notebooks. Used paper is collected and sorted. It is then shredded, mixed with water, and cleaned to remove ink. The pulp is pressed, dried, and rolled. Finally, the sheets are cut and bound into notebooks. Summarise the information by selecting and reporting the main features. Write at least 150 words.",
      outlineEn: [
        "Introduction: paraphrase the process from used office paper to finished notebooks.",
        "Overview: the process has collection, cleaning, sheet-making, and finishing stages.",
        "Body 1: collection, sorting, shredding, mixing, and ink removal.",
        "Body 2: pressing, drying, rolling, cutting, and binding.",
      ],
      outlineId: [
        "Pengantar: parafrase proses dari kertas kantor bekas menjadi buku catatan jadi.",
        "Overview: proses punya tahap pengumpulan, pembersihan, pembuatan lembaran, dan penyelesaian.",
        "Isi 1: pengumpulan, pemilahan, pencacahan, pencampuran, dan penghilangan tinta.",
        "Isi 2: pengepresan, pengeringan, penggulungan, pemotongan, dan penjilidan.",
      ],
      rubric: TASK1_RUBRIC,
    },
  },
  {
    id: "writing-task2-remote",
    sectionId: "writing",
    kind: "writing",
    titleEn: "Writing Task 2 · Remote study days",
    titleId: "Writing Task 2 · Hari belajar jarak jauh",
    ledeEn: "Opinion essay prompt with a thesis-led outline and self-check rubric.",
    ledeId: "Prompt esai opini dengan kerangka berbasis tesis dan rubrik cek mandiri.",
    writing: {
      task: 2,
      prompt:
        "Some schools now allow senior students to study from home one day a week. To what extent do you agree or disagree that this improves learning? Write at least 250 words.",
      outlineEn: [
        "Introduction: paraphrase the policy and give a clear position, for example partial agreement.",
        "Body 1: benefits — quieter independent work, less commuting fatigue, practice in self-management.",
        "Body 2: limits — weaker lab work, uneven home conditions, and less spontaneous discussion.",
        "Body 3: a condition for success, such as one well-planned remote day rather than several unstructured ones.",
        "Conclusion: restate the degree of agreement without adding a new argument.",
      ],
      outlineId: [
        "Pengantar: parafrase kebijakan dan beri posisi jelas, misalnya setuju sebagian.",
        "Isi 1: manfaat — kerja mandiri yang lebih tenang, lebih sedikit lelah perjalanan, latihan mengelola diri.",
        "Isi 2: batas — kerja lab lebih lemah, kondisi rumah yang tidak merata, dan diskusi spontan yang berkurang.",
        "Isi 3: syarat keberhasilan, misalnya satu hari jarak jauh yang terencana baik daripada beberapa hari tanpa struktur.",
        "Kesimpulan: ulangi derajat persetujuan tanpa menambah argumen baru.",
      ],
      rubric: TASK2_RUBRIC,
    },
  },
  {
    id: "writing-task2-exams",
    sectionId: "writing",
    kind: "writing",
    titleEn: "Writing Task 2 · Exams or coursework",
    titleId: "Writing Task 2 · Ujian atau tugas berkelanjutan",
    ledeEn: "Discussion essay prompt that requires both views and a final position.",
    ledeId: "Prompt esai discussion yang meminta kedua pandangan dan posisi akhir.",
    writing: {
      task: 2,
      prompt:
        "Some people think final exams are the fairest way to assess students. Others believe coursework over a term is better. Discuss both views and give your own opinion. Write at least 250 words.",
      outlineEn: [
        "Introduction: paraphrase both views and signal that you will discuss each before giving an opinion.",
        "Body 1: the case for exams — same conditions, less plagiarism, a clear snapshot of performance.",
        "Body 2: the case for coursework — measures sustained effort, reduces one-day anxiety, allows revision.",
        "Body 3: your opinion — a mixed system, with coursework for process skills and exams for core knowledge.",
        "Conclusion: summarise both sides and your preferred balance.",
      ],
      outlineId: [
        "Pengantar: parafrase kedua pandangan dan tandai bahwa kamu akan membahas masing-masing sebelum memberi opini.",
        "Isi 1: argumen untuk ujian — kondisi yang sama, lebih sedikit plagiarisme, potret kinerja yang jelas.",
        "Isi 2: argumen untuk coursework — mengukur usaha berkelanjutan, mengurangi cemas satu hari, memungkinkan revisi.",
        "Isi 3: opinimu — sistem campuran, dengan coursework untuk keterampilan proses dan ujian untuk pengetahuan inti.",
        "Kesimpulan: ringkas kedua sisi dan keseimbangan yang kamu pilih.",
      ],
      rubric: TASK2_RUBRIC,
    },
  },
  {
    id: "writing-task2-plastic",
    sectionId: "writing",
    kind: "writing",
    titleEn: "Writing Task 2 · Plastic waste",
    titleId: "Writing Task 2 · Sampah plastik",
    ledeEn: "Problem-solution prompt with causes, solutions, and a self-check rubric.",
    ledeId: "Prompt problem-solution dengan penyebab, solusi, dan rubrik cek mandiri.",
    writing: {
      task: 2,
      prompt:
        "Plastic waste in rivers and coastal waters is increasing in many countries. What problems does this cause, and what measures could governments and individuals take to solve them? Write at least 250 words.",
      outlineEn: [
        "Introduction: paraphrase the problem and say you will cover effects and measures.",
        "Body 1: problems — harm to wildlife, blocked drains, and costs for fishing communities.",
        "Body 2: government measures — refill rules, better waste collection, and producer responsibility.",
        "Body 3: individual measures — reusable bottles, refusing unnecessary packaging, and local clean-ups.",
        "Conclusion: the problem needs both public systems and daily habits.",
      ],
      outlineId: [
        "Pengantar: parafrase masalah dan bilang kamu akan membahas dampak serta langkah.",
        "Isi 1: masalah — bahaya bagi satwa, saluran tersumbat, dan biaya bagi komunitas nelayan.",
        "Isi 2: langkah pemerintah — aturan isi ulang, pengumpulan sampah yang lebih baik, dan tanggung jawab produsen.",
        "Isi 3: langkah individu — botol pakai ulang, menolak kemasan yang tidak perlu, dan bersih-bersih lokal.",
        "Kesimpulan: masalah ini butuh sistem publik dan kebiasaan harian.",
      ],
      rubric: TASK2_RUBRIC,
    },
  },
];
