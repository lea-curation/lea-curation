// The pen. Visitors drag it across ruled lines, on the landing page and under the weekly question.
// Nothing they write is sent, and nothing is kept unless they save the picture themselves.

// Puts a pen on one sheet of lines. "begins" makes it write "Try it yourself" first.
// "changed" is called with true once there is something on the sheet, and with false when it is empty again.
function penOn(area, { begins = false, changed = () => {} } = {}) {
  const canvas = area.querySelector('canvas');
  let pen = area.querySelector('.pen');
  if (!pen) { pen = document.querySelector('.pen').cloneNode(true); area.append(pen); }
  const draw = canvas.getContext('2d');

  // What the pen writes by itself at the start: "Try it yourself", in joined-up writing.
  const SECONDS = 8;                     // how long the pen takes. Higher is slower
  const WORDS = ['T', 'ry', 'it', 'yourself'];
  // Each letter is the path of the pen: x and y, with y 0 on the line and small letters 380 high.
  // "|" is a sharp turn. "width" is where the next letter begins. "after" is added once the word is written.
  const LETTERS = {
    T: { width: 440, path: '268 672,262 400,248 130,205 14,130 24', after: ['40 640,150 676,300 668,520 700'] },
    r: { width: 300, path: '0 40,62 200,108 392|108 392,140 342,206 352|206 352,200 170,226 20,300 66' },
    y: { width: 370, path: '0 66,50 230,92 376|92 376,72 190,118 22,205 70,288 376|288 376,268 90,215 -190,140 -290,92 -215,180 -80,370 84' },
    i: { width: 190, path: '0 60,52 210,92 376|92 376,72 150,112 10,190 70', after: ['112 545,116 541'] },
    t: { width: 220, path: '0 70,66 290,122 600|122 600,90 260,96 60,142 8,220 76', after: ['12 392,110 398,236 414'] },
    o: { width: 330, path: '0 84,62 240,196 372|196 372,92 316,56 160,126 8,232 78,262 230,196 366|196 366,240 312,330 336' },
    u: { width: 360, path: '0 336,40 376|40 376,24 160,82 10,176 84,246 376|246 376,232 130,280 10,360 66' },
    s: { width: 270, path: '0 66,84 230,140 402|140 402,172 276,212 130,150 10,52 44|52 44,150 6,270 72' },
    e: { width: 250, path: '0 72,120 164,196 292,144 386,74 296,66 140,132 8,250 72' },
    l: { width: 200, path: '0 72,104 290,186 600,146 722,88 580,66 210,108 10,200 72' },
    f: { width: 280, path: '0 72,110 300,204 600,164 722,104 580,84 120,70 -170,108 -288,172 -190,150 -30,92 26|92 26,170 20,280 92' },
  };

  let width = 0, height = 0;
  let strokes = [];      // each stroke is a list of [x, y] points
  let current = null;    // the stroke being written right now
  let practice = [];     // the strokes the pen writes by itself at the start
  let written = 0;       // how many of its points are visible
  let frame = 0;

  // Sizes from style.css, in pixels
  const size = name => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));

  function movePen([x, y]) {
    pen.style.transform = `translate(${x}px, ${y}px) rotate(50deg) scale(${width < 520 ? .62 : size('--line') / 92})`;
  }

  // Draw one small piece of a stroke. Going through the middle of two points keeps the line smooth,
  // and going down makes it a little thicker, as a real nib does.
  function drawPiece(points, i, nib) {
    const a = points[Math.max(0, i - 2)], b = points[i - 1], c = points[i];
    const from = i > 1 ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] : b;
    const to = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
    const down = (c[1] - b[1]) / (Math.hypot(c[0] - b[0], c[1] - b[1]) || 1);
    nib.width += (size('--line') * (.038 + .03 * Math.max(0, down)) - nib.width) * .25;
    draw.lineWidth = nib.width;
    draw.beginPath();
    draw.moveTo(...from);
    draw.quadraticCurveTo(...b, ...to);
    draw.stroke();
  }
  const newNib = () => ({ width: size('--line') * .045 });

  function drawStroke(points) {
    if (points.length === 1) {           // a single tap makes a dot
      draw.beginPath();
      draw.arc(...points[0], size('--line') * .034, 0, 7);
      draw.fill();
      return;
    }
    const nib = newNib();
    for (let i = 1; i < points.length; i++) drawPiece(points, i, nib);
  }

  function redraw() {
    draw.clearRect(0, 0, width, height);
    let left = written;                  // how many points of the first line are already there
    for (const points of practice) {
      if (left > 0) drawStroke(points.slice(0, left));
      left -= points.length;
    }
    strokes.forEach(drawStroke);
    if (current) drawStroke(current.points);
  }

  // Turn a few points into a smooth curve that passes through all of them (a Catmull-Rom spline)
  function smooth(corners) {
    const curve = [];
    for (const part of corners) {
      const p = [part[0], ...part, part.at(-1)];
      for (let i = 1; i < p.length - 2; i++) for (let k = 0; k < 14; k++) {
        const t = k / 14, [a, b, c, d] = p.slice(i - 1, i + 3);
        curve.push([0, 1].map(n => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)));
      }
      curve.push(part.at(-1));
    }
    return curve;
  }

  // Join the letters into words and place them on a ruled line. Returns a list of strokes.
  function practiceLine() {
    const line = size('--line'), start = parseFloat(getComputedStyle(document.querySelector('#paper h1')).paddingLeft);
    const offset = size('--big') * .25 + 3 - line * .5 - (area.getBoundingClientRect().top - document.getElementById('paper').getBoundingClientRect().top);
    const first = ((offset % line) + line) % line;
    const base = first + line * Math.ceil((line * 2.4 - first) / line);
    const read = (path, x) => path.split('|').map(part => part.split(',').map(point => { const [px, py] = point.split(' ').map(Number); return [px + x, py]; }));
    const found = [];
    let x = 0;
    for (const word of WORDS) {
      const joined = [], after = [];
      for (const letter of word) {
        const { width: step, path, after: extra = [] } = LETTERS[letter], parts = read(path, x);
        if (joined.length) joined.push([...joined.pop(), ...parts.shift().slice(1)]);   // carry on without lifting
        joined.push(...parts);
        after.push(...extra.map(e => read(e, x)));
        x += step;
      }
      found.push(joined, ...after);
      if (word !== 'T') x += 190;
    }
    const scale = Math.min(line * 1.4 / 720, (width - start * 2 - 50) / x);
    return found.map(stroke => smooth(stroke).map(([px, py]) => [start + (px + py * .16) * scale, base - py * scale]));
  }

  function startWriting() {
    practice = practiceLine();
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) { written = Infinity; redraw(); movePen(practice.at(-1).at(-1)); return; }
    // List every step of the pen with the distance travelled so far, also when it is lifted
    const steps = [];
    let distance = 0, last = practice[0][0];
    for (const points of practice) points.forEach((point, i) => {
      distance += Math.hypot(point[0] - last[0], point[1] - last[1]) * (i ? 1 : .6);
      steps.push({ points, i, distance });
      last = point;
    });
    let begin, nib, done = 0;
    // Follow the clock, not the number of frames, so the pen is equally calm on every screen
    const step = time => {
      begin ??= time;
      const reached = Math.min(1, (time - begin) / (SECONDS * 1000)) * distance;
      while (done < steps.length && steps[done].distance <= reached + .001) {
        const { points, i } = steps[done++];
        if (i) drawPiece(points, i, nib); else nib = newNib();
      }
      written = done;
      // between two steps, slide the pen along smoothly
      const from = steps[Math.max(0, done - 1)], to = steps[done] || from;
      const part = to === from ? 0 : (reached - from.distance) / (to.distance - from.distance || 1);
      const [a, b] = [from.points[from.i], to.points[to.i]];
      movePen([a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part]);
      frame = done < steps.length ? requestAnimationFrame(step) : 0;
    };
    frame = requestAnimationFrame(step);
  }
  function stopPractice() { cancelAnimationFrame(frame); frame = 0; practice = []; written = 0; }

  // Keep the drawing sharp and in place when the window changes size
  function resize() {
    const w = area.clientWidth, h = area.clientHeight;
    if (!w || (w === width && h === height)) return;
    const first = !width, scale = width ? w / width : 1, sharp = Math.min(devicePixelRatio || 1, 2);
    strokes = strokes.map(points => points.map(([x, y]) => [x * scale, y * scale]));
    width = w; height = h;
    canvas.width = w * sharp; canvas.height = h * sharp;
    draw.setTransform(sharp, 0, 0, sharp, 0, 0);
    draw.lineCap = draw.lineJoin = 'round';
    draw.strokeStyle = draw.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim();
    if (first && begins) return startWriting();
    if (practice.length) { cancelAnimationFrame(frame); frame = 0; practice = practiceLine(); written = Infinity; }
    redraw();
    movePen(strokes.at(-1)?.at(-1) || practice.at(-1)?.at(-1) || [w * .4, h * .55]);
  }
  new ResizeObserver(resize).observe(area);

  // Writing, by mouse, finger or stylus
  const point = event => { const box = area.getBoundingClientRect(); return [event.clientX - box.left, event.clientY - box.top]; };
  area.addEventListener('pointerdown', event => {
    if (event.button) return;
    if (!event.isPrimary) { current = null; redraw(); return; }   // a second finger means scrolling
    event.preventDefault();
    stopPractice();
    current = { id: event.pointerId, points: [point(event)], nib: newNib() };
    redraw();
    movePen(current.points[0]);
    area.setPointerCapture(event.pointerId);
  });
  area.addEventListener('pointermove', event => {
    if (!current || event.pointerId !== current.id) return;
    const events = event.getCoalescedEvents?.() || [];
    for (const e of events.length ? events : [event]) {
      const next = point(e), last = current.points.at(-1);
      if (Math.hypot(next[0] - last[0], next[1] - last[1]) < 1.6) continue;
      current.points.push(next);
      drawPiece(current.points, current.points.length - 1, current.nib);
    }
    movePen(current.points.at(-1));
  });
  area.addEventListener('pointerup', event => {
    if (!current || event.pointerId !== current.id) return;
    strokes.push(current.points);
    current = null;
    redraw();
    changed(true);
  });
  area.addEventListener('pointercancel', () => { current = null; redraw(); });

  // What the rest of the page may do with this sheet
  return {
    clear() { strokes = []; changed(false); redraw(); movePen([width * .4, height * .55]); },
    canvas,
  };
}

