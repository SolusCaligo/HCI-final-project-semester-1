document.addEventListener("DOMContentLoaded", () => {
  const SENAYAN_CLUBS = {
    himsisfo: {
      name: "Himpunan Mahasiswa Sistem Informasi (HIMSISFO)",
      tagline: "School of Information Systems — BINUS @Senayan",
      icon: "📊",
      picClass: "pic-himsisfo",
      status: "Open to join",
      weeklyHours: "3–5 hrs / week",
      experienceLevel: "Beginner Friendly",
      satBenefit: "Official SAT + Leadership",
      videoTitle: "Pengenalan HIMSISFO Senayan & Program Kerja",
      videoDuration: "1 min 20 sec · Profil Organisasi",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Organisasi kemahasiswaan resmi untuk mahasiswa jurusan Sistem Informasi di BINUS @Senayan. Fokus pada pembinaan hard skills analisis sistem, manajemen basis data, serta pengembangan soft skills kepemimpinan.",
      roles: [
        { role: "Activist / Panitia Event", hours: "~3 hrs/wk", task: "Membantu eksekusi seminar IT, workshop database, dan publikasi kampus." },
        { role: "Research & Tech Division", hours: "~4 hrs/wk", task: "Menyusun materi coding camp dan studi kasus analisis sistem." }
      ],
      memberStory: {
        author: "Kevin N. · Binusian 2028",
        quote: "Masuk dari semester 1 tanpa pengalaman organisasi, tapi kakak tingkatnya sangat membimbing waktu bikin event expo pertama."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1101",
        instagram: "@himsisfo_binus",
        youtube: "HIMSISFO BINUS",
        facebook: "HIMSISFO Official"
      },
      events: [
        { title: "Information Systems Expo", date: "Pertengahan Semester", desc: "Pameran hasil karya dan sistem aplikasi ciptaan mahasiswa Senayan." },
        { title: "IT Workshop & Coding Camp", date: "Bulanan", desc: "Pelatihan teknis database dan perancangan sistem informasi." }
      ],
      instructions: [
        "Klik tombol 'Join Club →' dan masukkan data diri serta NIM BINUSIAN kamu.",
        "Pastikan kampus terdaftar adalah BINUS @Senayan.",
        "Ikuti sesi welcoming aktivis baru di awal semester.",
        "Hubungi SSO.senayan@binus.edu jika membutuhkan panduan administrasi."
      ],
      qa: [
        { q: "Bagaimana cara aktif di HIMSISFO Senayan?", a: "Kamu bisa mendaftar melalui open recruitment aktivis baru di awal semester ganjil." },
        { q: "Apakah mendapatkan poin SAT?", a: "Ya, keaktifan kepanitiaan dan pengurus memberikan poin SAT resmi." }
      ]
    },
    himdkv: {
      name: "Himpunan Mahasiswa Desain Komunikasi Visual (HIMDKV)",
      tagline: "School of Design — BINUS @Senayan",
      icon: "🎨",
      picClass: "pic-himdkv",
      status: "Open to join",
      weeklyHours: "2–4 hrs / week",
      experienceLevel: "All Skill Levels",
      satBenefit: "SAT + Portfolio Showcase",
      videoTitle: "Kreativitas Tanpa Batas Bersama HIMDKV Senayan",
      videoDuration: "1 min 45 sec · Showcase",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Wadah pengembangan bakat dan kreativitas mahasiswa DKV di kampus Senayan. Mengasah kemampuan ilustrasi, branding, videografi, dan pameran seni rupa.",
      roles: [
        { role: "Creative & Exhibition Crew", hours: "~3 hrs/wk", task: "Kurasi karya pameran visual dan desain materi promosi acara Senayan." },
        { role: "Workshop Coordinator", hours: "~2 hrs/wk", task: "Mengatur sesi sharing bersama praktisi ilustrasi dan desain kreatif." }
      ],
      memberStory: {
        author: "Alya R. · Binusian 2028",
        quote: "Suasananya santai dan suportif banget; karya ilustrasi pertamaku langsung dipajang di Art & Design Week."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1102",
        instagram: "@himdkv_binus",
        youtube: "HIMDKV BINUS",
        facebook: "HIMDKV Senayan"
      },
      events: [
        { title: "Senayan Art & Design Week", date: "Tahunan", desc: "Pameran karya seni rupa, desain poster, dan animasi digital." },
        { title: "Digital Illustration Masterclass", date: "Dwi-Mingguan", desc: "Sesi sharing bersama praktisi industri desain kreatif." }
      ],
      instructions: [
        "Daftar menggunakan data diri dan NIM BINUSIAN aktif kamu.",
        "Siapkan portofolio karya bebas (opsional untuk seleksi divisi kreatif).",
        "Hadir pada pertemuan perdana di kampus Senayan."
      ],
      qa: [
        { q: "Apakah mahasiswa non-DKV boleh bergabung?", a: "HIMDKV berfokus pada mahasiswa jurusan DKV, namun beberapa seminar dan pameran terbuka untuk umum." }
      ]
    },
    himme: {
      name: "Himpunan Mahasiswa Bisnis Manajemen (HIMME)",
      tagline: "BINUS Business School — BINUS @Senayan",
      icon: "💼",
      picClass: "pic-himme",
      status: "Open to join",
      weeklyHours: "3–5 hrs / week",
      experienceLevel: "Beginner Friendly",
      satBenefit: "SAT + Business Network",
      videoTitle: "Membangun Jiwa Entrepreneurship di HIMME",
      videoDuration: "1 min 30 sec · Bisnis & Manajemen",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Organisasi yang menaungi mahasiswa Bisnis Manajemen di Senayan guna mencetak calon pebisnis, manajer, dan pemimpin korporat yang handal melalui praktik nyata.",
      roles: [
        { role: "Event & Sponsorship", hours: "~4 hrs/wk", task: "Menghubungi partner industri dan mengelola kompetisi business plan." },
        { role: "Public Relations", hours: "~3 hrs/wk", task: "Mengelola komunikasi eksternal dan kunjungan perusahaan (company visit)." }
      ],
      memberStory: {
        author: "Daniel W. · Binusian 2027",
        quote: "Belajar pitching dan negosiasi sponsor langsung di lapangan bikin percaya diri waktu magang."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1103",
        instagram: "@himme_binus",
        youtube: "HIMME BINUS TV",
        facebook: "HIMME BINUS"
      },
      events: [
        { title: "Business Plan Competition", date: "Setiap Semester", desc: "Kompetisi merancang ide bisnis inovatif dengan juri praktisi & investor." },
        { title: "Company Visit to Startup/Corp", date: "Bulanan", desc: "Kunjungan langsung melihat operasional perusahaan terkemuka di Jakarta." }
      ],
      instructions: [
        "Klik 'Join Club →' dan isi data diri serta NIM BINUSIAN kamu.",
        "Pilih minat divisi (Event, Entrepreneurship, atau Public Relations).",
        "Ikuti sesi wawancara singkat bersama pengurus Senayan."
      ],
      qa: [
        { q: "Apa keuntungan aktif di HIMME?", a: "Memperluas relasi bisnis (networking) dan pengalaman mengelola proyek skala besar." }
      ]
    },
    hima: {
      name: "Himpunan Mahasiswa Akuntansi (HIMA)",
      tagline: "School of Accounting — BINUS @Senayan",
      icon: "📈",
      picClass: "pic-hima",
      status: "Open to join",
      weeklyHours: "2–4 hrs / week",
      experienceLevel: "Beginner Friendly",
      satBenefit: "SAT + Tax/Audit Prep",
      videoTitle: "Mengenal Lebih Dekat HIMA Senayan",
      videoDuration: "1 min 10 sec · Akuntansi",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Mewadahi mahasiswa akuntansi di BINUS @Senayan dalam meningkatkan pemahaman standar keuangan, audit, dan literasi pajak melalui berbagai pelatihan profesional.",
      roles: [
        { role: "Academic & Seminar Team", hours: "~3 hrs/wk", task: "Menyiapkan seminar perpajakan, audit, dan latihan olimpiade akuntansi." },
        { role: "Member Relations", hours: "~2 hrs/wk", task: "Menghubungkan mahasiswa baru dengan mentor akademik dan alumni." }
      ],
      memberStory: {
        author: "Clarissa T. · Binusian 2028",
        quote: "Banyak sesi bedah kasus audit dan pajak bareng praktisi KAP yang ngebantu banget di kelas."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1104",
        instagram: "@hima_binus",
        youtube: "HIMA BINUS",
        facebook: "HIMA BINUS University"
      },
      events: [
        { title: "Accounting Smart Competition", date: "Tahunan", desc: "Olimpiade akuntansi antar mahasiswa." },
        { title: "Tax & Audit Seminar", date: "Per Semester", desc: "Pembekalan sertifikasi dan tren akuntansi modern." }
      ],
      instructions: [
        "Daftarkan data diri dan NIM BINUSIAN kamu melalui tombol pendaftaran.",
        "Konfirmasi keanggotaan melalui email mahasiswa BINUS."
      ],
      qa: [
        { q: "Bagaimana cara menghubungi pengurus?", a: "Melalui email SSO.senayan@binus.edu atau akun Instagram resmi HIMA." }
      ]
    },
    kmk: {
      name: "Keluarga Mahasiswa Katolik (KMK)",
      tagline: "Religion and Society — BINUS @Senayan",
      icon: "🕊️",
      picClass: "pic-kmk",
      status: "Open to join",
      weeklyHours: "1–3 hrs / week",
      experienceLevel: "Open to All",
      satBenefit: "SAT + ComServ Hours",
      videoTitle: "Keaktifan Rohani & Sosial KMK Senayan",
      videoDuration: "1 min 15 sec · Kerohanian",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Unit Kegiatan Mahasiswa kerohanian Katolik yang membangun keimanan, persaudaraan, dan aksi sosial nyata di lingkungan kampus BINUS @Senayan.",
      roles: [
        { role: "Liturgical & Fellowship", hours: "~2 hrs/wk", task: "Menyiapkan misa awal semester dan pertemuan doa kampus." },
        { role: "Social Action Volunteer", hours: "~2 hrs/wk", task: "Mengkoordinasi kunjungan panti dan bakti sosial lintas jurusan." }
      ],
      memberStory: {
        author: "Michael P. · Binusian 2028",
        quote: "Tempat paling hangat buat kenal teman lintas jurusan di Senayan sambil ikut kegiatan sosial."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1105",
        instagram: "@kmk_binus",
        youtube: "KMK BINUS Official",
        facebook: "KMK BINUS"
      },
      events: [
        { title: "Perayaan Ekaristi Awal Semester", date: "Awal Semester", desc: "Misa bersama civitas akademika BINUS Senayan." },
        { title: "Bakti Sosial & Kunjungan Panti", date: "Per Semester", desc: "Aksi berbagi kasih bersama mahasiswa lintas jurusan." }
      ],
      instructions: [
        "Klik 'Join Club →' dan masukkan data diri serta NIM BINUSIAN kamu.",
        "Bergabung dengan grup koordinasi anggota KMK Senayan."
      ],
      qa: [
        { q: "Kapan jadwal ibadah rutin?", a: "Diinformasikan secara berkala melalui grup komunikasi internal dan Instagram." }
      ]
    },
    alkhawarizmi: {
      name: "Majelis Ta’lim (MT) Al Khawarizmi",
      tagline: "Religion and Society — BINUS @Senayan",
      icon: "🌙",
      picClass: "pic-mt",
      status: "Open to join",
      weeklyHours: "1–3 hrs / week",
      experienceLevel: "Open to All",
      satBenefit: "SAT + ComServ Hours",
      videoTitle: "Kajian Islam & Silaturahmi MT Al Khawarizmi",
      videoDuration: "1 min 25 sec · Kajian",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Organisasi keislaman yang mempererat ukhuwah islamiyah, menyelenggarakan kajian rutin, dan perayaan hari besar Islam di kampus BINUS @Senayan.",
      roles: [
        { role: "Syiar & Kajian Team", hours: "~2 hrs/wk", task: "Menyusun topik diskusi Jumat dan mengundang pemateri kampus." },
        { role: "Social & Ramadhan Crew", hours: "~2 hrs/wk", task: "Mengelola buka puasa bersama dan program santunan sosial." }
      ],
      memberStory: {
        author: "Rizky F. · Binusian 2028",
        quote: "Kajian Jumatnya santai, relevan sama kehidupan kuliah, dan jadwalnya fleksibel."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1106",
        instagram: "@mt_alkhawarizmi",
        youtube: "MT Al Khawarizmi BINUS",
        facebook: "MT Al Khawarizmi"
      },
      events: [
        { title: "Kajian Rutin Jumat", date: "Jumat Mingguan", desc: "Diskusi ringan seputar nilai-nilai Islam dalam kehidupan kampus." },
        { title: "Buka Puasa Bersama & Santunan", date: "Ramadhan", desc: "Acara kebersamaan dan berbagi di bulan suci." }
      ],
      instructions: [
        "Masukkan data diri dan NIM BINUSIAN aktif pada formulir pendaftaran.",
        "Ikuti kajian perdana di kampus Senayan."
      ],
      qa: [
        { q: "Apakah terbuka untuk semua mahasiswa Muslim Senayan?", a: "Tentu saja, seluruh mahasiswa Muslim di Senayan sangat dipersilakan bergabung." }
      ]
    },
    po: {
      name: "Persekutuan Oikumene (PO)",
      tagline: "Religion and Society — BINUS @Senayan",
      icon: "✝️",
      picClass: "pic-po",
      status: "Open to join",
      weeklyHours: "1–3 hrs / week",
      experienceLevel: "Open to All",
      satBenefit: "SAT + Fellowship",
      videoTitle: "Persekutuan & Doa Bersama PO Senayan",
      videoDuration: "1 min 10 sec · Fellowship",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Wadah pelayanan rohani Kristen untuk bertumbuh bersama dalam iman, pengharapan, dan kasih di lingkungan BINUS @Senayan.",
      roles: [
        { role: "Music & Worship Team", hours: "~2 hrs/wk", task: "Melayani pujian penyembahan pada persekutuan Jumat kampus." },
        { role: "Care Group Facilitator", hours: "~1.5 hrs/wk", task: "Mendampingi kelompok kecil diskusi dan dukungan teman sebaya." }
      ],
      memberStory: {
        author: "Grace S. · Binusian 2028",
        quote: "Care group-nya bikin masa adaptasi kuliah jadi jauh lebih ringan dan punya support system."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1107",
        instagram: "@po_binus",
        youtube: "PO BINUS Channel",
        facebook: "Persekutuan Oikumene BINUS"
      },
      events: [
        { title: "Persekutuan Jumat Kampus", date: "Mingguan", desc: "Pujian, penyembahan, dan kelompok kecil (Care Group)." },
        { title: "Ibadah Padang & Retreat", date: "Tahunan", desc: "Kebaktian penyegaran rohani bersama seluruh anggota." }
      ],
      instructions: [
        "Daftarkan data diri dan NIM BINUSIAN kamu melalui tombol pendaftaran.",
        "Hadir pada ibadah persekutuan mingguan di kampus Senayan."
      ],
      qa: [
        { q: "Bagaimana cara ikut bergabung?", a: "Langsung daftar di sini atau hadir di ibadah persekutuan kampus Senayan." }
      ]
    },
    tfisc: {
      name: "TFI Student Community (TFI SC)",
      tagline: "Social Community — BINUS @Senayan",
      icon: "🤝",
      picClass: "pic-tfi",
      status: "Open to join",
      weeklyHours: "2–4 hrs / week",
      experienceLevel: "Beginner Friendly",
      satBenefit: "SAT + ComServ Hours",
      videoTitle: "Aksi Sosial & Pengajaran Teach For Indonesia",
      videoDuration: "1 min 40 sec · Volunteer",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Komunitas relawan mahasiswa yang berfokus pada pilar pendidikan, lingkungan, kesehatan, dan kesejahteraan sosial di bawah payung Teach For Indonesia.",
      roles: [
        { role: "Teaching Volunteer", hours: "~2.5 hrs/wk", task: "Mengajar literasi dan numerasi dasar di rumah belajar sekitar Jakarta." },
        { role: "Eco & Charity Campaigner", hours: "~2 hrs/wk", task: "Menggerakkan aksi peduli lingkungan dan penggalangan donasi." }
      ],
      memberStory: {
        author: "Nadia K. · Binusian 2028",
        quote: "Bisa langsung berkontribusi sosial sekaligus memenuhi jam Community Service tanpa ribet."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1108",
        instagram: "@tfisc_binus",
        youtube: "Teach For Indonesia",
        facebook: "TFI Student Community"
      },
      events: [
        { title: "Senayan Teaching Volunteer", date: "Rutin Mingguan", desc: "Mengajar anak-anak di rumah belajar binaan sekitar Jakarta." },
        { title: "Eco-Campus & Charity Drive", date: "Bulanan", desc: "Kampanye peduli lingkungan dan penggalangan donasi." }
      ],
      instructions: [
        "Klik 'Join Club →' dengan melengkapi data diri dan NIM BINUSIAN kamu.",
        "Pilih program kerelawanan (mengajar, lingkungan, atau sosial)."
      ],
      qa: [
        { q: "Apakah dapat sertifikat relawan?", a: "Ya, setiap kegiatan sosial memberikan poin SAT dan jam pengabdian masyarakat (Community Service)." }
      ]
    },
    bnec: {
      name: "BINUS English Club (BNEC)",
      tagline: "Reasoning and Knowledge — BINUS @Senayan",
      icon: "🎙️",
      picClass: "pic-bnec",
      status: "Application needed",
      weeklyHours: "3–5 hrs / week",
      experienceLevel: "Novice to Varsity",
      satBenefit: "SAT + Competition Prep",
      videoTitle: "Debat Bahasa Inggris & Public Speaking bersama BNEC",
      videoDuration: "2 min 00 sec · English Club",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Salah satu UKM terbesar yang fokus mengasah kemampuan bahasa Inggris melalui divisi Debate, News Broadcasting, Speech, dan Story Telling di BINUS @Senayan.",
      roles: [
        { role: "Talent Member (Debate / Speech)", hours: "~3 hrs/wk", task: "Latihan rutin mingguan dan sparring bersama coach & mentor." },
        { role: "AEO Committee", hours: "~3 hrs/wk", task: "Kepanitiaan kompetisi bahasa Inggris tingkat internasional." }
      ],
      memberStory: {
        author: "Jason L. · Binusian 2027",
        quote: "Awalnya grogi ngomong bahasa Inggris di depan umum, setelah satu semester sparring di kelas novice jadi jauh lebih lancar."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1109",
        instagram: "@binusenglishclub",
        youtube: "BNEC Official",
        facebook: "BINUS English Club"
      },
      events: [
        { title: "English Sparring Night", date: "Mingguan", desc: "Latihan simulasi debat dan public speaking bersama mentor." },
        { title: "Asian English Olympics (AEO)", date: "Tahunan", desc: "Kompetisi bahasa Inggris tingkat internasional." }
      ],
      instructions: [
        "Klik 'View Details' untuk membaca info lengkap, lalu klik 'Apply Now →' atau 'Join Club →' untuk mendaftar.",
        "Masukkan data diri dan 8–10 digit BINUSIAN NIM kamu.",
        "Ikuti placement interview singkat untuk menentukan kelas talent kamu."
      ],
      qa: [
        { q: "Apakah bahasa Inggris saya harus sudah fasih?", a: "Tidak harus! Tersedia kelas dari level pemula (novice) hingga tingkat lomba." },
        { q: "Apakah ada tes masuk?", a: "Ada sesi wawancara singkat saat pendaftaran untuk pemetaan minat divisi." }
      ]
    },
    band: {
      name: "Band",
      tagline: "Arts and Information Media — BINUS @Senayan",
      icon: "🎸",
      picClass: "pic-band",
      status: "Open to join",
      weeklyHours: "2–4 hrs / week",
      experienceLevel: "Solo & Band Welcome",
      satBenefit: "SAT + Stage Performance",
      videoTitle: "Keceriaan & Konser Musik Band UKM Senayan",
      videoDuration: "1 min 30 sec · Performance",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Komunitas bagi musisi kampus di BINUS @Senayan untuk menyalurkan hobi bermusik, latihan studio bersama, dan tampil di berbagai perayaan event kampus.",
      roles: [
        { role: "Performer / Session Player", hours: "~3 hrs/wk", task: "Latihan studio rutin dan tampil di Acoustic Night maupun festival kampus." },
        { role: "Audio & Event Crew", hours: "~2 hrs/wk", task: "Mengatur rundown panggung dan perlengkapan akustik acara." }
      ],
      memberStory: {
        author: "Raka D. · Binusian 2028",
        quote: "Daftar solo sebagai gitaris dan langsung dapet teman nge-band buat tampil di acara kampus!"
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1110",
        instagram: "@ukmband_binus",
        youtube: "UKM Band BINUS",
        facebook: "UKM Band BINUS"
      },
      events: [
        { title: "Senayan Acoustic Night", date: "Bulanan", desc: "Panggung mini penampilan band mahasiswa di area kampus." },
        { title: "Annual Music Festival", date: "Akhir Tahun", desc: "Konser kolaborasi seluruh band mahasiswa BINUS." }
      ],
      instructions: [
        "Klik 'Join Club →' dan masukkan data diri serta NIM BINUSIAN kamu.",
        "Isi instrumen atau posisi vokal yang kamu kuasai saat sesi perkenalan."
      ],
      qa: [
        { q: "Apakah harus punya grup band sendiri?", a: "Tidak harus, kamu bisa mendaftar solo dan nanti akan dibantu pembentukan formasi band di UKM." }
      ]
    },
    stamanara: {
      name: "Seni Tari Mahasiswa Bina Nusantara (STAMANARA)",
      tagline: "Arts and Information Media — BINUS @Senayan",
      icon: "💃",
      picClass: "pic-dance",
      status: "Open to join",
      weeklyHours: "2–4 hrs / week",
      experienceLevel: "Beginner Friendly",
      satBenefit: "SAT + Dance Showcase",
      videoTitle: "Keindahan Gerak Tari Tradisional & Modern STAMANARA",
      videoDuration: "1 min 50 sec · Dance Crew",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "Mewadahi mahasiswa BINUS @Senayan yang memiliki passion di bidang seni tari, baik tarian tradisional Nusantara maupun modern dance.",
      roles: [
        { role: "Traditional / Modern Dancer", hours: "~3 hrs/wk", task: "Latihan koreografi mingguan untuk pertunjukan resmi universitas." },
        { role: "Production & Costume", hours: "~2 hrs/wk", task: "Menyiapkan konsep panggung, properti, dan kostum penampilan." }
      ],
      memberStory: {
        author: "Michelle V. · Binusian 2028",
        quote: "Mulai dari kelas dasar tanpa background dance, tapi pelatihannya bertahap dan seru banget."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1111",
        instagram: "@stamanara",
        youtube: "STAMANARA BINUS",
        facebook: "STAMANARA Official"
      },
      events: [
        { title: "Showcase Tari Nusantara", date: "Perayaan Kampus", desc: "Penampilan tarian adat dalam acara resmi universitas." },
        { title: "Modern Dance Cover & Competition", date: "Per Semester", desc: "Latihan koreografi dan kompetisi antar universitas." }
      ],
      instructions: [
        "Daftar menggunakan data diri dan NIM BINUSIAN kamu.",
        "Pilih divisi tari (Tradisional atau Modern Dance) saat latihan perdana."
      ],
      qa: [
        { q: "Apakah pemula tanpa pengalaman menari boleh ikut?", a: "Sangat boleh! Latihan rutin dibagi mulai dari kelas dasar." }
      ]
    },
    mcb: {
      name: "Modeling Club BINUS (MCB)",
      tagline: "Arts and Information Media — BINUS @Senayan",
      icon: "✨",
      picClass: "pic-mcb",
      status: "Open to join",
      weeklyHours: "2–3 hrs / week",
      experienceLevel: "No Height Requirement",
      satBenefit: "SAT + Runway Workshop",
      videoTitle: "Catwalk, Pose, & Confidence bersama MCB",
      videoDuration: "1 min 35 sec · Fashion",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      description: "UKM modeling di BINUS @Senayan yang melatih postur tubuh, teknik catwalk, tata rias, dan kepercayaan diri untuk tampil di panggung fashion show profesional.",
      roles: [
        { role: "Runway & Photoshoot Talent", hours: "~2.5 hrs/wk", task: "Latihan catwalk, pose editorial, dan tampil di Senayan Fashion Clash." },
        { role: "Styling & Backstage Crew", hours: "~2 hrs/wk", task: "Kolaborasi busana bersama mahasiswa desain mode dan tata acara." }
      ],
      memberStory: {
        author: "Salsa A. · Binusian 2028",
        quote: "Nggak ada syarat tinggi badan minimal—fokus utamanya memang bangun kepercayaan diri dan grooming."
      },
      contacts: {
        email: "SSO.senayan@binus.edu",
        whatsapp: "+62 812-8800-1112",
        instagram: "@mcb_binus",
        youtube: "Modeling Club BINUS",
        facebook: "MCB BINUS"
      },
      events: [
        { title: "Senayan Fashion Clash", date: "Tahunan", desc: "Pagelaran busana hasil kolaborasi bersama mahasiswa desain mode." },
        { title: "Runway & Grooming Workshop", date: "Bulanan", desc: "Pelatihan teknik berjalan di catwalk, pose foto, dan personal branding." }
      ],
      instructions: [
        "Klik 'Join Club →' dan daftarkan data diri serta NIM BINUSIAN kamu.",
        "Ikuti sesi kelas dasar catwalk dan grooming di kampus Senayan."
      ],
      qa: [
        { q: "Apakah ada syarat tinggi badan minimal?", a: "MCB terbuka untuk semua mahasiswa yang ingin belajar kepercayaan diri, grooming, dan modeling." }
      ]
    }
  };

  window.SENAYAN_CLUBS = SENAYAN_CLUBS; // shared with extras.js (officer portal, home)

  // DOM Elements
  const clubCards = document.querySelectorAll(".club-card");
  const searchInput = document.getElementById("club-search");
  const searchHistoryDropdown = document.getElementById("search-history-dropdown");
  const historyList = document.getElementById("history-list");
  const clearHistoryBtn = document.getElementById("clear-history");
  const filterChips = document.querySelectorAll(".filter-chip");
  const statusBanner = document.getElementById("status-banner");
  const statusText = document.getElementById("status-text");
  const undoBtn = document.getElementById("undo-btn");
  const dismissStatus = document.getElementById("dismiss-status");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters");

  // Navbar & Profile Elements
  const openProfileBtn = document.getElementById("open-profile-btn");
  const navProfileInitials = document.getElementById("nav-profile-initials");
  const navProfileName = document.getElementById("nav-profile-name");
  const profileModal = document.getElementById("profile-modal");
  const closeProfileModalBtn = document.getElementById("close-profile-modal");
  const closeProfileFooterBtn = document.getElementById("close-profile-footer");
  const displayStudentName = document.getElementById("display-student-name");
  const displayStudentEmail = document.getElementById("display-student-email");
  const displayStudentMajor = document.getElementById("display-student-major");
  const displayStudentBio = document.getElementById("display-student-bio");
  const displayStudentSkills = document.getElementById("display-student-skills");
  const displayJoinedClubsList = document.getElementById("display-joined-clubs-list");
  const profileAvatarInitials = document.getElementById("profile-avatar-initials");
  const profileAvatarImg = document.getElementById("profile-avatar-img");
  const avatarFileInput = document.getElementById("avatar-file-input");

  // Profile Edit Elements
  const toggleEditProfileBtn = document.getElementById("toggle-edit-profile-btn");
  const profileEditFormBox = document.getElementById("profile-edit-form-box");
  const editNameInput = document.getElementById("edit-name");
  const editBioInput = document.getElementById("edit-bio");
  const editSkillsInput = document.getElementById("edit-skills");
  const saveProfileBtn = document.getElementById("save-profile-btn");
  const cancelEditProfileBtn = document.getElementById("cancel-edit-profile-btn");
  const viewBioBlock = document.getElementById("view-bio-block");
  const viewSkillsBlock = document.getElementById("view-skills-block");

  // Theme & Nav Elements
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const htmlRoot = document.documentElement;
  const hamburgerBtn = document.querySelector(".hamburger-btn");
  const navLinks = document.getElementById("primary-nav-links");

  // Blended Detail Modal Elements
  const detailModal = document.getElementById("detail-modal");
  const sheetScrollContainer = document.getElementById("sheet-scroll-container");
  const detailAvatarBadge = document.getElementById("detail-avatar-badge");
  const detailTitle = document.getElementById("detail-title");
  const detailStatusBadge = document.getElementById("detail-status-badge");
  const detailTagline = document.getElementById("detail-tagline");
  const detailFactHours = document.getElementById("detail-fact-hours");
  const detailFactLevel = document.getElementById("detail-fact-level");
  const detailFactSat = document.getElementById("detail-fact-sat");
  const detailVideoBox = document.getElementById("detail-video-box");
  const detailDescription = document.getElementById("detail-description");
  const detailRolesList = document.getElementById("detail-roles-list");
  const detailStoryAuthor = document.getElementById("detail-story-author");
  const detailStoryQuote = document.getElementById("detail-story-quote");
  const detailEventsList = document.getElementById("detail-events-list");
  const detailInstructions = document.getElementById("detail-instructions");
  const detailQaList = document.getElementById("detail-qa-list");
  const detailProceedJoinBtn = document.getElementById("detail-proceed-join");
  const closeDetailModalBtn = document.getElementById("close-detail-modal");
  const detailCloseFooterBtn = document.getElementById("detail-close-footer");
  const openContactModalBtn = document.getElementById("open-contact-modal-btn");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  // Event Showcase Elements
  const eventShowcasePanel = document.getElementById("event-showcase-panel");
  const closeEventShowcaseBtn = document.getElementById("close-event-showcase");
  const showcaseEventTitle = document.getElementById("showcase-event-title");
  const showcaseEventMeta = document.getElementById("showcase-event-meta");
  const showcaseEventSummary = document.getElementById("showcase-event-summary");
  const showcaseVideoCaption = document.getElementById("showcase-video-caption");
  const showcaseVideoContainer = document.getElementById("showcase-video-container");
  const showcasePhotoStage = document.getElementById("showcase-photo-stage");
  const showcasePhotoThumbs = document.getElementById("showcase-photo-thumbs");

  // Contact & Chat Modal Elements
  const contactModal = document.getElementById("contact-modal");
  const contactModalSubtitle = document.getElementById("contact-modal-subtitle");
  const contactAppsGrid = document.getElementById("contact-apps-grid");
  const quickQuestionInput = document.getElementById("quick-question-input");
  const sendQuickMsgBtn = document.getElementById("send-quick-msg");
  const chatHistoryList = document.getElementById("chat-history-list");
  const clearChatHistoryBtn = document.getElementById("clear-chat-history");
  const closeContactModalBtn = document.getElementById("close-contact-modal");
  const closeContactFooterBtn = document.getElementById("close-contact-footer");
  const backToDetailBtn = document.getElementById("back-to-detail-btn");

  // Floating Bottom-Right Chat Widget Elements
  const toggleFloatingChatBtn = document.getElementById("toggle-floating-chat");
  const floatingChatPanel = document.getElementById("floating-chat-panel");
  const closeFloatingChatBtn = document.getElementById("close-floating-chat");
  const floatingClubSelect = document.getElementById("floating-club-select");
  const floatingChatClubLabel = document.getElementById("floating-chat-club-label");
  const floatingChatInput = document.getElementById("floating-chat-input");
  const floatingChatSendBtn = document.getElementById("floating-chat-send");
  const floatingChatHistoryList = document.getElementById("floating-chat-history-list");
  const floatingClearChatBtn = document.getElementById("floating-clear-chat");
  const floatingChatBadge = document.getElementById("floating-chat-badge");

  // Registration Modal Elements
  const actionModal = document.getElementById("action-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalForm = document.getElementById("modal-form");
  const studentNameInput = document.getElementById("student-name");
  const studentEmailInput = document.getElementById("student-email");
  const studentMajorInput = document.getElementById("student-major");
  const studentPhoneInput = document.getElementById("student-phone");
  const studentNimInput = document.getElementById("student-nim");
  const confirmSubmitBtn = document.getElementById("confirm-submit");
  const closeModalBtn = document.getElementById("close-modal");
  const cancelModalBtn = document.getElementById("cancel-modal");

  // Error span elements
  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const errMajor = document.getElementById("err-major");
  const errPhone = document.getElementById("err-phone");
  const errNim = document.getElementById("err-nim");

  // Error / Try Again Modal Elements
  const errorModal = document.getElementById("error-modal");
  const errorDesc = document.getElementById("error-desc");
  const errorReasonsList = document.getElementById("error-reasons-list");
  const tryAgainBtn = document.getElementById("try-again-btn");

  // Success Modal Elements
  const successModal = document.getElementById("success-modal");
  const successDesc = document.getElementById("success-desc");
  const modalUndoBtn = document.getElementById("modal-undo-btn");
  const successCloseBtn = document.getElementById("success-close-btn");

  let activeVibe = "all";
  let activeHours = "any";
  let activeStatus = "any";
  let selectedCard = null;
  let lastJoinedCard = null;
  let activeFloatingClubId = "himsisfo";
  const typingClubs = new Set();

  let studentProfile = JSON.parse(localStorage.getItem("binus_student_profile") || JSON.stringify({
    name: "John Student",
    email: "john.student@binus.ac.id",
    major: "Computer Science",
    bio: "Freshman at BINUS @Senayan looking forward to building tech projects, joining active campus organizations, and meeting new friends!",
    skills: ["UI/UX Design", "Public Speaking", "Coding", "Event Planning"],
    avatarUrl: "",
    joinedClubs: []
  }));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function updateProfileUI() {
    const initials = studentProfile.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "JS";
    if (navProfileInitials) navProfileInitials.textContent = initials;
    if (navProfileName) navProfileName.textContent = studentProfile.name.split(" ")[0] || "Profile";

    if (displayStudentName) displayStudentName.textContent = studentProfile.name;
    if (displayStudentEmail) displayStudentEmail.textContent = studentProfile.email;
    if (displayStudentMajor) displayStudentMajor.textContent = studentProfile.major;
    if (displayStudentBio) displayStudentBio.textContent = studentProfile.bio;

    if (displayStudentSkills) {
      displayStudentSkills.innerHTML = studentProfile.skills
        .map(skill => `<span class="skill-tag">${escapeHtml(skill.trim())}</span>`)
        .join("");
    }

    if (profileAvatarInitials && profileAvatarImg) {
      if (studentProfile.avatarUrl) {
        profileAvatarImg.src = studentProfile.avatarUrl;
        profileAvatarImg.style.display = "block";
        profileAvatarInitials.style.display = "none";
      } else {
        profileAvatarImg.style.display = "none";
        profileAvatarInitials.style.display = "flex";
        profileAvatarInitials.textContent = initials;
      }
    }

    if (displayJoinedClubsList) {
      if (studentProfile.joinedClubs.length === 0) {
        displayJoinedClubsList.innerHTML = `<p class="mutated-text">You haven't joined any clubs yet. Explore and join a club to see it here!</p>`;
      } else {
        displayJoinedClubsList.innerHTML = studentProfile.joinedClubs
          .map(club => `
            <div class="joined-club-item">
              <span class="joined-club-name">${escapeHtml(club.name)}</span>
              <span class="joined-club-role">${escapeHtml(club.role)}</span>
            </div>
          `).join("");
      }
    }
  }

  function setProfileEditMode(isEditing) {
    if (profileEditFormBox) profileEditFormBox.hidden = !isEditing;
    if (viewBioBlock) viewBioBlock.hidden = isEditing;
    if (viewSkillsBlock) viewSkillsBlock.hidden = isEditing;

    if (toggleEditProfileBtn) {
      toggleEditProfileBtn.textContent = isEditing ? "Cancel Editing" : "✎ Edit Profile";
    }

    if (isEditing) {
      if (editNameInput) editNameInput.value = studentProfile.name || "";
      if (editBioInput) editBioInput.value = studentProfile.bio || "";
      if (editSkillsInput) {
        editSkillsInput.value = Array.isArray(studentProfile.skills)
          ? studentProfile.skills.join(", ")
          : "";
      }
    } else {
      updateProfileUI();
    }
  }

  if (openProfileBtn) {
    openProfileBtn.addEventListener("click", () => {
      setProfileEditMode(false);
      if (profileModal) profileModal.hidden = false;
    });
  }

  function closeProfileModal() {
    setProfileEditMode(false);
    if (profileModal) profileModal.hidden = true;
  }

  if (closeProfileModalBtn) closeProfileModalBtn.addEventListener("click", closeProfileModal);
  if (closeProfileFooterBtn) closeProfileFooterBtn.addEventListener("click", closeProfileModal);

  if (toggleEditProfileBtn) {
    toggleEditProfileBtn.addEventListener("click", () => {
      const currentlyHidden = profileEditFormBox ? profileEditFormBox.hidden : true;
      setProfileEditMode(currentlyHidden);
    });
  }

  if (cancelEditProfileBtn) {
    cancelEditProfileBtn.addEventListener("click", () => {
      setProfileEditMode(false);
    });
  }

  if (saveProfileBtn) {
    saveProfileBtn.addEventListener("click", () => {
      studentProfile.name = (editNameInput && editNameInput.value.trim()) || studentProfile.name;
      studentProfile.bio = (editBioInput && editBioInput.value.trim()) || studentProfile.bio;

      const rawSkills = editSkillsInput ? editSkillsInput.value.trim() : "";
      if (rawSkills) {
        studentProfile.skills = rawSkills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      localStorage.setItem("binus_student_profile", JSON.stringify(studentProfile));
      setProfileEditMode(false);
      showStatus("Profile updated successfully.", false);
    });
  }

  if (avatarFileInput) {
    avatarFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(uploadEvent) {
          studentProfile.avatarUrl = uploadEvent.target.result;
          localStorage.setItem("binus_student_profile", JSON.stringify(studentProfile));
          updateProfileUI();
          showStatus("Profile photo updated.", false);
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Search History (Recognition over Recall)
  let searchHistory = JSON.parse(localStorage.getItem("binus_search_history") || "[]");

  function renderSearchHistory() {
    if (!searchHistoryDropdown || !historyList) return;
    if (searchHistory.length === 0) {
      searchHistoryDropdown.hidden = true;
      return;
    }
    historyList.innerHTML = searchHistory
      .map((item) => `<div class="history-item" data-term="${escapeHtml(item)}">🕒 ${escapeHtml(item)}</div>`)
      .join("");

    historyList.querySelectorAll(".history-item").forEach((el) => {
      el.addEventListener("click", () => {
        if (searchInput) {
          searchInput.value = el.dataset.term;
          updateVisibleClubs();
          searchHistoryDropdown.hidden = true;
        }
      });
    });
    searchHistoryDropdown.hidden = false;
  }

  if (searchInput) {
    searchInput.addEventListener("focus", () => {
      renderSearchHistory();
    });
    searchInput.addEventListener("blur", () => {
      setTimeout(() => { if (searchHistoryDropdown) searchHistoryDropdown.hidden = true; }, 200);
    });
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener("click", () => {
      searchHistory = [];
      localStorage.removeItem("binus_search_history");
      if (searchHistoryDropdown) searchHistoryDropdown.hidden = true;
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA" && document.activeElement.tagName !== "SELECT") {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });

  // Theme Switcher
  const savedTheme = localStorage.getItem("binus_clubs_theme") || "dark";
  htmlRoot.setAttribute("data-theme", savedTheme);
  if (themeToggleBtn) {
    themeToggleBtn.querySelector(".theme-icon").textContent = savedTheme === "dark" ? "☀️" : "🌙";
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = htmlRoot.getAttribute("data-theme");
      const newTheme = currentTheme === "dark" ? "light" : "dark";
      htmlRoot.setAttribute("data-theme", newTheme);
      localStorage.setItem("binus_clubs_theme", newTheme);
      themeToggleBtn.querySelector(".theme-icon").textContent = newTheme === "dark" ? "☀️" : "🌙";
    });
  }

  // Hamburger & Active Nav Highlight
  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.querySelectorAll("a").forEach((a) => {
          a.classList.remove("active");
          a.removeAttribute("aria-current");
        });
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
        navLinks.classList.remove("open");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function showStatus(message, allowUndo = false) {
    statusText.textContent = message;
    undoBtn.hidden = !allowUndo;
    statusBanner.hidden = false;
  }

  if (dismissStatus) {
    dismissStatus.addEventListener("click", () => {
      statusBanner.hidden = true;
    });
  }

  function handleUndoRegistration() {
    if (lastJoinedCard) {
      const btn = lastJoinedCard.querySelector(".card-cta");
      if (window.ClubHub) ClubHub.withdraw(lastJoinedCard.dataset.id);
      const clubName = lastJoinedCard.dataset.club;
      const shortClubName = (clubName.match(/\(([^)]+)\)\s*$/) || [])[1] || clubName.split(" ")[0]; // abbreviation, e.g. BNEC
      const originalAction = btn.dataset.action;

      btn.textContent = originalAction === "Join" ? "Join Club →" : "Apply Now →";
      btn.disabled = false;

      studentProfile.joinedClubs = studentProfile.joinedClubs.filter(c => c.name !== shortClubName);
      localStorage.setItem("binus_student_profile", JSON.stringify(studentProfile));
      updateProfileUI();

      showStatus(`Registration undone for ${clubName}.`, false);
      lastJoinedCard = null;
    }
    if (successModal) successModal.hidden = true;
  }

  if (undoBtn) undoBtn.addEventListener("click", handleUndoRegistration);
  if (modalUndoBtn) modalUndoBtn.addEventListener("click", handleUndoRegistration);

  function updateVisibleClubs() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    clubCards.forEach((card) => {
      const clubName = card.dataset.club.toLowerCase();
      const clubVibe = card.dataset.vibe.toLowerCase();
      const cardText = card.textContent.toLowerCase();

      const matchesVibe = activeVibe === "all" || clubVibe === activeVibe;
      const info = (window.SENAYAN_CLUBS || {})[card.dataset.id] || {};
      const hourNums = ((info.weeklyHours || "").match(/\d+/g) || []).map(Number);
      const maxHours = hourNums.length ? Math.max(...hourNums) : 0;
      const matchesHours = activeHours === "any" || maxHours <= Number(activeHours);
      const matchesStatus = activeStatus === "any" || info.status === activeStatus;
      const matchesSearch = !query || clubName.includes(query) || cardText.includes(query);

      if (matchesVibe && matchesSearch && matchesHours && matchesStatus) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (resultsCount) {
      resultsCount.textContent = `Showing ${visibleCount} organization${visibleCount === 1 ? "" : "s"}`;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
    document.dispatchEvent(new CustomEvent("clubs:filtered"));
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      updateVisibleClubs();
      const val = e.target.value.trim();
      if (val.length > 2 && !searchHistory.includes(val)) {
        searchHistory.unshift(val);
        if (searchHistory.length > 5) searchHistory.pop();
        localStorage.setItem("binus_search_history", JSON.stringify(searchHistory));
      }
    });
  }

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeVibe = chip.dataset.filter;
      updateVisibleClubs();
    });
  });

  const hoursSelect = document.getElementById("filter-hours");
  const statusSelect = document.getElementById("filter-status");
  if (hoursSelect) hoursSelect.addEventListener("change", () => { activeHours = hoursSelect.value; updateVisibleClubs(); });
  if (statusSelect) statusSelect.addEventListener("change", () => { activeStatus = statusSelect.value; updateVisibleClubs(); });

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      activeVibe = "all";
      activeHours = "any";
      activeStatus = "any";
      if (hoursSelect) hoursSelect.value = "any";
      if (statusSelect) statusSelect.value = "any";
      filterChips.forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
      updateVisibleClubs();
      statusBanner.hidden = true;
    });
  }

  function switchDetailTab(targetTabId) {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === targetTabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", isMatch ? "true" : "false");
    });

    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetTabId;
    });

    if (sheetScrollContainer) {
      sheetScrollContainer.scrollTop = 0;
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchDetailTab(btn.dataset.tab);
    });
  });

  // EVENT SHOWCASE HELPERS (Video + Photo Gallery + Event Info)
  function getEventMedia(clubData, ev, idx) {
    if (ev.media) return ev.media;
    return {
      schedule: `${ev.date} · BINUS @Senayan`,
      summary: `${ev.desc} Students can see live demos, talk to current members, and experience how the activity runs in practice.`,
      videoTitle: `${ev.title} — 45s Recap`,
      videoDuration: "0:45 highlight clip",
      videoUrl: clubData.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ",
      photos: [
        { emoji: clubData.icon || "📸", label: `${ev.title} Session ${idx + 1}`, caption: "Hands-on participant activity & discussion" },
        { emoji: "🎤", label: "Sharing & Showcase", caption: "Members presenting outcomes and Q&A" },
        { emoji: "🤝", label: "Team & Community", caption: "Networking with peers at BINUS @Senayan" }
      ]
    };
  }

  function renderPhotoPreview(photos, activeIndex) {
    const activePhoto = photos[activeIndex] || photos[0];
    if (!activePhoto) return;

    if (showcasePhotoStage) {
      showcasePhotoStage.innerHTML = `
        <div class="photo-stage-emoji" aria-hidden="true">${escapeHtml(activePhoto.emoji)}</div>
        <strong>${escapeHtml(activePhoto.label)}</strong>
        <span>${escapeHtml(activePhoto.caption)}</span>
      `;
    }

    if (showcasePhotoThumbs) {
      showcasePhotoThumbs.innerHTML = photos
        .map(
          (p, i) => `
          <button type="button" class="photo-thumb-btn ${i === activeIndex ? "active" : ""}" data-photo-idx="${i}">
            <span aria-hidden="true">${escapeHtml(p.emoji)}</span>
            <span>Photo ${i + 1}</span>
          </button>
        `
        )
        .join("");

      showcasePhotoThumbs.querySelectorAll(".photo-thumb-btn").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          renderPhotoPreview(photos, Number(thumb.dataset.photoIdx));
        });
      });
    }
  }

  function openEventShowcase(clubData, ev, idx, triggerBtn) {
    if (!eventShowcasePanel) return;
    const media = getEventMedia(clubData, ev, idx);

    detailEventsList.querySelectorAll(".event-info-btn").forEach((b) => b.classList.remove("active"));
    if (triggerBtn) triggerBtn.classList.add("active");

    if (showcaseEventTitle) showcaseEventTitle.textContent = ev.title;
    if (showcaseEventMeta) showcaseEventMeta.textContent = media.schedule;
    if (showcaseEventSummary) showcaseEventSummary.textContent = media.summary;
    if (showcaseVideoCaption) showcaseVideoCaption.textContent = media.videoDuration;

    if (showcaseVideoContainer) {
      showcaseVideoContainer.innerHTML = `
        <div class="video-header">
          <button type="button" id="play-event-recap-btn" class="play-badge" aria-label="Play event recap video">▶</button>
          <div class="video-meta">
            <strong>${escapeHtml(media.videoTitle)}</strong>
            <span>${escapeHtml(media.videoDuration)} · Click ▶ to watch</span>
          </div>
        </div>
      `;

      const playRecapBtn = document.getElementById("play-event-recap-btn");
      if (playRecapBtn) {
        playRecapBtn.addEventListener("click", () => {
          showcaseVideoContainer.innerHTML = `
            <iframe
              class="video-embed-frame"
              src="${media.videoUrl}?autoplay=1"
              title="${escapeHtml(media.videoTitle)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          `;
        });
      }
    }

    renderPhotoPreview(media.photos, 0);
    eventShowcasePanel.hidden = false;

    if (sheetScrollContainer) {
      sheetScrollContainer.scrollTo({
        top: eventShowcasePanel.offsetTop - 48,
        behavior: "smooth"
      });
    }
  }

  if (closeEventShowcaseBtn && eventShowcasePanel) {
    closeEventShowcaseBtn.addEventListener("click", () => {
      eventShowcasePanel.hidden = true;
      if (showcaseVideoContainer) showcaseVideoContainer.innerHTML = "";
      detailEventsList.querySelectorAll(".event-info-btn").forEach((b) => b.classList.remove("active"));
    });
  }

  // BLENDED CLUB DETAIL SHEET
  function openClubDetails(card) {
    selectedCard = card;
    const clubId = card.dataset.id;
    const data = SENAYAN_CLUBS[clubId];
    if (!data) return;

    switchDetailTab("tab-overview");
    if (eventShowcasePanel) eventShowcasePanel.hidden = true;
    if (showcaseVideoContainer) showcaseVideoContainer.innerHTML = "";

    if (detailAvatarBadge) {
      detailAvatarBadge.textContent = data.icon;
      detailAvatarBadge.className = `sheet-avatar visual-pic ${data.picClass}`;
    }
    if (detailTitle) detailTitle.textContent = data.name;
    if (detailStatusBadge) {
      const isApply = data.status === "Application needed";
      detailStatusBadge.textContent = data.status;
      detailStatusBadge.className = `badge ${isApply ? "badge-apply" : "badge-open"}`;
    }
    if (detailTagline) detailTagline.textContent = data.tagline;
    if (detailFactHours) detailFactHours.textContent = data.weeklyHours;
    if (detailFactLevel) detailFactLevel.textContent = data.experienceLevel;
    if (detailFactSat) detailFactSat.textContent = data.satBenefit;

    if (detailDescription) {
      detailDescription.textContent = data.description;

      if (detailDescription.parentElement) {
        const sectionEl = detailDescription.parentElement;
        const oldExtras = sectionEl.querySelectorAll(".desc-highlights-row, .desc-extra-copy, .desc-toggle-btn");
        oldExtras.forEach((el) => el.remove());

        const highlightsRow = document.createElement("div");
        highlightsRow.className = "desc-highlights-row";
        highlightsRow.innerHTML = `
          <span class="desc-highlight-chip">⏱ ${escapeHtml(data.weeklyHours)}</span>
          <span class="desc-highlight-chip">🎯 ${escapeHtml(data.experienceLevel)}</span>
          <span class="desc-highlight-chip">🏆 ${escapeHtml(data.satBenefit)}</span>
        `;

        const extraCopy = document.createElement("p");
        extraCopy.className = "desc-extra-copy";
        const firstRole = data.roles && data.roles[0] ? data.roles[0].task : "Aktif berkolaborasi dalam kegiatan mahasiswa di kampus.";
        extraCopy.textContent = `Aktivitas utama: ${firstRole} Cocok untuk mahasiswa BINUS @Senayan yang ingin belajar langsung sambil membangun relasi.`;

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "desc-toggle-btn";
        toggleBtn.textContent = "Show less";
        let expanded = true;

        toggleBtn.addEventListener("click", () => {
          expanded = !expanded;
          extraCopy.hidden = !expanded;
          toggleBtn.textContent = expanded ? "Show less" : "Read more context";
        });

        sectionEl.appendChild(highlightsRow);
        sectionEl.appendChild(extraCopy);
        sectionEl.appendChild(toggleBtn);
      }
    }

    if (detailRolesList && data.roles) {
      detailRolesList.innerHTML = data.roles
        .map(
          (r) => `
          <div class="role-row">
            <div class="role-row-top">
              <strong>${escapeHtml(r.role)}</strong>
              <span class="role-hours-pill">${escapeHtml(r.hours)}</span>
            </div>
            <p>${escapeHtml(r.task)}</p>
            ${r.skills && r.skills.length ? `<div class="role-skills"><span>Skills:</span>${r.skills.map((k) => `<em>${escapeHtml(k)}</em>`).join("")}</div>` : ""}
          </div>
        `
        )
        .join("");
    }

    if (data.memberStory) {
      if (detailStoryAuthor) detailStoryAuthor.textContent = data.memberStory.author;
      if (detailStoryQuote) detailStoryQuote.textContent = `"${data.memberStory.quote}"`;
    }

    if (detailVideoBox) {
      detailVideoBox.innerHTML = `
        <div class="video-header">
          <button type="button" id="play-intro-video" class="play-badge" aria-label="Play video">▶</button>
          <div class="video-meta">
            <strong>${escapeHtml(data.videoTitle)}</strong>
            <span>${escapeHtml(data.videoDuration)} · Click ▶ to play preview</span>
          </div>
        </div>
      `;

      const playVideoBtn = document.getElementById("play-intro-video");
      if (playVideoBtn) {
        playVideoBtn.addEventListener("click", () => {
          detailVideoBox.innerHTML = `
            <iframe 
              class="video-embed-frame" 
              src="${data.videoUrl}?autoplay=1" 
              title="${escapeHtml(data.videoTitle)}" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen>
            </iframe>
          `;
        });
      }
    }

    if (detailEventsList) {
      detailEventsList.innerHTML = data.events
        .map(
          (ev, idx) => `
          <div class="event-row">
            <div class="event-row-info">
              <strong>${escapeHtml(ev.title)}</strong>
              <p>${escapeHtml(ev.desc)}</p>
            </div>
            <div class="event-row-actions">
              <span class="event-date">${escapeHtml(ev.date)}</span>
              <button type="button" class="btn-secondary-outline small-btn event-info-btn" data-event-idx="${idx}">
                Event Info
              </button>
            </div>
          </div>
        `
        )
        .join("");

      detailEventsList.querySelectorAll(".event-info-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const idx = Number(btn.dataset.eventIdx);
          openEventShowcase(data, data.events[idx], idx, btn);
        });
      });
    }

    if (detailInstructions) {
      detailInstructions.innerHTML = data.instructions
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join("");
    }

    if (detailQaList) {
      detailQaList.innerHTML = data.qa
        .map(
          (item, idx) => `
          <details class="qa-details" ${idx === 0 ? "open" : ""}>
            <summary>${escapeHtml(item.q)}</summary>
            <p>${escapeHtml(item.a)}</p>
          </details>
        `
        )
        .join("");
    }

    if (detailProceedJoinBtn) {
      const cardBtn = card.querySelector(".card-cta");
      detailProceedJoinBtn.textContent = cardBtn && cardBtn.disabled
        ? cardBtn.textContent
        : `Join Club →`;
      detailProceedJoinBtn.disabled = cardBtn ? cardBtn.disabled : false;
    }

    if (detailModal) detailModal.hidden = false;
    if (sheetScrollContainer) sheetScrollContainer.scrollTop = 0;
  }

  function closeDetailModal() {
    if (detailModal) detailModal.hidden = true;
    if (detailVideoBox) detailVideoBox.innerHTML = "";
    if (showcaseVideoContainer) showcaseVideoContainer.innerHTML = "";
    if (eventShowcasePanel) eventShowcasePanel.hidden = true;
  }

  if (closeDetailModalBtn) closeDetailModalBtn.addEventListener("click", closeDetailModal);
  if (detailCloseFooterBtn) detailCloseFooterBtn.addEventListener("click", closeDetailModal);

  // CHAT & HISTORY SYSTEM
  let clubChatHistories = JSON.parse(localStorage.getItem("binus_club_chat_histories") || "{}");

  function getTotalChatCount() {
    return Object.values(clubChatHistories).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  }

  function updateFloatingBadge() {
    if (!floatingChatBadge) return;
    const total = getTotalChatCount();
    floatingChatBadge.textContent = String(total);
    floatingChatBadge.hidden = total === 0;
  }

  function buildSmartOfficerReply(clubId, userQuestion) {
    const clubData = SENAYAN_CLUBS[clubId];
    const qLower = userQuestion.toLowerCase();
    const clubName = clubData ? clubData.name : "our organization";

    if (clubData) {
      if (qLower.includes("daftar") || qLower.includes("join") || qLower.includes("gabung") || qLower.includes("syarat")) {
        return `Cara bergabung dengan ${clubName}: ${clubData.instructions[0]} (${clubData.instructions[1] || "Khusus kampus BINUS @Senayan"}).`;
      }
      if (qLower.includes("jadwal") || qLower.includes("kumpul") || qLower.includes("kegiatan") || qLower.includes("event")) {
        const evList = clubData.events.map((e) => `${e.title} (${e.date})`).join(" & ");
        return `Kegiatan rutin ${clubName} meliputi ${evList} dengan komitmen ${clubData.weeklyHours}.`;
      }
      if (qLower.includes("sat") || qLower.includes("poin") || qLower.includes("sertifikat")) {
        return `Ya! Keaktifan anggota dan kepanitiaan di ${clubName} mendapatkan ${clubData.satBenefit}.`;
      }
    }
    return `Halo ${studentProfile.name || "BINUSIAN"}! Pesan kamu sudah tercatat di riwayat chat ${clubName}. Pengurus kami atau SSO.senayan@binus.edu akan segera menindaklanjuti.`;
  }

  function renderChatListInto(container, clubId) {
    if (!container) return;
    const clubData = SENAYAN_CLUBS[clubId];
    const shortName = clubData ? clubData.name.split(" (")[0] : "Officer";
    const messages = clubChatHistories[clubId] || [];

    const welcomeBubble = `
      <div class="chat-bubble chat-bubble-officer">
        <div>Halo ${escapeHtml(studentProfile.name || "BINUSIAN")}! Ada yang ingin ditanyakan tentang <strong>${escapeHtml(shortName)}</strong>? Pilih topik cepat di bawah atau ketik pesanmu.</div>
        <span class="chat-meta">${escapeHtml(shortName)} Officer · Ready to help</span>
      </div>
    `;

    const historyHtml = messages
      .map(
        (m) => `
        <div class="chat-bubble ${m.sender === "user" ? "chat-bubble-user" : "chat-bubble-officer"}">
          <div>${escapeHtml(m.text)}</div>
          <span class="chat-meta">${escapeHtml(m.author)} · ${escapeHtml(m.time)}</span>
        </div>
      `
      )
      .join("");

    const typingHtml = typingClubs.has(clubId)
      ? `<div class="chat-bubble chat-bubble-typing">${escapeHtml(shortName)} Officer sedang mengetik...</div>`
      : "";

    container.innerHTML = welcomeBubble + historyHtml + typingHtml;
    container.scrollTop = container.scrollHeight;
  }

  function refreshAllChatViews(clubId) {
    if (contactModal && !contactModal.hidden && selectedCard && selectedCard.dataset.id === clubId) {
      renderChatListInto(chatHistoryList, clubId);
    }
    if (clubId === activeFloatingClubId) {
      renderChatListInto(floatingChatHistoryList, clubId);
    }
    updateFloatingBadge();
  }

  function postMessageToClub(clubId, rawText, inputEl, sendBtnEl) {
    const msg = rawText.trim();
    if (!msg || !clubId) return;

    const clubData = SENAYAN_CLUBS[clubId];
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (!clubChatHistories[clubId]) {
      clubChatHistories[clubId] = [];
    }

    clubChatHistories[clubId].push({
      sender: "user",
      author: studentProfile.name || "You",
      text: msg,
      time: nowTime
    });
    localStorage.setItem("binus_club_chat_histories", JSON.stringify(clubChatHistories));

    if (window.ClubHub) ClubHub.addQuestion(clubId, msg, studentProfile.name);
    if (inputEl) inputEl.value = "";
    typingClubs.add(clubId);
    refreshAllChatViews(clubId);

    if (sendBtnEl) {
      sendBtnEl.textContent = "Sending...";
      sendBtnEl.disabled = true;
    }

    setTimeout(() => {
      typingClubs.delete(clubId);
      if (sendBtnEl) {
        sendBtnEl.textContent = "Kirim";
        sendBtnEl.disabled = false;
      }

      const replyTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const shortName = clubData ? clubData.name.split(" (")[0] : "Officer";
      clubChatHistories[clubId].push({
        sender: "officer",
        author: `${shortName} Officer`,
        text: buildSmartOfficerReply(clubId, msg),
        time: replyTime
      });
      localStorage.setItem("binus_club_chat_histories", JSON.stringify(clubChatHistories));
      refreshAllChatViews(clubId);
      if (inputEl) inputEl.focus();
    }, 600);
  }

  document.querySelectorAll(".quick-prompts-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      const pill = e.target.closest(".prompt-pill");
      if (!pill) return;
      const promptText = pill.dataset.prompt;
      const target = row.dataset.target;

      if (target === "floating") {
        postMessageToClub(activeFloatingClubId, promptText, floatingChatInput, floatingChatSendBtn);
      } else if (target === "modal" && selectedCard) {
        postMessageToClub(selectedCard.dataset.id, promptText, quickQuestionInput, sendQuickMsgBtn);
      }
    });
  });

  if (sendQuickMsgBtn) {
    sendQuickMsgBtn.addEventListener("click", () => {
      if (!selectedCard || !quickQuestionInput) return;
      postMessageToClub(selectedCard.dataset.id, quickQuestionInput.value, quickQuestionInput, sendQuickMsgBtn);
    });
  }

  if (quickQuestionInput) {
    quickQuestionInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && selectedCard) {
        e.preventDefault();
        postMessageToClub(selectedCard.dataset.id, quickQuestionInput.value, quickQuestionInput, sendQuickMsgBtn);
      }
    });
  }

  if (clearChatHistoryBtn) {
    clearChatHistoryBtn.addEventListener("click", () => {
      if (!selectedCard) return;
      const clubId = selectedCard.dataset.id;
      delete clubChatHistories[clubId];
      localStorage.setItem("binus_club_chat_histories", JSON.stringify(clubChatHistories));
      refreshAllChatViews(clubId);
    });
  }

  function syncFloatingClubSelector(clubId) {
    if (!SENAYAN_CLUBS[clubId]) return;
    activeFloatingClubId = clubId;
    if (floatingClubSelect) floatingClubSelect.value = clubId;
    const clubInfo = SENAYAN_CLUBS[clubId];
    if (floatingChatClubLabel) {
      floatingChatClubLabel.textContent = `${clubInfo.name.split(" (")[0]} Officer`;
    }
    renderChatListInto(floatingChatHistoryList, clubId);
  }

  if (floatingClubSelect) {
    floatingClubSelect.innerHTML = Object.entries(SENAYAN_CLUBS)
      .map(([id, info]) => `<option value="${escapeHtml(id)}">${escapeHtml(info.name)}</option>`)
      .join("");
    syncFloatingClubSelector(activeFloatingClubId);

    floatingClubSelect.addEventListener("change", () => {
      syncFloatingClubSelector(floatingClubSelect.value);
    });
  }

  if (toggleFloatingChatBtn && floatingChatPanel) {
    toggleFloatingChatBtn.addEventListener("click", () => {
      const willOpen = floatingChatPanel.hidden;
      floatingChatPanel.hidden = !willOpen;
      toggleFloatingChatBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) {
        renderChatListInto(floatingChatHistoryList, activeFloatingClubId);
        if (floatingChatInput) floatingChatInput.focus();
      }
    });
  }

  if (closeFloatingChatBtn && floatingChatPanel && toggleFloatingChatBtn) {
    closeFloatingChatBtn.addEventListener("click", () => {
      floatingChatPanel.hidden = true;
      toggleFloatingChatBtn.setAttribute("aria-expanded", "false");
    });
  }

  if (floatingChatSendBtn) {
    floatingChatSendBtn.addEventListener("click", () => {
      if (!floatingChatInput) return;
      postMessageToClub(activeFloatingClubId, floatingChatInput.value, floatingChatInput, floatingChatSendBtn);
    });
  }

  if (floatingChatInput) {
    floatingChatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        postMessageToClub(activeFloatingClubId, floatingChatInput.value, floatingChatInput, floatingChatSendBtn);
      }
    });
  }

  if (floatingClearChatBtn) {
    floatingClearChatBtn.addEventListener("click", () => {
      delete clubChatHistories[activeFloatingClubId];
      localStorage.setItem("binus_club_chat_histories", JSON.stringify(clubChatHistories));
      refreshAllChatViews(activeFloatingClubId);
    });
  }

  // CONTACT MODAL
  function openContactModal() {
    if (!selectedCard) return;
    const clubId = selectedCard.dataset.id;
    const data = SENAYAN_CLUBS[clubId];
    if (!data) return;

    closeDetailModal();
    syncFloatingClubSelector(clubId);

    if (contactModalSubtitle) contactModalSubtitle.textContent = data.name;
    if (quickQuestionInput) quickQuestionInput.value = "";
    renderChatListInto(chatHistoryList, clubId);

    const c = data.contacts;
    const cleanWa = c.whatsapp.replace(/[^0-9]/g, "");

    if (contactAppsGrid) {
      contactAppsGrid.innerHTML = `
        <a href="mailto:${c.email}?subject=Organisasi%20Kemahasiswaan" class="app-contact-card app-email">
          <span class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></span>
          <span class="app-name">Email</span>
          <span class="app-handle">${escapeHtml(c.email)}</span>
        </a>
        <a href="https://wa.me/${cleanWa}" target="_blank" rel="noopener" class="app-contact-card app-whatsapp">
          <span class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg></span>
          <span class="app-name">WhatsApp</span>
          <span class="app-handle">${escapeHtml(c.whatsapp)}</span>
        </a>
        <a href="https://instagram.com/${c.instagram.replace('@', '')}" target="_blank" rel="noopener" class="app-contact-card app-instagram">
          <span class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></span>
          <span class="app-name">Instagram</span>
          <span class="app-handle">${escapeHtml(c.instagram)}</span>
        </a>
        <a href="#youtube-${clubId}" target="_blank" rel="noopener" class="app-contact-card app-youtube">
          <span class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor"></polygon></svg></span>
          <span class="app-name">YouTube</span>
          <span class="app-handle">${escapeHtml(c.youtube)}</span>
        </a>
        <a href="#facebook-${clubId}" target="_blank" rel="noopener" class="app-contact-card app-facebook">
          <span class="app-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></span>
          <span class="app-name">Facebook</span>
          <span class="app-handle">${escapeHtml(c.facebook)}</span>
        </a>
      `;
    }

    if (contactModal) contactModal.hidden = false;
    if (quickQuestionInput) quickQuestionInput.focus();
  }

  function closeContactModal() {
    if (contactModal) contactModal.hidden = true;
  }

  if (openContactModalBtn) openContactModalBtn.addEventListener("click", openContactModal);

  if (backToDetailBtn) {
    backToDetailBtn.addEventListener("click", () => {
      closeContactModal();
      if (selectedCard) {
        openClubDetails(selectedCard);
      }
    });
  }

  if (closeContactModalBtn) closeContactModalBtn.addEventListener("click", closeContactModal);
  if (closeContactFooterBtn) closeContactFooterBtn.addEventListener("click", closeContactModal);

  // REGISTRATION MODAL & STRICT WORD/DIGIT VALIDATION
  if (detailProceedJoinBtn) {
    detailProceedJoinBtn.addEventListener("click", () => {
      if (!selectedCard) return;
      const cardToJoin = selectedCard;
      closeDetailModal();
      openRegistrationModal(cardToJoin);
    });
  }

  function setInputVisualState(input, isValid, hasValue) {
    if (!input) return;
    input.classList.remove("input-valid", "input-invalid");
    if (!hasValue) return;
    input.classList.add(isValid ? "input-valid" : "input-invalid");
  }

  function getFormValidationErrors() {
    const errors = [];
    const nameVal = studentNameInput ? studentNameInput.value.trim() : "";
    const emailVal = studentEmailInput ? studentEmailInput.value.trim() : "";
    const majorVal = studentMajorInput ? studentMajorInput.value.trim() : "";
    const phoneVal = studentPhoneInput ? studentPhoneInput.value.trim() : "";
    const nimVal = studentNimInput ? studentNimInput.value.trim() : "";

    const nameValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{3,}$/.test(nameVal) && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(nameVal);
    const emailValid = /^[^\s@]+@binus\.(ac\.id|edu)$/i.test(emailVal);
    const majorValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s&/-]{2,}$/.test(majorVal) && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(majorVal);
    const phoneValid = /^\d{10,15}$/.test(phoneVal);
    const nimValid = /^\d{8,10}$/.test(nimVal);

    if (!nameValid) {
      errors.push({
        el: errName,
        input: studentNameInput,
        msg: "Full Name must use letters/words (at least 3 characters) — numbers-only is not allowed."
      });
    }
    if (!emailValid) {
      errors.push({
        el: errEmail,
        input: studentEmailInput,
        msg: "BINUS Email must be a valid @binus.ac.id or @binus.edu address."
      });
    }
    if (!majorValid) {
      errors.push({
        el: errMajor,
        input: studentMajorInput,
        msg: "Major / Jurusan must use letters/words (at least 2 characters) — numbers-only is not allowed."
      });
    }
    if (!phoneValid) {
      errors.push({
        el: errPhone,
        input: studentPhoneInput,
        msg: "Phone Number must contain 10–15 digits only."
      });
    }
    if (!nimValid) {
      errors.push({
        el: errNim,
        input: studentNimInput,
        msg: "BINUSIAN ID / NIM must contain 8–10 digits only (letters are not allowed)."
      });
    }

    return errors;
  }

  function validateRegistrationForm() {
    const nameVal = studentNameInput ? studentNameInput.value.trim() : "";
    const emailVal = studentEmailInput ? studentEmailInput.value.trim() : "";
    const majorVal = studentMajorInput ? studentMajorInput.value.trim() : "";
    const phoneVal = studentPhoneInput ? studentPhoneInput.value.trim() : "";
    const nimVal = studentNimInput ? studentNimInput.value.trim() : "";

    const nameValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{3,}$/.test(nameVal) && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(nameVal);
    const emailValid = /^[^\s@]+@binus\.(ac\.id|edu)$/i.test(emailVal);
    const majorValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s&/-]{2,}$/.test(majorVal) && /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(majorVal);
    const phoneValid = /^\d{10,15}$/.test(phoneVal);
    const nimValid = /^\d{8,10}$/.test(nimVal);

    if (errName) errName.hidden = nameVal === "" || nameValid;
    if (errEmail) errEmail.hidden = emailVal === "" || emailValid;
    if (errMajor) errMajor.hidden = majorVal === "" || majorValid;
    if (errPhone) errPhone.hidden = phoneVal === "" || phoneValid;
    if (errNim) errNim.hidden = nimVal === "" || nimValid;

    setInputVisualState(studentNameInput, nameValid, nameVal !== "");
    setInputVisualState(studentEmailInput, emailValid, emailVal !== "");
    setInputVisualState(studentMajorInput, majorValid, majorVal !== "");
    setInputVisualState(studentPhoneInput, phoneValid, phoneVal !== "");
    setInputVisualState(studentNimInput, nimValid, nimVal !== "");

    if (confirmSubmitBtn) {
      confirmSubmitBtn.disabled = !(nameValid && emailValid && majorValid && phoneValid && nimValid);
    }
  }

  function openRegistrationModal(card) {
    selectedCard = card;
    const clubName = card.dataset.club;
    const actionType = card.querySelector(".card-cta") ? card.querySelector(".card-cta").dataset.action : "Join";

    if (modalTitle) modalTitle.textContent = `${actionType === "Apply" ? "Apply / Join" : "Join"} — ${clubName}`;
    if (studentNameInput) studentNameInput.value = studentProfile.name;
    if (studentEmailInput) studentEmailInput.value = studentProfile.email;
    if (studentMajorInput) studentMajorInput.value = studentProfile.major;
    if (studentPhoneInput) studentPhoneInput.value = "";
    if (studentNimInput) studentNimInput.value = "";

    [errName, errEmail, errMajor, errPhone, errNim].forEach((e) => {
      if (e) e.hidden = true;
    });
    [studentNameInput, studentEmailInput, studentMajorInput, studentPhoneInput, studentNimInput].forEach((inp) => {
      if (inp) inp.classList.remove("input-valid", "input-invalid");
    });

    validateRegistrationForm();

    if (actionModal) actionModal.hidden = false;
    if (studentPhoneInput) studentPhoneInput.focus();
  }

  function closeActionModal() {
    if (actionModal) actionModal.hidden = true;
  }

  function openErrorModal(errors) {
    if (errorDesc) {
      errorDesc.textContent = "Please fix the following input issues before completing your registration:";
    }
    if (errorReasonsList) {
      errorReasonsList.innerHTML = errors.map((item) => `<li>${escapeHtml(item.msg)}</li>`).join("");
    }
    if (errorModal) errorModal.hidden = false;
    if (tryAgainBtn) tryAgainBtn.focus();
  }

  function closeErrorModalAndReturn() {
    const errors = getFormValidationErrors();
    if (errorModal) errorModal.hidden = true;
    if (actionModal) actionModal.hidden = false;
    validateRegistrationForm();
    if (errors.length > 0 && errors[0].input) {
      errors[0].input.focus();
    }
  }

  if (tryAgainBtn) {
    tryAgainBtn.addEventListener("click", closeErrorModalAndReturn);
  }

  [studentNameInput, studentEmailInput, studentMajorInput, studentPhoneInput, studentNimInput].forEach((input) => {
    if (input) input.addEventListener("input", validateRegistrationForm);
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeActionModal);
  if (cancelModalBtn) {
    cancelModalBtn.addEventListener("click", () => {
      closeActionModal();
      if (selectedCard) openClubDetails(selectedCard);
    });
  }

  if (modalForm) {
    modalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!selectedCard) return;

      const errors = getFormValidationErrors();
      validateRegistrationForm();

      if (errors.length > 0) {
        closeActionModal();
        openErrorModal(errors);
        return;
      }

      const clubName = selectedCard.dataset.club;
      const shortClubName = (clubName.match(/\(([^)]+)\)\s*$/) || [])[1] || clubName.split(" ")[0]; // abbreviation, e.g. BNEC
      const btn = selectedCard.querySelector(".card-cta");
      const btnWasApply = btn && btn.dataset.action !== "Join";

      if (btn) {
        btn.textContent = "Joined ✓";
        btn.disabled = true;
      }
      lastJoinedCard = selectedCard;

      studentProfile.name = studentNameInput.value.trim();
      studentProfile.email = studentEmailInput.value.trim();
      studentProfile.major = studentMajorInput.value.trim();

      if (!studentProfile.joinedClubs.some(c => c.name === shortClubName)) {
        studentProfile.joinedClubs.push({ name: shortClubName, role: "Active Member" });
      }
      localStorage.setItem("binus_student_profile", JSON.stringify(studentProfile));
      updateProfileUI();

      if (window.ClubHub) ClubHub.addRequest({ clubId: selectedCard.dataset.id, name: studentProfile.name, email: studentProfile.email, major: studentProfile.major, apply: !!btnWasApply });

      closeActionModal();

      if (successDesc) {
        successDesc.textContent = `You have successfully registered for ${clubName} (BINUS @Senayan).`;
      }
      if (successModal) successModal.hidden = false;
    });
  }

  if (successCloseBtn) {
    successCloseBtn.addEventListener("click", () => {
      if (successModal) successModal.hidden = true;
      showStatus("Registration saved. You can undo it anytime from this banner.", true);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (errorModal && !errorModal.hidden) {
        closeErrorModalAndReturn();
        return;
      }
      if (detailModal && !detailModal.hidden) closeDetailModal();
      if (contactModal && !contactModal.hidden) closeContactModal();
      if (actionModal && !actionModal.hidden) closeActionModal();
      if (successModal && !successModal.hidden) successModal.hidden = true;
      if (profileModal && !profileModal.hidden) closeProfileModal();
      if (floatingChatPanel && !floatingChatPanel.hidden && toggleFloatingChatBtn) {
        floatingChatPanel.hidden = true;
        toggleFloatingChatBtn.setAttribute("aria-expanded", "false");
      }
    }
  });

  [detailModal, contactModal, actionModal, errorModal, successModal, profileModal].forEach((backdrop) => {
    if (backdrop) {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) {
          if (backdrop === errorModal) {
            closeErrorModalAndReturn();
            return;
          }
          closeDetailModal();
          closeContactModal();
          closeActionModal();
          backdrop.hidden = true;
        }
      });
    }
  });

  clubCards.forEach((card) => {
    const ctaBtn = card.querySelector(".card-cta");
    const detailsBtn = card.querySelector(".card-details-btn");

    if (ctaBtn && ctaBtn.dataset.action === "Apply") {
      ctaBtn.addEventListener("mouseenter", () => {
        if (!ctaBtn.disabled) ctaBtn.textContent = "Join Club →";
      });
      ctaBtn.addEventListener("mouseleave", () => {
        if (!ctaBtn.disabled) ctaBtn.textContent = "Apply Now →";
      });
    }

    if (detailsBtn) {
      detailsBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openClubDetails(card);
      });
    }

    if (ctaBtn) {
      ctaBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        openRegistrationModal(card);
      });
    }

    card.addEventListener("click", () => {
      openClubDetails(card);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter") openClubDetails(card);
    });
  });

  updateVisibleClubs();
  updateProfileUI();
  updateFloatingBadge();
});