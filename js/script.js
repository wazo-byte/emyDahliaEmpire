const WHATSAPP_NUMBER = "601158883287";

const translations = {
  ms: {
    "nav.home": "Utama",
    "nav.story": "Kisah Saya",
    "nav.profile": "Profil Penulis",
    "nav.books": "Buku",
    "nav.wakaf": "Jejak Cahaya",
    "nav.sofri": "Capt. Sofri",
    "nav.contact": "Hubungi",
    "nav.about": "Kisah Saya",
    "nav.biography": "Biografi",
    "nav.reviews": "Suara Pembaca",
    "nav.libraries": "Perpustakaan",
    "nav.journey": "Perjalanan",
    "nav.services": "Perkhidmatan",
    "nav.bimbingan": "Bimbingan Penulis",
    "nav.ghostwrite": "Dunia Penulisan",
    "nav.enquire": "Tanya Sekarang",
    "nav.aria": "Navigasi utama",
    "values.aria": "Nilai-nilai kami",
    "journey.eyebrow": "Perjalanan",
    "journey.title":
      "Setiap perjalanan<br>meninggalkan cahaya <em>di belakang.</em>",
    "journey.body":
      "Tidak setiap bab mudah untuk ditulis. Ada yang lahir melalui kesabaran, ada yang melalui air mata, dan ada yang memerlukan keberanian untuk bermula semula. Namun setiap langkah boleh mendekatkan kita kepada Dia yang mengetahui keseluruhan cerita.",
    "books.pageTitle": "Siri Cahaya | Emy Dahlia Empire",
    "books.eyebrow": "Rak buku",
    "books.title": "Setiap buku membawa <em>cahaya.</em>",
    "books.intro":
      "Kata-kata dan renungan untuk bab-bab yang membentuk diri kita.",
    "books.category": "Siri Cahaya",
    "books.reflections": "Renungan",
    "books.enquire": "Tanya tentang buku ini <span>↗</span>",
    "books.book1Alt": "Kulit buku Ya Allah Pilihlah Mereka",
    "books.book2Alt": "Kulit buku Cahaya Sebatang Tongkat",
    "books.book3Alt": "Kulit buku Perban Cahaya",
    "books.book4Alt": "Kulit buku Mulut, Telinga dan Hati",
    "wakaf.eyebrow": "Hadiah yang terus memberi",
    "wakaf.title": "Kongsikan cahaya.<br><em>Teruskan manfaatnya.</em>",
    "wakaf.body":
      "Wakaf Cahaya ialah satu ajakan untuk berkongsi bacaan yang bermanfaat dan peringatan yang bermakna. Sebuah buku boleh pergi lebih jauh daripada yang kita bayangkan, dan tiba di hati yang tepat pada waktunya.",
    "wakaf.cta": "Tanya tentang Wakaf Cahaya <span>→</span>",
    "contact.eyebrow": "Bab baharu bermula di sini",
    "contact.title": "Mari mulakan<br><em>sebuah bicara.</em>",
    "contact.body":
      "Untuk pertanyaan buku, kolaborasi, media dan Wakaf Cahaya, hantarkan mesej kepada kami. Kami amat berbesar hati untuk mendengar daripada anda.",
    "contact.connect": "Hubungi kami",
    "contact.social": "Ikuti kami",
    "form.name": "Nama anda",
    "form.namePlaceholder": "Nama",
    "form.interest": "Saya berminat dengan",
    "form.select": "Sila pilih",
    "form.book": "Pertanyaan buku",
    "form.guidance": "Bimbingan Penulis",
    "form.ghost": "Ghost Writer",
    "form.editing": "Suntingan &amp; Semakan",
    "form.wakaf": "Wakaf Cahaya",
    "form.collaboration": "Kolaborasi",
    "form.media": "Media &amp; podcast",
    "form.general": "Pertanyaan umum",
    "form.message": "Mesej anda",
    "form.messagePlaceholder": "Ceritakan sedikit tentang keperluan anda...",
    "form.submit": "Hantar mesej <span>↗</span>",
    "form.note":
      "Anda akan menyemak mesej anda di WhatsApp sebelum menghantarnya.",
    "form.fallback": "WhatsApp tidak dibuka?",
    "form.openMessage": "Buka mesej anda di sini.",
    "footer.message":
      "Semoga setiap cerita mendekatkan kita kepada cahaya-Nya.",
    "footer.social": "Ikuti kami",
    "footer.top": "Kembali ke atas ↑",
    "footer.home": "Kembali ke laman utama",
    "footer.copyright":
      '© <span id="currentYear">2026</span> Emy Dahlia Empire. Hak cipta terpelihara.',
    "footer.values": "Iman · Harapan · Renungan",
    "whatsapp.label": "Berbual dengan Emy Dahlia Empire di WhatsApp",
    "hero.eyebrow": "Perjalanan iman, harapan &amp; renungan",
    "hero.script": "Ini bukan sekadar sebuah cerita.",
    "hero.title": "Ini adalah perjalanan<br>yang ditulis oleh <em>Allah.</em>",
    "hero.intro":
      "Daripada ujian lahirlah kekuatan.<br>Daripada air mata lahirlah cahaya.<br>Daripada iman lahirlah ketabahan.<br>Dan daripada rahmat-Nya, <strong>Siri Cahaya dilahirkan.</strong>",
    "hero.discover": "Temui perjalanan <span>→</span>",
    "hero.books": "Terokai buku-buku",
    "hero.caption":
      "✧ &nbsp; Sebuah kisah tentang menjadi, mempercayai dan bermula semula.",
    "values.faith.title": "Iman",
    "values.faith.body": "Berpaksikan iman<br>yang tidak pernah luntur.",
    "values.hope.title": "Harapan",
    "values.hope.body": "Menyebarkan harapan<br>melalui setiap cerita.",
    "values.reflection.title": "Renungan",
    "values.reflection.body":
      "Menggalakkan renungan<br>untuk hari esok yang lebih baik.",
    "values.everyone.title": "Untuk semua",
    "values.everyone.body":
      "Untuk sesiapa yang mencari cahaya<br>dalam perjalanan hidup.",
    "quote.main":
      "“Cahaya tidak datang daripada kita. Cahaya datang daripada Allah.<br><em>Pilihlah Cahaya-Nya.</em>”",
    "about.eyebrow": "Kisah Saya",
    "about.title":
      "Dari pengalaman lahirlah tulisan. Dari perjalanan lahirlah Siri Cahaya.",
    "about.body1":
      "Saya menulis bukan sekadar untuk menceritakan kehidupan sendiri, tetapi untuk mencari makna di sebalik setiap perjalanan yang Allah izinkan berlaku.",
    "about.body2":
      "Ada pengalaman yang kelihatan biasa ketika dilalui, namun setelah direnungi kembali, ia membuka lapisan makna yang tidak pernah saya sedari sebelumnya.",
    "about.body3":
      "Daripada doa, ujian keluarga, pertemuan, kehilangan, pencarian dan kesyukuran, lahirlah Siri Cahaya. Sebuah perjalanan yang bermula sebagai kisah peribadi, tetapi akhirnya saya sedari bahawa rasa yang dilalui mungkin turut menjadi sebahagian daripada kisah orang lain.",
    "about.body4":
      "Kerana setiap takdir mempunyai ceritanya, dan setiap cerita mempunyai ruang untuk kita mengambil ibrah.",
    "about.closing": "Empat naskhah, empat perjalanan, satu amanah.",
    "about.read": "Baca Kisah Saya <span>→</span>",
    "about.profile": "Lihat Profil Penulis",
    "about.imageNote": "Dari pengalaman lahirlah tulisan",
    "about.imageAlt": "Emy Dahlia sedang menulis di meja",
    "profile.eyebrow": "03 — Profil penulis",
    "profile.title": "Profil Penulis Rasmi",
    "profile.subtitle": "Empat naskhah, empat perjalanan, satu amanah.",
    "profile.description1":
      "Kenali Emy Dahlia Burhanuddin melalui perjalanan penulisan, karya-karya Siri Cahaya dan pengalaman kehidupan yang menjadi asas kepada penulisan beliau.",
    "profile.description2":
      "Profil ini menghimpunkan pengenalan penulis, sinopsis rasmi empat naskhah Siri Cahaya, suara pembaca, jejak karya di perpustakaan serta inisiatif Wakaf Sudut Cahaya.",
    "profile.description3":
      "Sebuah dokumen pengenalan rasmi untuk pembaca, perpustakaan, institusi, media dan rakan kolaborasi.",
    "profile.read": "Baca Profil Penulis <span>↗</span>",
    "profile.download": "Muat Turun PDF <span>↓</span>",
    "profile.coverAlt": "Kulit depan Profil Penulis Emy Dahlia Burhanuddin",
    "biography.eyebrow": "Tentang penulis",
    "biography.title": "Menulis daripada hidup, untuk menyentuh hati.",
    "biography.body1":
      "Emy Dahlia Burhanuddin ialah seorang penulis yang menjadikan pengalaman hidup, renungan dan perjalanan iman sebagai sumber ilham.",
    "biography.body2":
      "Melalui penulisannya, beliau berkongsi kisah tentang ujian, harapan dan kekuatan untuk mengajak pembaca melihat cahaya di sebalik setiap takdir.",
    "biography.body3":
      "Karya-karya beliau lahir daripada keinginan untuk menyampaikan manfaat, meninggalkan renungan dan menemani sesiapa sahaja yang sedang mencari makna dalam perjalanan hidup.",
    "biography.imageAlt": "Emy Dahlia Burhanuddin",
    "reader.title": "Profil Penulis Rasmi",
    "reader.open": "Buka skrin penuh ↗",
    "reader.close": "Tutup",
    "reader.fallback":
      'Pelayar anda tidak dapat memaparkan PDF ini. <a href="/assets/documents/profilPenulis.pdf" target="_blank" rel="noopener">Buka PDF</a>.',
    "services.eyebrow": "Ruang berkarya",
    "services.title": "Bina cerita yang <em>bermakna.</em>",
    "services.intro":
      "Setiap cerita bermula dengan satu idea. Pilih sokongan yang sesuai untuk membawa idea anda menjadi naskhah.",
    "guidance.label": "Bimbingan Penulis",
    "guidance.title": "Temui suara dan arah tulisan anda.",
    "guidance.body":
      "Sesi bimbingan untuk menyusun idea, membina struktur, menguatkan watak dan menjadikan proses menulis lebih jelas serta terarah.",
    "guidance.item1": "Idea dan konsep cerita",
    "guidance.item2": "Struktur dan aliran bab",
    "guidance.item3": "Semakan manuskrip",
    "guidance.cta": "Tanya tentang bimbingan <span>→</span>",
    "ghost.label": "Ghost Writer",
    "ghost.title": "Biarkan cerita anda ditulis dengan jiwa.",
    "ghost.body":
      "Perkhidmatan penulisan dari idea awal hingga manuskrip lengkap, dengan pendekatan yang menjaga suara, visi dan kerahsiaan anda.",
    "ghost.item1": "Penulisan buku dan memoir",
    "ghost.item2": "Artikel dan kandungan jenama",
    "ghost.item3": "Kerahsiaan dan kolaborasi",
    "ghost.cta": "Bincang projek anda <span>→</span>",
  },
  en: {
    "nav.home": "Home",
    "nav.story": "My Story",
    "nav.profile": "Author Profile",
    "nav.books": "Books",
    "nav.wakaf": "Trails of Light",
    "nav.sofri": "Capt. Sofri",
    "nav.contact": "Contact",
    "nav.about": "About",
    "nav.biography": "Biography",
    "nav.reviews": "Reader Reviews",
    "nav.libraries": "Libraries",
    "nav.journey": "The Journey",
    "nav.services": "Services",
    "nav.bimbingan": "Writing Guidance",
    "nav.ghostwrite": "World of Writing",
    "nav.enquire": "Enquire Now",
    "nav.aria": "Main navigation",
    "values.aria": "Our values",
    "journey.eyebrow": "The journey",
    "journey.title": "Every journey<br>leaves a light <em>behind.</em>",
    "journey.body":
      "Not every chapter is easy to write. Some are written through patience, some through tears, and some through the courage to begin again. Yet every step can bring us closer to the One who knows the whole story.",
    "books.pageTitle": "Siri Cahaya | Emy Dahlia Empire",
    "books.eyebrow": "The bookshelf",
    "books.title": "Every book carries <em>a light.</em>",
    "books.intro": "Words and reflections for the chapters that shape us.",
    "books.category": "Siri Cahaya",
    "books.reflections": "Reflections",
    "books.enquire": "Enquire about this book <span>↗</span>",
    "books.book1Alt": "Cover of Ya Allah Pilihlah Mereka",
    "books.book2Alt": "Cover of Cahaya Sebatang Tongkat",
    "books.book3Alt": "Cover of Perban Cahaya",
    "books.book4Alt": "Cover of Mulut, Telinga dan Hati",
    "wakaf.eyebrow": "A gift that keeps giving",
    "wakaf.title": "Share the light.<br><em>Pass it forward.</em>",
    "wakaf.body":
      "Wakaf Cahaya is an invitation to share beneficial reading and meaningful reminders with others. A book can travel further than we imagine, reaching a heart at just the right moment.",
    "wakaf.cta": "Ask about Wakaf Cahaya <span>→</span>",
    "contact.eyebrow": "A new chapter begins here",
    "contact.title": "Let’s begin<br><em>a conversation.</em>",
    "contact.body":
      "For book enquiries, collaboration, media and Wakaf Cahaya, send us a message. We would love to hear from you.",
    "contact.connect": "Connect with us",
    "contact.social": "Follow us",
    "form.name": "Your name",
    "form.namePlaceholder": "Name",
    "form.interest": "I’m interested in",
    "form.select": "Please select",
    "form.book": "Book enquiry",
    "form.guidance": "Writing Guidance",
    "form.ghost": "Ghost Writer",
    "form.editing": "Editing &amp; Proofreading",
    "form.wakaf": "Wakaf Cahaya",
    "form.collaboration": "Collaboration",
    "form.media": "Media &amp; podcast",
    "form.general": "General enquiry",
    "form.message": "Your message",
    "form.messagePlaceholder": "Tell us a little more...",
    "form.submit": "Send a message <span>↗</span>",
    "form.note": "You’ll review your message in WhatsApp before sending.",
    "form.fallback": "WhatsApp didn’t open?",
    "form.openMessage": "Open your message here.",
    "footer.message": "May every story lead us closer to His light.",
    "footer.social": "Follow us",
    "footer.top": "Back to top ↑",
    "footer.home": "Back to home",
    "footer.copyright":
      '© <span id="currentYear">2026</span> Emy Dahlia Empire. All rights reserved.',
    "footer.values": "Faith · Hope · Reflection",
    "whatsapp.label": "Chat with Emy Dahlia Empire on WhatsApp",
    "hero.eyebrow": "A journey of faith, hope &amp; reflection",
    "hero.script": "This is not just a story.",
    "hero.title": "This is a journey<br>written by <em>Allah.</em>",
    "hero.intro":
      "From trials came strength.<br>From tears came light.<br>From faith came perseverance.<br>And from His mercy, <strong>Siri Cahaya was born.</strong>",
    "hero.discover": "Discover the journey <span>→</span>",
    "hero.books": "Explore the books",
    "hero.caption":
      "✧ &nbsp; A story of becoming, believing and beginning again.",
    "values.faith.title": "Faith",
    "values.faith.body": "Rooted in faith<br>that never fades.",
    "values.hope.title": "Hope",
    "values.hope.body": "Sharing hope<br>through every story.",
    "values.reflection.title": "Reflection",
    "values.reflection.body":
      "Encouraging reflection<br>for a better tomorrow.",
    "values.everyone.title": "For everyone",
    "values.everyone.body": "For anyone seeking light<br>in their journey.",
    "quote.main":
      "“Light does not come from us. It comes from Allah.<br><em>Choose His Light.</em>”",
    "about.eyebrow": "My Story",
    "about.title":
      "From lived experiences came the words. From the journey came Siri Cahaya.",
    "about.body1":
      "I write not merely to tell my own story, but to seek meaning in every journey Allah has allowed me to experience.",
    "about.body2":
      "Some experiences seem ordinary as they unfold. Yet when revisited through reflection, they reveal layers of meaning I had never noticed before.",
    "about.body3":
      "From prayers, family trials, encounters, loss, spiritual searching and gratitude, Siri Cahaya was born. What began as a personal story gradually became a journey that others might recognize within their own lives.",
    "about.body4":
      "For every destiny carries a story, and every story offers an opportunity for reflection and understanding.",
    "about.closing": "Four books, four journeys, one entrusted purpose.",
    "about.read": "Read My Story <span>→</span>",
    "about.profile": "View Author Profile",
    "about.imageNote": "From lived experience came the words",
    "about.imageAlt": "Emy Dahlia writing at a desk",
    "profile.eyebrow": "03 — Author profile",
    "profile.title": "Official Author Profile",
    "profile.subtitle": "Four books, four journeys, one entrusted purpose.",
    "profile.description1":
      "Discover Emy Dahlia Burhanuddin through her writing journey, the works of Siri Cahaya, and the life experiences that have shaped her literary voice.",
    "profile.description2":
      "This profile brings together the author's introduction, official synopses of the four Siri Cahaya titles, readers' reflections, library presence and the Wakaf Sudut Cahaya initiative.",
    "profile.description3":
      "An official introduction prepared for readers, libraries, institutions, media and potential collaborators.",
    "profile.read": "Read Author Profile <span>↗</span>",
    "profile.download": "Download PDF <span>↓</span>",
    "profile.coverAlt":
      "Cover of the Official Author Profile for Emy Dahlia Burhanuddin",
    "biography.eyebrow": "About the author",
    "biography.title": "Writing from life, to touch hearts.",
    "biography.body1":
      "Emy Dahlia Burhanuddin is an author who draws inspiration from lived experience, reflection and her journey of faith.",
    "biography.body2":
      "Through her writing, she shares stories of trials, hope and strength, inviting readers to look for the light within every destiny.",
    "biography.body3":
      "Her work is shaped by a desire to share benefit, leave readers with reflection and accompany anyone seeking meaning in their own journey.",
    "biography.imageAlt": "Emy Dahlia Burhanuddin",
    "reader.title": "Official Author Profile",
    "reader.open": "Open full screen ↗",
    "reader.close": "Close",
    "reader.fallback":
      'Your browser cannot display this PDF. <a href="/assets/documents/profilPenulis.pdf" target="_blank" rel="noopener">Open the PDF</a>.',
    "services.eyebrow": "A space to create",
    "services.title": "Build a story that <em>matters.</em>",
    "services.intro":
      "Every story begins with an idea. Choose the support that will help bring your idea to life.",
    "guidance.label": "Writing Guidance",
    "guidance.title": "Find your voice and direction.",
    "guidance.body":
      "Guidance sessions to shape your ideas, build structure, strengthen characters and make the writing process clearer and more purposeful.",
    "guidance.item1": "Story ideas and concepts",
    "guidance.item2": "Chapter structure and flow",
    "guidance.item3": "Manuscript review",
    "guidance.cta": "Ask about guidance <span>→</span>",
    "ghost.label": "Ghost Writer",
    "ghost.title": "Let your story be written with soul.",
    "ghost.body":
      "Writing support from first idea to complete manuscript, shaped around your voice, vision and confidentiality.",
    "ghost.item1": "Books and memoirs",
    "ghost.item2": "Articles and brand content",
    "ghost.item3": "Confidential collaboration",
    "ghost.cta": "Discuss your project <span>→</span>",
  },
};

