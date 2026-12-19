// ✏️ Ubah isi file ini untuk mengganti teks di websitemu.
// Setiap teks punya dua versi: `en` (English, bahasa utama) dan `id` (Indonesia).
// Sumber: dokumen "Struktur Personal Website — Aryo Utomo".

export const profil = {
	nama: 'Aryo Utomo',
	namaLengkap: 'Aryo Utomo, S.E.',
	email: 'Aryo2879@gmail.com',
	telegram: { handle: '@Aryoutomo_hodl', url: 'https://t.me/Aryoutomo_hodl' },
	linkedin: { handle: '/Aryo-Utomo-S-E', url: 'https://www.linkedin.com/in/Aryo-Utomo-S-E' },
	github: 'https://github.com/aryoukrgit3',
	// Foto profil: public/images/profil.jpg (persegi, sekitar 1:1).
	// Selama file itu belum ada, website menampilkan ilustrasi.
	foto: '/images/profil.jpg',
	gelar: {
		en: 'Bitcoin & Financial Technology Strategist',
		id: 'Strategis Bitcoin & Teknologi Keuangan',
	},
	bidang: ['Bitcoin', 'Finance', 'Technology', 'Business'],
	tagline: {
		en: 'Understanding Money. Building the Future.',
		id: 'Memahami Uang. Membangun Masa Depan.',
	},
	intro: {
		en: 'Financial systems are evolving. I explore the intersection of Bitcoin, financial technology, AI, and business innovation to help individuals and organizations understand and navigate this transformation.',
		id: 'Sistem keuangan terus berevolusi. Saya mendalami titik temu antara Bitcoin, teknologi keuangan, AI, dan inovasi bisnis untuk membantu individu dan organisasi memahami serta menavigasi transformasi ini.',
	},
};

// 02. About Me
export const tentang = {
	paragraf: {
		en: [
			"I'm Aryo Utomo, S.E., a Bitcoin, Finance & Technology Strategist. My work sits where money, technology, and business meet: from Bitcoin and monetary systems to financial technology, AI, and entrepreneurship.",
			'I focus on quality over quantity: meaningful connections, speaking invitations, advisory opportunities, strategic partnerships, and institutional clients.',
		],
		id: [
			'Saya Aryo Utomo, S.E., seorang Strategis Bitcoin, Keuangan & Teknologi. Pekerjaan saya berada di titik temu antara uang, teknologi, dan bisnis: dari Bitcoin dan sistem moneter hingga teknologi keuangan, AI, dan kewirausahaan.',
			'Saya mengutamakan kualitas, bukan kuantitas: koneksi yang bermakna, undangan sebagai pembicara, peluang advisori, kemitraan strategis, dan klien institusi.',
		],
	},
	peran: [
		{
			judul: { en: 'Idea & Thinker', id: 'Pemikir & Gagasan' },
			teks: {
				en: 'Understanding money, financial systems, and Bitcoin.',
				id: 'Memahami uang, sistem keuangan, dan Bitcoin.',
			},
		},
		{
			judul: { en: 'Strategist', id: 'Strategis' },
			teks: {
				en: 'Helping businesses understand Bitcoin treasury, financial technology, and AI.',
				id: 'Membantu bisnis memahami Bitcoin treasury, teknologi keuangan, dan AI.',
			},
		},
		{
			judul: { en: 'Builder', id: 'Pembangun' },
			teks: {
				en: 'Building products, communities, and technology ecosystems.',
				id: 'Membangun produk, komunitas, dan ekosistem teknologi.',
			},
		},
	],
};

// 03. Expertise
export const keahlian = [
	{
		judul: { en: 'Bitcoin & Monetary Systems', id: 'Bitcoin & Sistem Moneter' },
		teks: {
			en: 'Bitcoin fundamentals, protocol, consensus mechanism, monetary history, self-custody, and Bitcoin treasury.',
			id: 'Dasar-dasar Bitcoin, protokol, mekanisme konsensus, sejarah moneter, self-custody, dan Bitcoin treasury.',
		},
	},
	{
		judul: { en: 'Financial Technology & Treasury', id: 'Teknologi Keuangan & Treasury' },
		teks: {
			en: 'Financial systems, digital assets, treasury strategy, financial innovation, and business development.',
			id: 'Sistem keuangan, aset digital, strategi treasury, inovasi keuangan, dan pengembangan bisnis.',
		},
	},
	{
		judul: { en: 'AI & Digital Transformation', id: 'AI & Transformasi Digital' },
		teks: {
			en: 'AI strategy, business process automation, data analytics, and digital business development.',
			id: 'Strategi AI, otomasi proses bisnis, analitik data, dan pengembangan bisnis digital.',
		},
	},
	{
		judul: { en: 'Entrepreneurship & Business Growth', id: 'Kewirausahaan & Pertumbuhan Bisnis' },
		teks: {
			en: 'Startup development, strategic partnerships, growth marketing, and ecosystem building.',
			id: 'Pengembangan startup, kemitraan strategis, growth marketing, dan membangun ekosistem.',
		},
	},
];

