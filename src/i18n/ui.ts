export type Lang = 'id' | 'en';

const id = {
	'nav.home': 'Beranda',
	'nav.about': 'Tentang',
	'nav.blog': 'Blog',
	'nav.contact': 'Kontak',
	'nav.menu': 'Buka menu',
	'nav.switch': 'Switch to English',

	'hero.halo': 'Halo, saya',
	'hero.ctaProyek': 'Lihat Proyek',
	'hero.ctaKontak': 'Hubungi Saya',
	'hero.gambar': 'Ilustrasi pria bersahaja yang tersenyum',

	'nilai.eyebrow': 'Prinsip',
	'nilai.judul': 'Sederhana, tapi sungguh-sungguh',

	'keahlian.eyebrow': 'Keahlian',
	'keahlian.judul': 'Alat yang saya gunakan',

	'proyek.eyebrow': 'Proyek',
	'proyek.judul': 'Hal yang sedang saya bangun',
	'proyek.lihat': 'Lihat proyek →',
	'proyek.segera': 'Segera hadir',

	'blog.eyebrow': 'Blog',
	'blog.judul': 'Tulisan terbaru',
	'blog.semua': 'Lihat semua tulisan →',
	'blog.kosong': 'Belum ada tulisan.',
	'blog.sub': 'Catatan belajar, cerita proyek, dan hal-hal yang menurut saya menarik.',
	'blog.kembali': '← Semua tulisan',
	'blog.baca': 'Baca →',

	'tentang.eyebrow': 'Tentang',
	'tentang.judul': 'Tentang Saya',
	'tentang.minat': 'Minat',
	'tentang.perjalanan': 'Perjalanan',
	'tentang.belajar': 'Sedang Dipelajari',
	'tentang.keahlian': 'Keahlian',

	'kontak.eyebrow': 'Hubungi Kami',
	'kontak.judul': 'Mari terhubung',
	'kontak.teks':
		'Punya pertanyaan, ide kolaborasi, atau sekadar ingin menyapa? Kirimkan email, saya akan membalas secepatnya.',
	'kontak.kirim': 'Kirim Email',
	'kontak.salin': 'Salin Alamat',
	'kontak.tersalin': 'Tersalin!',

	'footer.dibuat': 'Dibuat dengan Astro',
};

const en: typeof id = {
	'nav.home': 'Home',
	'nav.about': 'About',
	'nav.blog': 'Blog',
	'nav.contact': 'Contact Us',
	'nav.menu': 'Open menu',
	'nav.switch': 'Ganti ke Bahasa Indonesia',

	'hero.halo': "Hi, I'm",
	'hero.ctaProyek': 'View Projects',
	'hero.ctaKontak': 'Contact Me',
	'hero.gambar': 'Illustration of a humble, smiling man',

	'nilai.eyebrow': 'Principles',
	'nilai.judul': 'Simple, yet wholehearted',

	'keahlian.eyebrow': 'Skills',
	'keahlian.judul': 'Tools I work with',

	'proyek.eyebrow': 'Projects',
	'proyek.judul': "Things I've been building",
	'proyek.lihat': 'View project →',
	'proyek.segera': 'Coming soon',

	'blog.eyebrow': 'Blog',
	'blog.judul': 'Latest writing',
	'blog.semua': 'See all posts →',
	'blog.kosong': 'No posts yet.',
	'blog.sub': 'Learning notes, project stories, and things I find interesting.',
	'blog.kembali': '← All posts',
	'blog.baca': 'Read →',

	'tentang.eyebrow': 'About',
	'tentang.judul': 'About Me',
	'tentang.minat': 'Interests',
	'tentang.perjalanan': 'Journey',
	'tentang.belajar': 'Currently Learning',
	'tentang.keahlian': 'Skills',

	'kontak.eyebrow': 'Contact Us',
	'kontak.judul': "Let's connect",
	'kontak.teks':
		"Have a question, a collaboration idea, or just want to say hi? Send an email and I'll get back to you as soon as I can.",
	'kontak.kirim': 'Send Email',
	'kontak.salin': 'Copy Address',
	'kontak.tersalin': 'Copied!',

	'footer.dibuat': 'Built with Astro',
};

const ui = { id, en };

export function t(lang: Lang) {
	return (kunci: keyof typeof id) => ui[lang][kunci];
}

export const lain = (lang: Lang): Lang => (lang === 'id' ? 'en' : 'id');

export const rute = {
	home: { id: '/', en: '/en/' },
	about: { id: '/tentang/', en: '/en/about/' },
	blog: { id: '/blog/', en: '/en/blog/' },
} as const;

export const ruteTulisan = (lang: Lang, slug: string) =>
	lang === 'id' ? `/blog/${slug}/` : `/en/blog/${slug}/`;
