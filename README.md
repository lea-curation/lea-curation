# leaspacio

Letters written by hand, a calendar that does some good, and gift ideas, coming soon. By Lea.

The site is plain HTML, CSS and JavaScript. `app.py` shows the same page in Streamlit.

| File | What it does |
| --- | --- |
| `index.html` | The structure of the page and its words |
| `style.css` | Colours, type and layout. The main values are at the top |
| `script.js` | The tabs, the request forms and the gift search. Prices are at the top |
| `pen.js` | The pen visitors can write with |
| `journal.js` | The journal entries and the weekly questions. How to add one is at the top |
| `gifts.js` | The gift ideas, one per line |
| `drawings.js` | The line drawings |
| `calendar/` | The twelve months and the picture on the main page |
| `share.png` | The picture for sharing the link, for when the site has its own web address |
| `app.py` | Puts all of the above into one page for Streamlit |

## Things to change first

Open `script.js` and look for `SETTINGS`:

- `CAUSES`: the charities and their donation pages. Remove `example: true` when the choice is final.
- `NEWS_FORM`: the online form that takes the screenshot and then opens the download. Never put the download itself in this public folder.
- `GIFTS_OPEN`: `false` shows "Coming soon" on the Gift ideas tab. Change it to `true` to bring back the gift finder.
- `LETTER.pricePost`, `LETTER.priceDigital` and `LETTER.charity`.

Requests are a preview. Nothing is sent or saved.

The serif font is Newsreader, under the SIL Open Font License (`newsreader-license.txt`).
