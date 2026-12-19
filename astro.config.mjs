// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Alamat situs. Bawaan: GitHub Pages.
	// Untuk Firebase, build dengan SITE_URL=https://<project-id>.web.app
	site: process.env.SITE_URL ?? 'https://aryoukrgit3.github.io',
	// Alamat lama tetap berfungsi: dialihkan ke struktur baru
	// (English di /, Bahasa Indonesia di /id/).
	redirects: {
		'/en': '/',
		'/en/about': '/',
		'/en/blog': '/insights',
		'/en/blog/membangun-website-pribadi': '/insights',
		'/tentang': '/id/',
		'/blog': '/id/insights',
		'/blog/membangun-website-pribadi': '/id/insights',
	},
});
