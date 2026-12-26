# Karen Jo Shapiro — children's books

A static, independently written recreation of the six supplied PDF page references. No GoDaddy website source code was reused. The pages work on GitHub Pages without a build step.

## Preview locally

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Use a local server rather than double-clicking HTML files so download availability checks work.

## Pages

- `index.html` and `home.html`: the home page (keep these two files synchronized when editing).
- `about.html`, `books.html`, `contact.html`, `kids.html`: the other four initial pages, retaining their existing addresses.
- `resources.html`: Classroom page with four downloadable teaching resources.
- `404.html`: missing-page fallback.
- `assets/site.css`: desktop reference layout and responsive layouts.
- `assets/site.js`: image fallbacks, video embeds, download availability, and contact behavior.
- `assets/config.js`: media URLs and optional form provider configuration.

## Add assets

Follow `ASSETS-NEEDED.md` for exact filenames and descriptions. Missing images display a labeled placeholder. Adding the correct file and refreshing replaces the placeholder automatically. All 16 images are now supplied. The coloring-page PDF is included from the archive.

Paste media URLs into `assets/media-links.md` for handoff, then copy them into the matching fields in `assets/config.js` to activate them. The Markdown file is a checklist, not a live configuration file. Video fields accept YouTube watch, short, or embed URLs. Both supplied videos are also embedded directly in the HTML, with YouTube fallback links, so they do not depend on JavaScript. Keep those HTML embeds synchronized if video IDs change. Facebook currently becomes a simple follow link when configured; recreating the original live widget is still pending.

## Contact behavior

The contact form posts directly to the existing coaching-site Formspree endpoint, `https://formspree.io/f/mqejzbgw`. The form works without JavaScript and uses the same recipient routing as that existing Formspree form. It includes the public fields `name`, `email`, `subject`, and `message`, plus a hidden `_gotcha` spam trap. After submission, Formspree handles confirmation or errors. No test message has been sent.

Before launch, verify the recipient and any domain restriction in the existing Formspree account, then confirm delivery of a real submission. To change the endpoint later, update both `contact.html` and `assets/config.js`. Never put secrets in client-side files.

The newsletter checkbox remains hidden while `newsletterEnabled` is false. Enable it only after the provider handles the optional `newsletter=yes` consent field and the intended mailing list. Confirm the published contact details before launch.

## GitHub Pages deployment

1. The repository is `davidshapiro13/kjshapiro-books`, with the preview at `https://davidshapiro13.github.io/kjshapiro-books/`. Commit and push site changes to `main`. `Archive/` is ignored to avoid publishing the reference collection.
2. GitHub Pages is enabled from the `main` branch, root folder. Future pushes to `main` publish automatically.
3. Review the GitHub Pages preview and resolve the remaining asset checklist.
4. When ready to switch the domain, change the base URL in `404.html` from `/kjshapiro-books/` to `/`. Verify domain ownership with GitHub, add `www.kjshapiro.com` as the custom domain, and configure the GoDaddy DNS records according to GitHub's current instructions. Preserve email records. No `CNAME` file is included yet because the domain has not been connected.
5. Enable HTTPS after the certificate is available. Test both the bare and `www` addresses, navigation, downloads, videos, and contact delivery before canceling old hosting.

Official setup guide: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Remaining review

- All images are supplied, both video URLs are configured, and the Facebook follow link is configured.
- The desktop layout follows the PDFs; mobile layouts are newly adapted because no mobile reference was supplied.
- Classroom is connected in navigation with both illustrations and all four downloads.
- The heading font is Love Ya Like A Sister, distributed locally with its OFL license in `assets/fonts/OFL.txt`.
- Biography, reviews, and contact information follow the supplied archive and need an editorial freshness check.
- Browser visual and interaction review is still required if the browser tool is unavailable during implementation.

## Validation performed

JavaScript syntax checks pass. All five pages, both home addresses, CSS, JavaScript, the font, the coloring preview, and the coloring PDF return HTTP 200 from the local server. Static checks verified local navigation, unique element IDs, form label associations, and that all initially missing images are documented. The browser tool was unavailable, so visual comparison and browser interaction checks remain pending.

Video embeds and the Formspree action were verified in the HTML, including the no-JavaScript path. Browser playback and actual email delivery are not yet verified.
