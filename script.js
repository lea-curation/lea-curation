/* ============ SETTINGS ============
   Fill these in when they are decided. An empty value shows as "to come" on the page. */
const LETTER = {
  pricePost: '',        // full price with tax and postage, for example '€25'
  priceDigital: '',
  donate: 10,           // percent of the letter's price that goes to charity
  charity: '',          // full name of the charity
  perWeek: 5,           // how many letters Lea writes in a week
};

// Where visitors can give. One line for each charity: its name, what it does, and its own donation page.
// While "example" is true the page says that the choice is not final.
const CAUSES = [
  { name: 'SOS-Kinderdörfer weltweit', about: 'Homes and families for children who have lost theirs.', link: 'https://www.sos-kinderdoerfer.de/en/take-action/donate', example: true },
  { name: 'nph Kinderhilfe Lateinamerika', about: 'Education and protection for children in Latin America and Haiti. The page is in German.', link: 'https://www.nph-kinderhilfe.org/de/zahlung/allgemeine-spende', example: true },
];

// Address of the online form that takes the screenshot and then opens the download, starting with https://
// While it is empty, the page shows a preview of the form that sends nothing.
// Never put the address of the download itself in here: everyone can read this file.
const NEWS_FORM = '';

// The Gift ideas tab. false shows "Coming soon"; change it to true to bring back the gift finder.
const GIFTS_OPEN = false;

const $ = id => document.getElementById(id);

// Texts marked "soon" show while GIFTS_OPEN is false, texts marked "open" when it is true
for (const part of document.querySelectorAll('[data-gifts]')) part.hidden = part.dataset.gifts !== (GIFTS_OPEN ? 'open' : 'soon');

/* ============ THIS WEEK'S QUESTION ============
   Count the weeks since the first Monday. The remainder after dividing by the number of questions
   says whose turn it is. With 12 questions, the first one comes back after 12 weeks. */
const DAY = 24 * 60 * 60 * 1000;
const now = new Date();
const weeks = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(FIRST_MONDAY[0], FIRST_MONDAY[1] - 1, FIRST_MONDAY[2])) / DAY / 7);
const turn = ((weeks % QUESTIONS.length) + QUESTIONS.length) % QUESTIONS.length;   // never below zero, also before the first Monday
for (const place of document.querySelectorAll('[data-question]')) place.textContent = QUESTIONS[turn];

/* ============ THE JOURNAL ============
   Shows one entry in full, and the others as a list under it. The tab appears with the first finished entry. */
const entries = ENTRIES.filter(entry => SHOW_DRAFTS || !entry.draft);
for (const part of document.querySelectorAll('[data-journal]')) part.hidden = !entries.length;
function showEntry(address) {
  const open = entries.find(entry => entry.address === address) || entries[0];
  const make = (tag, text, look = '') => Object.assign(document.createElement(tag), { textContent: text, className: look });
  const parts = [];
  if (open.draft) parts.push(make('p', 'Draft. Only you can see this, in your preview.', 'draft'));
  if (open.date) parts.push(make('p', open.date, 'soft'));
  parts.push(make('h2', open.title));
  for (const paragraph of open.text.trim().split(/\n\s*\n/)) parts.push(make('p', paragraph));
  $('entry').replaceChildren(...parts);
  $('entries').replaceChildren(...entries.filter(entry => entry !== open).map(entry => {
    const link = make('a', entry.title);
    link.href = `#journal/${entry.address}`;
    link.append(make('span', entry.draft ? 'Draft' : entry.date, 'soft'));
    return link;
  }));
}

/* ============ TABS ============
   The part after # in the address says which view is open. */
const VIEWS = ['home', 'gifts', 'journal', 'question', 'about', 'calendar', 'letter'];
function openView() {
  if ($('viewer').open) $('viewer').close();
  // #journal/back-to-the-fundamentals opens the journal at that entry
  const [asked, entry] = location.hash.slice(1).split('/');
  const name = VIEWS.includes(asked) && (asked !== 'journal' || entries.length) ? asked : 'home';
  if (name === 'journal') showEntry(entry);
  for (const view of VIEWS) $(view).hidden = view !== name;
  for (const link of document.querySelectorAll('nav a')) {
    const active = link.hash === (['gifts', 'journal', 'about'].includes(name) ? '#' + name : '#home');
    active ? link.setAttribute('aria-current', 'page') : link.removeAttribute('aria-current');
  }
  scrollTo(0, 0);
}
addEventListener('hashchange', openView);

