import type { IeltsPracticeSet } from "./types";

export const IELTS_READING_SETS: IeltsPracticeSet[] = [
  {
    id: "reading-urban-heat",
    sectionId: "reading",
    kind: "quiz",
    titleEn: "Reading drill · Urban heat and cool roofs",
    titleId: "Latihan Reading · Panas kota dan atap dingin",
    ledeEn: "Original academic passage with True/False/Not Given and multiple choice.",
    ledeId: "Teks akademik orisinal dengan True/False/Not Given dan pilihan ganda.",
    passage: {
      title: "Cool roofs and the urban heat island",
      body: `Cities often record higher temperatures than nearby countryside. Dark roads and roofs absorb sunlight during the day and release that heat slowly after sunset. Researchers call this pattern the urban heat island. In several tropical cities, night-time differences of 2 to 4 degrees Celsius have been measured between dense downtown streets and greener outer districts.

One practical response is the cool roof: a pale or specially coated surface that reflects more solar radiation. Field studies in coastal cities have found that a well-maintained cool roof can lower indoor temperatures on the top floor by 1 to 3 degrees Celsius during heatwaves. The effect is strongest in buildings with little insulation. Cool roofs do not replace shade trees, but they can be installed quickly on existing warehouses and schools.

Not every pale surface performs equally. Dust, mould, and weathering reduce reflectance within a few years unless the roof is cleaned. Some coatings also cost more than conventional paint, which has slowed adoption among small landlords. Municipal programmes in two Australian cities therefore offered partial rebates for public buildings first, then extended the scheme to private owners after energy savings were documented.

Critics note that cool roofs can increase winter heating demand in colder climates. That trade-off is smaller in cities where cooling already dominates the annual energy bill. Urban planners increasingly treat cool roofs as one tool among many, alongside tree planting, lighter paving, and rules that limit dark roofing on new public buildings.`,
    },
    questions: [
      {
        id: "ruh-01",
        type: "tfng",
        stem: "Downtown streets can be several degrees warmer at night than greener outer districts.",
        answer: "TRUE",
        explanationEn: "The passage reports night-time differences of 2 to 4 degrees Celsius between downtown streets and greener outer districts.",
        explanationId: "Teks melaporkan perbedaan malam hari 2 sampai 4 derajat Celsius antara jalan pusat kota dan distrik luar yang lebih hijau.",
      },
      {
        id: "ruh-02",
        type: "tfng",
        stem: "Cool roofs have replaced shade trees in the cities mentioned.",
        answer: "FALSE",
        explanationEn: "The passage says cool roofs do not replace shade trees.",
        explanationId: "Teks menyatakan cool roof tidak menggantikan pohon peneduh.",
      },
      {
        id: "ruh-03",
        type: "tfng",
        stem: "The first cool-roof field study was carried out in Singapore.",
        answer: "NOT GIVEN",
        explanationEn: "Coastal cities are mentioned, but no specific first study location is named.",
        explanationId: "Kota pesisir disebut, tetapi lokasi studi pertama tidak disebutkan.",
      },
      {
        id: "ruh-04",
        type: "tfng",
        stem: "Dirt and weathering can reduce a cool roof’s reflectance.",
        answer: "TRUE",
        explanationEn: "Dust, mould, and weathering reduce reflectance unless the roof is cleaned.",
        explanationId: "Debu, jamur, dan pelapukan mengurangi pantulan kecuali atap dibersihkan.",
      },
      {
        id: "ruh-05",
        type: "mcq",
        stem: "Why did two Australian cities begin rebates with public buildings?",
        choices: [
          "Private owners refused to join any energy scheme.",
          "They wanted documented savings before widening the programme.",
          "Cool roofs are illegal on private homes.",
          "Public buildings already had shade trees on every roof.",
        ],
        answer: 1,
        explanationEn: "The programmes offered rebates for public buildings first, then extended the scheme after energy savings were documented.",
        explanationId: "Program memberi potongan untuk gedung publik dulu, lalu diperluas setelah penghematan energi terdokumentasi.",
      },
      {
        id: "ruh-06",
        type: "mcq",
        stem: "According to the passage, cool roofs work best when",
        choices: [
          "the building already has thick insulation.",
          "the roof is dark and newly painted.",
          "the building has little insulation.",
          "winter heating is the main energy cost.",
        ],
        answer: 2,
        explanationEn: "The indoor cooling effect is strongest in buildings with little insulation.",
        explanationId: "Efek pendinginan dalam ruang paling kuat pada bangunan dengan insulasi sedikit.",
      },
      {
        id: "ruh-07",
        type: "mcq",
        stem: "What is the writer’s overall view of cool roofs?",
        choices: [
          "They are a complete solution to urban heat.",
          "They are useful as one measure among several.",
          "They should be banned in tropical cities.",
          "They only help warehouses, not schools.",
        ],
        answer: 1,
        explanationEn: "The final paragraph treats cool roofs as one tool among many.",
        explanationId: "Paragraf terakhir memperlakukan cool roof sebagai satu alat di antara banyak alat.",
      },
    ],
  },
  {
    id: "reading-coral-nurseries",
    sectionId: "reading",
    kind: "quiz",
    titleEn: "Reading drill · Coral nurseries",
    titleId: "Latihan Reading · Pembibitan karang",
    ledeEn: "Original passage with Yes/No/Not Given and summary completion.",
    ledeId: "Teks orisinal dengan Yes/No/Not Given dan melengkapi ringkasan.",
    passage: {
      title: "Growing coral in coastal nurseries",
      body: `Coral reefs support fisheries, tourism, and coastal protection, yet many reefs have lost living coral after heat stress and pollution. Restoration teams now grow coral fragments in underwater nurseries, then transplant them onto damaged reefs. I believe this work is valuable, but it cannot succeed if the original causes of decline remain untreated.

The first community nursery described in this article opened in 1998 on a sheltered lagoon. Divers hang small fragments on frames so that the pieces receive light and current without being buried by sand. After eight to twelve months, many fragments are large enough to move. Survival after transplant is higher when teams choose sites with cleaner water and fewer boat anchors.

Some commentators claim that nurseries create reefs that are genetically uniform and therefore fragile. That criticism is overstated. Responsible projects collect fragments from several parent colonies and keep records of origin. Uniformity becomes a risk only when a project copies a single colony many times for speed.

Nursery work is labour-intensive. Volunteers can clean frames, but trained divers must select fragments and monitor disease. Funding is often short-term, so a nursery may close just as transplanted corals begin to spawn. In my view, governments should treat nurseries as long-term infrastructure, not as one-off publicity projects.

Even a well-run nursery is not a substitute for cutting sediment, sewage, and greenhouse-gas emissions. Restoration buys time and rebuilds habitat in selected places. It does not make climate policy optional.`,
    },
    questions: [
      {
        id: "rcn-01",
        type: "ynng",
        stem: "The writer thinks nurseries are useful only if the causes of reef decline are also addressed.",
        answer: "YES",
        explanationEn: "The writer says nursery work cannot succeed if the original causes of decline remain untreated.",
        explanationId: "Penulis bilang kerja pembibitan tidak bisa berhasil jika penyebab penurunan terumbu tetap tidak ditangani.",
      },
      {
        id: "rcn-02",
        type: "ynng",
        stem: "The writer agrees that every nursery produces genetically uniform reefs.",
        answer: "NO",
        explanationEn: "The writer says that criticism is overstated and that responsible projects collect from several parent colonies.",
        explanationId: "Penulis bilang kritik itu berlebihan dan proyek yang bertanggung jawab mengambil dari beberapa koloni induk.",
      },
      {
        id: "rcn-03",
        type: "ynng",
        stem: "The writer believes tourists should pay a daily fee to visit nurseries.",
        answer: "NOT GIVEN",
        explanationEn: "Tourism is mentioned as a reef benefit, but the writer never proposes a visitor fee.",
        explanationId: "Pariwisata disebut sebagai manfaat terumbu, tetapi penulis tidak pernah mengusulkan biaya pengunjung.",
      },
      {
        id: "rcn-04",
        type: "ynng",
        stem: "The writer thinks governments should fund nurseries as long-term infrastructure.",
        answer: "YES",
        explanationEn: "The writer states that governments should treat nurseries as long-term infrastructure.",
        explanationId: "Penulis menyatakan pemerintah harus memperlakukan pembibitan sebagai infrastruktur jangka panjang.",
      },
      {
        id: "rcn-05",
        type: "completion",
        stem: "The first community nursery in this article opened in ____.",
        answer: "1998",
        accepted: ["1998", "nineteen ninety-eight"],
        explanationEn: "The passage dates the first community nursery to 1998.",
        explanationId: "Teks menuliskan pembibitan komunitas pertama pada 1998.",
      },
      {
        id: "rcn-06",
        type: "completion",
        stem: "Fragments are often ready to transplant after eight to ____ months.",
        answer: "twelve",
        accepted: ["twelve", "12"],
        explanationEn: "The passage says after eight to twelve months many fragments are large enough to move.",
        explanationId: "Teks bilang setelah delapan sampai dua belas bulan banyak fragmen cukup besar untuk dipindah.",
      },
      {
        id: "rcn-07",
        type: "completion",
        stem: "Transplant survival is higher at sites with cleaner water and fewer boat ____.",
        answer: "anchors",
        accepted: ["anchors", "anchor"],
        explanationEn: "The passage names cleaner water and fewer boat anchors as survival factors.",
        explanationId: "Teks menyebut air lebih bersih dan lebih sedikit jangkar kapal sebagai faktor kelangsungan hidup.",
      },
      {
        id: "rcn-08",
        type: "short",
        stem: "Who must select fragments and monitor disease?",
        answer: "trained divers",
        accepted: ["trained divers", "divers"],
        explanationEn: "Volunteers can clean frames, but trained divers must select fragments and monitor disease.",
        explanationId: "Relawan bisa membersihkan rangka, tetapi penyelam terlatih harus memilih fragmen dan memantau penyakit.",
      },
    ],
  },
  {
    id: "reading-night-trains",
    sectionId: "reading",
    kind: "quiz",
    titleEn: "Reading drill · Night trains",
    titleId: "Latihan Reading · Kereta malam",
    ledeEn: "Original passage mixing multiple choice, sentence completion, and True/False/Not Given.",
    ledeId: "Teks orisinal yang mencampur pilihan ganda, melengkapi kalimat, dan True/False/Not Given.",
    passage: {
      title: "The return of overnight trains",
      body: `For much of the late twentieth century, overnight trains lost passengers to cheap flights and faster daytime expresses. Sleeping cars were expensive to staff, and several operators closed routes that crossed borders. In the last decade, however, a number of European railways have relaunched night services. The change is driven partly by travellers who want to avoid short-haul flights and partly by cities that hope to reduce airport congestion.

A typical relaunched service leaves a capital in the evening and arrives the next morning, turning travel time into sleeping time. Operators have learned that reliability matters more than luxury. Passengers will accept a simple cabin if the train arrives on time and if a shower is available at the destination station. By contrast, a delayed night train can destroy the next working day and push customers back to airlines.

Cross-border night trains still face practical obstacles. Crews may need extra language skills, and track access charges differ from country to country. Ticketing is another barrier: some websites sell only the domestic part of a journey, so a passenger must buy two or three separate tickets. A 2023 industry survey found that unclear ticketing discouraged more respondents than the price of a couchette.

Supporters argue that night trains use existing tracks and can carry hundreds of passengers with a smaller carbon footprint per traveller than flying. Critics reply that the climate benefit depends on high occupancy. An almost empty sleeper can be less efficient than a full daytime train. For that reason, operators now watch booking curves closely and cancel weak departures rather than run half-empty cars.`,
    },
    questions: [
      {
        id: "rnt-01",
        type: "mcq",
        stem: "Why did overnight trains lose passengers in the late twentieth century?",
        choices: [
          "Sleeping cars were banned on most borders.",
          "Cheap flights and faster daytime trains attracted travellers.",
          "Cities closed railway stations at night.",
          "Passengers refused to use showers at stations.",
        ],
        answer: 1,
        explanationEn: "The opening sentence says overnight trains lost passengers to cheap flights and faster daytime expresses.",
        explanationId: "Kalimat pembuka bilang kereta malam kehilangan penumpang karena penerbangan murah dan kereta siang yang lebih cepat.",
      },
      {
        id: "rnt-02",
        type: "mcq",
        stem: "What have operators learned about passenger priorities?",
        choices: [
          "Luxury fittings matter more than punctuality.",
          "Reliability matters more than luxury.",
          "Passengers prefer to travel without cabins.",
          "Morning arrivals are unpopular with workers.",
        ],
        answer: 1,
        explanationEn: "The passage states that reliability matters more than luxury.",
        explanationId: "Teks menyatakan keandalan lebih penting daripada kemewahan.",
      },
      {
        id: "rnt-03",
        type: "completion",
        stem: "A delayed night train can destroy the next ____ day.",
        answer: "working",
        accepted: ["working"],
        explanationEn: "The passage says a delayed night train can destroy the next working day.",
        explanationId: "Teks bilang kereta malam yang terlambat bisa merusak hari kerja berikutnya.",
      },
      {
        id: "rnt-04",
        type: "completion",
        stem: "Some websites sell only the ____ part of a journey.",
        answer: "domestic",
        accepted: ["domestic"],
        explanationEn: "Ticketing is a barrier because some websites sell only the domestic part of a journey.",
        explanationId: "Tiket menjadi hambatan karena beberapa situs hanya menjual bagian domestik perjalanan.",
      },
      {
        id: "rnt-05",
        type: "tfng",
        stem: "A 2023 survey found that unclear ticketing discouraged more people than couchette prices.",
        answer: "TRUE",
        explanationEn: "The survey found that unclear ticketing discouraged more respondents than the price of a couchette.",
        explanationId: "Survei menemukan tiket yang tidak jelas mengecilkan hati lebih banyak responden daripada harga couchette.",
      },
      {
        id: "rnt-06",
        type: "tfng",
        stem: "Night trains always have a smaller carbon footprint than daytime trains.",
        answer: "FALSE",
        explanationEn: "The passage says an almost empty sleeper can be less efficient than a full daytime train.",
        explanationId: "Teks bilang kereta tidur yang hampir kosong bisa kurang efisien daripada kereta siang yang penuh.",
      },
      {
        id: "rnt-07",
        type: "short",
        stem: "What do operators now watch closely before deciding whether to cancel a weak departure?",
        answer: "booking curves",
        accepted: ["booking curves", "booking curve"],
        explanationEn: "Operators watch booking curves closely and cancel weak departures.",
        explanationId: "Operator mengamati kurva pemesanan dengan cermat dan membatalkan keberangkatan yang lemah.",
      },
    ],
  },
];
