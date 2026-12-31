import type { IeltsPracticeSet } from "./types";

export const IELTS_SPEAKING_SETS: IeltsPracticeSet[] = [
  {
    id: "speaking-part1-everyday",
    sectionId: "speaking",
    kind: "speaking",
    titleEn: "Speaking Part 1 · Everyday topics",
    titleId: "Speaking Part 1 · Topik sehari-hari",
    ledeEn: "Short interview prompts with follow-up questions and self-check tips.",
    ledeId: "Prompt wawancara singkat dengan pertanyaan lanjutan dan tips cek mandiri.",
    speaking: {
      part: 1,
      prompts: [
        {
          title: "Home",
          cue: "Do you live in a house or an apartment?",
          followUps: [
            "What do you like most about the place where you live?",
            "Would you like to live somewhere else in the future?",
          ],
        },
        {
          title: "Study",
          cue: "What subject do you enjoy most at school?",
          followUps: [
            "Why did you become interested in that subject?",
            "Is it a popular subject among your classmates?",
          ],
        },
        {
          title: "Food",
          cue: "Do you prefer eating at home or eating out?",
          followUps: [
            "Who usually cooks in your family?",
            "Has your favourite food changed since you were younger?",
          ],
        },
        {
          title: "Free time",
          cue: "What do you usually do in the evening?",
          followUps: [
            "Do you prefer quiet evenings or going out with friends?",
            "Is there a new hobby you would like to try?",
          ],
        },
      ],
      tipsEn: [
        "Answer in two to four sentences: response, reason, small detail.",
        "Use natural time phrases such as lately, usually, or when I was younger.",
        "If you make a slip, correct it once and continue.",
      ],
      tipsId: [
        "Jawab dalam dua sampai empat kalimat: respons, alasan, detail kecil.",
        "Pakai frasa waktu alami seperti lately, usually, atau when I was younger.",
        "Jika terpeleset, koreksi sekali lalu lanjutkan.",
      ],
    },
  },
  {
    id: "speaking-part2-cues",
    sectionId: "speaking",
    kind: "speaking",
    titleEn: "Speaking Part 2 · Cue cards",
    titleId: "Speaking Part 2 · Kartu cue",
    ledeEn: "One-minute planning cards with a two-minute speaking target.",
    ledeId: "Kartu perencanaan satu menit dengan target berbicara dua menit.",
    speaking: {
      part: 2,
      prompts: [
        {
          title: "A useful website",
          cue: "Describe a website you find useful. You should say what it is, how you found it, what you use it for, and explain why it is useful to you.",
          followUps: ["Do you use this website more on a phone or a computer?"],
        },
        {
          title: "A person who helped you learn",
          cue: "Describe a person who helped you learn something important. You should say who the person is, what they taught you, how they taught you, and explain why this help mattered.",
          followUps: ["Do you still use what this person taught you?"],
        },
        {
          title: "A quiet place",
          cue: "Describe a quiet place you like to visit. You should say where it is, how often you go there, what you do there, and explain why you find it quiet.",
          followUps: ["Is this place quieter on weekdays or weekends?"],
        },
        {
          title: "A skill you want to improve",
          cue: "Describe a skill you would like to improve. You should say what the skill is, why you want to improve it, how you plan to practise, and explain how it would help you in the future.",
          followUps: ["Have you already started practising this skill?"],
        },
      ],
      tipsEn: [
        "Spend the planning minute on keywords: what, when, why, feeling.",
        "Open with a clear frame, then follow time order or the card bullets.",
        "Aim to speak for close to two minutes without rushing.",
      ],
      tipsId: [
        "Pakai menit perencanaan untuk kata kunci: apa, kapan, mengapa, perasaan.",
        "Buka dengan bingkai jelas, lalu ikuti urutan waktu atau poin kartu.",
        "Usahakan berbicara mendekati dua menit tanpa terburu-buru.",
      ],
    },
  },
  {
    id: "speaking-part3-abstract",
    sectionId: "speaking",
    kind: "speaking",
    titleEn: "Speaking Part 3 · Abstract discussion",
    titleId: "Speaking Part 3 · Diskusi abstrak",
    ledeEn: "Society-level follow-ups that grow out of the Part 2 themes.",
    ledeId: "Pertanyaan lanjutan tingkat masyarakat yang tumbuh dari tema Part 2.",
    speaking: {
      part: 3,
      prompts: [
        {
          title: "Technology and learning",
          cue: "Do websites help students learn more effectively than printed books?",
          followUps: [
            "What skills can students lose if they rely only on short online videos?",
            "Should schools limit phone use during the day?",
          ],
        },
        {
          title: "Teachers and mentors",
          cue: "Is a good teacher more important than modern classroom technology?",
          followUps: [
            "How can schools support teachers who work with large classes?",
            "Should students evaluate their teachers?",
          ],
        },
        {
          title: "Cities and quiet spaces",
          cue: "Why do many cities struggle to protect quiet public places?",
          followUps: [
            "Should governments spend more on parks than on shopping centres?",
            "How does noise affect people who live near busy roads?",
          ],
        },
        {
          title: "Skills for the future",
          cue: "Which skills will be most important for young people in the next twenty years?",
          followUps: [
            "Can schools teach self-management, or is that a family responsibility?",
            "Is it better to specialise early or to study a wide range of subjects?",
          ],
        },
      ],
      tipsEn: [
        "Use position, reason, example, then a limit or contrast.",
        "Speculate with might, tend to, and in many cases.",
        "Build on the examiner’s follow-up instead of restarting the topic.",
      ],
      tipsId: [
        "Pakai posisi, alasan, contoh, lalu batas atau kontras.",
        "Berspekulasi dengan might, tend to, dan in many cases.",
        "Bangun dari pertanyaan lanjutan penguji daripada memulai ulang topik.",
      ],
    },
  },
];