Object.assign(translations.ms, {
  "story.pageTitle": "Kisah Saya | Emy Dahlia Empire",
  "story.back": "Kembali",
  "story.profile": "Lihat Profil Penulis <span>↗</span>",
  "story.read": "Baca Kisah Saya <span>→</span>",
  "story.eyebrow": "Kisah Saya",
  "story.title":
    "Dari pengalaman lahirlah tulisan.<br>Dari perjalanan lahirlah Siri Cahaya.",
  "story.intro":
    "Saya menulis bukan sekadar untuk bercerita, tetapi untuk mencari makna di sebalik setiap perjalanan. Daripada pengalaman hidup, ujian keluarga, pencarian rohani dan detik-detik yang Allah izinkan berlaku, lahirlah karya-karya yang mengajak pembaca merenung, memahami dan kembali kepada cahaya-Nya.",
  "story.intro2":
    "Setiap naskhah ialah sebahagian daripada perjalanan itu — ditulis dengan rasa, doa dan harapan agar ia menemukan hati yang memerlukannya.",
  "story.books": "Lihat Siri Cahaya <span>→</span>",
});
Object.assign(translations.en, {
  "story.pageTitle": "My Story | Emy Dahlia Empire",
  "story.back": "Back",
  "story.profile": "View Author Profile <span>↗</span>",
  "story.read": "Read My Story <span>→</span>",
  "story.eyebrow": "My Story",
  "story.title":
    "Writing grew from experience.<br>Siri Cahaya grew from the journey.",
  "story.intro":
    "I write not simply to tell a story, but to seek meaning in every journey. From life experiences, family trials, spiritual searching and moments Allah allowed to unfold, came works that invite readers to reflect, understand and return to His light.",
  "story.intro2":
    "Each book is part of that journey — written with feeling, prayer and hope that it will find the heart that needs it.",
  "story.books": "Explore Siri Cahaya <span>→</span>",
});

