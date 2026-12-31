import type { SatOfficialResource, SatSection } from "./types";

export const SAT_SECTIONS: SatSection[] = [
  {
    id: "reading-writing",
    titleEn: "Reading & Writing",
    titleId: "Reading & Writing",
    ledeEn: "Craft and Structure, Information and Ideas, Standard English Conventions, and Expression of Ideas.",
    ledeId: "Craft and Structure, Information and Ideas, Standard English Conventions, dan Expression of Ideas.",
  },
  {
    id: "math",
    titleEn: "Math",
    titleId: "Math",
    ledeEn: "Algebra, Advanced Math, Problem-Solving and Data Analysis, and Geometry and Trigonometry.",
    ledeId: "Algebra, Advanced Math, Problem-Solving and Data Analysis, serta Geometry and Trigonometry.",
  },
  {
    id: "overview",
    titleEn: "Test Overview & Strategy",
    titleId: "Ikhtisar Tes & Strategi",
    ledeEn: "Adaptive format, 400–1600 scoring, timing, and Desmos calculator tips.",
    ledeId: "Format adaptif, penilaian 400–1600, waktu, dan tips kalkulator Desmos.",
  },
];

export const SAT_OFFICIAL_RESOURCES: SatOfficialResource[] = [
  {
    id: "college-board-practice",
    url: "https://satsuite.collegeboard.org/sat/practice-preparation",
    titleEn: "College Board SAT practice",
    titleId: "Latihan SAT College Board",
    blurbEn: "Official SAT Suite practice and Bluebook preparation.",
    blurbId: "Latihan resmi SAT Suite dan persiapan Bluebook.",
  },
  {
    id: "college-board-bank",
    url: "https://satsuitequestionbank.collegeboard.org/",
    titleEn: "College Board Question Bank",
    titleId: "Bank Soal College Board",
    blurbEn: "Official SAT Suite student question bank.",
    blurbId: "Bank soal siswa resmi SAT Suite.",
  },
  {
    id: "khan-digital-sat",
    url: "https://www.khanacademy.org/digital-sat",
    titleEn: "Khan Academy Digital SAT",
    titleId: "Khan Academy Digital SAT",
    blurbEn: "Official free Digital SAT prep from Khan Academy.",
    blurbId: "Persiapan Digital SAT gratis resmi dari Khan Academy.",
  },
  {
    id: "desmos",
    url: "https://www.desmos.com/calculator",
    titleEn: "Desmos Graphing Calculator",
    titleId: "Kalkulator Grafik Desmos",
    blurbEn: "The graphing calculator used on the Digital SAT.",
    blurbId: "Kalkulator grafik yang dipakai di Digital SAT.",
  },
];
