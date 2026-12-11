# Brightdesk tutoring

One-page website for O Level and A Level tutoring. Everything is in `index.html`; there's no build step. Open it in a browser to preview.

## What to edit

- **Name and intro:** search for `Sam Ahmed` and the "Introduction" section.
- **Subjects and prices:** the `S` array near the top of the `<script>` block. Each entry has the level, subject, syllabus code, hourly price and topics.
- **Package prices:** the `P` array inside `render()`. They're worked out from the hourly rate.
- **Currency:** `const CUR='Rs'`.
- **Contact details:** the `#contact` section near the bottom.
- **Avatar:** the inline SVG inside `<div class="me">`. You can swap it for an `<img>` with your photo.

## Notes

- Bookings and "My lessons" are saved only in the visitor's browser. Nothing is sent to you yet.
- To put it online for free, enable GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