Object.assign(translations.ms, {
  "story.section1.eyebrow": "01 — Permulaan",
  "story.section1.title": "Saya Tidak Bermula Sebagai Seorang Penulis",
  "story.section1.body1": "Saya tidak pernah menyangka perjalanan hidup saya akan membawa saya ke dunia penulisan. Sebelum menjadi sebuah naskhah, banyak pengalaman hanya tersimpan sebagai kenangan, persoalan dan doa.",
  "story.section1.body2": "Apabila saya mula melihat kembali perjalanan tersebut, timbul keinginan untuk memahami apa yang telah saya lalui dan mendokumentasikannya. Saya menulis bukan kerana mempunyai semua jawapan, tetapi kerana berharap ada manfaat yang boleh dikongsi daripada pengalaman itu.",
  "story.section2.eyebrow": "02 — Latar belakang",
  "story.section2.title": "Sebelum Saya Menjadi Seorang Penulis",
  "story.section2.body1": "Saya anak kelahiran Pahang, isteri kepada seorang pesara pegawai Tentera Udara Diraja Malaysia (TUDM) dan ibu kepada enam orang anak.",
  "story.section2.body2": "Saya dan suami tidak mempunyai latar belakang pengajian agama secara khusus. Seperti kebanyakan anak-anak pada zaman kami, kami belajar mengaji melalui guru al-Quran di kawasan kejiranan, madrasah, surau dan masjid. Kemudiannya saya melanjutkan pengajian di peringkat diploma, manakala suami meneruskan minatnya dalam bidang penerbangan.",
  "story.section2.body3": "Apabila dikurniakan anak-anak, kami memilih sekolah agama yang menggabungkan pendidikan akademik dan agama. Kami juga bermula sebagai ibu bapa biasa, dengan ilmu dan kemampuan yang terbatas.",
  "story.section2.body4": "Daripada pilihan pendidikan awal inilah, perjalanan keluarga kami berkembang ke satu fasa yang tidak pernah kami bayangkan.",
  "story.section3.eyebrow": "03 — Keluarga",
  "story.section3.title": "Enam Anak, Pelbagai Jalan, Satu Aspirasi",
  "story.section3.sub1": "Daripada hasrat seorang anak kepada doa seorang ibu",
  "story.section3.sub1body1": "Perjalanan hafazan dalam keluarga kami bermula dengan hasrat Hidayah untuk mempelajari al-Quran sepenuh masa. Langkah itu kemudian diikuti oleh adik-adiknya sehingga anak keenam kami.",
  "story.section3.sub1body2": "Setelah mereka melangkah ke dalam pengembaraan jihad al-Quran, saya dipertemukan dengan seorang ustaz. Beliau mengingatkan bahawa anak lelaki mahupun perempuan mempunyai tugas yang sama, iaitu meneruskan kerja dakwah Rasulullah SAW.",
  "story.section3.sub1body3": "Sejak itu, saya mula berdoa agar Allah memilih keenam-enam anak kami menjadi pewaris dakwah dan akhlak Rasulullah SAW ke seluruh pelosok dunia. Saya juga berdoa agar mereka sentiasa berada dalam jagaan Allah. Saya percaya bahawa kita boleh merancang dan berusaha, namun perancangan Allah adalah yang terbaik.",
  "story.section3.sub2": "Bimbingan tanpa paksaan",
  "story.section3.sub2body1": "Kami tidak pernah memaksa mana-mana anak untuk menghafaz al-Quran. Kami memberi pandangan dan nasihat, kemudian menyokong pilihan yang ingin mereka teruskan. Setiap anak mempunyai potensi, kecenderungan dan perjalanan yang tersendiri.",
  "story.section3.sub3": "Izzaty | Teologi, bahasa dan khidmat kemanusiaan",
  "story.section3.sub3body1": "Anak sulung kami, Izzaty, menuntut ilmu dalam bidang Teologi di bumi Uthmaniyah, termasuk perbandingan agama dan hadis. Beliau berkemampuan dalam bahasa Arab, Turki, Inggeris dan Jepun serta mengabdikan diri dalam khidmat masyarakat melalui NGO Tumbuh. Perjalanan kemanusiaannya membawa beliau berkhidmat di Malaysia dan ke luar negara, termasuk Syria dan Turki.",
  "story.section3.sub3body2": "Walaupun bukan seorang penghafaz al-Quran, beliau mempunyai ruang tersendiri untuk membawa ilmu dan nilai al-Quran melalui dakwah dan khidmat kepada ummah.",
  "story.section3.sub4": "Hidayah dan Maisarah | Perjalanan bersama al-Quran",
  "story.section3.sub4body1": "Suami kemudiannya memberikan pandangan kepada Maisarah agar mengikuti kakaknya kerana usia mereka hanya berbeza dua tahun dan pengajian di tempat yang sama akan memudahkan urusan kami sebagai ibu bapa. Maisarah menerima pandangan tersebut dan meneruskan perjalanan hafazannya. Kedua-duanya menyelesaikan hafazan 30 juzuk, menerima sanad dan kemudiannya menerima syahadah bersama Soleha.",
  "story.section3.sub5": "Ilham | Hafazan dan pendidikan akademik",
  "story.section3.sub5body1": "Ilham menyatakan sendiri hasratnya untuk menghafaz al-Quran dan menyelesaikan hafazan 30 juzuk pada usia 15 tahun. Pada usia 16 dan 17 tahun, beliau mengikuti pendidikan akademik di As-Sofa sebagai persediaan menduduki SPM. Selepas memperoleh keputusan SPM, beliau memilih Diploma Pengajian Perniagaan di Politeknik Shah Alam.",
  "story.section3.sub5body2": "Kami menyokong pilihannya. Pesanan kami tetap sama, walau apa pun bidang yang diceburinya, al-Quran tidak ditinggalkan.",
  "story.section3.sub6": "Soleha | Cita-cita menjadi guru al-Quran",
  "story.section3.sub6body1": "Soleha juga memilih sendiri jalan hafazan dan sejak kecil bercita-cita menjadi guru al-Quran. Pada usia 16 tahun, beliau telah menyelesaikan hafazan, memperoleh sanad dan menerima syahadah secara serentak bersama kedua-dua kakaknya. Atas kehendaknya sendiri, beliau memilih laluan pendidikan secara fast track sebelum melanjutkan pengajian dalam program Diploma Tahfiz Al-Quran dan Al-Qiraat di Universiti Islam Selangor (UIS).",
  "story.section3.sub6body2": "Walau bagaimana sekalipun keadaan kehidupan dan kewangan kami, kami berusaha menyokong cita-citanya.",
  "story.section3.sub7": "Syadiyah | Hafazan, kemahiran dan teknologi",
  "story.section3.sub7body1": "Anak bongsu kami, Syadiyah, mula menghafaz al-Quran pada usia sembilan tahun. Sehingga usia 14 tahun, beliau beberapa kali bertukar madrasah dan perlu mengulang hafazan daripada juzuk pertama. Perjalanan itu menyaksikan beliau berulang kali menghafaz semula sehingga berjaya melengkapkan tujuh juzuk.",
  "story.section3.sub7body2": "Atas nasihat kami, kini beliau mengikuti program TVET Tahfiz dalam bidang Operasi Sistem Komputer di ADTEC JTM Kampus Selandar, Melaka, di samping meneruskan penghantaran hafazan melalui kerjasama dengan Darul Quran.",
  "story.section3.sub7body3": "Saya tidak mengejar gelaran hafizah untuknya. Dia masih mengaji dan menghafaz; meskipun langkahnya lebih perlahan, tidak mengapa. Saya berharap bidang teknologi dan kemahiran tinggi dapat menjadi ruang untuknya menyumbang kepada agama dan ummah.",
  "story.section3.sub7body4": "Saya tidak mengetahui seluruh perjalanan yang menanti anak-anak kami. Saya hanya berusaha membimbing, menyokong dan mendoakan mereka, sambil mempercayai aturan Allah.",
  "story.section3.quote": "“Enam anak, pelbagai jalan, satu aspirasi.”",
  "story.section3.sub8": "Apabila al-Quran menjadi amanah kehidupan",
  "story.section3.sub8body1": "Setelah memperoleh syahadah, Hidayah menjadi guru al-Quran secara dalam talian. Dengan izin Allah, beliau menerima murid dari Australia, London dan Malaysia. Melalui pengajaran, beliau turut berusaha mengekalkan dan memfasihkan bacaan al-Qurannya. Kini beliau berada di New Zealand, dan saya berharap ruang untuknya menyampaikan ilmu terus berkembang.",
  "story.section3.sub8body2": "Hidayah juga mengadakan kelas tasmik berbayar untuk sahabat-sahabatnya, termasuk Maisarah. Mereka memperuntukkan kira-kira 45 minit hingga satu jam bagi tasmik satu juzuk. Bayaran itu menghargai masa, komitmen dan keperluan seperti internet. Usaha ini membantu mereka memelihara hafazan secara berterusan.",
  "story.section3.sub8body3": "Hafazan turut dibawa ke dalam bacaan solat. Dalam majlis kekeluargaan, anak-anak diberikan amanah untuk mengetuai bacaan atau mengimamkan solat apabila bersesuaian. Soleha pula meneruskan pengajiannya untuk mengekalkan hafazan, mendalami qiraat dan mempersiapkan diri menjadi tenaga pengajar al-Quran yang berkaliber.",
  "story.section3.sub8body4": "Bagi saya, syahadah bukanlah pengakhiran perjalanan. Ia membawa amanah untuk menjaga apa yang telah dipelajari dan menyampaikan manfaatnya.",
  "story.section4.eyebrow": "04 — Sebuah doa",
  "story.section4.title": "Bermula dengan Sebuah Doa",
  "story.section4.body1": "Doa dan pengalaman membesarkan anak-anak akhirnya membawa saya kepada naskhah pertama, Ya Allah, Pilihlah Mereka. Pada usia 52 tahun, saya memulakan perjalanan sebagai penulis dengan harapan kisah tersebut dapat menjadi asbab kebaikan kepada keluarga lain.",
  "story.section4.body2": "Saya ingin mengabadikan rasa syukur, ikhtiar dan kebergantungan kepada Allah yang saya pelajari sepanjang perjalanan itu. Penulisan menjadi satu cara untuk berkongsi pengalaman, bukan suatu dakwaan bahawa saya mempunyai kaedah yang sempurna untuk mendidik anak-anak.",
  "story.section5.eyebrow": "05 — Pintu yang lain",
  "story.section5.title": "Apabila Sebuah Penulisan Membuka Pintu yang Lain",
  "story.section5.body1": "Perjalanan penulisan saya berkembang daripada karya pertama kepada Cahaya Sebatang Tongkat dan Perban Cahaya. Perubahan kehidupan dan pengalaman mendampingi suami ketika diuji turut membawa saya merenung kembali makna kehilangan, penerimaan dan pertolongan Allah. Setiap naskhah lahir daripada pengalaman dan renungan yang berbeza.",
  "story.section6.eyebrow": "06 — Mendengar",
  "story.section6.title": "Daripada Melihat kepada Mendengar",
  "story.section6.body1": "Melalui Mulut, Telinga dan Hati, saya kembali merenung peranan diam, mendengar dan menerima. Tidak semua pengalaman dapat difahami ketika ia sedang berlaku. Ada perkara yang hanya menemukan makna apabila hati diberikan ruang untuk merenungnya.",
  "story.section7.eyebrow": "07 — Amanah",
  "story.section7.title": "Menulis untuk Memberi Makna",
  "story.section7.body1": "Keempat-empat naskhah ini membentuk Tetralogi Siri Cahaya. Saya berharap catatan tentang doa, ujian, harapan dan perjalanan kembali kepada Allah dapat menemani pembaca dalam kehidupan mereka sendiri.",
  "story.section7.body2": "Saya tidak ingin pembaca sekadar melihat apa yang telah kami lalui. Saya berharap mereka turut menemukan kekuatan dan ruang untuk merenungi perjalanan mereka.",
  "story.section8.eyebrow": "08 — Legasi",
  "story.section8.title": "Legasi Cahaya Al-Quran",
  "story.section8.sub1": "Apabila perjalanan al-Quran merentas sempadan",
  "story.section8.sub1body1": "Maisarah dipertemukan dengan jodohnya, Hugh McLeod, seorang mualaf dan pendakwah berasal dari Kanada yang menetap di New Zealand. Melalui perkahwinan mereka, terbuka peluang buat saya dan suami menjadi penyelaras bagi inisiatif wakaf dengan sasaran penghantaran 20,000 naskhah al-Quran ke New Zealand sebagai usaha pertama ini.",
  "story.section8.sub1body2": "Saya kembali teringat akan doa untuk anak-anak kami dan ungkapan Ustazah Asni Mansor yang saya abadikan dalam prakata karya pertama: “Apa sahaja yang terkait dengan al-Quran, Allah muliakan.”",
  "story.section8.sub1body3": "Tiada daya dan upaya kami melainkan dengan izin dan pertolongan Allah.",
  "story.section8.sub2": "Sebuah harapan, sebuah doa",
  "story.section8.sub2body1": "Harapan saya bukan sahaja untuk anak-anak, cucu dan seluruh zuriat keturunan kami, tetapi untuk sesiapa sahaja yang Allah cetuskan di dalam hatinya keinginan untuk berada di jalan al-Quran. Semoga Allah membimbing setiap langkah mereka.",
  "story.section8.sub2body2": "Saya melihat terbitnya niat itu sebagai suatu anugerah Allah. Itulah harapan di sebalik Ya Allah, Pilihlah Mereka. Mungkin melalui pembacaan naskhah ini, Allah membuka jalan yang tidak pernah disangka oleh seseorang. Namun, buku itu hanyalah salah satu daripada berjuta-juta jalan yang boleh Allah bukakan untuk hamba-Nya.",
  "story.section8.sub2body3": "Semoga pengalaman yang saya kongsikan memberi harapan kepada setiap keluarga, walau apa pun latar belakang dan kemampuan mereka, untuk membina legasi al-Quran mereka sendiri.",
  "story.section8.sub2body4": "Ya Allah, pilihlah mereka.",
  "story.section2.imageAlt": "Keluarga Emy Dahlia"
});
Object.assign(translations.en, {
  "story.section1.eyebrow": "01 — Beginnings",
  "story.section1.title": "I Did Not Begin as a Writer",
  "story.section1.body1": "I never imagined that my life would lead me into writing. Before becoming a book, many experiences existed only as memories, questions and prayers.",
  "story.section1.body2": "As I began to look back on that journey, I wanted to understand and document what I had been through. I write not because I have all the answers, but in the hope that something useful can be shared from those experiences.",
  "story.section2.eyebrow": "02 — Background",
  "story.section2.title": "Before I Became a Writer",
  "story.section2.body1": "I was born in Pahang, am married to a retired Royal Malaysian Air Force officer and am a mother of six.",
  "story.section2.body2": "Neither my husband nor I had a formal background in religious studies. Like many children of our generation, we learned to recite the Quran from teachers in our neighbourhood, at madrasahs, suraus and mosques. I later pursued a diploma, while my husband followed his interest in aviation.",
  "story.section2.body3": "When we were blessed with children, we chose religious schools that combined academic and religious education. We, too, began as ordinary parents with limited knowledge and means.",
  "story.section2.body4": "From those early educational choices, our family journey developed into a phase we had never imagined.",
  "story.section3.eyebrow": "03 — Family",
  "story.section3.title": "Six Children, Different Paths, One Aspiration",
  "story.section3.sub1": "From a child's wish to a mother's prayer",
  "story.section3.sub1body1": "Our family's journey of Quran memorisation began with Hidayah's wish to study the Quran full-time. Her younger siblings followed, down to our sixth child.",
  "story.section3.sub1body2": "After they embarked on their journey of striving with the Quran, I met an ustaz. He reminded me that sons and daughters have the same duty: to continue the Prophet Muhammad's work of sharing the faith.",
  "story.section3.sub1body3": "From then on, I began praying that Allah would choose all six of our children to carry the Prophet Muhammad's message and character to every corner of the world. I also prayed that they would always remain in Allah's care. I believe we can plan and strive, but Allah's plan is best.",
  "story.section3.sub2": "Guidance without compulsion",
  "story.section3.sub2body1": "We never forced any of our children to memorise the Quran. We offered our views and advice, then supported the choices they wished to pursue. Each child has their own potential, interests and journey.",
  "story.section3.sub3": "Izzaty | Theology, languages and humanitarian service",
  "story.section3.sub3body1": "Our eldest, Izzaty, studied theology in the lands of the Ottoman heritage, including comparative religion and hadith. She is proficient in Arabic, Turkish, English and Japanese and serves communities through the NGO Tumbuh. Her humanitarian work has taken her across Malaysia and abroad, including Syria and Türkiye.",
  "story.section3.sub3body2": "Although she has not memorised the Quran, she has her own way of carrying its knowledge and values through sharing the faith and serving the community.",
  "story.section3.sub4": "Hidayah and Maisarah | A journey with the Quran",
  "story.section3.sub4body1": "My husband later suggested that Maisarah follow her sister, as they were only two years apart and studying in the same place would make things easier for us as parents. Maisarah accepted his suggestion and continued her memorisation journey. Both completed memorising all 30 juzuk, received sanad and later received their syahadah alongside Soleha.",
  "story.section3.sub5": "Ilham | Memorisation and academic education",
  "story.section3.sub5body1": "Ilham expressed a wish to memorise the Quran and completed all 30 juzuk at 15. At 16 and 17, Ilham studied academic subjects at As-Sofa in preparation for the SPM examination. After receiving the SPM results, Ilham chose a Diploma in Business Studies at Politeknik Shah Alam.",
  "story.section3.sub5body2": "We supported that choice. Our advice remains the same: whatever field our children enter, they should not leave the Quran behind.",
  "story.section3.sub6": "Soleha | Aspiring Quran teacher",
  "story.section3.sub6body1": "Soleha also chose the path of memorisation herself and has wanted to teach the Quran since childhood. At 16, she had completed her memorisation, obtained sanad and received her syahadah alongside her two older sisters. By her own choice, she took a fast-track education route before pursuing a Diploma in Tahfiz Al-Quran and Al-Qiraat at Universiti Islam Selangor (UIS).",
  "story.section3.sub6body2": "Whatever our circumstances in life and finances, we strive to support her ambition.",
  "story.section3.sub7": "Syadiyah | Memorisation, skills and technology",
  "story.section3.sub7body1": "Our youngest, Syadiyah, began memorising the Quran at nine. Until the age of 14, she changed madrasahs several times and had to restart from the first juzuk. She memorised the passages again and again, eventually completing seven juzuk.",
  "story.section3.sub7body2": "On our advice, she is now pursuing a TVET Tahfiz programme in Computer Systems Operations at ADTEC JTM Kampus Selandar, Melaka, while continuing to submit her memorisation through a collaboration with Darul Quran.",
  "story.section3.sub7body3": "I am not pursuing the title of hafizah for her. She is still reciting and memorising; even if her steps are slower, that is all right. I hope technology and advanced skills will give her a way to contribute to faith and community.",
  "story.section3.sub7body4": "I do not know the whole journey that awaits our children. I can only strive to guide, support and pray for them, while trusting in Allah's plan.",
  "story.section3.quote": "“Six children, different paths, one aspiration.”",
  "story.section3.sub8": "When the Quran becomes a lifelong trust",
  "story.section3.sub8body1": "After receiving her syahadah, Hidayah became an online Quran teacher. By Allah's permission, she has taught students from Australia, London and Malaysia. Through teaching, she also works to maintain and improve the fluency of her own recitation. She is now in New Zealand, and I hope her opportunities to share knowledge continue to grow.",
  "story.section3.sub8body2": "Hidayah also holds paid tasmik sessions for her friends, including Maisarah. They spend about 45 minutes to an hour reciting one juzuk for review. The fee recognises the time, commitment and necessities such as internet access. This helps them preserve their memorisation consistently.",
  "story.section3.sub8body3": "Their memorisation is also carried into prayer. At family gatherings, the children are entrusted with leading recitation or prayer when appropriate. Soleha continues her studies to maintain her memorisation, deepen her knowledge of qiraat and prepare to become a capable Quran teacher.",
  "story.section3.sub8body4": "For me, syahadah is not the end of the journey. It carries a responsibility to preserve what has been learned and share its benefits.",
  "story.section4.eyebrow": "04 — A prayer",
  "story.section4.title": "It Began with a Prayer",
  "story.section4.body1": "Prayer and the experience of raising our children eventually led me to my first book, Ya Allah, Pilihlah Mereka. At 52, I began my journey as a writer, hoping the story might become a means of bringing good to other families.",
  "story.section4.body2": "I wanted to preserve the gratitude, effort and reliance on Allah that I learned throughout that journey. Writing became a way to share experience, not a claim that I have a perfect method for raising children.",
  "story.section5.eyebrow": "05 — Another door",
  "story.section5.title": "When Writing Opened Another Door",
  "story.section5.body1": "My writing journey grew from that first book to Cahaya Sebatang Tongkat and Perban Cahaya. Changes in life and the experience of accompanying my husband through a time of trial led me to reflect again on loss, acceptance and Allah's help. Each book grew from different experiences and reflections.",
  "story.section6.eyebrow": "06 — Listening",
  "story.section6.title": "From Seeing to Listening",
  "story.section6.body1": "Through Mulut, Telinga dan Hati, I reflected again on the roles of silence, listening and acceptance. Not every experience can be understood as it happens. Some things find meaning only when the heart is given space to reflect.",
  "story.section7.eyebrow": "07 — A trust",
  "story.section7.title": "Writing to Find Meaning",
  "story.section7.body1": "These four books form the Siri Cahaya tetralogy. I hope these accounts of prayer, trials, hope and the journey back to Allah can accompany readers in their own lives.",
  "story.section7.body2": "I do not want readers simply to see what we have been through. I hope they too find strength and space to reflect on their own journeys.",
  "story.section8.eyebrow": "08 — Legacy",
  "story.section8.title": "The Legacy of the Quran's Light",
  "story.section8.sub1": "When the Quran's journey crosses borders",
  "story.section8.sub1body1": "Maisarah met her husband, Hugh McLeod, a Canadian convert to Islam and preacher living in New Zealand. Through their marriage, my husband and I had the opportunity to coordinate a waqf initiative with an initial goal of sending 20,000 copies of the Quran to New Zealand.",
  "story.section8.sub1body2": "I am reminded of my prayer for our children and the words of Ustazah Asni Mansor, which I included in the preface to my first book: “Whatever is connected to the Quran, Allah honours.”",
  "story.section8.sub1body3": "We have no strength or power except through Allah's permission and help.",
  "story.section8.sub2": "A hope, a prayer",
  "story.section8.sub2body1": "My hope extends beyond our children, grandchildren and descendants to anyone in whose heart Allah awakens a desire to follow the path of the Quran. May Allah guide their every step.",
  "story.section8.sub2body2": "I see the awakening of that intention as a gift from Allah. That is the hope behind Ya Allah, Pilihlah Mereka. Perhaps, through reading this book, Allah may open an unexpected path for someone. Yet the book is only one of millions of paths Allah can open for His servants.",
  "story.section8.sub2body3": "May the experiences I have shared give every family hope, whatever their background or means, to build their own Quranic legacy.",
  "story.section8.sub2body4": "O Allah, choose them.",
  "story.section2.imageAlt": "Emy Dahlia's family"
});

