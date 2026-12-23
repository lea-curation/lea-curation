import sqlite3
from datetime import datetime, timezone
from pathlib import Path

import streamlit as st

DB_PATH = Path(__file__).parent / "gifts.db"
SQL_PATH = Path(__file__).parent / "gifts.sql"

st.set_page_config(page_title="Lea Curation", page_icon="🎁", layout="centered")


# ---------- Database ----------
@st.cache_resource
def get_connection():
    """Open the database. Build it from gifts.sql the first time."""
    con = sqlite3.connect(DB_PATH, check_same_thread=False)
    has_gifts = con.execute(
        "SELECT 1 FROM sqlite_master WHERE type='table' AND name='gifts'"
    ).fetchone()
    if not has_gifts:
        con.executescript(SQL_PATH.read_text())
    con.execute(
        """CREATE TABLE IF NOT EXISTS likes (
               id INTEGER PRIMARY KEY,
               gift_id INTEGER REFERENCES gifts(id),
               recipient TEXT, occasion TEXT, budget REAL,
               liked_at TEXT)"""
    )
    con.commit()
    return con


def find_gifts(con, recipient, occasion, budget, vibes, limit=5):
    """Score every gift under budget and return the best matches."""
    rows = con.execute(
        """SELECT g.id, g.name, c.name AS category, g.price_eur,
                  g.best_for, g.occasion, g.vibe
           FROM gifts g
           JOIN categories c ON c.id = g.category_id
           WHERE g.price_eur <= ?""",
        (budget,),
    ).fetchall()

    results = []
    for gift_id, name, category, price, best_for, gift_occasion, vibe in rows:
        score, reasons = 0, []
        if best_for == recipient:
            score += 3
            reasons.append(f"picked for a {recipient}")
        elif best_for == "anyone":
            score += 1
        if gift_occasion == occasion:
            score += 2
            reasons.append(f"right for a {occasion.replace('_', ' ')}")
        elif gift_occasion == "any":
            score += 1
        if vibe in vibes:
            score += 2
            reasons.append(f"has a {vibe} feel")
        if score > 0:
            reason = ", ".join(reasons) if reasons else "a safe choice for most people"
            results.append(
                {"id": gift_id, "name": name, "category": category,
                 "price": price, "score": score, "reason": reason}
            )

    results.sort(key=lambda g: (-g["score"], g["price"]))
    return results[:limit]


def log_like(con, gift_id, recipient, occasion, budget):
    con.execute(
        "INSERT INTO likes (gift_id, recipient, occasion, budget, liked_at) VALUES (?,?,?,?,?)",
        (gift_id, recipient, occasion, budget, datetime.now(timezone.utc).isoformat()),
    )
    con.commit()


# ---------- Page ----------
con = get_connection()

st.markdown(
    """
    <style>
      .gift-card {border:1px solid #e6e2da; border-radius:14px; padding:16px 18px;
                  margin-bottom:6px; background:#fbfaf7;}
      .gift-name {font-size:1.1rem; font-weight:600; margin-bottom:2px;}
      .gift-meta {color:#6b6b6b; font-size:0.9rem;}
      .gift-reason {margin-top:6px;}
    </style>
    """,
    unsafe_allow_html=True,
)

st.title("Lea Curation")
st.write("Tell me who it's for. I'll pick a few gifts worth giving.")

with st.form("finder"):
    col1, col2 = st.columns(2)
    recipient = col1.selectbox("Who is it for?", ["friend", "partner", "parent", "colleague"])
    occasion = col2.selectbox(
        "What's the occasion?",
        ["birthday", "thank_you", "housewarming", "holiday"],
        format_func=lambda o: o.replace("_", " ").capitalize(),
    )
    budget = st.slider("Budget (€)", 10, 150, 50, step=5)
    vibes = st.multiselect(
        "What's their vibe?", ["cozy", "practical", "creative", "fun", "calm"],
        default=["creative"],
    )
    submitted = st.form_submit_button("Find gifts")

if submitted:
    st.session_state["search"] = (recipient, occasion, budget, vibes)

if "search" in st.session_state:
    recipient, occasion, budget, vibes = st.session_state["search"]
    gifts = find_gifts(con, recipient, occasion, budget, vibes)

    if not gifts:
        st.info("Nothing fits yet. Try a higher budget or another vibe.")
    else:
        st.subheader("My picks")
        for g in gifts:
            st.markdown(
                f"""<div class="gift-card">
                      <div class="gift-name">{g['name']}</div>
                      <div class="gift-meta">{g['category']} · €{g['price']:.0f}</div>
                      <div class="gift-reason">Why: {g['reason']}.</div>
                    </div>""",
                unsafe_allow_html=True,
            )
            if st.button("I like this", key=f"like_{g['id']}"):
                log_like(con, g["id"], recipient, occasion, budget)
                st.toast(f"Saved: {g['name']}")
