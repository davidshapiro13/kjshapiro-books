# Website asset checklist

This is the running checklist for Home, About, Books, Classroom, Contact, and Kids. It is based on the PDFs in `Archive/`. Update each status as files arrive and are checked.

All 16 image assets have been supplied and verified as readable files. Six JPEG files supplied with PNG extensions were renamed to `.jpg`, and site references were updated without altering image contents. The six-page static website is implemented and uses the paths listed here. Missing images have labeled placeholders that automatically disappear when their files are added.

## How to provide files

- Put photos and illustrations in `assets/images/` and downloadable PDFs in `assets/downloads/`.
- Use the exact lowercase filenames below. Shared images need to be supplied only once.
- Provide the largest original version available, without resizing or cropping it to match the screenshot.
- The extensions below describe preferred formats. Do not rename a PNG to `.jpg` or vice versa: that does not convert it. If your original uses another format, keep that extension and tell me; I will update the checklist and website paths together.
- For videos, provide the existing YouTube URL in `assets/media-links.md`. No video download is needed.
- Use images and illustrations your mom has permission to republish, and include any required credits.

## Photos and illustrations

All filenames in this table belong in `assets/images/`.

| Status | Exact filename | What to provide | Page(s) |
| --- | --- | --- | --- |
| Ready | `kj-author-portrait.jpg` | Current author portrait: glasses, dark jacket, turquoise top | Home |
| Ready | `book-beach-again-cover.jpg` | Full front cover of *I Must Go Down to the Beach Again* | Home, Books |
| Ready | `book-stop-my-bike-cover.jpg` | Full front cover of *Because I Could Not Stop My Bike* | Home, Books |
| Ready | `children-pasta-illustration.jpg` | Color illustration of two children with a large bowl of pasta, below the NPR link | Home |
| Ready | `kj-age-eight.jpg` | Childhood portrait labeled “Age 8,” upper left | About |
| Ready | `kj-childhood-portrait.jpg` | Second childhood portrait, right side below the mittens poem | About |
| Ready | `kj-and-dede.jpg` | Black-and-white photo of KJ and high-school friend Dede | About |
| Ready | `rotten-lousy-flu-illustration.jpg` | Black-and-white illustration beneath the beach book cover | Books |
| Ready | `contact-judy-love-illustration.jpg` | Black-and-white illustration beside the contact form; credited to Judy Love | Contact |
| Ready | `kids-rubber-duck.jpg` | Yellow rubber duck photo, upper left | Kids |
| Ready | `kids-beach-pig.jpg` | Beach Pig seated with a book and beach items, top center | Kids |
| Ready | `kids-coloring-page-preview.jpg` | User-supplied preview; printable PDF is also included | Kids |
| Ready | `kids-puppet-and-child.jpg` | Photo of a child beside the pig puppet, below the coloring sheet | Kids |
| Ready | `classroom-lion-illustration.jpg` | Color illustration of a seated lion holding drinks, upper left | Classroom |
| Ready | `classroom-tiger-illustration.jpg` | Color illustration of a child beside a tiger, upper right | Classroom |
| Ready | `kj-book-event.jpg` | Small photo of KJ at a table with books, lower right | Kids |

Video thumbnails and Facebook widget graphics do not need separate image files if the live embeds are used. The GoDaddy WebsiteBuilder badge is not an asset needed for the new host.

## Downloads

All filenames in this table belong in `assets/downloads/`.

| Status | Exact filename | What to provide | Page |
| --- | --- | --- | --- |
| Ready | `coloring-page.pdf` | Verified `Archive/Coloring Page` is the matching printable sheet; copied unchanged into the downloads folder | Kids |

### Classroom downloads — ready

All four resources were copied unchanged from the supplied archive into `assets/downloads/` and linked from `resources.html`.

| Status | Filename | Archive source |
| --- | --- | --- |
| Ready | `beach-discussion-guide.pdf` | `Discussion and Activity Guide.pdf` |
| Ready | `beach-original-poems.pdf` | `The Original Poems.pdf` |
| Ready | `bike-original-poems.pdf` | `Because I Could Not Stop My Bike Source.pdf` |
| Ready | `happy-poetry-month.pdf` | `Happy Poetry Month.pdf` |

## Links and behavior still needed

Record URLs and answers in `assets/media-links.md`. To activate media, also copy the URLs into the matching fields in `assets/config.js`; the Markdown checklist is not read by the website.

| Status | Item | What is needed |
| --- | --- | --- |
| Configured | Home video | https://www.youtube.com/watch?v=WhQxh534I14 — embedded directly in both home addresses with a YouTube fallback link; browser playback verification pending |
| Configured | Kids video | https://www.youtube.com/watch?v=hDn_w1OdVyc — embedded directly in the Kids page with a YouTube fallback link; browser playback verification pending |
| Configured | Facebook | https://www.facebook.com/profile.php?id=100081941204810 — connected as the Home follow link |
| Captured; not tested | NPR interview | The Home PDF includes `http://www.npr.org/templates/story/story.php?storyId=103559357`; verify the destination before launch |
| Configured; delivery check pending | Contact form | Uses the existing coaching-site Formspree endpoint `https://formspree.io/f/mqejzbgw`. Recipient and domain restrictions are managed in that Formspree account; verify receipt before launch. |
| Needed before launch | Email updates | Confirm whether the checkbox should subscribe people to a mailing list, and which service/list should receive requests |
| Needed before launch | Contact details | Confirm the email and phone number shown in the Contact PDF are still intended for public display |

## Scope notes

- Classroom is implemented at `resources.html` and linked throughout the site.
- Heading font identified as Love Ya Like A Sister and installed locally with its OFL license. No font files needed from you.
- Responsive layouts are implemented; mobile appearance still needs browser review because the PDFs show desktop only.
- Keep this checklist synchronized with the actual website paths as implementation proceeds.

## Implementation status

- Six pages are published to GitHub Pages at https://davidshapiro13.github.io/kjshapiro-books/. GoDaddy hosting and domain DNS remain unchanged.
- Contact posts to the existing Formspree endpoint, including when JavaScript is unavailable. Live delivery confirmation and newsletter integration remain pending.
- Facebook is configured as a follow link on Home; the original live widget is not reproduced.
- Classroom navigation is active across all pages; its four PDF downloads are included.
- All image files are supplied. Both video URLs are configured. The Facebook URL is configured; browser visual and playback review remain pending.