const profileTranslations = {
  ms: {
    "biography.eyebrow": "Tentang penulis",
    "biography.title": "Emy Dahlia Burhanuddin",
    "biography.body1":
      "Emy Dahlia Burhanuddin ialah seorang penulis Malaysia yang menghasilkan karya berbentuk renungan kehidupan, penyiasatan rohani dan penulisan kontemplatif, berasaskan pengalaman sebenar, perjalanan keluarga serta pemerhatian terhadap manusia, diri dan makna yang tersembunyi di sebalik peristiwa kehidupan.",
    "biography.body2":
      "Penulisannya sering bermula daripada sesuatu yang kelihatan biasa: sebuah peristiwa, pertemuan, kehilangan, ujian, kata-kata yang didengar atau rasa yang tertinggal di dalam hati. Namun apabila pengalaman itu direnungi kembali, sesuatu yang pada awalnya kelihatan biasa sering membuka lapisan makna yang sama sekali berbeza.",
    "biography.body3":
      "Selain berkarya, beliau mengusahakan Emy Dahlia Empire (EDE) serta terlibat dalam usaha penerbitan, bimbingan penulisan dan inisiatif Wakaf Sudut Cahaya, yang membawa buku-buku Siri Cahaya ke ruang bacaan untuk dimanfaatkan oleh masyarakat.",
    "biography.imageAlt": "Emy Dahlia Burhanuddin",
    "reviews.eyebrow": "Empat naskhah, empat suara",
    "reviews.title": "Suara <em>pembaca.</em>",
    "reviews.intro": "Review terpilih daripada pembaca Siri Cahaya.",
    "reviews.yapm.quote":
      "“Menangis baca YAPM. Sungguh akak rasa iri sebab Amy ada anak-anak huffaz. Akak doakan cucu akak nanti ada yang menjadi huffaz.”",
    "reviews.yapm.author":
      "Dr Vidyamala binti Mohamad<span>Strategist FITRAH &amp; Transformasi Diri | Trainer Bertauliah HRD Corp | Penceramah Bebas</span>",
    "reviews.cst.quote":
      "“Saya mengulang baca Cahaya Sebatang Tongkat dengan sedikit kekuatan baharu. Saya menyelaminya hingga ke dasar makna. Ya Allah... hebatnya insan terpilih itu. Semoga yang terbaik sahaja daripada Allah SWT untuknya.”",
    "reviews.cst.author":
      "Cikgu Rahmin Mahasan<span>Ketua Penolong Pengarah Kanan SPP | Jabatan Pendidikan Negeri Pahang</span>",
    "reviews.perban.quote":
      "“Tanpa kita sedar, Allah membimbing kita supaya berada di jalan yang betul. Allah beri apa yang kita perlu, bukan apa yang kita mahu. Dan sebenarnya Along sedang berusaha untuk menjadi hamba yang lebih baik. Tulisan Memy sebenarnya banyak menyedarkan Along. Insya-Allah, slowly but surely.”",
    "reviews.perban.author":
      "Ruyana<span>Penolong Pengarah, Unit Sekolah Jenis Khas | Sektor Pengurusan Sekolah | Jabatan Pendidikan Negeri Pahang</span>",
    "reviews.mulut.quote":
      "“Emi tahu tak, bila Ksuzi baca tulisan Emi, ia terasa sangat dekat dengan kehidupan orang yang pernah melaluinya. Ksuzi pernah rasa kehilangan anak. Apa yang kita lalui sebenarnya memang perlu kita lalui.”",
    "reviews.mulut.author":
      "Suziharjuta Shaari<span>Berlatarbelakangkan Komunikasi Massa, pernah dalam dunia media dan kewartawanan bersama RTM dan Berita Harian sebelum beralih ke perniagaan, pemasaran dan jualan serta membangunkan Puteri Salon.</span>",
    "libraries.eyebrow": "Jejak Siri Cahaya",
    "libraries.title": "Di rak <em>perpustakaan.</em>",
    "libraries.intro":
      "Karya-karya Siri Cahaya kini telah berada di rak dan tersedia untuk pembaca di tiga perpustakaan ini.",
    "libraries.one": "Perpustakaan Awam Raja Tun Uda",
    "libraries.two": "Perpustakaan Awam Pahang",
    "libraries.three": "Perpustakaan Terengganu",
    "wakaf.record": "Rekod sehingga 25 Ogos 2026.",
    "wakaf.donors": "Pewakaf",
    "wakaf.locations": "Lokasi diisi",
    "wakaf.waiting": "Lokasi menanti",
    "wakaf.locationList":
      "Bukit Rimau · Seksyen 13 Shah Alam · Damansara Damai · Tropicana Aman · Bukit Jalil · Equine · Putrajaya · Putra Perdana · Bandar Enstek · Sendayan · Setia Alam · Sri Gombak · Wangsa Maju",
    "books.synopsis1":
      "Sebuah renungan tentang doa, usaha dan keberanian mempercayai aturan Allah.",
    "books.synopsis2":
      "Sebuah mimpi tentang tongkat bercahaya, 99 hari kemudian sebuah pertemuan, dan rangkaian peristiwa selama tiga tahun tiga bulan.",
    "books.synopsis3":
      "Menelusuri luka, taharah jiwa, penerimaan dan kesedaran bahawa manusia tidak pernah benar-benar berjalan sendirian.",
    "books.synopsis4":
      "Membaca semula peristiwa kehidupan dan menyedari bahawa tidak semua makna perlu ditemukan pada hari sesuatu itu berlaku.",
  },
  en: {
    "biography.eyebrow": "About the author",
    "biography.title": "Emy Dahlia Burhanuddin",
    "biography.body1":
      "Emy Dahlia Burhanuddin is a Malaysian author whose work takes the form of reflections on life, spiritual inquiry and contemplative writing, grounded in lived experience, family journeys and observations of people, the self and the meanings hidden within life events.",
    "biography.body2":
      "Her writing often begins with something that appears ordinary: an event, encounter, loss, trial, words once heard or a feeling left in the heart. Yet when that experience is reflected upon again, what first seemed ordinary often reveals an entirely different layer of meaning.",
    "biography.body3":
      "Alongside her writing, she leads Emy Dahlia Empire (EDE) and is involved in publishing, writing guidance and the Wakaf Sudut Cahaya initiative, which brings Siri Cahaya books to reading spaces for the community to benefit from.",
    "biography.imageAlt": "Emy Dahlia Burhanuddin",
    "reviews.eyebrow": "Four books, four voices",
    "reviews.title": "Reader <em>voices.</em>",
    "reviews.intro": "Selected reviews from Siri Cahaya readers.",
    "reviews.yapm.quote":
      "“I cried reading YAPM. I truly felt envious because Amy has children who are huffaz. I pray that one day my grandchildren will become huffaz too.”",
    "reviews.yapm.author":
      "Dr Vidyamala binti Mohamad<span>FITRAH &amp; Self-Transformation Strategist | HRD Corp Accredited Trainer | Independent Speaker</span>",
    "reviews.cst.quote":
      "“I reread Cahaya Sebatang Tongkat with renewed strength. I immersed myself in it to the depths of its meaning. Ya Allah... how remarkable that chosen person is. May only the best from Allah SWT be granted to her.”",
    "reviews.cst.author":
      "Cikgu Rahmin Mahasan<span>Senior Assistant Director, SPP | Pahang State Education Department</span>",
    "reviews.perban.quote":
      "“Without us realising it, Allah guides us to be on the right path. Allah gives us what we need, not what we want. And truly, Along is trying to become a better servant. Memy’s writing has made Along realise so much. Insya-Allah, slowly but surely.”",
    "reviews.perban.author":
      "Ruyana<span>Assistant Director, Special-Type Schools Unit | School Management Sector | Pahang State Education Department</span>",
    "reviews.mulut.quote":
      "“Emi, when Ksuzi reads your writing, it feels very close to the lives of people who have gone through it. Ksuzi has experienced the loss of a child. What we go through is indeed what we need to go through.”",
    "reviews.mulut.author":
      "Suziharjuta Shaari<span>Background in Mass Communication; formerly in media and journalism with RTM and Berita Harian before moving into business, marketing, sales and developing Puteri Salon.</span>",
    "libraries.eyebrow": "Siri Cahaya’s journey",
    "libraries.title": "On library <em>shelves.</em>",
    "libraries.intro":
      "Siri Cahaya works are now on shelves and available to readers in these three libraries.",
    "libraries.one": "Raja Tun Uda Public Library",
    "libraries.two": "Pahang Public Library",
    "libraries.three": "Terengganu Library",
    "wakaf.record": "Record as at 25 August 2026.",
    "wakaf.donors": "Donors",
    "wakaf.locations": "Filled locations",
    "wakaf.waiting": "Waiting locations",
    "wakaf.locationList":
      "Bukit Rimau · Section 13 Shah Alam · Damansara Damai · Tropicana Aman · Bukit Jalil · Equine · Putrajaya · Putra Perdana · Bandar Enstek · Sendayan · Setia Alam · Sri Gombak · Wangsa Maju",
    "books.synopsis1":
      "A reflection on prayer, effort and the courage to trust Allah’s order.",
    "books.synopsis2":
      "A dream of a luminous cane, an encounter 99 days later, and a sequence of events spanning three years and three months.",
    "books.synopsis3":
      "A journey through wounds, purification of the soul, acceptance and the realisation that people never truly walk alone.",
    "books.synopsis4":
      "A return to life’s events and the realisation that not every meaning needs to be found on the day something happens.",
  },
};

