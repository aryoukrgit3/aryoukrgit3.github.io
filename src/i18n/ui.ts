// Bahasa utama: English (/). Bahasa alternatif: Indonesia (/id/).
export type Lang = 'en' | 'id';

const en = {
	'nav.about': 'About',
	'nav.expertise': 'Expertise',
	'nav.projects': 'Projects',
	'nav.insights': 'Insights',
	'nav.speaking': 'Speaking',
	'nav.contact': 'Contact',
	'nav.menu': 'Open menu',
	'nav.switch': 'Ganti ke Bahasa Indonesia',

	'hero.ctaUtama': 'Connect on Telegram',
	'hero.ctaKedua': 'Explore Expertise',
	'hero.foto': 'Profile photo of Aryo Utomo',

	'manifesto.label': 'cypherpunk manifesto',
	'manifesto.terjemahan': '',

	'about.eyebrow': 'About Me',
	'about.judul': 'Money, technology, and business, connected.',

	'expertise.eyebrow': 'Expertise',
	'expertise.judul': 'Four focused areas',

	'projects.eyebrow': 'Projects & Portfolio',
	'projects.judul': 'Experience, proven through work',
	'projects.kunjungi': 'Visit →',

	'klien.eyebrow': 'Who I Work With',
	'klien.judul': 'Built for decision makers',

	'insights.eyebrow': 'Insights',
	'insights.judul': 'Thought leadership',
	'insights.sub': 'Articles, thoughts, research, and education on money, Bitcoin, and technology.',
	'insights.topik': 'Topics',
	'insights.kosong': 'Articles are coming soon.',
	'insights.semua': 'See all insights →',
	'insights.kembali': '← All insights',
	'insights.baca': 'Read →',

	'speaking.eyebrow': 'Speaking & Collaboration',
	'speaking.judul': "Let's work together",

	'kontak.eyebrow': 'Contact',
	'kontak.judul': "Let's Build Something Meaningful.",
	'kontak.teks':
		'Open to meaningful conversations, strategic partnerships, advisory opportunities, and knowledge exchange.',
	'kontak.telegram': 'Connect on Telegram',
	'kontak.lainnya': 'Or reach me via',
	'kontak.salin': 'Copy email',
	'kontak.tersalin': 'Copied!',
	'form.judul': 'Send a message',
	'form.nama': 'Name',
	'form.email': 'Email',
	'form.pesan': 'Message',
	'form.phNama': 'Your name',
	'form.phEmail': 'you@example.com',
	'form.phPesan': 'Tell me about your idea, question, or collaboration…',
	'form.kirim': 'Send message',
	'form.mengirim': 'Sending…',
	'form.sukses': 'Message received. Thank you, I will get back to you soon.',
	'form.gagal': 'Sorry, the message could not be sent. Please try again or reach me on Telegram.',
	'form.privasi': 'Your message is stored privately and only used to reply to you.',

	'footer.dibuat': 'Built with Astro',
};

const id: typeof en = {
	'nav.about': 'Tentang',
	'nav.expertise': 'Keahlian',
	'nav.projects': 'Proyek',
	'nav.insights': 'Insights',
	'nav.speaking': 'Pembicara',
	'nav.contact': 'Kontak',
	'nav.menu': 'Buka menu',
	'nav.switch': 'Switch to English',

	'hero.ctaUtama': 'Hubungi via Telegram',
	'hero.ctaKedua': 'Lihat Keahlian',
	'hero.foto': 'Foto profil Aryo Utomo',

	'manifesto.label': 'manifesto cypherpunk',
	'manifesto.terjemahan': 'Privasi diperlukan bagi masyarakat terbuka di era elektronik.',

	'about.eyebrow': 'Tentang Saya',
	'about.judul': 'Uang, teknologi, dan bisnis, saling terhubung.',

	'expertise.eyebrow': 'Keahlian',
	'expertise.judul': 'Empat bidang fokus',

	'projects.eyebrow': 'Proyek & Portofolio',
	'projects.judul': 'Pengalaman yang dibuktikan lewat karya',
	'projects.kunjungi': 'Kunjungi →',

	'klien.eyebrow': 'Dengan Siapa Saya Bekerja',
	'klien.judul': 'Untuk para pengambil keputusan',

	'insights.eyebrow': 'Insights',
	'insights.judul': 'Pemikiran & edukasi',
	'insights.sub': 'Artikel, pemikiran, riset, dan edukasi seputar uang, Bitcoin, dan teknologi.',
	'insights.topik': 'Topik',
	'insights.kosong': 'Artikel segera hadir.',
	'insights.semua': 'Lihat semua insights →',
	'insights.kembali': '← Semua insights',
	'insights.baca': 'Baca →',

	'speaking.eyebrow': 'Pembicara & Kolaborasi',
	'speaking.judul': 'Mari bekerja sama',

	'kontak.eyebrow': 'Kontak',
	'kontak.judul': 'Mari Membangun Sesuatu yang Bermakna.',
	'kontak.teks':
		'Terbuka untuk percakapan bermakna, kemitraan strategis, peluang advisori, dan pertukaran pengetahuan.',
	'kontak.telegram': 'Hubungi via Telegram',
	'kontak.lainnya': 'Atau hubungi melalui',
	'kontak.salin': 'Salin email',
	'kontak.tersalin': 'Tersalin!',
	'form.judul': 'Kirim pesan',
	'form.nama': 'Nama',
	'form.email': 'Email',
	'form.pesan': 'Pesan',
	'form.phNama': 'Nama kamu',
	'form.phEmail': 'kamu@contoh.com',
	'form.phPesan': 'Ceritakan ide, pertanyaan, atau rencana kolaborasimu…',
	'form.kirim': 'Kirim pesan',
	'form.mengirim': 'Mengirim…',
	'form.sukses': 'Pesan diterima. Terima kasih, saya akan segera membalas.',
	'form.gagal': 'Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi saya via Telegram.',
	'form.privasi': 'Pesanmu disimpan secara privat dan hanya dipakai untuk membalas.',

	'footer.dibuat': 'Dibuat dengan Astro',
};

const ui = { en, id };

export function t(lang: Lang) {
	return (kunci: keyof typeof en) => ui[lang][kunci];
}

export const lain = (lang: Lang): Lang => (lang === 'en' ? 'id' : 'en');

export const rute = {
	home: { en: '/', id: '/id/' },
	insights: { en: '/insights/', id: '/id/insights/' },
} as const;

export const ruteTulisan = (lang: Lang, slug: string) => `${rute.insights[lang]}${slug}/`;
