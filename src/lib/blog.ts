import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

/** Semua tulisan (bukan draft) untuk satu bahasa, urut dari terbaru. */
export async function ambilTulisan(lang: Lang) {
	const semua = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft);
	return semua.sort((a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf());
}

/** "id/judul-tulisan" → "judul-tulisan" */
export const slugDari = (id: string) => id.split('/').slice(1).join('/');

export function formatTanggal(d: Date, lang: Lang) {
	return d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
