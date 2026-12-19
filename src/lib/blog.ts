import { getCollection } from 'astro:content';

/** Semua tulisan yang bukan draft, urut dari terbaru. */
export async function ambilTulisan() {
	const semua = await getCollection('blog', ({ data }) => !data.draft);
	return semua.sort((a, b) => b.data.tanggal.valueOf() - a.data.tanggal.valueOf());
}

export function formatTanggal(d: Date) {
	return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