function setLanguage(language) {
  const locale = translations[language] ? language : "ms";
  document.documentElement.lang = locale;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value =
      translations[locale][element.dataset.i18n] ??
      profileTranslations[locale][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  document
    .querySelectorAll(
      "[data-i18n-placeholder], [data-i18n-aria-label], [data-i18n-alt]",
    )
    .forEach((element) => {
      const attribute = element.hasAttribute("data-i18n-placeholder")
        ? "placeholder"
        : element.hasAttribute("data-i18n-aria-label")
          ? "aria-label"
          : "alt";
      const datasetKey =
        attribute === "placeholder"
          ? "i18nPlaceholder"
          : attribute === "aria-label"
            ? "i18nAriaLabel"
            : "i18nAlt";
      const key = element.dataset[datasetKey];
      const value =
        translations[locale][key] ?? profileTranslations[locale][key];
      if (value) element.setAttribute(attribute, value);
    });
  document
    .querySelectorAll("[data-language]")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.language === locale),
      ),
    );
  if (menuToggle) {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute(
      "aria-label",
      locale === "ms"
        ? open
          ? "Tutup navigasi"
          : "Buka navigasi"
        : open
          ? "Close navigation"
          : "Open navigation",
    );
  }
  localStorage.setItem("emyDahliaLanguage", locale);
}

