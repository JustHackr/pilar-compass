import type { IeltsOfficialResource, IeltsSection } from "./types";

export const IELTS_SECTIONS: IeltsSection[] = [
  {
    id: "listening",
    titleEn: "Listening",
    titleId: "Listening",
    ledeEn: "Form completion, maps, multiple choice, matching, and Section 4 lectures.",
    ledeId: "Melengkapi formulir, peta, pilihan ganda, mencocokkan, dan kuliah Section 4.",
  },
  {
    id: "reading",
    titleEn: "Reading",
    titleId: "Reading",
    ledeEn: "True/False/Not Given, matching, completion, multiple choice, and short answers.",
    ledeId: "True/False/Not Given, mencocokkan, completion, pilihan ganda, dan jawaban singkat.",
  },
  {
    id: "writing",
    titleEn: "Writing",
    titleId: "Writing",
    ledeEn: "Academic Task 1 visuals and Task 2 essays, with outlines and band checks.",
    ledeId: "Visual Academic Task 1 dan esai Task 2, dengan kerangka dan cek band.",
  },
  {
    id: "speaking",
    titleEn: "Speaking",
    titleId: "Speaking",
    ledeEn: "Part 1 interviews, Part 2 cue cards, and Part 3 discussion.",
    ledeId: "Wawancara Part 1, kartu cue Part 2, dan diskusi Part 3.",
  },
  {
    id: "foundations",
    titleEn: "Foundations",
    titleId: "Dasar",
    ledeEn: "Format, band scoring, grammar, collocations, and academic vocabulary.",
    ledeId: "Format, penilaian band, tata bahasa, kolokasi, dan kosakata akademik.",
  },
];

export const IELTS_OFFICIAL_RESOURCES: IeltsOfficialResource[] = [
  {
    id: "ielts-samples",
    url: "https://ielts.org/take-a-test/preparation-resources/sample-test-questions",
    titleEn: "IELTS sample test questions",
    titleId: "Contoh soal tes IELTS",
    blurbEn: "Official sample questions from the IELTS partners.",
    blurbId: "Contoh soal resmi dari mitra IELTS.",
  },
  {
    id: "british-council",
    url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-english-practice-tests",
    titleEn: "British Council free practice tests",
    titleId: "Tes latihan gratis British Council",
    blurbEn: "Free Academic, General Training, and UKVI practice tests.",
    blurbId: "Tes latihan gratis Academic, General Training, dan UKVI.",
  },
  {
    id: "idp-prepare",
    url: "https://ielts.idp.com/prepare",
    titleEn: "IDP IELTS preparation",
    titleId: "Persiapan IELTS IDP",
    blurbEn: "Official IDP preparation hub for practice and test information.",
    blurbId: "Pusat persiapan resmi IDP untuk latihan dan informasi tes.",
  },
  {
    id: "cambridge-ielts",
    url: "https://www.cambridgeenglish.org/exams-and-tests/ielts/",
    titleEn: "Cambridge English IELTS",
    titleId: "Cambridge English IELTS",
    blurbEn: "Cambridge English overview of the IELTS test.",
    blurbId: "Ringkasan tes IELTS dari Cambridge English.",
  },
  {
    id: "ielts-prepare",
    url: "https://ielts.org/take-a-test/preparation-resources",
    titleEn: "IELTS preparation resources",
    titleId: "Sumber persiapan IELTS",
    blurbEn: "Official IELTS preparation hub.",
    blurbId: "Pusat persiapan resmi IELTS.",
  },
];
