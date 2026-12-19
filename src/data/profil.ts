// ✏️ Ubah isi file ini untuk mengganti teks di websitemu.
// Setiap teks punya dua versi: `id` (Indonesia) dan `en` (English).

export const profil = {
	nama: 'Aryoukr3',
	email: 'Aryo2879@gmail.com',
	github: 'https://github.com/aryoukrgit3',
	peran: { id: 'Pelajar & Pengembang Web', en: 'Student & Web Developer' },
	lokasi: { id: 'Indonesia', en: 'Indonesia' },
	tagline: {
		id: 'Membangun web yang sederhana, cepat, dan bermakna.',
		en: 'Building simple, fast, and meaningful web experiences.',
	},
	bio: {
		id: 'Saya suka belajar hal baru, membuat proyek kecil yang berguna, dan berbagi apa yang saya pelajari. Website ini adalah rumah digital saya.',
		en: 'I love learning new things, building small useful projects, and sharing what I learn. This website is my digital home.',
	},
};

export const tautan = [
	{ label: 'GitHub', url: 'https://github.com/aryoukrgit3' },
	// { label: 'Instagram', url: 'https://instagram.com/namamu' },
	// { label: 'LinkedIn', url: 'https://linkedin.com/in/namamu' },
];

export const nilai = [
	{
		judul: { id: 'Terus Belajar', en: 'Keep Learning' },
		teks: {
			id: 'Setiap hari adalah kesempatan untuk memahami sesuatu yang baru.',
			en: 'Every day is a chance to understand something new.',
		},
	},
	{
		judul: { id: 'Membangun Nyata', en: 'Build for Real' },
		teks: {
			id: 'Ide menjadi berarti ketika diwujudkan menjadi sesuatu yang bisa dipakai.',
			en: 'Ideas matter once they become something people can use.',
		},
	},
	{
		judul: { id: 'Berbagi Ilmu', en: 'Share Knowledge' },
		teks: {
			id: 'Apa yang saya pelajari, saya tulis agar bermanfaat untuk orang lain.',
			en: 'I write down what I learn so it can help others too.',
		},
	},
];

export const keahlian = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Astro', 'Git', 'GitHub'];

export const proyek = [
	{
		judul: { id: 'Website Pribadi', en: 'Personal Website' },
		deskripsi: {
			id: 'Situs ini sendiri: dua bahasa, responsif, dibuat dengan Astro dan di-host di GitHub Pages.',
			en: 'This very site: bilingual, responsive, built with Astro and hosted on GitHub Pages.',
		},
		tag: ['Astro', 'CSS', 'GitHub Pages'],
		url: 'https://github.com/aryoukrgit3/aryoukrgit3.github.io',
	},
	{
		judul: { id: 'Proyek Berikutnya', en: 'Next Project' },
		deskripsi: {
			id: 'Tulis proyekmu di sini: apa yang dibuat dan apa yang kamu pelajari.',
			en: 'Describe your project here: what you built and what you learned.',
		},
		tag: ['Ide'],
		url: '',
	},
	{
		judul: { id: 'Eksperimen', en: 'Experiments' },
		deskripsi: {
			id: 'Tempat untuk percobaan kecil, latihan, dan ide-ide yang sedang dikembangkan.',
			en: 'A place for small experiments, exercises, and ideas in progress.',
		},
		tag: ['Belajar'],
		url: '',
	},
];

// Dipakai di halaman Tentang / About
export const tentang = {
	pembuka: {
		id: 'Saya senang membangun hal-hal kecil di web dan belajar dari setiap prosesnya. Website ini menjadi tempat saya mencatat perjalanan belajar, menyimpan proyek, dan berbagi tulisan.',
		en: 'I enjoy building small things on the web and learning from every step of the process. This website is where I record my learning journey, keep my projects, and share my writing.',
	},
	minat: {
		id: ['Pengembangan web', 'Desain antarmuka', 'Open source', 'Menulis catatan belajar'],
		en: ['Web development', 'Interface design', 'Open source', 'Writing learning notes'],
	},
	// Urutkan dari yang terbaru. Ganti dengan perjalananmu sendiri.
	perjalanan: [
		{
			waktu: { id: 'Desember 2026', en: 'December 2026' },
			judul: { id: 'Meluncurkan website pribadi', en: 'Launched my personal website' },
			keterangan: {
				id: 'Membangun situs ini dengan Astro dan mempublikasikannya lewat GitHub Pages.',
				en: 'Built this site with Astro and published it on GitHub Pages.',
			},
		},
		{
			waktu: { id: '20XX', en: '20XX' },
			judul: { id: 'Mulai belajar pemrograman', en: 'Started learning to code' },
			keterangan: {
				id: 'Ceritakan kapan dan bagaimana kamu mulai belajar.',
				en: 'Tell the story of when and how you started.',
			},
		},
	],
	sedangDipelajari: {
		id: ['Astro lebih dalam', 'TypeScript', 'Desain responsif'],
		en: ['Astro in depth', 'TypeScript', 'Responsive design'],
	},
};