const whatsappFloat = document.getElementById("whatsappFloat");
if (whatsappFloat) whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}`;

const menuToggle = document.querySelector(".menu-toggle");
document
  .querySelectorAll("[data-language]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      setLanguage(button.dataset.language),
    ),
  );
setLanguage(localStorage.getItem("emyDahliaLanguage") || "ms");

const sectionNavigation = [...document.querySelectorAll(".nav a[href^='#']")];
const navigableSections = sectionNavigation
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
function setCurrentNavigation(section) {
  sectionNavigation.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${section.id}`;
    link.classList.toggle("is-current", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
sectionNavigation.forEach((link) =>
  link.addEventListener("click", () => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) setCurrentNavigation(section);
  }),
);
if (navigableSections.length) {
  const updateCurrentNavigation = () => {
    const headerOffset =
      document.querySelector(".site-header")?.offsetHeight || 0;
    let currentSection = navigableSections[0];
    navigableSections.forEach((section) => {
      if (section.getBoundingClientRect().top <= headerOffset + 24)
        currentSection = section;
    });
    setCurrentNavigation(currentSection);
  };
  const hashSection = window.location.hash
    ? document.querySelector(window.location.hash)
    : null;
  if (hashSection && navigableSections.includes(hashSection))
    setCurrentNavigation(hashSection);
  else updateCurrentNavigation();
  window.addEventListener("scroll", updateCurrentNavigation, { passive: true });
  window.addEventListener("hashchange", updateCurrentNavigation);
}

