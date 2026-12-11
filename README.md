# Brightdesk tutoring

Website for one-to-one O Level and A Level tutoring. It's plain HTML, CSS and JavaScript with no build step.

```
index.html      page content
css/style.css   all styles
js/app.js       subjects, prices, booking and animations
favicon.svg     tab icon
404.html        page shown for broken links on GitHub Pages
```

## What to edit

| What | Where |
|---|---|
| Name and intro text | `index.html`: search for `Sam Ahmed` and the "Introduction" section |
| WhatsApp number for bookings | `js/app.js`: `const WA` near the top (digits only, with country code) |
| Subjects, syllabus codes, topics, hourly prices | `js/app.js`: the `S` array |
| Package prices | `js/app.js`: the `P` array inside `render()`, worked out from the hourly rate |
| Currency | `js/app.js`: `const CUR` |
| Contact details shown on the page | `index.html`: the `#contact` section |
| Avatar | `index.html`: the SVG inside `<div class="me">`. Swap it for an `<img>` with your photo |
| Colours and fonts | `css/style.css`: the variables in `:root` |

## How booking works

A student picks a subject, lesson type, day and time, then enters their name. The confirmation has a **Send on WhatsApp** button that opens a chat with you, with the details already written in. Bookings are also listed under "My lessons" in that student's browser. No payment is taken.

## Preview locally

Open `index.html` in a browser. Fonts load from Google Fonts, so you need to be online.

## Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root. On a free plan the repository must be public. The site will be at `https://<username>.github.io/brightdesk-tutoring/`.