/* ============ PRICES ============ */
$('calendar-price').textContent = 'Yours when you donate, as a thank you for being kind.';
const charity = LETTER.charity || 'charity';
const letterPrices = [LETTER.pricePost && `${LETTER.pricePost} by post`, LETTER.priceDigital && `${LETTER.priceDigital} digital`].filter(Boolean).join(', ');
$('letter-price').textContent = `${letterPrices ? letterPrices + '.' : 'Price to come.'} I give ${LETTER.donate}% of it to ${charity}.`;
$('letter-facts').textContent = `${letterPrices ? letterPrices + '.' : 'Price to come.'} I give ${LETTER.donate}% of the price to ${charity}. I write up to ${LETTER.perWeek} letters a week, so that each one gets the time it needs.`;

/* ============ THE CALENDAR ============
   Every month on the page is a button. Choosing one opens it in the large viewer. */
const months = [...document.querySelectorAll('#months button')];
const viewer = $('viewer'), picture = $('viewer-image');
let month = 0;
function showMonth(n) {
  month = (n + months.length) % months.length;        // after December comes January
  const image = months[month].firstElementChild;
  picture.src = image.src;
  picture.alt = image.alt;
  $('viewer-title').textContent = `${image.alt.split(':')[0]}, page ${month + 1} of ${months.length}`;
}
months.forEach((button, n) => button.addEventListener('click', () => { showMonth(n); viewer.showModal(); }));
$('viewer-back').addEventListener('click', () => showMonth(month - 1));
$('viewer-next').addEventListener('click', () => showMonth(month + 1));
$('viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => months[month].focus());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showMonth(month - 1);
  if (event.key === 'ArrowRight') showMonth(month + 1);
});
// A swipe turns the page
let swipe = null;
picture.addEventListener('touchstart', event => { swipe = event.touches.length === 1 ? event.touches[0] : null; }, { passive: true });
picture.addEventListener('touchend', event => {
  if (!swipe) return;
  const across = event.changedTouches[0].clientX - swipe.clientX, down = event.changedTouches[0].clientY - swipe.clientY;
  if (Math.abs(across) > 50 && Math.abs(across) > Math.abs(down) * 1.5) showMonth(month + (across < 0 ? 1 : -1));
});

/* ============ PLACES TO GIVE ============
   Only links. Nothing from the charities loads before the visitor chooses to go there. */
for (const cause of CAUSES) {
  const item = document.createElement('li'), link = document.createElement('a'), about = document.createElement('p');
  link.href = cause.link;
  link.target = '_blank';             // a new tab, so the calendar stays open
  link.rel = 'noopener';
  link.textContent = cause.name;
  about.textContent = cause.about;
  item.append(link, about);
  if (cause.example) {
    const mark = document.createElement('p');
    mark.className = 'soft';
    mark.textContent = 'An example. The final choice is still to come.';
    item.append(mark);
  }
  $('causes').append(item);
}

if (NEWS_FORM.startsWith('https://')) {
  $('news-link').href = NEWS_FORM;
  $('news-link').hidden = false;
  $('news').hidden = true;
}
$('proof').addEventListener('change', () => {
  const file = $('proof').files[0];
  $('proof-name').textContent = file ? `Chosen: ${file.name}` : '';
});

/* ============ ASKING FOR A LETTER, AND TELLING LEA ABOUT A DONATION ============
   Preview only: the request is shown back as a letter. Sending is not connected yet. */
const sentence = text => /[.!?]$/.test(text) ? text : text + '.';
const listOf = words => words.length > 1 ? words.slice(0, -1).join(', ') + ' and ' + words.at(-1) : words[0];

function requestText(kind, data) {
  const get = name => (data.get(name) || '').trim();
  if (kind === 'news') return ['Dear Lea,', 'I gave something.', sentence(get('note')), `Yours, ${get('name')}`].join('\n');
  const lines = ['Dear Lea,'];
  lines.push(`Please call me ${sentence(get('name'))}`, get('way') === 'post' ? 'Please send my letter by post.' : 'Please send my letter as a picture.');
  if (get('likes')) lines.push(`I like ${sentence(get('likes'))}`);
  if (data.getAll('wish').length) lines.push(`Please ${listOf(data.getAll('wish'))}.`);
  if (get('note')) lines.push(sentence(get('note')));
  return lines.join('\n');
}