document.querySelectorAll("[data-book]").forEach((link) => {
  link.addEventListener("click", () => {
    const intent = document.getElementById("intent");
    const details = document.getElementById("details");
    if (intent) intent.value = "Book enquiry";
    if (details)
      details.value = `I would like to enquire about: ${link.dataset.book}.`;
  });
});
document.querySelectorAll("[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    const intent = document.getElementById("intent");
    const details = document.getElementById("details");
    if (intent) intent.value = link.dataset.interest;
    if (details)
      details.value = `I would like to know more about ${link.dataset.interest}.`;
  });
});

const form = document.getElementById("inquiryForm");
const fallback = document.getElementById("whatsappFallback");
const manualLink = document.getElementById("manualLink");
const requestedProject = new URLSearchParams(window.location.search).get("project");
const requestedOption = form
  ? [...form.querySelectorAll("#intent option")].find(
      (option) => option.dataset.project === requestedProject,
    )
  : null;
if (requestedOption) requestedOption.selected = true;
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const intent = String(data.get("intent") || "General enquiry");
    const details = String(data.get("details") || "").trim();
    const message = [
      "Assalamualaikum Emy Dahlia Empire,",
      "",
      `My name is ${name}.`,
      `I'm interested in: ${intent}.`,
      "",
      details,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const popup = window.open(url, "_blank");
    if (popup) {
      popup.opener = null;
      if (fallback) fallback.hidden = true;
      form.reset();
    } else {
      if (fallback) fallback.hidden = false;
      if (manualLink) manualLink.href = url;
    }
  });
}
const year = document.getElementById("currentYear");
if (year) year.textContent = String(new Date().getFullYear());

