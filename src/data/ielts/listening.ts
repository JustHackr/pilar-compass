import type { IeltsPracticeSet } from "./types";

export const IELTS_LISTENING_SETS: IeltsPracticeSet[] = [
  {
    id: "listening-library-form",
    sectionId: "listening",
    kind: "quiz",
    transcriptBased: true,
    titleEn: "Listening drill · Library membership form",
    titleId: "Latihan Listening · Formulir keanggotaan perpustakaan",
    ledeEn: "Text/transcript-based practice for form and note completion. No audio file is required.",
    ledeId: "Latihan berbasis teks/transkrip untuk melengkapi formulir dan catatan. File audio tidak diperlukan.",
    transcript: {
      title: "Section 1 transcript · Campus library desk",
      body: `Librarian: Good morning. Campus Library membership. How can I help?
Student: I’d like to join. I’m a new postgraduate student.
Librarian: Fine. I’ll take a few details. Family name?
Student: Rahman. R-A-H-M-A-N.
Librarian: And your student number?
Student: PG20418.
Librarian: Thank you. Which faculty are you in?
Student: I first thought Education, but I’m actually in Environmental Science.
Librarian: Environmental Science. And a phone number?
Student: 0812 4477 309.
Librarian: Do you want email reminders before books are due?
Student: Yes, please. My address is n.rahman@student.pilar.sch.id.
Librarian: Noted. Membership for postgraduates lasts twelve months. You can borrow up to eight items. The desk is open from 8 a.m. to 7 p.m. on weekdays. Saturday hours are shorter: 9 a.m. to 1 p.m.
Student: Is there a quiet room I can book?
Student: Sorry — I mean a group room.
Librarian: Group rooms are on Level 2. Book them online at least one day ahead. Individual silent desks are on Level 3 and do not need a booking.
Student: Great. One last thing: can I return books at the science library?
Librarian: Returns are accepted at any campus library, including the science library. Overdue fines are 2,000 rupiah per day per item.`,
    },
    questions: [
      {
        id: "llf-01",
        type: "completion",
        stem: "Family name: ____",
        answer: "Rahman",
        accepted: ["Rahman", "rahman"],
        explanationEn: "The student spells Rahman: R-A-H-M-A-N.",
        explanationId: "Mahasiswa mengeja Rahman: R-A-H-M-A-N.",
      },
      {
        id: "llf-02",
        type: "completion",
        stem: "Student number: ____",
        answer: "PG20418",
        accepted: ["PG20418", "pg20418"],
        explanationEn: "The student number is PG20418.",
        explanationId: "Nomor mahasiswa adalah PG20418.",
      },
      {
        id: "llf-03",
        type: "completion",
        stem: "Faculty: ____",
        answer: "Environmental Science",
        accepted: ["Environmental Science", "environmental science"],
        explanationEn: "The student first thought Education, then corrected to Environmental Science.",
        explanationId: "Mahasiswa sempat bilang Education, lalu mengoreksi menjadi Environmental Science.",
      },
      {
        id: "llf-04",
        type: "completion",
        stem: "Maximum items a postgraduate can borrow: ____",
        answer: "eight",
        accepted: ["eight", "8"],
        explanationEn: "Postgraduates can borrow up to eight items.",
        explanationId: "Mahasiswa pascasarjana dapat meminjam hingga delapan item.",
      },
      {
        id: "llf-05",
        type: "completion",
        stem: "Saturday closing time: ____",
        answer: "1 p.m.",
        accepted: ["1 p.m.", "1pm", "1 pm", "13:00", "13.00"],
        explanationEn: "Saturday hours are 9 a.m. to 1 p.m.",
        explanationId: "Jam Sabtu adalah 9 pagi sampai 1 siang.",
      },
      {
        id: "llf-06",
        type: "mcq",
        stem: "Where are group rooms?",
        choices: ["Level 1", "Level 2", "Level 3", "The science library"],
        answer: 1,
        explanationEn: "The librarian says group rooms are on Level 2.",
        explanationId: "Pustakawan bilang ruang kelompok ada di Level 2.",
      },
      {
        id: "llf-07",
        type: "tfng",
        stem: "Books can be returned at the science library.",
        answer: "TRUE",
        explanationEn: "Returns are accepted at any campus library, including the science library.",
        explanationId: "Pengembalian diterima di perpustakaan kampus mana pun, termasuk perpustakaan sains.",
      },
    ],
  },
  {
    id: "listening-campus-map",
    sectionId: "listening",
    kind: "quiz",
    transcriptBased: true,
    titleEn: "Listening drill · Campus orientation map",
    titleId: "Latihan Listening · Peta orientasi kampus",
    ledeEn: "Text/transcript-based map and matching practice. Follow the directions in the script.",
    ledeId: "Latihan peta dan mencocokkan berbasis teks/transkrip. Ikuti arah di naskah.",
    transcript: {
      title: "Section 2 transcript · Orientation walk",
      body: `Guide: Welcome to West Campus. We are standing at the Main Gate, facing north. The long building directly ahead is the Student Centre. If you need a campus card, go there first.

To the left of the Student Centre, on the west side of the square, is the Language Lab. The building immediately opposite the Language Lab, on the east side, is the Careers Office.

Walk past the Student Centre and you will see a small fountain. The Science Block is behind the fountain. The Art Studio is not in the Science Block; it is the low building to the right of the fountain, beside the bicycle racks.

The Sports Hall is at the far north end of the path, beyond the Science Block. The Clinic is halfway along the east path, opposite the Careers Office and just before the bicycle racks.

If you get lost, look for yellow signs. Blue signs mark emergency exits only. The campus shop is inside the Student Centre, not beside the gate.`,
    },
    questions: [
      {
        id: "lcm-01",
        type: "mcq",
        stem: "Where should new students go first for a campus card?",
        choices: ["Language Lab", "Student Centre", "Careers Office", "Clinic"],
        answer: 1,
        explanationEn: "The guide says to go to the Student Centre first for a campus card.",
        explanationId: "Pemandu bilang pergi ke Student Centre dulu untuk kartu kampus.",
      },
      {
        id: "lcm-02",
        type: "mcq",
        stem: "The Language Lab is",
        choices: [
          "behind the fountain",
          "on the west side of the square",
          "at the far north end of the path",
          "inside the Student Centre",
        ],
        answer: 1,
        explanationEn: "The Language Lab is to the left of the Student Centre, on the west side of the square.",
        explanationId: "Language Lab ada di kiri Student Centre, di sisi barat alun-alun.",
      },
      {
        id: "lcm-03",
        type: "mcq",
        stem: "Which building is opposite the Language Lab?",
        choices: ["Art Studio", "Sports Hall", "Careers Office", "Clinic"],
        answer: 2,
        explanationEn: "The Careers Office is immediately opposite the Language Lab.",
        explanationId: "Careers Office tepat berseberangan dengan Language Lab.",
      },
      {
        id: "lcm-04",
        type: "mcq",
        stem: "Where is the Art Studio?",
        choices: [
          "Inside the Science Block",
          "To the right of the fountain, beside the bicycle racks",
          "At the Main Gate",
          "On the west side of the square",
        ],
        answer: 1,
        explanationEn: "The Art Studio is the low building to the right of the fountain, beside the bicycle racks.",
        explanationId: "Art Studio adalah bangunan rendah di kanan air mancur, di samping rak sepeda.",
      },
      {
        id: "lcm-05",
        type: "completion",
        stem: "The Sports Hall is at the far ____ end of the path.",
        answer: "north",
        accepted: ["north"],
        explanationEn: "The Sports Hall is at the far north end of the path.",
        explanationId: "Sports Hall ada di ujung utara jalur.",
      },
      {
        id: "lcm-06",
        type: "mcq",
        stem: "Yellow signs are used to",
        choices: [
          "mark emergency exits",
          "help people who get lost",
          "show bicycle routes only",
          "label the campus shop",
        ],
        answer: 1,
        explanationEn: "The guide says to look for yellow signs if you get lost. Blue signs mark emergency exits.",
        explanationId: "Pemandu bilang cari tanda kuning jika tersesat. Tanda biru menandai pintu darurat.",
      },
      {
        id: "lcm-07",
        type: "tfng",
        stem: "The campus shop is beside the Main Gate.",
        answer: "FALSE",
        explanationEn: "The campus shop is inside the Student Centre, not beside the gate.",
        explanationId: "Toko kampus ada di dalam Student Centre, bukan di samping gerbang.",
      },
    ],
  },
  {
    id: "listening-sleep-lecture",
    sectionId: "listening",
    kind: "quiz",
    transcriptBased: true,
    titleEn: "Listening drill · Section 4 sleep lecture",
    titleId: "Latihan Listening · Kuliah Section 4 tentang tidur",
    ledeEn: "Text/transcript-based academic lecture practice. Read the script as you would follow a talk.",
    ledeId: "Latihan kuliah akademik berbasis teks/transkrip. Baca naskah seperti mengikuti ceramah.",
    transcript: {
      title: "Section 4 transcript · Sleep and memory",
      body: `Lecturer: Today I want to look at why sleep matters for memory, not just for feeling rested. First, a definition. Memory consolidation is the process that turns a fragile new memory into a more stable one. Sleep is one of the main periods when that process happens.

Researchers often divide sleep into lighter stages and deeper slow-wave sleep, plus REM sleep. Early studies assumed that REM was the only stage linked to memory. Later work showed that slow-wave sleep is especially important for factual memories, such as vocabulary or lecture notes. REM appears to support emotional memories and some creative problem solving.

A useful classroom finding is the spacing effect. Students who review notes, sleep, and then test themselves the next day usually remember more than students who review once and stay up late. The key point is not that sleep replaces study. Sleep helps the brain keep what study already encoded.

There is a practical limit. Sleeping for twelve hours after a week of missed sleep does not fully restore attention. Regular timing matters more than occasional long sleep. Caffeine can hide tiredness, but it does not recreate the consolidation that happens in slow-wave sleep.

Finally, light exposure. Bright screens late at night can delay melatonin and push sleep later. For exam weeks, a consistent bedtime is a more reliable strategy than last-minute cramming.`,
    },
    questions: [
      {
        id: "lsl-01",
        type: "completion",
        stem: "Memory ____ turns a fragile new memory into a more stable one.",
        answer: "consolidation",
        accepted: ["consolidation"],
        explanationEn: "The lecturer defines memory consolidation as the process that stabilises a new memory.",
        explanationId: "Dosen mendefinisikan memory consolidation sebagai proses yang menstabilkan memori baru.",
      },
      {
        id: "lsl-02",
        type: "mcq",
        stem: "Later research found that slow-wave sleep is especially important for",
        choices: [
          "emotional memories only",
          "factual memories such as vocabulary",
          "muscle repair after sport",
          "digesting a late meal",
        ],
        answer: 1,
        explanationEn: "Slow-wave sleep is especially important for factual memories, such as vocabulary or lecture notes.",
        explanationId: "Tidur gelombang lambat khususnya penting untuk memori faktual, seperti kosakata atau catatan kuliah.",
      },
      {
        id: "lsl-03",
        type: "mcq",
        stem: "REM sleep appears to support",
        choices: [
          "only factual lecture notes",
          "emotional memories and some creative problem solving",
          "the spelling of academic terms",
          "daytime caffeine use",
        ],
        answer: 1,
        explanationEn: "REM appears to support emotional memories and some creative problem solving.",
        explanationId: "REM tampaknya mendukung memori emosional dan sebagian pemecahan masalah kreatif.",
      },
      {
        id: "lsl-04",
        type: "tfng",
        stem: "The lecturer says sleep can replace study.",
        answer: "FALSE",
        explanationEn: "The lecturer says the key point is not that sleep replaces study.",
        explanationId: "Dosen bilang poin utamanya bukan bahwa tidur menggantikan belajar.",
      },
      {
        id: "lsl-05",
        type: "completion",
        stem: "Regular ____ matters more than occasional long sleep.",
        answer: "timing",
        accepted: ["timing"],
        explanationEn: "The lecturer says regular timing matters more than occasional long sleep.",
        explanationId: "Dosen bilang waktu yang teratur lebih penting daripada tidur panjang sesekali.",
      },
      {
        id: "lsl-06",
        type: "mcq",
        stem: "What does the lecturer say about caffeine?",
        choices: [
          "It recreates slow-wave consolidation.",
          "It can hide tiredness but does not recreate consolidation.",
          "It improves factual memory more than sleep.",
          "It is recommended during exam weeks.",
        ],
        answer: 1,
        explanationEn: "Caffeine can hide tiredness, but it does not recreate consolidation.",
        explanationId: "Kafein bisa menyembunyikan rasa lelah, tetapi tidak menciptakan ulang konsolidasi.",
      },
      {
        id: "lsl-07",
        type: "short",
        stem: "What can bright screens late at night delay?",
        answer: "melatonin",
        accepted: ["melatonin"],
        explanationEn: "Bright screens late at night can delay melatonin.",
        explanationId: "Layar terang larut malam dapat menunda melatonin.",
      },
    ],
  },
];
