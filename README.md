# leaspacio

A gift finder that starts with a letter. It is a plain website with no build step: open `index.html` in a browser to see it.

| File | What it is |
| --- | --- |
| `index.html` | The page and most of its words |
| `style.css` | Colours, type and layout |
| `script.js` | Gifts, notes, letter guides, the pen and the settings |
| `handwriting.woff2` | The handwriting font |
| `newsreader.woff2` | The serif font (SIL Open Font License, see `newsreader-license.txt`) |
| `icon.svg` | The small picture in the browser tab |

## Settings

They are at the top of `script.js`:

- `AMAZON_TAGS`, `ETSY_PREFIX`, `GYG_PARTNER`: affiliate details. Empty means ordinary links that earn nothing.
- `SHOW`: change `true` to `false` to hide a part that is not ready.
- `SERVICE`: prices, charity, percentage and number of letters a week.

The page loads nothing from other companies. What a visitor writes stays in their own browser.