// The landing page
{
  const clear = document.getElementById('clear');
  const sheet = penOn(document.getElementById('lines'), { begins: true, changed: written => clear.hidden = !written });
  clear.addEventListener('click', sheet.clear);
}

// The weekly question
{
  const buttons = document.getElementById('sheet-buttons');
  const sheet = penOn(document.getElementById('sheet'), { changed: written => buttons.hidden = !written });
  document.getElementById('new-sheet').addEventListener('click', sheet.clear);

  // Put the question, the lines and the writing into one picture, and hand it to the visitor.
  // All of it happens in their own browser.
  document.getElementById('keep').addEventListener('click', () => {
    const ink = sheet.canvas, picture = document.createElement('canvas'), draw = picture.getContext('2d');
    const style = getComputedStyle(document.documentElement), colour = name => style.getPropertyValue(name).trim();
    const sharp = ink.width / ink.clientWidth, line = parseFloat(style.getPropertyValue('--line')) * sharp, side = 28 * sharp;
    const letters = `${line * .8}px Hand, serif`;
    // break the question into lines that fit
    draw.font = letters;
    const rows = [''];
    for (const word of document.querySelector('#question h1').textContent.split(' ')) {
      const longer = `${rows.at(-1)} ${word}`.trim();
      if (draw.measureText(longer).width > ink.width - side * 2 && rows.at(-1)) rows.push(word); else rows[rows.length - 1] = longer;
    }
    const top = line * (rows.length + 1);
    picture.width = ink.width;
    picture.height = top + ink.height + line;
    draw.fillStyle = colour('--paper');
    draw.fillRect(0, 0, picture.width, picture.height);
    draw.fillStyle = colour('--rule');
    for (let y = top + line; y < picture.height; y += line) draw.fillRect(0, y - sharp, picture.width, sharp);
    draw.fillStyle = colour('--ink');
    draw.font = letters;                 // changing the size of a canvas resets its font
    rows.forEach((row, i) => draw.fillText(row, side, line * (i + 1.05)));
    draw.drawImage(ink, 0, top);
    picture.toBlob(file => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = 'my-page.png';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
    });
  });
}
