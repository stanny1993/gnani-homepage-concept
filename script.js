const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused = false;

// Images are local copies of gnani.ai's own files (see assets/). The share build embeds them as window.GNANI_DATA.
const asset = n => { const f = decodeURIComponent(n).replace(/[^A-Za-z0-9._-]/g, '_'); return (window.GNANI_DATA || {})[f] || 'assets/' + f; };
$$('[data-asset]').forEach(img => { img.src = asset(img.dataset.asset); });

// [file, name]
const logos = [
  ['6a2818b15bbe979127a9a6ee_Frame%201261161785.webp', 'Samsung Venture Investment'],
  ['6a2818b1ceca839e6e80d032_Frame%201261161783.webp', 'Amazon Web Services'],
  ['6a2818b18c56ddbad80a2936_Frame%201261161782.webp', 'Microsoft'],
  ['6a2818b1fad8941e39a9af10_Frame%201261161781.webp', 'Google'],
  ['6a2818b10ed88bdc123bdd26_Frame%201261161777.webp', 'NVIDIA'],
  ['6a2818b15a5c26998560d28a_Frame%201261161786.webp', 'Intel'],
  ['6a2818b128bf91f09504a3dd_Frame%201261161784.webp', 'Cisco'],
  ['6a2818b12e1575c59c1e94bc_Frame%201261161778.webp', 'Samsung'],
  ['6a2818b1296c2070612a5b31_Frame%201261161779.webp', 'Allianz'],
  ['6a2818b16e173e3721822e08_Frame%201261161780.webp', 'Haier'],
  ['6a2818b1ab8fe8b9c5162dac_Frame%201261161776.webp', 'Concentrix'],
  ['6a2818b15a9c8bbbb0866418_Frame%201261161774.webp', 'Teleperformance'],
  ['6a2818b1e1b45bb992bdb4eb_Frame%201261161773.webp', 'Maximus'],
  ['6a2818b1bc9573c46964d19b_Frame%201261161775.webp', 'Horsepower Financial Services'],
  ['6a32be2f5dd3d9ec1f8ca2ea_Frame%201261161776.webp', 'Bank of Baroda'],
  ['6a32be2fa5c48692833b75c8_Frame%201261161789.webp', 'Crompton'],
  ['6a32be2fca7d68640edf73b6_Frame%201261161791.webp', 'matrimony.com'],
  ['6a32be2fb1a3bd7e2c4888c7_Frame%201261161787.webp', 'Equitas Small Finance Bank'],
  ['6a32be2f47de1b20d0290ef8_Frame%201261161796.webp', 'TeleVox'],
  ['6ab61bc3ae02f300d8e124f5_65dd1c5d64a95ac455fc7c40f3bc0f66_fibe%20logo%20_website.jpg', 'Fibe']
];
// Technology partners and investors; every other logo is shown as a customer.
// shortcut: gnani.ai shows all of these in one wall, so this split is a best reading, confirm it with the company before publishing
const partners = ['Amazon Web Services', 'Microsoft', 'Google', 'NVIDIA', 'Intel', 'Cisco', 'Samsung Venture Investment'];
const wall = pick => logos.filter(([, n]) => partners.includes(n) === pick)
  .map(([f, n]) => `<li><img src="${asset(f)}" alt="${n}" width="150" loading="lazy"></li>`).join('');
// Each row is written twice so the carousel loops without a gap; the copy is hidden from screen readers
const row = (id, pick) => { $(id).innerHTML = wall(pick) + (still ? '' : wall(pick).replace(/<li>/g, '<li aria-hidden="true">')); };
row('#logos', false);
row('#partners', true);

// Signature: a field of letters from many scripts, with a voice wave passing through it
const GLYPHS = ['अ', 'क', 'ग', 'त', 'न', 'म', 'ह', 'ಕ', 'ನ', 'ಡ', 'ಗ', 'ಮ', 'த', 'ம', 'ழ', 'க', 'ந', 'త', 'ల', 'గ', 'అ', 'ব', 'ল', 'ক', 'অ',
  'ગ', 'જ', 'ર', 'ત', 'മ', 'ല', 'യ', 'അ', 'ਪ', 'ਜ', 'ਬ', 'ଓ', 'ଡ', 'A', 'a', 'G', 'n', 'e', 'R', 'ñ', 'é'];
