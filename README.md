# Brightdesk tutoring

Website for one-to-one tutoring from O Level and A Level to Bachelors and Masters. It's plain HTML, CSS and JavaScript with no build step.

```
index.html      page content
css/style.css   all styles
js/app.js       levels, subjects, prices, booking and animations
favicon.svg     tab icon
404.html        page shown for broken links on GitHub Pages
```

## What to edit

| What | Where |
|---|---|
| Name and intro text | `index.html`: search for `Sam Ahmed` and the "Introduction" section |
| WhatsApp number for bookings | `js/app.js`: `const WA` near the top (digits only, with country code) |
| Levels offered in step 1 (O Level, A Level, Bachelors, Masters) | `js/app.js`: the `LV` object near the top |
| Subjects, codes, topics, price per session | `js/app.js`: the `S` array (`lv` says which level each subject belongs to) |
| Multi-subject discounts and combined-session length | `js/app.js`: `DISC`, `TOG_MAX` and `togLen` under the `S` array |
| Package prices | `js/app.js`: the `P` array inside `drawPacks()`, worked out from each level's `base` rate |
| Currency | `js/app.js`: `const CUR` |
| Intro and "How it works" text in the header panels | `index.html`: the hidden `#src` block (not shown on the page itself) |
| Avatar | `index.html`: the SVG inside `<div class="me">`. Swap it for an `<img>` with your photo |
| Colours and fonts | `css/style.css`: the variables in `:root` |
| Step 1, the 3D corridor | The question text is in `index.html` (`.qh`). In `js/app.js`, `TRAVEL` sets how far the camera walks, and `layout()` where each level card hangs (alternating left and right, each further down the corridor; separate positions for phones). The scroll length is `.fly{height:520vh}` in `css/style.css`. Visitors can't scroll past step 1 until they pick a level; the "All levels" button in step 2 takes them back |
| The subject gallery (step 2) | `js/app.js`: `const G` sets the hall size (`Ro`), where the first print hangs (`first`), the gap between prints (`step`) and how far the camera turns towards them (`look`). Scroll length per level is the `--gh` line in `drawHall()`. Visitors can switch to a plain grid with the Gallery/List toggle, and visitors who ask their device for reduced motion start on the list |
| Our portfolio, How we work, Free 30-min call | In the header nav (`#mnav` in `index.html`); below 1080px wide they fold into the Menu button. The two panels are built in `openPanel()` in `js/app.js` from the About section and the How it works cards in `index.html`, so editing those updates both. Add real results and reviews where the portfolio placeholder says so. The call scheduler is `drawCall()`; its times come from `times()` under "booking" |

## How booking works

A student scrolls down the corridor, picks their level from the cards that fly in, ticks one or more subjects, and sees the price per session update in the bar at the bottom of the screen. With two or more subjects they choose separate sessions (10% off for two, 15% for three or more) or one combined session (90 minutes for two subjects, plus 30 minutes for each extra one, up to four). They then pick a lesson type, day and time, and enter their name. The confirmation has a **Send on WhatsApp** button that opens a chat with you, with the details already written in. Bookings are also listed under "My lessons" in that student's browser. No payment is taken.

## Preview locally

Open `index.html` in a browser. Fonts load from Google Fonts, so you need to be online.

## Publish with GitHub Pages

Settings → Pages → Deploy from a branch → `main` / root. On a free plan the repository must be public. The site will be at `https://<username>.github.io/brightdesk-tutoring/`.
