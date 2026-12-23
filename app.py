"""Shows the leaspacio website inside Streamlit.

Keep this file next to index.html, style.css, script.js and the two .woff2 fonts.
To change the page, edit those files. This one can stay as it is.
"""
import base64
from pathlib import Path

import streamlit as st

HERE = Path(__file__).parent
FILES = ["index.html", "style.css", "script.js", "handwriting.woff2", "newsreader.woff2"]

st.set_page_config(page_title="leaspacio", page_icon="✒️", layout="wide")


def find_site():
    """The files may sit beside app.py or in the folder from the zip."""
    for folder in (HERE, HERE / "leaspacio-website"):
        if all((folder / name).exists() for name in FILES):
            return folder
    return None


def build_page(folder):
    """Put the styles, fonts and script into one page, because an embedded page cannot load files beside it."""
    html, css, js = ((folder / name).read_text(encoding="utf-8") for name in FILES[:3])
    for font in FILES[3:]:
        data = base64.b64encode((folder / font).read_bytes()).decode()
        css = css.replace(f"url({font})", f"url(data:font/woff2;base64,{data})")
    # Links such as #for-you must stay inside the embedded page.
    links = """<script>
document.addEventListener('click', event => {
  const link = event.target.closest && event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  const id = link.getAttribute('href');
  if (location.hash === id) document.querySelector(id)?.scrollIntoView();
  else location.hash = id;
});
</script>"""
    html = html.replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', "")
    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
    return html.replace('<script src="script.js"></script>', f"{links}<script>{js}</script>")


site = find_site()
if site is None:
    st.error("Some website files are missing. Upload these next to app.py: " + ", ".join(FILES))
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

page = build_page(site)
if hasattr(st, "iframe"):
    st.iframe(page, height=900)
else:  # older Streamlit versions
    import streamlit.components.v1 as components

    components.html(page, height=900, scrolling=True)