const profileReader = document.getElementById("profileReader");
const openProfileReader = document.getElementById("openProfileReader");
if (profileReader && openProfileReader) {
  openProfileReader.addEventListener("click", () => profileReader.showModal());
  profileReader
    .querySelectorAll("[data-close-profile-reader]")
    .forEach((button) =>
      button.addEventListener("click", () => profileReader.close()),
    );
  profileReader.addEventListener("click", (event) => {
    if (event.target === profileReader) profileReader.close();
  });
}

Object.assign(translations.ms, {
  "books.catalogueTitle": "Karya Siri Cahaya",
  "books.details": "Lihat butiran buku <span>→</span>",
  "books.fullSynopsis": "Sinopsis",
  "books.full1":
    "Sebuah renungan tentang doa, usaha dan keberanian mempercayai aturan Allah — tentang zuriat, tawakal dan harapan yang terus dijaga.",
  "books.full2":
    "Sebuah mimpi tentang tongkat bercahaya, sebuah pertemuan 99 hari kemudian, dan rentetan peristiwa selama tiga tahun tiga bulan dalam pencarian petunjuk dan makna.",
  "books.full3":
    "Menelusuri luka, taharah jiwa, penerimaan dan kesedaran bahawa manusia tidak pernah benar-benar berjalan sendirian; sebuah perjalanan tentang penyembuhan dan penjagaan Allah.",
  "books.full4":
    "Membaca semula peristiwa kehidupan dan menyedari bahawa tidak semua makna perlu ditemukan pada hari sesuatu itu berlaku — sebuah ajakan untuk diam, mendengar dan sedar.",
  "books.specs": "",
  "profile.languageNote":
    "Profil PDF rasmi ini disediakan dalam Bahasa Melayu.",
});
Object.assign(translations.en, {
  "books.catalogueTitle": "Siri Cahaya Books",
  "books.details": "View book details <span>→</span>",
  "books.fullSynopsis": "Full synopsis",
  "books.full1":
    "A reflection on prayer, effort and the courage to trust Allah’s order — on children, surrender and hope that continues to be held.",
  "books.full2":
    "A dream of a luminous cane, an encounter 99 days later and a sequence of events across three years and three months in search of guidance and meaning.",
  "books.full3":
    "A journey through wounds, purification of the soul, acceptance and the realisation that people never truly walk alone; a journey of healing and Allah’s care.",
  "books.full4":
    "A return to life’s events and the realisation that not every meaning needs to be found on the day something happens — an invitation to be still, listen and become aware.",
  "books.specs":
    "ISBN and book specifications: contact Emy Dahlia Empire for verified information.",
  "profile.languageNote":
    "The official PDF profile is provided in Bahasa Melayu.",
});

// Keep the landing page focused on discovery; the full biography now lives on Kisah Saya.
if (
  document.body.classList.contains("home-page") ||
  document.querySelector("main > .hero")
) {
  const main = document.querySelector("main");
  const orderedSections = [
    ".hero",
    ".values-strip",
    ".quote-band",
    ".about-story",
    ".books-section",
    ".reader-reviews-section",
    ".libraries-section",
    ".wakaf-section",
    ".author-profile-section",
    ".contact-section",
  ];
  orderedSections.forEach((selector) => {
    const section = main?.querySelector(`:scope > ${selector}`);
    if (section) main.append(section);
  });
  main?.querySelector(".author-biography-section")?.setAttribute("hidden", "");
  main?.querySelector(".journey-section")?.setAttribute("hidden", "");
  main?.querySelector(".services-section")?.setAttribute("hidden", "");
}
