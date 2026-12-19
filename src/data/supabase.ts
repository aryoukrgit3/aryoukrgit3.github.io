// Koneksi Supabase untuk formulir kontak (project: aryo-utomo-web).
// Kunci "publishable" ini memang aman ditaruh di website: aturan keamanan (RLS)
// di database hanya mengizinkan pengunjung MENGIRIM pesan ke tabel pesan_kontak,
// tidak bisa membaca, mengubah, atau menghapus.
// Pesan yang masuk bisa dibaca di dashboard Supabase → Table Editor → pesan_kontak.

export const supabase = {
	url: 'https://olfomjkcjecjnyahejdm.supabase.co',
	publishableKey: 'sb_publishable_sWC8zBYIU3lV3W4ZdfuRHw_fXvjha-N',
	tabel: 'pesan_kontak',
};