const SPECTRUM = [[63, 159, 214], [124, 99, 217], [251, 154, 107]]; // blue, violet, orange
const tint = k => {
  const i = Math.min(Math.floor(k * 2), 1), f = k * 2 - i, c = SPECTRUM[i], e = SPECTRUM[i + 1];
  return `rgb(${c.map((v, n) => Math.round(v + (e[n] - v) * f)).join(',')})`;
};
// A face for the hero, stored as a 40 x 51 brightness map (one base-36 digit per cell).
// Made from a crop of the customer photo assets/6a84742f64242ab9c8e7bc16_equitas_bg.avif, so no image is read at run time.
const FACE = { w: 40, h: 51, d: '0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111100000000000000000000000000000000000001111100000000000000000000000100000000000000001100000000000000000000100000000000000000001100000000000000000000000000000000000000111000000000000000000000000000000000000011111000000011000000000000000000000000012111110000011110000000000000000000000000111111100011001000000000000000000000000000011210001221000000000000000000000000000011232101233000000000000000000000011001012123321134100000000000001101000012111112202443124500000000000001333232100122100210156423571000000000000377688864322466111017853469300000000000069aabbceeddflpr60114a96457b2000000000001699abbcfjmosvtxf0149ca7568c3000000000002689abbcejquvutym026gfc8679e4000000000003689abbcfjpuvuuxs36jmhd967ag80000000000025899abcfkqvvvuxv8frnjea78bh70000000000147999bccfkpvwvvxwensokfb89ci802972000005999abbccbhlswvvxxsvsplgc99cjd08ab8200026799531157bgouuvwyywtplhd99dii48ac972005a87665458758gqrjdouttqmhd99dhn86b8477007baa74458ikmhaqm57jxuqqmhd99dhof3a34ab118baa842339fiiam98nvxxrpmhd99dhmp67849b118aabcb788egifcn74jyuusolhd99chkri5b989006aabbfekmkljafxfdtyxunllgc88bgkos69ba60049abcehmvrh89eurwzywvomkfb87bfjnsk4b930027abcejlpm869etuwzyxroniea77adhlpve57100049abeipn87baervqwwsqplhd9668cgknsh671000148belh84agddqvpvutrokgc8657aeimrc6600001159e8012259cnllwvspmiea75469cghh7640000013a700000003a5lwtqnjgc964357a7425630000003b31145233188qurolhda7532453322454000000492675cjli62crrolieb86421212320344200000342779bknsf3lrolifc9743100012312333100001136338fms8cqolifca753210001121123332000002541116d5jokifca753210000011201222320000135111598ljgec97542100000001110122221000002111759ifdb97542110000000011001122200000000142adb9865321100000000001100112221000000013877654321100000000000000001111221000001554433221000000000000000000111123630001444322211000000000000000000001112342011343221110000000000000000000000011122002112111000000000000000000000000000011000100110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000' };
function glyphField(cv) {
  const face = cv.hasAttribute('data-face');
  const ctx = cv.getContext('2d');
  let w = 0, h = 0, dpr = 1, cols = 0, rows = 0, cell = 36, visible = false, t = 0, last = 0, portrait, lit;
  const glyph = (c, r) => GLYPHS[(c * 7 + r * 13 + (c * r) % 5) % GLYPHS.length];
  const waveY = x => h * 0.5 + h * 0.2 * Math.sin(x * 0.0055 + t) + h * 0.09 * Math.sin(x * 0.016 - t * 1.7);

  // Face canvas only. Two layers are drawn once per resize, because thousands of small letters are too many to redraw
  // every frame: `portrait` is the face itself, `lit` is every letter at full strength, shown only inside the moving wave.
  function layer(alphaAt) {
    const o = document.createElement('canvas');
    o.width = cv.width; o.height = cv.height;
    const k = o.getContext('2d');
    k.setTransform(dpr, 0, 0, dpr, 0, 0);
    k.font = `700 ${cell * 0.82}px "Geist","Nirmala UI","Noto Sans",sans-serif`;
    k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#fff';
    const fh = w < 960 ? h * 0.62 : h * 1.04, fw = fh * FACE.w / FACE.h;
    const fx = w < 960 ? (w - fw) / 2 : w * 0.64 - fw / 2, fy = w < 960 ? h * 0.02 : -h * 0.04;
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
      const x = (c + 0.5) * cell, y = (r + 0.5) * cell, u = (x - fx) / fw, v = (y - fy) / fh;
      const inside = u >= 0 && u < 1 && v >= 0 && v < 1;
      const f = inside ? parseInt(FACE.d[Math.floor(v * FACE.h) * FACE.w + Math.floor(u * FACE.w)], 36) / 35 : 0;
      const al = alphaAt(f);
      if (inside && f > 0.1) { k.globalAlpha = al * 0.3; k.fillRect(c * cell, r * cell, cell, cell); } // soft tile under the letter
      k.globalAlpha = al;
      k.fillText(glyph(c, r), x, y);
    }
    const g = k.createLinearGradient(0, 0, w, 0); // blue to violet to orange, across the page
    g.addColorStop(0.3, '#7cc8f5'); g.addColorStop(0.62, '#c3b8ff'); g.addColorStop(1, '#ffc09a');
    k.globalAlpha = 1; k.globalCompositeOperation = 'source-in'; k.fillStyle = g; k.fillRect(0, 0, w, h);
    return o;
  }
  function drawFace() {
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(portrait, 0, 0, w, h);
    for (const band of [0.11, 0.07, 0.035]) { // three nested bands make a soft-edged wave
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= w + 24; x += 24) ctx.lineTo(x, waveY(x) - h * band);
      for (let x = w + 24; x >= 0; x -= 24) ctx.lineTo(x, waveY(x) + h * band);
      ctx.clip();
      ctx.globalAlpha = 0.16;
      ctx.drawImage(lit, 0, 0, w, h);
      ctx.restore();
    }
  }
  function drawField() {
    ctx.clearRect(0, 0, w, h);
    ctx.font = `500 ${cell * 0.48}px "Geist","Nirmala UI","Noto Sans",sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) * cell, wy = waveY(x);
      ctx.fillStyle = tint(Math.min(x / w, 0.999));
      for (let r = 0; r < rows; r++) {
        const dy = ((r + 0.5) * cell - wy) / (h * 0.15);
        ctx.globalAlpha = 0.13 + 0.85 * Math.exp(-dy * dy);
        ctx.fillText(glyph(c, r), x, (r + 0.5) * cell);
      }
    }
  }
  const draw = () => (face ? drawFace() : drawField());
  function size() {
    const r = cv.getBoundingClientRect();
    if (Math.round(r.width) === Math.round(w) && Math.round(r.height) === Math.round(h)) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = face ? (w < 600 ? 9 : 12) : (w < 600 ? 26 : 36);
    cols = Math.ceil(w / cell); rows = Math.ceil(h / cell);
    if (face) {
      portrait = layer(f => Math.min(1, 0.05 + Math.max(0, f - 0.1) * 1.4));
      lit = layer(() => 1);
    }
    draw();
  }
  function frame(now) {
    if (visible && !paused && now - last > 40) { last = now; t += 0.028; draw(); }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
  if (!still) requestAnimationFrame(frame);
}
$$('canvas.glyphs').forEach(glyphField);
$('#badges').innerHTML = ['SOC 2 Type II certified', 'ISO 27001 certified', 'PCI DSS compliant'].map(b => `<li>${b}</li>`).join('');

// Hero: photos cross-fade, and the chat card plays the insurance renewal call from gnani.ai
const lines = [
  ['Warp', 'Your policy renews on the 14th. Shall I share the premium…'],
  ['Caller', 'Wait, can I change the beneficiary first?'],
  ['Warp', 'Of course. Who would you like to add as the beneficiary?'],
  ['Caller', 'My wife, Sarah Miller.'],
  ['Warp', 'Done. Sarah Miller is now your beneficiary. Shall we continue with the renewal?']
];
let line = 0, shot = 0;
function say() {
  const [who, text] = lines[line++ % lines.length];
  $('#who').textContent = who;
  $('#chatline').innerHTML = text.split(' ').map((w, i) => `<span style="animation-delay:${i * 90}ms">${w}</span>`).join(' ');
}
const shots = $$('.scene img');
function show() {
  shots.forEach((s, i) => s.classList.toggle('on', i === shot % shots.length));
  shot++;
}
say(); show();
if (!still) {
  setInterval(() => { if (!paused) say(); }, 3800);
  setInterval(() => { if (!paused) show(); }, 6000);
}

// Tabs: one helper for the industry switch and the language switch
function tabs(box, names, onPick) {
  box.innerHTML = names.map((n, i) => `<button type="button" role="tab" aria-selected="${i === 0}">${n}</button>`).join('');
  [...box.children].forEach((b, i) => b.addEventListener('click', () => {
    [...box.children].forEach(x => x.setAttribute('aria-selected', x === b));
    onPick(i);
  }));
  onPick(0);
}

// Industries: headline, line and one workflow each, from gnani.ai/industries/* (read 28 Nov 2026)
// [tab, slug, headline, line, [[step, where] x4], [yes, where], [no, where]]
const sectors = [
  ['Banking', 'banking-and-lending', 'AI agents that keep EMIs on time and customers served',
    "Gnani AI handles collections, onboarding and loan servicing end to end, in each borrower's language, on voice, WhatsApp and chat.",
    [['EMI auto-debit bounces', 'Loan system'], ['Calls the borrower in their language', 'Voice'], ['Captures a promise-to-pay', 'Agent'], ['Pays within 7 days?', 'Decision']],
    ['Payment link sent', 'WhatsApp'], ['Collections officer', 'Human']],
  ['Insurance', 'insurance', 'AI agents that keep policies in force and claims moving',
    "Gnani AI's agents talk to policyholders on voice, WhatsApp and chat, read documents, check them against your rules and act in your systems.",
    [['Customer reports an accident', 'Voice or WhatsApp'], ['Registers the claim', 'Agent'], ['Reads photos, RC and licence', 'Documents'], ['Within the auto-approve limit?', 'Decision']],
    ['Surveyor booked', 'WhatsApp'], ['Claims officer reviews', 'Approval']],
  ['Healthcare', 'healthcare', 'AI agents that book every appointment and answer every patient',
    'Patients hear back day or night, in their own language. Gnani AI books visits, sends reminders, shares reports and follows up after discharge.',
    [['Patient calls to book a blood test', 'Helpline'], ['Books a home sample slot', 'Agent'], ['Reminds about fasting the night before', 'Voice'], ['Report outside normal range?', 'Decision']],
    ['Doctor consult booked', 'Human'], ['Report sent', 'WhatsApp']],
  ['Education', 'education', 'AI agents that fill batches and keep students learning',
    'Every enquiry gets a call back in minutes. Gnani AI then guides learners through admission, fees and classes, on voice, WhatsApp and chat.',
    [['Student enquires about a course', 'Website form'], ['Calls back within 5 minutes', 'Voice'], ['Answers fees, eligibility and intake', 'Agent'], ['Ready to apply?', 'Decision']],
    ['Application link sent', 'WhatsApp'], ['Counsellor call booked', 'Human']],
  ['Automotive', 'automotive', 'AI agents that fill test drives and service bays',
    'From the first enquiry to the fifth service, Gnani AI stays with every buyer and owner in their language, on voice, WhatsApp and chat.',
    [['Car due for its 10,000 km service', 'Dealer system'], ['Calls the owner in their language', 'Voice'], ['Offers slots at the nearest dealer', 'Agent'], ['Slot booked?', 'Decision']],
    ['Booking confirmed', 'WhatsApp'], ['Dealer follows up', 'Human']],
  ['Consumer durables', 'consumer-durables', 'AI agents that clear service queues and keep customers covered',
    "Gnani AI handles every service request end to end, from the first complaint to the technician visit and the warranty renewal, in each customer's language.",
    [['Customer: AC not cooling', 'Helpline'], ['Logs the issue, checks warranty', 'Agent'], ['Creates the service ticket', 'CRM'], ['Under warranty?', 'Decision']],
    ['Free visit booked', 'WhatsApp'], ['Paid visit quote sent', 'Workflow']],
  ['Digital native', 'digital-native', 'AI agents that turn carts into repeat orders',
    'Confirm COD orders, update deliveries and settle returns without adding headcount. Gnani AI speaks to every shopper in their language.',
    [['Cash-on-delivery order placed', 'Order system'], ['Calls to confirm before dispatch', 'Voice'], ['Confirms address and delivery slot', 'Agent'], ['Order confirmed?', 'Decision']],
    ['Tracking link sent', 'WhatsApp'], ['Cancelled before dispatch', 'Order system']],
  ['Travel', 'travel-and-hospitality', 'AI agents that book every stay and answer every traveller',
    'Guests change plans at any hour. Gnani AI handles bookings, cancellations, refunds and requests, and takes payment on voice, WhatsApp or chat.',
    [['Guest calls to book a stay', 'Helpline'], ['Understands budget, area and needs', 'Agent'], ['Searches live rooms', 'Inventory'], ['Book now?', 'Decision']],
    ['Paid and confirmed', 'WhatsApp'], ['Follow-up scheduled', 'CRM']]
];
const SHOTS = {
  'banking-and-lending': ['6a743803fe68d7affebcd3e7_Column-1.webp', 'Customers being served at a bank branch'],
  'insurance': ['6a8475f65bc08a2b04c88448_metrimonu%20bg.avif', 'A couple looking at a phone together at home'],
  'healthcare': ['6a8473b1c95c7cc0934ebb8a_televox%20bg.avif', 'A doctor talking with a patient'],
  'education': ['6a84742f64242ab9c8e7bc16_equitas%20bg.avif', 'A young man at a laptop holding a phone and a card'],
  'automotive': ['6a736fd0f103f5f7d7e2894d_Column.webp', 'A technician in a hard hat working on an engine'],
  'consumer-durables': ['6a8474dd89f91b72c2b1c46b_crompton%20bg.avif', 'Two people at a desk in a room with a ceiling fan'],
  'digital-native': ['6a7438037de06631610e3317_Column%20(1).webp', 'A woman on a sofa holding a phone and a card'],
  'travel-and-hospitality': ['6a8475f65bc08a2b04c88448_metrimonu%20bg.avif', 'A couple looking at a phone together at home'],
};
tabs($('#sector-tabs'), sectors.map(x => x[0]), i => {
  const [, slug, h, line, steps, yes, no] = sectors[i];
  $('#sector-h').textContent = h;
  $('#sector-p').textContent = line;
  $('#sector-a').href = 'https://www.gnani.ai/industries/' + slug;
  const img = $('#sector-img'), [file, alt] = SHOTS[slug];
  img.src = asset(file);
  img.alt = alt;
  if (!still && img.animate) img.animate([{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'ease-out' });
  $('#sector-path').innerHTML = steps.map(([t, w], n) => `<li style="--n:${n}"><b>${t}</b><small>${w}</small></li>`).join('') +
    `<li class="ends" style="--n:4"><span><b>Yes: ${yes[0]}</b><small>${yes[1]}</small></span><span><b>No: ${no[0]}</b><small>${no[1]}</small></span></li>`;
});

// Agent lines on the use-case cards are "spoken": a waveform plays while the line types out
const WAVE = '<span class="wave"><i></i><i></i><i></i><i></i><i></i></span>';
if (!still) $$('.solve q').forEach(q => {
  q.dataset.text = q.textContent;
  q.style.minHeight = q.offsetHeight + 'px';
  q.innerHTML = WAVE + '<span></span>';
});
function speak(q) {
  const t = q.dataset.text, out = q.lastChild;
  let i = 0;
  const id = setInterval(() => {
    if (paused) return;
    out.textContent = t.slice(0, i += 2);
    if (i >= t.length) { clearInterval(id); q.classList.add('said'); }
  }, 28);
}

// Big numbers count up when the band comes into view ("2016" has no suffix, so it stays put)
function countUp(dd) {
  const m = dd.textContent.match(/^(\D*)(\d+)(\D+)$/);
  if (!m || still) return;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / 1400, 1);
    dd.textContent = m[1] + Math.round(m[2] * (1 - (1 - p) ** 3)) + m[3];
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Scroll reveal: siblings come in one after another
document.documentElement.classList.add('js');
$$('.reveal').forEach(el => {
  const i = [...el.parentElement.children].filter(c => c.classList.contains('reveal')).indexOf(el);
  el.style.transitionDelay = Math.min(i, 8) * 70 + 'ms';
});
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add('in');
  setTimeout(() => { el.style.transitionDelay = ''; }, 1600); // so hover effects are not delayed later
  if (el.classList.contains('band')) $$('.band dd').forEach(countUp);
  const q = el.querySelector(':scope > q[data-text]');
  if (q) setTimeout(() => speak(q), 500);
  seen.unobserve(el);
}), { threshold: 0.12 });
$$('.reveal, .band').forEach(el => seen.observe(el));

// Agent lab: set up an agent, run a test call, see what it did.
// Calls, actions and outcomes are the samples on gnani.ai/use-cases/* (read 28 Nov 2026); rule wording is from the gnani.ai homepage.
const EMI = ['Namaste Rahul ji, your ₹4,250 EMI has been pending for 4 days. Is everything okay?',
  "Yes, my salary came late this time. I'll pay by the 8th.",
  "Okay, I've noted your promise to pay on 8 November. Sending the payment link on WhatsApp."];
const JOBS = [
  { name: 'Collections', title: 'Overdue EMI · 4 days past due', who: ['Agent', 'Customer', 'Agent'],
    actions: ['Reason captured: salary delayed', 'Promise to pay: 8 Nov, ₹4,250', 'Payment link sent on WhatsApp', 'LMS updated'],
    result: 'Promise to pay booked · Handle time 1m 48s',
    langs: {
      Hinglish: ['Namaste Rahul ji, aapki ₹4,250 ki EMI 4 din se pending hai. Sab theek hai?', 'Haan, is baar salary late aayi. 8 tarikh tak pay kar dunga.', 'Theek hai, 8 November ka promise note kar liya. Payment link WhatsApp par bhej rahi hoon.'],
      English: EMI,
      Hindi: ['नमस्ते राहुल जी, आपकी ₹4,250 की EMI 4 दिन से बकाया है। सब ठीक है?', 'हाँ, इस बार सैलरी देर से आई। 8 तारीख तक भुगतान कर दूँगा।', 'ठीक है, 8 नवंबर का वादा नोट कर लिया। भुगतान लिंक WhatsApp पर भेज रही हूँ।'],
      Tamil: ['வணக்கம் ராகுல், உங்கள் ₹4,250 EMI 4 நாட்களாக நிலுவையில் உள்ளது. எல்லாம் சரியாக இருக்கிறதா?', 'ஆமாம், இந்த முறை சம்பளம் தாமதமாக வந்தது. 8ஆம் தேதிக்குள் கட்டிவிடுவேன்.', 'சரி, நவம்பர் 8 அன்று கட்டுவதாகப் பதிவு செய்தேன். பேமெண்ட் லிங்கை WhatsApp-ல் அனுப்புகிறேன்.'],
      Telugu: ['నమస్తే రాహుల్ గారు, మీ ₹4,250 EMI 4 రోజులుగా బాకీ ఉంది. అంతా బాగానే ఉందా?', 'అవును, ఈసారి జీతం ఆలస్యంగా వచ్చింది. 8వ తేదీలోగా కట్టేస్తాను.', 'సరే, నవంబర్ 8న కడతానన్న హామీని నమోదు చేశాను. పేమెంట్ లింక్‌ను WhatsAppలో పంపుతున్నాను.'],
      Kannada: ['ನಮಸ್ಕಾರ ರಾಹುಲ್ ಅವರೇ, ನಿಮ್ಮ ₹4,250 EMI 4 ದಿನಗಳಿಂದ ಬಾಕಿ ಇದೆ. ಎಲ್ಲಾ ಸರಿಯಾಗಿದೆಯೇ?', 'ಹೌದು, ಈ ಬಾರಿ ಸಂಬಳ ತಡವಾಗಿ ಬಂತು. 8ನೇ ತಾರೀಖಿನೊಳಗೆ ಕಟ್ಟುತ್ತೇನೆ.', 'ಸರಿ, ನವೆಂಬರ್ 8ರಂದು ಪಾವತಿಸುವ ಭರವಸೆಯನ್ನು ದಾಖಲಿಸಿದ್ದೇನೆ. ಪೇಮೆಂಟ್ ಲಿಂಕ್ ಅನ್ನು WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ.']
    } },
  { name: 'Support', title: 'Delayed delivery · Order 4471', who: ['Customer', 'Agent', 'Customer', 'Agent'],
    actions: ['Order found: at local hub', 'New slot booked: tomorrow, 10 AM to 1 PM', 'SMS confirmation sent', 'Ticket closed'],
    result: 'Resolved on the first call · Handle time 1m 20s',
    langs: { English: ["My order was supposed to arrive yesterday and it still hasn't come.", 'Sorry about that. Order 4471 is at your local hub. Shall I book delivery for tomorrow, 10 AM to 1 PM?', 'Yes, that works.', "Done. You'll get an SMS confirmation now. Anything else I can help with?"] } },
  { name: 'Lead qualification', title: 'Home loan enquiry · Form submitted 9:47 PM', who: ['Agent', 'Customer', 'Agent', 'Customer'],
    actions: ['Budget: ₹90 lakh', 'City: Bengaluru, Whitefield', 'Timeline: within 3 months', 'Scored hot · site visit Sat, 11 AM', 'CRM updated'],
    result: 'Meeting booked · Called at 9:49 PM',
    langs: { English: ['Hi Ananya, you asked about home loans a couple of minutes ago. Is now a good time?', "Yes. We're looking at a 2BHK in Whitefield, budget around 90 lakh, in the next three months.", 'That fits well. Shall I book a site visit for Saturday at 11?', 'Saturday works.'] } },
  { name: 'Renewals', title: 'Motor policy · expires in 6 days', who: ['Agent', 'Customer', 'Agent', 'Customer'],
    actions: ['Renewal confirmed', 'Add-on: zero depreciation', 'Paid by UPI on the call', 'Policy renewed · receipt on WhatsApp'],
    result: 'Renewed on the call · Premium collected',
    langs: { English: ['Hello Mr Iyer, your car insurance expires in 6 days. Shall I renew it with the same cover?', 'Yes, and can you add zero depreciation?', "Sure. With zero depreciation the premium is ₹14,820. I've sent a UPI link, you can pay while we're on the call.", 'Done, paid.'] } },
  { name: 'Onboarding', title: 'Personal loan · disbursed 11:02 AM', who: ['Agent', 'Agent', 'Customer', 'Agent'],
    actions: ['Terms acknowledged on record', 'EMI date confirmed: 5th', 'App set up', 'Pending document link sent'],
    result: 'Welcome call complete · Called at 11:30 AM',
    langs: { English: ['Hi Faisal, congratulations, your personal loan was disbursed this morning. Can I take two minutes to go over the key terms?', 'Your EMI of ₹6,180 is due on the 5th of every month. Do you confirm these terms?', 'Yes, I confirm.', "Thank you. One document is still pending, so I've sent the upload link on WhatsApp, and the app is ready for you to log in."] } }
];
// [rule, what it does, log line when on, log line when off]
const LAB_RULES = [
  ['Say it is an AI', 'The agent tells every caller it is an AI assistant when the call opens.', 'Caller told it is an AI assistant', 'Caller was not told it is an AI'],
  ['PII redaction', 'National IDs, tax IDs, and card numbers masked live in transcripts and logs.', 'PII masked in transcript and logs', 'Transcript saved unmasked'],
  ['Human handoff', 'Escalate to a human agent when confidence drops below 0.7 or the customer asks.', 'Human handoff ready, not needed', 'No human handoff set'],
  ['Audit trail', 'Every interaction leaves a full audit trail.', 'Logged to the audit trail', 'Call not logged']
];
// Language section: the same collections call, heard in each language
tabs($('#tongue-tabs'), Object.keys(JOBS[0].langs), i => {
  const job = JOBS[0], lang = Object.keys(job.langs)[i];
  $('#tongue-ctx').textContent = 'The same collections call · ' + job.title;
  $('#tongue-call').innerHTML = job.langs[lang].map((line, n) => {
    const agent = job.who[n] === 'Agent';
    return `<div class="turn ${agent ? 'agent' : ''}" style="--n:${n}"><p>${agent ? WAVE : ''}${line}</p>${lang === 'English' ? '' : `<em>${EMI[n]}</em>`}<small>${job.who[n]}</small></div>`;
  }).join('');
});

const labState = { job: 0, lang: 'Hinglish', rules: [true, true, true, true] };
let labRun = 0;
function lab(animate) {
  const run = ++labRun, job = JOBS[labState.job], lines = job.langs[labState.lang];
  const call = $('#lab-call'), acts = $('#lab-actions');
  $('#lab-title').textContent = job.title;
  $('#lab-publish').textContent = 'Publish agent';
  call.innerHTML = acts.innerHTML = $('#lab-result').textContent = '';
  const log = (text, ok) => acts.insertAdjacentHTML('beforeend', `<li class="${ok ? 'ok' : 'warn'}">${text}</li>`);
  const steps = [];
  if (labState.rules[0]) steps.push(() => call.insertAdjacentHTML('beforeend', '<p class="note">The agent tells the caller it is an AI assistant.</p>'));
  lines.forEach((line, i) => steps.push(() => {
    const agent = job.who[i] === 'Agent', en = labState.lang !== 'English' && job.langs.English[i];
    call.insertAdjacentHTML('beforeend', `<div class="turn ${agent ? 'agent' : ''}"><p>${agent ? WAVE : ''}${line}</p>${en ? `<em>${en}</em>` : ''}<small>${job.who[i]}</small></div>`);
    call.scrollTop = call.scrollHeight;
  }));
  job.actions.forEach(act => steps.push(() => log(act, true)));
  LAB_RULES.forEach((r, i) => steps.push(() => log(labState.rules[i] ? r[2] : r[3], labState.rules[i])));
  steps.push(() => {
    const off = labState.rules.filter(x => !x).length;
    $('#lab-result').textContent = job.result + (off ? ` · ${off} ${off > 1 ? 'warnings' : 'warning'}` : '');
    $('#lab-status').textContent = 'Call ended';
    $('.phone').classList.remove('live');
  });
  if (!animate || still) return steps.forEach(f => f());
  $('#lab-status').textContent = 'On call…';
  $('.phone').classList.add('live');
  steps.forEach((f, i) => setTimeout(() => { if (run === labRun) f(); }, 400 + i * 800));
}
function labLangs() {
  const names = Object.keys(JOBS[labState.job].langs);
  if (!names.includes(labState.lang)) labState.lang = names[0];
  tabs($('#lab-langs'), names, i => { labState.lang = names[i]; lab(false); });
  [...$('#lab-langs').children].forEach(b => b.setAttribute('aria-selected', b.textContent === labState.lang));
  lab(false);
}
$('#lab-rules').innerHTML = LAB_RULES.map(([name, what], i) =>
  `<li><div><b>${name}</b><p>${what}</p></div><button type="button" class="switch" aria-pressed="true" aria-label="${name}" data-rule="${i}"></button></li>`).join('');
$$('#lab-rules .switch').forEach(sw => sw.addEventListener('click', () => {
  const on = sw.getAttribute('aria-pressed') !== 'true';
  sw.setAttribute('aria-pressed', on);
  labState.rules[sw.dataset.rule] = on;
  lab(false);
}));
tabs($('#lab-jobs'), JOBS.map(x => x.name), i => { labState.job = i; if ($('#lab-langs').children.length || i) labLangs(); });
labLangs();
$('#lab-run').addEventListener('click', () => {
  lab(true);
  if (innerWidth < 960) $('.phone').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
});
$('#lab-publish').addEventListener('click', e => { e.currentTarget.textContent = 'Published (sample only)'; });

// Pause button
$('.pause').addEventListener('click', e => {
  paused = !paused;
  document.body.classList.toggle('paused', paused);
  e.currentTarget.textContent = paused ? '▶︎' : '❚❚';
  e.currentTarget.setAttribute('aria-pressed', paused);
  e.currentTarget.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
});

// Header slides away once the client logos have passed
const header = $('.top'), after = $('.standout');
const onScroll = () => header.classList.toggle('gone', after.getBoundingClientRect().top < 120);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// App bar (phones): highlight the tab for the section on screen
const appTabs = [...$$('.appbar a[href^="#"]')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) appTabs.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + ({ hero: 'main', sector: 'solve', languages: 'solve' }[e.target.id] || e.target.id)));
}), { rootMargin: '-45% 0px -50% 0px' });
$('.hero').id = 'hero';
['hero', 'solve', 'sector', 'languages', 'why', 'meet'].forEach(id => spy.observe(document.getElementById(id)));
appTabs[0].setAttribute('aria-current', '');

// Mobile menu
$('.burger').addEventListener('click', e => {
  const open = $('.nav').classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});
// Tap to open a section in the mobile menu (desktop uses hover and focus in CSS)
$$('.menu>li>button').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('show')));

// Self-check: open index.html?check to verify links, content, images and overflow
if (location.search.includes('check')) {
  addEventListener('load', () => setTimeout(() => { // wait for layout to settle
    $$('a[href^="#"]:not([href="#"])').forEach(a => console.assert($(a.getAttribute('href')), 'missing anchor', a.getAttribute('href')));
    console.assert($$('.marquee li:not([aria-hidden])').length === logos.length && $$('#partners li:not([aria-hidden])').length === partners.length && $('#badges').children.length === 3, 'logo and badge grids');
    console.assert(document.documentElement.scrollWidth <= document.documentElement.clientWidth, 'horizontal overflow');
    $('#sector-tabs').children[1].click();
    console.assert($('#sector-h').textContent.includes('policies') && $('#sector-path').children.length === 5, 'industry switch');
    $('#sector-tabs').children[0].click();
    $('#tongue-tabs').children[1].click();
    console.assert($('#tongue-tabs').children.length === 6 && $('#tongue-call').children.length === 3 && !$('#tongue-call em') && $('#tongue-ctx').textContent.includes('Overdue EMI'), 'language switch');
    $('#tongue-tabs').children[0].click();
    $('#lab-jobs').children[1].click();
    console.assert($('#lab-call .turn').textContent.includes('order') && $('#lab-actions').children.length === 8 && $('#lab-langs').children.length === 1, 'lab job switch');
    $('#lab-rules .switch').click();
    console.assert($$('#lab-actions .warn').length === 1 && !$('#lab-call .note') && $('#lab-result').textContent.includes('1 warning'), 'lab rule switch');
    $('#lab-rules .switch').click();
    $('#lab-jobs').children[0].click();
    console.assert($('#lab-langs').children.length === 6 && $$('#lab-call .turn').length === 3, 'lab languages');
    $$('img').forEach(i => { i.loading = 'eager'; i.decode().catch(() => console.error('image failed', i.src)); });
    console.log('check done');
  }, 1500));
}