// 04. Projects & Portfolio — isi `url` kalau proyek punya website.
export const proyek = [
	{
		nama: 'Bitcoin Treasury Indonesia',
		posisi: { en: 'Bitcoin treasury advisory', id: 'Advisori Bitcoin treasury' },
		tag: 'Bitcoin',
		url: '',
	},
	{
		nama: 'Bitcoin Horizon',
		posisi: { en: 'Bitcoin research & intelligence platform', id: 'Platform riset & intelijen Bitcoin' },
		tag: 'Research',
		url: '',
	},
	{
		nama: 'Zendz',
		posisi: { en: 'Web3 wallet & community economy', id: 'Dompet Web3 & ekonomi komunitas' },
		tag: 'Web3',
		url: '',
	},
	{
		nama: 'UsahaPilot.id',
		posisi: { en: 'AI-powered business assistant for MSMEs (UMKM)', id: 'Asisten bisnis berbasis AI untuk UMKM' },
		tag: 'AI',
		url: '',
	},
	{
		nama: 'PT Sobat Kreasi Indoraya',
		posisi: { en: 'Business development & consulting', id: 'Pengembangan bisnis & konsultasi' },
		tag: 'Consulting',
		url: '',
	},
	{
		nama: 'PT Lintas Batas Pembayaran',
		posisi: { en: 'On-ramp / off-ramp payment aggregator', id: 'Agregator pembayaran on-ramp / off-ramp' },
		tag: 'Payments',
		url: '',
	},
];

// Target market
export const klien = [
	{
		judul: { en: 'HNWI & Family Offices', id: 'HNWI & Family Office' },
		teks: { en: 'Bitcoin treasury, monetary strategy', id: 'Bitcoin treasury, strategi moneter' },
	},
	{
		judul: { en: 'Corporates & Business Owners', id: 'Korporasi & Pemilik Bisnis' },
		teks: { en: 'Treasury, financial innovation', id: 'Treasury, inovasi keuangan' },
	},
	{
		judul: { en: 'Banks & Financial Institutions', id: 'Bank & Lembaga Keuangan' },
		teks: { en: 'Bitcoin education, digital asset literacy', id: 'Edukasi Bitcoin, literasi aset digital' },
	},
	{
		judul: { en: 'Startups & Technology Companies', id: 'Startup & Perusahaan Teknologi' },
		teks: { en: 'AI, fintech, business development', id: 'AI, fintech, pengembangan bisnis' },
	},
	{
		judul: { en: 'MSMEs & Entrepreneurs', id: 'UMKM & Wirausaha' },
		teks: { en: 'AI automation, business efficiency', id: 'Otomasi AI, efisiensi bisnis' },
	},
	{
		judul: { en: 'Universities & Communities', id: 'Universitas & Komunitas' },
		teks: { en: 'Bitcoin education, seminars, workshops', id: 'Edukasi Bitcoin, seminar, workshop' },
	},
];

// 05. Insights — kategori artikel
export const kategoriInsights = [
	{ en: 'Bitcoin & Future of Money', id: 'Bitcoin & Masa Depan Uang' },
	{ en: 'Bitcoin Protocol & Network', id: 'Protokol & Jaringan Bitcoin' },
	{ en: 'Bitcoin Treasury & Corporate Adoption', id: 'Bitcoin Treasury & Adopsi Korporat' },
	{ en: 'Monetary System & Macroeconomics', id: 'Sistem Moneter & Makroekonomi' },
	{ en: 'AI & Business Transformation', id: 'AI & Transformasi Bisnis' },
	{ en: 'Entrepreneurship & Digital Economy', id: 'Kewirausahaan & Ekonomi Digital' },
];

// 06. Speaking & Collaboration
export const kolaborasi = [
	{
		judul: { en: 'Speaking & Seminars', id: 'Pembicara & Seminar' },
		teks: {
			en: 'Keynotes, seminars, and workshops on Bitcoin, the future of money, and digital asset literacy.',
			id: 'Keynote, seminar, dan workshop tentang Bitcoin, masa depan uang, dan literasi aset digital.',
		},
	},
	{
		judul: { en: 'Advisory', id: 'Advisori' },
		teks: {
			en: 'Strategic advisory on Bitcoin treasury, financial technology, and AI adoption.',
			id: 'Advisori strategis tentang Bitcoin treasury, teknologi keuangan, dan adopsi AI.',
		},
	},
	{
		judul: { en: 'Strategic Partnership', id: 'Kemitraan Strategis' },
		teks: {
			en: 'Collaboration on products, communities, and technology ecosystems.',
			id: 'Kolaborasi membangun produk, komunitas, dan ekosistem teknologi.',
		},
	},
];
