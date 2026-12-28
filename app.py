"""Shows the leaspacio website inside Streamlit.

Keep this file next to the website files listed in FILES.
To change the site, edit those files. This one can stay as it is.
"""
import base64
import re
from pathlib import Path

import streamlit as st

HERE = Path(__file__).parent
SCRIPTS = ["gifts.js", "drawings.js", "journal.js", "pen.js", "script.js"]
FONTS = ["handwriting.woff2", "newsreader.woff2"]
FILES = ["index.html", "style.css", *SCRIPTS, *FONTS]
PICTURES = re.compile(r'src="(calendar/[^"]+\.(?:webp|jpg))"')

st.set_page_config(page_title="leaspacio", page_icon="✒️", layout="wide")


def as_data(path, kind):
    """Turn a file into text that can sit inside the page."""
    return f"data:{kind};base64,{base64.b64encode(path.read_bytes()).decode()}"


def find_picture(name):
    """Look in the calendar folder first, then beside app.py, in case the upload lost the folder."""
    in_folder = HERE / name
    return in_folder if in_folder.exists() else HERE / in_folder.name


def build_page():
    """Put everything into one page, because an embedded page cannot load the files beside it."""
    html = (HERE / "index.html").read_text(encoding="utf-8")
    css = (HERE / "style.css").read_text(encoding="utf-8")
    kinds = {".webp": "image/webp", ".jpg": "image/jpeg"}
    html = PICTURES.sub(lambda found: f'src="{as_data(find_picture(found[1]), kinds[Path(found[1]).suffix])}"', html)
    for font in FONTS:
        css = css.replace(f"url({font})", f"url({as_data(HERE / font, 'font/woff2')})")
    html = html.replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', "")
    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")

    # Links such as #gifts must stay inside the embedded page.
    links = """<script>
document.addEventListener('click', event => {
  const link = event.target.closest && event.target.closest('a[href^="#"]');
  if (link) { event.preventDefault(); location.hash = link.getAttribute('href'); }
});
</script>"""
    html = html.replace("</body>", links + "</body>")

    for name in SCRIPTS:
        code = (HERE / name).read_text(encoding="utf-8").replace("</script", "<\\/script")
        html = html.replace(f'<script src="{name}"></script>', f"<script>{code}</script>")
    return html


missing = [name for name in FILES if not (HERE / name).exists()]
if not missing:
    pictures = PICTURES.findall((HERE / "index.html").read_text(encoding="utf-8"))
    missing = [name for name in pictures if not find_picture(name).exists()]
if missing:
    st.error("Some website files are missing. Upload these next to app.py: " + ", ".join(missing))
    st.stop()

# Let the page fill the whole window, also on a phone.
st.markdown(
    """<style>
    header[data-testid="stHeader"], [data-testid="stToolbar"], footer {display: none;}
    iframe {position: fixed; inset: 0; width: 100vw !important; height: 100vh !important;
            height: 100dvh !important; border: 0; z-index: 10; background: #fdfcf9;}
    </style>""",
    unsafe_allow_html=True,
)

page = build_page()
if hasattr(st, "iframe"):
    st.iframe(page, height=900)
else:  # older Streamlit versions
    import streamlit.components.v1 as components

    components.html(page, height=900, scrolling=True)
