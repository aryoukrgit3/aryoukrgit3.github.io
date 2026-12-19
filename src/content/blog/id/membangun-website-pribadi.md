---
judul: Membangun Website Pribadi dengan Astro dan GitHub Pages
deskripsi: Catatan langkah demi langkah membuat situs ini, dari folder kosong sampai online di github.io.
tanggal: 2026-12-18
draft: true
tag: [astro, github, web]
---

Akhirnya aku punya website pribadi! Di tulisan pertama ini aku mencatat bagaimana situs ini dibuat, supaya bisa jadi pengingat untuk diriku sendiri dan mungkin berguna untuk orang lain.

## Kenapa Astro?

[Astro](https://astro.build) adalah framework untuk membuat website yang cepat. Secara bawaan Astro menghasilkan HTML statis tanpa JavaScript yang tidak perlu, jadi cocok sekali untuk situs pribadi, portofolio, dan blog.

## Kenapa GitHub Pages?

GitHub Pages memberi hosting **gratis** untuk situs statis. Kalau nama repo-nya `<username>.github.io`, situsnya langsung bisa diakses di alamat itu.

## Langkah-langkahnya

1. **Siapkan alat**: Node.js, Git, dan GitHub CLI (`gh`), lalu login dengan `gh auth login`.
2. **Buat proyek Astro**:

   ```bash
   npm create astro@latest
   ```

3. **Atur alamat situs** di `astro.config.mjs`:

   ```js
   export default defineConfig({
     site: 'https://aryoukrgit3.github.io',
   });
   ```

4. **Tambahkan workflow GitHub Actions** di `.github/workflows/deploy.yml` memakai `withastro/action`, supaya situs di-build dan dipublikasikan otomatis setiap kali push ke `main`.
5. **Buat repo dan push**:

   ```bash
   gh repo create aryoukrgit3.github.io --public --source . --push
   ```

6. Di pengaturan repo, pilih **Pages → Source: GitHub Actions**.

Sekitar satu menit kemudian, situsnya online. 🎉

## Cara menambah tulisan baru

Cukup buat file Markdown baru di folder `src/content/blog/id/` (dan `src/content/blog/en/` untuk versi Inggris, dengan nama file yang sama), isi bagian atasnya (judul, deskripsi, tanggal), lalu commit dan push. Halaman blog akan terbarui otomatis.

## Selanjutnya

Aku ingin terus menambah proyek dan menulis catatan belajar di sini. Sampai jumpa di tulisan berikutnya!
