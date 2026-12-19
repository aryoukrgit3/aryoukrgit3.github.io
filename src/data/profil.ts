// ✏️ Ubah isi file ini untuk mengganti teks di websitemu.

export const profil = {
	nama: 'Aryoukr3',
	peran: 'Pelajar & Pengembang Web',
	bio: 'Halo! Ini halaman pribadiku. Aku suka belajar hal baru, membuat proyek kecil, dan berbagi apa yang aku pelajari.',
	lokasi: 'Indonesia',
};

export const tautan = [
	{ label: 'GitHub', url: 'https://github.com/aryoukrgit3' },
	// { label: 'Instagram', url: 'https://instagram.com/namamu' },
	// { label: 'LinkedIn', url: 'https://linkedin.com/in/namamu' },
];

export const keahlian = ['HTML', 'CSS', 'JavaScript', 'Astro', 'Git'];

export const proyek = [
	{
		judul: 'Website Pribadi',
		deskripsi: 'Situs ini sendiri, dibuat dengan Astro dan di-host di GitHub Pages.',
		url: 'https://github.com/aryoukrgit3/aryoukrgit3.github.io',
	},
	{
		judul: 'Proyek Berikutnya',
		deskripsi: 'Tulis proyekmu di sini: apa yang dibuat dan apa yang kamu pelajari.',
		url: '',
	},
];

// Dipakai di halaman /tentang
export const tentang = {
	pembuka:
		'Aku senang membangun hal-hal kecil di web dan belajar dari setiap prosesnya. Website ini jadi tempatku mencatat perjalanan belajar, menyimpan proyek, dan berbagi tulisan.',
	minat: ['Pengembangan web', 'Desain antarmuka', 'Open source', 'Menulis catatan belajar'],
	// Urutkan dari yang terbaru. Ganti dengan perjalananmu sendiri.
	perjalanan: [
		{
			waktu: 'Desember 2026',
			judul: 'Meluncurkan website pribadi',
			keterangan: 'Membangun situs ini dengan Astro dan mempublikasikannya lewat GitHub Pages.',
		},
		{
			waktu: '20XX',
			judul: 'Mulai belajar pemrograman',
			keterangan: 'Ceritakan kapan dan bagaimana kamu mulai belajar.',
		},
	],
	sedangDipelajari: ['Astro lebih dalam', 'TypeScript', 'Desain responsif'],
};