for (const form of document.querySelectorAll('form')) {
  const answer = form.nextElementSibling;
  form.addEventListener('input', () => answer.hidden = true);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const intro = document.createElement('p'), letter = document.createElement('p'), end = document.createElement('p');
    intro.textContent = `This is how your ${form.dataset.order === 'news' ? 'note' : 'request'} would reach me${form.dataset.order === 'news' ? ', together with your picture' : ''}.`;
    letter.className = 'hand';
    letter.textContent = requestText(form.dataset.order, new FormData(form));
    end.className = 'soft';
    end.textContent = form.dataset.order === 'news'
      ? 'Thank you. The download will open here once the page is ready. For now everything stays on your screen, your picture too.'
      : 'Letters are not open yet, so there is nothing to pay and this stays on your screen.';
    answer.replaceChildren(intro, letter, end);
    answer.hidden = false;
    answer.focus({ preventScroll: true });
    answer.scrollIntoView({ block: 'nearest' });
  });
}

/* ============ MENUS ============
   Browsers draw their own grey list for a <select>, and it cannot be styled. So the real <select>
   stays in the page, hidden, and this puts a button and a list of our own in front of it. */
let menuCount = 0;
function buildMenu(select) {
  const id = `menu-${++menuCount}`;
  const box = document.createElement('span'), button = document.createElement('button'), list = document.createElement('span');
  const label = select.getAttribute('aria-label') || select.closest('label').firstChild.textContent.trim();
  box.className = 'menu';
  button.type = 'button';
  list.id = id;
  list.hidden = true;
  // these tell a screen reader that the button opens a list
  for (const [name, value] of Object.entries({ role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': id, 'aria-label': label })) button.setAttribute(name, value);
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', label);

  const items = [...select.options].map((option, i) => {
    const item = document.createElement('span');
    item.id = `${id}-${i}`;
    item.setAttribute('role', 'option');
    item.textContent = option.text;
    list.append(item);
    return item;
  });
  let active = select.selectedIndex, typed = '', typing = 0;

  function show() {               // make the button and the list match the select
    button.textContent = select.options[select.selectedIndex].text;
    items.forEach((item, i) => {
      item.setAttribute('aria-selected', i === select.selectedIndex);
      item.classList.toggle('active', i === active);
    });
    list.hidden ? button.removeAttribute('aria-activedescendant') : button.setAttribute('aria-activedescendant', items[active].id);
  }
  function open() {
    active = select.selectedIndex;
    list.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    list.style.left = '';         // keep the whole list on the screen, with a little space beside it
    const edges = list.getBoundingClientRect(), space = 16;
    const over = Math.max(0, edges.right - (document.documentElement.clientWidth - space)), under = Math.max(0, space - edges.left);
    if (over || under) list.style.left = `${list.offsetLeft - over + under}px`;
    show();
    list.scrollIntoView({ block: 'nearest' });
    items[active].scrollIntoView({ block: 'nearest' });
  }
  function close() {
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    show();
  }
  function choose(i) {
    const changed = i !== select.selectedIndex;
    select.selectedIndex = i;
    close();
    if (changed) for (const type of ['input', 'change']) select.dispatchEvent(new Event(type, { bubbles: true }));
  }
  function move(i) {
    active = Math.max(0, Math.min(items.length - 1, i));
    show();
    items[active].scrollIntoView({ block: 'nearest' });
  }

  button.addEventListener('click', () => list.hidden ? open() : close());
  button.addEventListener('blur', () => { if (!list.hidden) close(); });
  list.addEventListener('pointerdown', event => event.preventDefault());   // keep the focus on the button
  list.addEventListener('mousedown', event => event.preventDefault());
  list.addEventListener('click', event => {
    event.preventDefault();
    const i = items.indexOf(event.target);
    if (i >= 0) choose(i);
  });
  list.addEventListener('pointermove', event => {
    const i = items.indexOf(event.target);
    if (i >= 0 && i !== active) { active = i; show(); }
  });
  button.addEventListener('keydown', event => {
    const { key } = event;
    if (list.hidden) {
      if (key === 'ArrowDown' || key === 'ArrowUp') { event.preventDefault(); open(); }
      return;
    }
    if (key === 'Tab') return choose(active);
    const step = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: items.length - 1 }[key];
    if (step !== undefined) move(step);
    else if (key === 'Enter' || (key === ' ' && !typed)) choose(active);
    else if (key === 'Escape') close();
    else if (key.length === 1 && !event.ctrlKey && !event.metaKey) {       // typing jumps to a matching word
      clearTimeout(typing);
      typing = setTimeout(() => typed = '', 700);
      typed += key.toLowerCase();
      const i = items.findIndex(item => item.textContent.toLowerCase().replace(/^(a|my|the) /, '').startsWith(typed));
      if (i >= 0) move(i);
    } else return;
    event.preventDefault();
  });

  select.before(box);
  box.append(button, list);
  select.hidden = true;
  show();
}

/* ============ GIFT IDEAS ============
   The gifts live in gifts.js. Each one says who it suits, for which occasion, and how it feels. */
const WHO = { anyone: 'anyone', friend: 'a friend', partner: 'my partner', parent: 'a parent', colleague: 'a colleague' };
const OCCASION = { any: 'any day', birthday: 'a birthday', thank_you: 'a thank you', housewarming: 'a new home', wedding: 'a wedding', baby: 'a new baby', loss: 'a hard time', holiday: 'the holidays' };
// Gifts without a known price stay visible at every budget
const BUDGET = { 30: '€30', 50: '€50', 100: '€100', 200: '€200', 0: 'any price' };
const MOOD = { any: 'right', cozy: 'cozy', practical: 'practical', creative: 'creative', calm: 'calm' };
const PAGE = 24;          // gifts shown at a time

const gifts = window.LEASPACIO_GIFTS || [];
let shown = PAGE;

const fill = (id, options, chosen) => $(id).replaceChildren(...Object.entries(options).map(([value, text]) => new Option(text, value, false, value === chosen)));
fill('who', WHO, 'friend');
fill('occasion', OCCASION, 'birthday');
fill('budget', BUDGET, '50');
fill('mood', MOOD, 'any');

document.querySelectorAll('select').forEach(buildMenu);

// Leave out what does not fit, then put the closest matches first
function matches() {
  const who = $('who').value, occasion = $('occasion').value, budget = +$('budget').value, mood = $('mood').value;
  const words = $('search').value.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length) {     // a search looks through everything
    return gifts.filter(g => words.every(word => `${g.name} ${g.note} ${g.category}`.toLowerCase().includes(word)));
  }
  const score = g => (g.who.includes(who) ? 2 : 0) + (g.occasions.includes(occasion) ? 2 : 0);
  return gifts
    .filter(g => who === 'anyone' || g.who.includes(who) || g.who.includes('anyone'))
    // for a hard time, show only gifts chosen for it
    .filter(g => occasion === 'any' || g.occasions.includes(occasion) || (occasion !== 'loss' && g.occasions.includes('any')))
    .filter(g => !budget || g.price_eur === null || g.price_eur <= budget)
    .filter(g => mood === 'any' || g.mood === mood)
    .sort((a, b) => score(b) - score(a));
}

function giftCard(gift) {
  const item = document.createElement('li');
  // a wrapped present stands in until a gift has its own drawing
  item.innerHTML = DRAWINGS[gift.drawing] || DRAWINGS.present;
  const add = (tag, text, look = '') => {     // textContent keeps odd characters in the data harmless
    if (!text) return;
    const element = document.createElement(tag);
    element.textContent = text;
    element.className = look;
    item.append(element);
  };
  add('h2', gift.name);
  add('p', gift.note);
  add('p', gift.price_eur === null ? 'Price varies' : `About €${Math.round(gift.price_eur)}`, 'soft');
  return item;
}

function showGifts() {
  const found = matches();
  $('list').replaceChildren(...found.slice(0, shown).map(giftCard));
  $('count').textContent = found.length === 0 ? 'Nothing fits yet. Try another word, a higher price or a different feeling.'
    : found.length === 1 ? 'One idea' : `${found.length} ideas`;
  $('more').hidden = found.length <= shown;
}
for (const id of ['who', 'occasion', 'budget', 'mood']) $(id).addEventListener('change', () => { $('search').value = ''; shown = PAGE; showGifts(); });
$('search').addEventListener('input', () => { shown = PAGE; showGifts(); });
$('more').addEventListener('click', () => {
  const next = shown;
  shown += PAGE;
  showGifts();
  const first = $('list').children[next];
  if (first) { first.tabIndex = -1; first.focus({ preventScroll: true }); }
});

$('credit').textContent = window.LEASPACIO_CREDIT || '';
openView();
showGifts();

/* ---------- The alphabet at the bottom of the first page ---------- */
// One <span> per letter, so the grid in style.css can space them evenly.
for (const row of ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"]) {
  const line = document.createElement("div");
  for (const letter of row) line.append(Object.assign(document.createElement("span"), { textContent: letter }));
  document.getElementById("letters").append(line);
}
