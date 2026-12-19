---
judul: Building a Personal Website with Astro and GitHub Pages
deskripsi: A step-by-step note on making this site, from an empty folder to live on github.io.
tanggal: 2026-12-18
draft: true
tag: [astro, github, web]
---

I finally have a personal website! In this first post I'm writing down how this site was built, as a reminder for myself and hopefully something useful for others.

## Why Astro?

[Astro](https://astro.build) is a framework for building fast websites. By default it ships static HTML without unnecessary JavaScript, which makes it a great fit for personal sites, portfolios, and blogs.

## Why GitHub Pages?

GitHub Pages offers **free** hosting for static sites. If the repository is named `<username>.github.io`, the site is available right at that address.

## The steps

1. **Get the tools**: Node.js, Git, and the GitHub CLI (`gh`), then sign in with `gh auth login`.
2. **Create the Astro project**:

   ```bash
   npm create astro@latest
   ```

3. **Set the site address** in `astro.config.mjs`:

   ```js
   export default defineConfig({
     site: 'https://aryoukrgit3.github.io',
   });
   ```

4. **Add a GitHub Actions workflow** at `.github/workflows/deploy.yml` using `withastro/action`, so the site is built and published automatically on every push to `main`.
5. **Create the repository and push**:

   ```bash
   gh repo create aryoukrgit3.github.io --public --source . --push
   ```

6. In the repository settings, choose **Pages → Source: GitHub Actions**.

About a minute later, the site is live. 🎉

## Adding a new post

Create a new Markdown file in `src/content/blog/en/` (and `src/content/blog/id/` for the Indonesian version, using the same file name), fill in the front matter (title, description, date), then commit and push. The blog updates automatically.

## What's next

I want to keep adding projects and writing learning notes here. See you in the next post!
