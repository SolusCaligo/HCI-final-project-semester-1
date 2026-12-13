/* BINUS Club Hub: extra pages and dashboard cards.
   Shares data with script.js through window.SENAYAN_CLUBS and window.ClubHub. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Shared store (saved in this browser) ---------- */
  const KEY = 'binus_clubhub_v1';
  let S = {};
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S = Object.assign({ requests: [], questions: [], proposals: [], listings: [], saved: [], events: {}, desc: {}, qa: {},
    ideas: [{ name: 'Chess Club', votes: 3, voted: false }, { name: 'Film Club', votes: 2, voted: false }] }, S);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage may be blocked */ } };
  const clubs = () => window.SENAYAN_CLUBS || {};
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- Small pure helpers (also used by the Tests page) ---------- */
  const statusFor = apply => (apply ? 'pending' : 'accepted');
  const canSend = (n, total) => n === total;
  const descOk = t => { const s = t.trim(); return s.length > 0 && s.length <= 1000; };
  const overlap = q => { const v = q.trim().toLowerCase(); return v.length < 3 ? [] : Object.values(clubs()).filter(c => c.name.toLowerCase().includes(v)).map(c => c.name); };
  const toggleVote = d => { d.voted = !d.voted; d.votes += d.voted ? 1 : -1; return d; };

  function applyOverrides() {
    applySkills(); applyListings();
    Object.entries(S.desc).forEach(([id, d]) => { if (clubs()[id]) clubs()[id].description = d; });
    Object.entries(S.events).forEach(([id, l]) => { if (clubs()[id]) clubs()[id].events = (clubs()[id].events || []).concat(l); });
    Object.entries(S.qa).forEach(([id, l]) => { if (clubs()[id]) clubs()[id].qa = (clubs()[id].qa || []).concat(l); });
  }

  /* Called by script.js when a student joins, undoes, or asks a question */
  window.ClubHub = {
    addRequest(o) { S.requests.push({ id: uid(), clubId: o.clubId, name: o.name, email: o.email, major: o.major, status: statusFor(o.apply) }); save(); refresh(); },
    withdraw(clubId) { const i = S.requests.map(r => r.clubId).lastIndexOf(clubId); if (i > -1) { S.requests.splice(i, 1); save(); refresh(); } },
    addQuestion(clubId, text, who) { S.questions.push({ id: uid(), clubId, who: who || 'A student', text, done: false }); save(); refresh(); }
  };
  function refresh() { renderWidgets(); if (current === 'officer') renderOfficer(); }

  /* ---------- Form helpers ---------- */
  const fld = (id, label, hint, kind = 'text', value = '') =>
    `<label class="x-lab" for="${id}">${label}</label>` +
    (kind === 'area' ? `<textarea class="x-in" id="${id}" maxlength="${id === 'xd' ? 1000 : 300}" aria-describedby="${id}-h ${id}-e">${esc(value)}</textarea>`
      : `<input class="x-in" id="${id}" type="text" aria-describedby="${id}-h ${id}-e">`) +
    `<p class="x-hint" id="${id}-h">${hint}</p><p class="x-err" id="${id}-e" role="alert" hidden></p>`;
  function chk(rules) {
    let first = null;
    rules.forEach(([id, ok, msg]) => {
      const e = $('#' + id + '-e'), f = $('#' + id);
      e.textContent = ok ? '' : 'Error: ' + msg; e.hidden = ok; f.setAttribute('aria-invalid', String(!ok));
      if (!ok && !first) first = f;
    });
    if (first) first.focus();
    return !first;
  }
  const val = id => $('#' + id).value.trim();
  const table = rows => `<div class="x-table-wrap"><table class="x-table">${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</table></div>`;

  /* ---------- Shared helpers ---------- */
  const profile = () => { try { return JSON.parse(localStorage.getItem('binus_student_profile')) || {}; } catch (e) { return {}; } };
  const abbr = n => (n.match(/\(([^)]+)\)\s*$/) || [])[1] || n.split(' ')[0];
  const idOf = short => Object.keys(clubs()).find(i => abbr(clubs()[i].name) === short);
  const allEvents = () => Object.entries(clubs()).flatMap(([id, c]) => (c.events || []).map(e => ({ id, t: e.title, d: e.date, x: e.desc, club: abbr(c.name) })));
  const tile = (href, ic, label, cls = '') => `<a class="ap-tile ${cls}" href="${href}"><span class="ic" aria-hidden="true">${ic}</span>${label}</a>`;

  /* ---------- Home: banner, date card and menu tiles ---------- */
  function renderWidgets() {
    const c = clubs(), ids = Object.keys(c), open = ids.filter(i => /open/i.test(c[i].status)).length;
    const joined = (profile().joinedClubs || []).length, evs = allEvents(), first = evs[0], d = new Date();
    const n = S.requests.filter(r => r.status === 'pending').length + S.questions.filter(q => !q.done).length + S.listings.filter(l => l.state === 'pending').length;
    $('#view-home').innerHTML = `<h1 class="sr-only">Home</h1>
      <section class="ap-banner" aria-label="What’s new"><div class="ap-banner-h">🚀 What’s New</div>
        <ul><li>${open} of ${ids.length} clubs are open to join</li><li>Start your own club and collect interest on the idea board</li></ul></section>
      <section class="ap-card ap-date" aria-label="Today">
        <div class="ap-date-l"><small>${esc(d.toLocaleString('en', { month: 'long' }).toUpperCase())}</small><span>${esc(d.toLocaleString('en', { weekday: 'long' }))}</span><strong>${d.getDate()}</strong></div>
        <div class="ap-date-r"><div class="ap-ico" aria-hidden="true">🗓️</div>${first ? `<b>${esc(first.t)}</b><small>${esc(first.club)} · ${esc(first.d)}</small>` : '<small>Nothing planned</small>'}</div></section>
      <div class="ap-menu-h"><h2>Menu</h2></div>
      <div class="ap-tiles">
        ${tile('#clubs', '🎓', `Clubs (${ids.length})`)}${tile('#myclubs', '⭐', `My Clubs (${joined})`)}${tile('#saved', '🔖', `Saved (${S.saved.length})`)}
        ${tile('#events', '🗓️', `Events (${evs.length})`)}${tile('#start', '🚀', 'Start a Club')}${tile('#list', '📝', 'List a Club')}
        ${tile('#officer', '🛠️', 'Officer Portal')}<button type="button" class="ap-tile" data-profile><span class="ic" aria-hidden="true">👤</span>My Profile</button>
        ${tile('#faq', '📚', 'FAQ', 'wide')}</div>`;
    const b = $('#nav-badge'); b.hidden = !n; b.textContent = n > 99 ? '99+' : n;
  }

  /* ---------- Clubs page: My Clubs and Browse All Clubs tabs ---------- */
  function renderMine() {
    const c = clubs(), joined = profile().joinedClubs || [];
    $('#t-mine').textContent = `My Clubs (${joined.length})`;
    $('#pane-mine').innerHTML = joined.length
      ? `<div class="ap-grid">${joined.map(j => { const id = idOf(j.name), k = c[id] || {}; return `<article class="ap-cardx"><div class="ap-top-row"><span class="ap-ic" aria-hidden="true">${k.icon || '🎓'}</span><span class="ap-chip green">Joined</span></div><h3>${esc(k.name || j.name)}</h3><div class="ap-chips"><span class="ap-chip teal">${esc(j.role)}</span>${k.weeklyHours ? `<span class="ap-chip">${esc(k.weeklyHours)}</span>` : ''}</div>${id ? `<button type="button" class="ap-btn" data-open="${id}">View details</button>` : ''}</article>`; }).join('')}</div>`
      : '<p class="ap-empty">You haven’t joined a club yet.</p><p class="ap-center"><a class="ap-btn blue" href="#clubs">Browse all clubs</a></p>';
  }
  function showTab(name) {
    ['mine', 'saved', 'browse'].forEach(n => { $('#pane-' + n).hidden = n !== name; $('#t-' + n).setAttribute('aria-selected', String(n === name)); });
    if (name === 'mine') renderMine(); else $('#t-mine').textContent = `My Clubs (${(profile().joinedClubs || []).length})`;
    if (name === 'saved') renderSaved(); else $('#t-saved').textContent = `Saved (${S.saved.length})`;
  }

  /* ---------- Events ---------- */
  function renderEvents() {
    const evs = allEvents();
    $('#view-events').innerHTML = '<h1 class="sr-only">Events</h1>' + (evs.length
      ? `<div class="ap-grid">${evs.map(e => `<article class="ap-cardx ev-card"><span class="ap-chip teal">${esc(e.club)}</span><h3>${esc(e.t)}</h3><span class="x-hint">${esc(e.d)}</span><p class="x-hint">${esc(e.x)}</p><button type="button" class="ap-btn" data-open="${e.id}">View club</button></article>`).join('')}</div>`
      : '<p class="ap-empty">Nothing planned.</p>');
  }

  /* ---------- FAQ ---------- */
  const FAQ = [
    ['Joining a club', [
      ['How do I join a club?', 'Open Clubs, pick a club and press Join. Fill in your details and confirm. You can undo it right away from the message banner.'],
      ['What does “Application needed” mean?', 'The officers read your request first. It stays pending in the Officer Portal until they accept or decline it.'],
      ['Can I join more than one club?', 'Yes. Everything you joined is listed under My Clubs.'],
      ['How do I find a club that fits my schedule?', 'On Clubs, use Time per week and Status next to the vibe filters, and the search box.'],
      ['Do clubs give SAT points?', 'Some clubs give official SAT points for active committee and officer roles. Each club’s details say what it offers.']]],
    ['Questions and contact', [
      ['How do I ask a club a question?', 'Use the Chat button at the bottom right, or open a club’s details. Your question goes to that club’s officers.'],
      ['Where do the answers appear?', 'Officers reply in the Officer Portal. The answer is added to the club’s “How to Join & FAQ” tab.'],
      ['How can I contact a club directly?', 'Open the club’s details and press “Contact & Socials” to see email, WhatsApp and social media.']]],
    ['Starting a club', [
      ['What do I need to start a club?', 'Follow the 7 steps on Start a Club in order. Ticking steps 1 to 5 unlocks the Send proposal button.'],
      ['Can I add a picture?', 'Yes. Use “Import club image” in the form. It is optional.'],
      ['What is the idea board?', 'A place to post a club idea. Other students tap “I’d join” to show interest.']]],
    ['Saving and comparing', [
      ['How do I save a club?', 'Press ☆ Save on a club card. Saved clubs are listed under Clubs, in the Saved tab.'],
      ['How do I compare clubs?', 'Open the Saved tab, tick 2 or 3 clubs and press Compare selected. You see status, time per week, experience level, SAT benefit, roles, skills and contact side by side.']]],
    ['Listing your club', [
      ['How do I list a club that already exists?', 'Open List a Club, fill in the details and at least one role card, then submit. Officers review it, and approved clubs appear under Clubs in Newly listed clubs.'],
      ['What are role cards?', 'Each role shows the hours per week, what members do and the skills they use. Separate skills with commas when you fill in the form.']]],
    ['Officers', [
      ['How do I handle join requests?', 'Open the Officer Portal, choose your club, then press Accept or Decline. You can undo right away or move a request back to pending.'],
      ['How do I update my club page or post an event?', 'In the Officer Portal, edit the description and press Save changes, or fill in the Post an event form.']]],
    ['Account and settings', [
      ['How do I edit my profile?', 'Open your profile from Me at the bottom or My Profile on Home, then press “Edit Profile”.'],
      ['How do I switch between dark and light mode?', 'Use the sun or moon button at the top right.'],
      ['Is my information saved?', 'It is saved in this browser only. Clearing your browser data removes it.']]]
  ];
  function renderFaq() {
    $('#view-faq').innerHTML = '<h1 class="sr-only">Frequently asked questions</h1><div class="faq">' +
      FAQ.map(([g, items]) => `<h2 class="faq-group">${g}</h2>${items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('') +
      '</div><p class="x-hint">Still stuck? Email SSO.senayan@binus.edu.</p>';
  }

  /* ---------- Start a club ---------- */
  const REQS = ['At least 10 interested students', 'An approver is named below', 'A short purpose statement', 'A simple budget', 'Checked for overlap with existing clubs'];
  const STEPS = [
    ['Gather at least 10 interested students', 'Use the idea board on this page to see if others want this club.'],
    ['Name an approver', 'Decide who signs off new clubs, for example Student Affairs. You enter the name below.'],
    ['Write a short purpose', 'Explain in one or two sentences what members will do.'],
    ['Prepare a simple budget', 'List what you need money for, even if the amount is small.'],
    ['Check for overlap', 'Type your club name below. You are warned if a similar club exists.'],
    ['Send your proposal', 'Fill in the form below. The button unlocks when steps 1 to 5 are ticked.'],
    ['Wait for the review', 'The approver reviews it and you get a reply by email.']
  ];
  let img = '';
  function renderStart() {
    $('#view-start').innerHTML = `<div class="x-grid">
      <section class="mx-card"><h2 class="mx-h">Start a club</h2><p>Follow the steps in order. Tick steps 1 to 5, then send your proposal.</p>
        <form id="x-form" novalidate>
          <ol class="steps" id="x-reqs" aria-label="Steps to start a club">${STEPS.map((s, i) => `<li><span class="step-n" aria-hidden="true">${i + 1}</span><div>${i < 5 ? `<label class="x-chk"><input type="checkbox" id="xr${i}"> <b>Step ${i + 1}: ${s[0]}</b></label>` : `<b>Step ${i + 1}: ${s[0]}</b>`}<p class="x-hint">${s[1]}</p></div></li>`).join('')}</ol>
          <p class="x-hint" id="x-prog" aria-live="polite"></p>
          ${fld('xn', 'Club name', 'Short and clear.')}<p class="x-hint" id="x-over" aria-live="polite"></p>
          ${fld('xp', 'Purpose', 'What will members do? Between 20 and 300 characters.', 'area')}
          <label class="x-lab" for="xi">Import club image</label>
          <input class="x-in" id="xi" type="file" accept="image/*" aria-describedby="xi-h xi-e">
          <p class="x-hint" id="xi-h">Optional. JPG or PNG.</p><p class="x-err" id="xi-e" role="alert" hidden></p>
          <div class="x-ph" id="x-ph">Image preview</div><img class="x-pv" id="x-pv" alt="Preview of the chosen image" hidden>
          <button type="button" class="x-btn" id="x-rm" hidden>Remove image</button>
          ${fld('xa', 'Approved by', 'Who signs off on new clubs, for example Student Affairs.')}
          <button class="x-btn pri" id="x-send" disabled>Send proposal</button><a class="x-btn" href="#home">Cancel</a>
        </form>
        <div id="x-done" hidden></div></section>
      <section class="mx-card"><h2 class="mx-h">Idea board</h2><p class="x-hint">No team yet? Tap “I’d join” to show there is demand.</p>
        <ul class="mx-list" id="x-ideas"></ul>
        <form id="x-idea-form" novalidate>${fld('xin', 'Your idea', 'A club name, for example Chess Club.')}<button class="x-btn">Add idea</button></form></section></div>`;
    showImg(); updReqs(); renderIdeas();
  }
  function updReqs() {
    const n = $$('#x-reqs input:checked').length;
    $('#x-prog').textContent = canSend(n, REQS.length) ? 'All 5 requirements ticked. You can send your proposal.' : `${n} of 5 requirements ticked. Tick ${REQS.length - n} more to send your proposal.`;
    $('#x-send').disabled = !canSend(n, REQS.length);
  }
  function showImg() {
    $('#x-pv').hidden = !img; $('#x-ph').hidden = !!img; $('#x-rm').hidden = !img;
    if (img) $('#x-pv').src = img;
  }
  function renderIdeas() {
    $('#x-ideas').innerHTML = S.ideas.map((d, i) => `<li><span><strong>${esc(d.name)}</strong> · ${d.votes} interested</span><button type="button" class="x-btn${d.voted ? ' on' : ''}" data-vote="${i}" aria-pressed="${d.voted}">${d.voted ? 'Undo' : 'I’d join'}</button></li>`).join('');
  }
  function sendProposal() {
    const p = val('xp');
    if (!chk([['xn', !!val('xn'), 'Name your club.'], ['xp', p.length >= 20 && p.length <= 300, 'Describe the purpose in 20 to 300 characters.'], ['xa', !!val('xa'), 'Say who approves new clubs, for example Student Affairs.']])) return;
    S.proposals.push({ id: uid(), name: val('xn'), purpose: p, approver: val('xa'), image: !!img }); save();
    $('#x-form').hidden = true;
    const d = $('#x-done'); d.hidden = false;
    d.innerHTML = `<h3 class="mx-h">Proposal sent</h3><p>“${esc(val('xn'))}” was sent to ${esc(val('xa'))} for review${img ? ', with your image' : ''}.</p>
      <h4>What happens next</h4><ol><li>The approver reviews your proposal.</li><li>You get a reply by email.</li><li>Meanwhile, collect interest on the idea board.</li></ol>
      <a class="x-btn pri" href="#home">Back to dashboard</a>`;
    img = '';
  }

  /* ---------- Officer portal ---------- */
  let oc = '', note = null;
  function renderOfficer() {
    const all = clubs(), ids = Object.keys(all);
    if (!oc || !all[oc]) oc = ids[0];
    const c = all[oc];
    const pend = S.requests.filter(r => r.clubId === oc && r.status === 'pending');
    const done = S.requests.filter(r => r.clubId === oc && r.status !== 'pending');
    const qs = S.questions.filter(q => q.clubId === oc && !q.done);
    const pl = S.listings.filter(l => l.state === 'pending');
    $('#view-officer').innerHTML = `
      <section class="mx-card"><h2 class="mx-h">Officer portal</h2>
        <label class="x-lab" for="x-club">Club you manage</label>
        <select class="x-in" id="x-club">${ids.map(i => `<option value="${i}"${i === oc ? ' selected' : ''}>${esc(all[i].name)}</option>`).join('')}</select>
        <p class="x-note" id="x-note" role="status" hidden></p></section>
      <div class="x-grid">
        <section class="mx-card"><h2 class="mx-h">Join requests (${pend.length})</h2>
          ${pend.length ? pend.map(r => `<div class="x-item"><div><strong>${esc(r.name)}</strong><span>${esc(r.email || '')} · ${esc(r.major || '')}</span></div><div><button type="button" class="x-btn pri" data-x="accept" data-id="${r.id}">Accept</button><button type="button" class="x-btn" data-x="decline" data-id="${r.id}">Decline</button></div></div>`).join('') : '<p class="x-hint">No pending requests. Clubs that are open to join accept students automatically.</p>'}</section>
        <section class="mx-card"><h2 class="mx-h">Unanswered questions (${qs.length})</h2>
          ${qs.length ? qs.map(q => `<form class="x-item col" data-x="answer" data-id="${q.id}" novalidate><strong>${esc(q.text)}</strong><span>From ${esc(q.who)}</span>${fld('xa-' + q.id, 'Your answer', 'Posted publicly on the club page.', 'area')}<div><button class="x-btn pri">Post answer</button></div></form>`).join('') : '<p class="x-hint">No open questions.</p>'}</section></div>
      <section class="mx-card"><h2 class="mx-h">Club listings (${pl.length})</h2>
        ${pl.length ? pl.map(l => `<div class="x-item"><div><strong>${esc(l.name)}</strong><span>${esc(l.category)} · ${esc(l.hours)} · ${esc(l.status)}</span><span>${esc(l.desc)}</span></div><div><button type="button" class="x-btn pri" data-x="approve" data-id="${l.id}">Approve</button><button type="button" class="x-btn" data-x="reject" data-id="${l.id}">Decline</button></div></div>`).join('') : '<p class="x-hint">No listings waiting for review.</p>'}</section>
      <section class="mx-card"><h2 class="mx-h">Handled (${done.length})</h2>
        ${done.length ? done.map(r => `<div class="x-item"><div><strong>${esc(r.name)}</strong><span>${r.status === 'accepted' ? 'Accepted' : 'Declined'}</span></div><button type="button" class="x-btn" data-x="reopen" data-id="${r.id}">Move back to pending</button></div>`).join('') : '<p class="x-hint">Nothing handled yet.</p>'}</section>
      <div class="x-grid">
        <section class="mx-card"><h2 class="mx-h">Club page</h2>
          <form id="x-desc" novalidate>${fld('xd', 'Description of ' + esc(c.name), 'Shown in the club details. Up to 1000 characters.', 'area', c.description || '')}<p class="x-hint" id="xd-c"></p>
            <button class="x-btn pri" id="xd-save">Save changes</button><button type="button" class="x-btn" id="xd-discard">Discard</button></form></section>
        <section class="mx-card"><h2 class="mx-h">Post an event</h2>
          <form id="x-ev" novalidate>${fld('xet', 'Event title', 'For example, Open house.')}${fld('xed', 'When', 'For example, 20 March.')}${fld('xex', 'Short description', 'One or two sentences.', 'area')}<button class="x-btn pri">Post event</button></form></section></div>`;
    if (note) {
      const n = $('#x-note'); n.hidden = false; n.textContent = note.msg + ' ';
      if (note.undo) { const u = note.undo, b = document.createElement('button'); b.type = 'button'; b.className = 'x-btn'; b.textContent = 'Undo'; b.onclick = () => { u(); save(); note = { msg: 'Undone.' }; renderOfficer(); }; n.append(b); }
      note = null;
    }
    descSync();
  }
  function descSync() {
    const t = $('#xd'); if (!t) return;
    const dirty = t.value !== (clubs()[oc].description || '');
    $('#xd-c').textContent = t.value.length + ' / 1000' + (dirty ? ' · unsaved changes' : '');
    $('#xd-save').disabled = !dirty || !descOk(t.value); $('#xd-discard').disabled = !dirty;
  }
  function setStatus(id, st, verb) {
    const r = S.requests.find(x => x.id === id); if (!r) return;
    const prev = r.status; r.status = st; save();
    note = { msg: `${verb} ${r.name}.`, undo: () => { r.status = prev; } };
    renderOfficer();
  }
  function postAnswer(id) {
    const q = S.questions.find(x => x.id === id), t = val('xa-' + id);
    if (!q || !chk([['xa-' + id, !!t, 'Type an answer first.']])) return;
    const entry = { q: q.text, a: t }; q.done = true;
    clubs()[q.clubId].qa.push(entry); (S.qa[q.clubId] = S.qa[q.clubId] || []).push(entry); save();
    const rm = a => { const i = a.indexOf(entry); if (i > -1) a.splice(i, 1); };
    note = { msg: 'Answer posted in the club’s Q&A.', undo: () => { q.done = false; rm(clubs()[q.clubId].qa); rm(S.qa[q.clubId]); } };
    renderOfficer();
  }
  function saveDesc() {
    const t = val('xd'), c = clubs()[oc];
    if (!chk([['xd', descOk(t), 'The description can’t be empty or longer than 1000 characters.']])) return;
    const prev = c.description, had = oc in S.desc, prevS = S.desc[oc];
    c.description = t; S.desc[oc] = t; save();
    note = { msg: 'Saved. Visitors now see the new description.', undo: () => { c.description = prev; if (had) S.desc[oc] = prevS; else delete S.desc[oc]; } };
    renderOfficer();
  }
  function postEvent() {
    if (!chk([['xet', !!val('xet'), 'Give the event a title.']])) return;
    const ev = { title: val('xet'), date: val('xed') || 'Date to be announced', desc: val('xex') || 'More details soon.' };
    clubs()[oc].events = clubs()[oc].events || []; clubs()[oc].events.push(ev); (S.events[oc] = S.events[oc] || []).push(ev); save();
    const rm = a => { const i = a.indexOf(ev); if (i > -1) a.splice(i, 1); };
    note = { msg: 'Event posted.', undo: () => { rm(clubs()[oc].events); rm(S.events[oc]); } };
    renderOfficer();
  }

  /* ---------- Role skills (drafted from each role's description; edit freely) ---------- */
  const SKILLS = {
    himsisfo: [['Teamwork', 'Event planning', 'Time management'], ['Research', 'Database basics', 'Presenting ideas']],
    himdkv: [['Visual design', 'Display layout', 'Creativity'], ['Scheduling', 'Communication', 'Basic design tools']],
    himme: [['Negotiation', 'Proposal writing', 'Networking'], ['Social media', 'Writing', 'Communication']],
    hima: [['Research', 'Public speaking', 'Accounting basics'], ['Communication', 'Listening', 'Organizing']],
    kmk: [['Teamwork', 'Leading groups', 'Reliability'], ['Empathy', 'Community service', 'Coordination']],
    alkhawarizmi: [['Public speaking', 'Content writing', 'Hosting'], ['Event logistics', 'Fundraising', 'Teamwork']],
    po: [['Singing or an instrument', 'Rehearsal discipline', 'Teamwork'], ['Listening', 'Facilitation', 'Empathy']],
    tfisc: [['Teaching', 'Patience', 'Lesson planning'], ['Campaigning', 'Fundraising', 'Raising awareness']],
    bnec: [['English speaking', 'Building arguments', 'Confidence'], ['Event organizing', 'English communication', 'Teamwork']],
    band: [['Instrument skill', 'Stage presence', 'Rehearsal discipline'], ['Sound basics', 'Setup and logistics', 'Problem solving']],
    stamanara: [['Dance technique', 'Stamina', 'Stage presence'], ['Costume making', 'Stage production', 'Planning']],
    mcb: [['Posing', 'Confidence', 'Runway walk'], ['Styling', 'Time management', 'Teamwork']]
  };
  function applySkills() {
    Object.entries(SKILLS).forEach(([id, list]) => { const c = clubs()[id]; if (c) c.roles.forEach((r, i) => { if (!r.skills && list[i]) r.skills = list[i]; }); });
  }

  /* ---------- Club listings: students submit, officers approve ---------- */
  let limg = '';
  const listedId = l => 'listed-' + l.id;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const listingToClub = l => ({ name: l.name, tagline: l.desc, icon: '🏷️', status: l.status, weeklyHours: l.hours, experienceLevel: l.level, satBenefit: 'Ask the club', description: l.desc, roles: l.roles, contacts: { email: l.email }, events: [], qa: [], listed: true, vibe: l.vibe, category: l.category, img: l.img || '' });
  function applyListings() {
    S.listings.filter(l => l.state === 'approved').forEach(l => { clubs()[listedId(l)] = listingToClub(l); });
    renderListed();
  }
  const roleHtml = r => `<div class="role-row"><div class="role-row-top"><strong>${esc(r.role)}</strong><span class="role-hours-pill">${esc(r.hours)}</span></div><p>${esc(r.task)}</p>${r.skills && r.skills.length ? `<div class="role-skills"><span>Skills:</span>${r.skills.map(k => `<em>${esc(k)}</em>`).join('')}</div>` : ''}</div>`;
  function renderListed() {
    const box = $('#listed-list'); if (!box) return;
    const items = Object.entries(clubs()).filter(([, c]) => c.listed);
    $('#listed-section').hidden = !items.length;
    box.innerHTML = items.map(([id, c]) => `<article class="club-card listed" data-lid="${id}">
      <div class="club-avatar listed-av" aria-hidden="true">${c.img ? `<img src="${c.img}" alt="">` : '🏷️'}</div>
      <div class="card-details"><div class="title-row"><strong class="club-title">${esc(c.name)}</strong><span class="badge ${/open/i.test(c.status) ? 'badge-open' : 'badge-apply'}">${esc(c.status)}</span><span class="vibe-tag vibe-${esc(c.vibe)}">${esc(cap(c.vibe))}</span></div>
        <span class="club-meta">${esc(c.category)} · ${esc(c.weeklyHours)} · ${esc(c.experienceLevel)}</span><p class="club-quote">${esc(c.description)}</p>
        <details class="listed-more"><summary>Role cards and contact</summary>${c.roles.map(roleHtml).join('')}<a class="x-btn" href="mailto:${esc(c.contacts.email)}">Email the club</a></details></div></article>`).join('');
    saveButtons(); filterListed();
  }
  function filterListed() {
    if (!$('#club-search')) return;
    const q = $('#club-search').value.toLowerCase().trim(), chip = $('.filter-chip.active'), vibe = chip ? chip.dataset.filter : 'all', hrs = $('#filter-hours').value, st = $('#filter-status').value;
    $$('#listed-list .club-card').forEach(card => {
      const c = clubs()[card.dataset.lid], max = Math.max(...((c.weeklyHours.match(/\d+/g) || [0]).map(Number)));
      const ok = (vibe === 'all' || c.vibe === vibe) && (hrs === 'any' || max <= +hrs) && (st === 'any' || c.status === st) && (!q || card.textContent.toLowerCase().includes(q));
      card.style.display = ok ? 'flex' : 'none';
    });
  }
  function renderList() {
    limg = '';
    const role = (n, req) => `<fieldset><legend>Role card ${n} (${req ? 'required' : 'optional'})</legend>${fld('r' + n + 'n', 'Role', 'For example, Event crew.')}${fld('r' + n + 'h', 'Hours per week', 'For example, ~3 hrs/wk.')}${fld('r' + n + 't', 'What members do', 'One or two sentences.', 'area')}${fld('r' + n + 's', 'Skills', 'Separate with commas, for example Teamwork, Design.')}</fieldset>`;
    $('#view-list').innerHTML = `<h1 class="sr-only">List a club</h1><section class="mx-card"><h2 class="mx-h">List an existing club</h2>
      <p>Is your club already running? Add it here so students can find it. Officers review every listing before it appears under Clubs.</p>
      <form id="x-list-form" novalidate>
        ${fld('ln', 'Club name', 'As students know it.')}${fld('lc', 'Faculty or category', 'For example, School of Design · Creative.')}
        <label class="x-lab" for="lv">Vibe</label><select class="x-in" id="lv"><option value="chill">Chill</option><option value="competitive">Competitive</option></select>
        <label class="x-lab" for="lh">Time per week (hours)</label><select class="x-in" id="lh"><option>1–3</option><option>2–4</option><option selected>3–5</option></select>
        <label class="x-lab" for="ls">Joining</label><select class="x-in" id="ls"><option>Open to join</option><option>Application needed</option></select>
        <label class="x-lab" for="ll">Experience needed</label><select class="x-in" id="ll"><option>Beginner friendly</option><option>All skill levels</option><option>Some experience</option></select>
        ${fld('ld', 'Short description', 'What does your club do? Between 20 and 300 characters.', 'area')}${fld('le', 'Contact email', 'Students can email this address.')}
        <label class="x-lab" for="li">Import club image</label><input class="x-in" id="li" type="file" accept="image/*" aria-describedby="li-h li-e">
        <p class="x-hint" id="li-h">Optional. JPG or PNG under 150 KB.</p><p class="x-err" id="li-e" role="alert" hidden></p>
        ${role(1, true)}${role(2, false)}
        <button class="x-btn pri">Submit listing</button><a class="x-btn" href="#home">Cancel</a></form><div id="l-done" hidden></div></section>`;
  }
  function submitListing() {
    const name = val('ln'), d = val('ld'), any2 = ['r2n', 'r2h', 'r2t', 'r2s'].some(i => val(i));
    const dup = Object.values(clubs()).some(c => c.name.toLowerCase() === name.toLowerCase()) || S.listings.some(l => l.state === 'pending' && l.name.toLowerCase() === name.toLowerCase());
    const rules = [['ln', !!name && !dup, dup ? 'A club with this name is already listed.' : 'Enter the club name.'], ['lc', !!val('lc'), 'Enter a faculty or category.'],
      ['ld', d.length >= 20 && d.length <= 300, 'Describe the club in 20 to 300 characters.'], ['le', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val('le')), 'Enter an email like name@binus.edu.']];
    [1, 2].forEach(n => { if (n === 1 || any2) rules.push(['r' + n + 'n', !!val('r' + n + 'n'), 'Add the role name.'], ['r' + n + 'h', !!val('r' + n + 'h'), 'Say roughly how many hours per week.'], ['r' + n + 't', !!val('r' + n + 't'), 'Say what members do in this role.'], ['r' + n + 's', !!val('r' + n + 's'), 'Add at least one skill.']); });
    if (!chk(rules)) return;
    const mk = n => ({ role: val('r' + n + 'n'), hours: val('r' + n + 'h'), task: val('r' + n + 't'), skills: val('r' + n + 's').split(',').map(s => s.trim()).filter(Boolean).slice(0, 5) });
    S.listings.push({ id: uid(), name, category: val('lc'), vibe: val('lv'), hours: val('lh') + ' hrs / week', status: val('ls'), level: val('ll'), desc: d, email: val('le'), roles: any2 ? [mk(1), mk(2)] : [mk(1)], img: limg, state: 'pending' });
    save(); renderWidgets();
    $('#x-list-form').hidden = true; const done = $('#l-done'); done.hidden = false;
    done.innerHTML = `<h3 class="mx-h">Listing sent</h3><p>“${esc(name)}” was sent to the officers for review.</p><h4>What happens next</h4><ol><li>An officer reviews your listing.</li><li>Once approved, it appears under Clubs in “Newly listed clubs”.</li><li>Students can save it, compare it and email you.</li></ol><a class="x-btn pri" href="#clubs">See all clubs</a>`;
    limg = '';
  }
  function setListing(id, st) {
    const l = S.listings.find(x => x.id === id); if (!l) return;
    l.state = st; if (st === 'approved') clubs()[listedId(l)] = listingToClub(l); save();
    note = { msg: `${st === 'approved' ? 'Approved' : 'Declined'} the listing for ${l.name}.`, undo: () => { l.state = 'pending'; delete clubs()[listedId(l)]; renderListed(); } };
    renderListed(); renderOfficer();
  }

  /* ---------- Save clubs and compare side by side ---------- */
  let picked = [];
  function toggleSave(id) {
    const i = S.saved.indexOf(id); if (i > -1) S.saved.splice(i, 1); else S.saved.push(id);
    save(); saveButtons(); renderWidgets();
    if (!$('#pane-saved').hidden) renderSaved(); else $('#t-saved').textContent = `Saved (${S.saved.length})`;
  }
  function saveButtons() {
    $$('.club-card').forEach(card => {
      const id = card.dataset.id || card.dataset.lid; if (!id) return;
      let b = card.querySelector('.save-btn');
      if (!b) {
        b = document.createElement('button'); b.type = 'button'; b.className = 'save-btn';
        b.addEventListener('click', e => { e.stopPropagation(); toggleSave(id); });
        b.addEventListener('keydown', e => e.stopPropagation());
        card.append(b);
      }
      const on = S.saved.includes(id), nm = (clubs()[id] || {}).name || id;
      b.textContent = on ? '★ Saved' : '☆ Save'; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', (on ? 'Remove from saved: ' : 'Save for later: ') + nm);
    });
  }
  const vibeOf = id => { const c = clubs()[id] || {}, el = document.querySelector(`.club-card[data-id="${id}"]`); return cap(c.vibe || (el && el.dataset.vibe) || 'n/a'); };
  function renderSaved() {
    const c = clubs(); S.saved = S.saved.filter(id => c[id]); picked = picked.filter(id => S.saved.includes(id));
    $('#t-saved').textContent = `Saved (${S.saved.length})`;
    $('#pane-saved').innerHTML = S.saved.length
      ? `<p class="x-hint">Tick 2 or 3 clubs, then press Compare selected.</p><div class="ap-grid">${S.saved.map(id => { const k = c[id]; return `<article class="ap-cardx"><div class="ap-top-row"><span class="ap-ic" aria-hidden="true">${k.icon || '🎓'}</span><label class="x-chk"><input type="checkbox" data-pick="${id}"${picked.includes(id) ? ' checked' : ''}> Compare</label></div><h3>${esc(k.name)}</h3><div class="ap-chips"><span class="ap-chip">${esc(k.status)}</span><span class="ap-chip">${esc(k.weeklyHours)}</span></div><div><button type="button" class="ap-btn" data-unsave="${id}">Remove</button> ${k.listed ? '' : `<button type="button" class="ap-btn" data-open="${id}">View details</button>`}</div></article>`; }).join('')}</div>
        <p class="ap-center"><button type="button" class="ap-btn blue" id="x-compare">Compare selected</button></p><p class="x-err ap-center" id="cmp-err" role="alert" hidden></p><div class="x-table-wrap" id="cmp-out"></div>`
      : '<p class="ap-empty">No saved clubs yet. Press ☆ Save on a club card.</p><p class="ap-center"><a class="ap-btn blue" href="#clubs">Browse all clubs</a></p>';
  }
  function compare() {
    const err = $('#cmp-err'), out = $('#cmp-out'); err.hidden = true; out.innerHTML = '';
    if (picked.length < 2 || picked.length > 3) { err.textContent = 'Error: Tick 2 or 3 clubs to compare.'; err.hidden = false; return; }
    const c = clubs(), list = s => s.map(esc).join(', ') || '—';
    const rows = [['Status', k => esc(k.status)], ['Vibe', (k, id) => esc(vibeOf(id))], ['Time per week', k => esc(k.weeklyHours)], ['Experience level', k => esc(k.experienceLevel)], ['SAT benefit', k => esc(k.satBenefit || '—')],
      ['Roles', k => list(k.roles.map(r => `${r.role} (${r.hours})`))], ['Skills', k => list([...new Set(k.roles.flatMap(r => r.skills || []))])], ['Contact email', k => esc((k.contacts || {}).email || '—')]];
    out.innerHTML = `<table class="x-table cmp"><caption class="sr-only">Club comparison</caption><tr><th scope="col"><span class="sr-only">Feature</span></th>${picked.map(id => `<th scope="col">${esc(c[id].name)}</th>`).join('')}</tr>${rows.map(([l, f]) => `<tr><th scope="row">${l}</th>${picked.map(id => `<td>${f(c[id], id)}</td>`).join('')}</tr>`).join('')}</table>`;
    out.scrollIntoView({ block: 'nearest' });
  }
  function initExtra() {
    $('#club-feed').insertAdjacentHTML('afterend', '<section id="listed-section" aria-label="Newly listed clubs" hidden><h2 class="listed-h">Newly listed clubs</h2><div class="card-list" id="listed-list"></div></section>');
    renderListed(); saveButtons(); $('#t-saved').textContent = `Saved (${S.saved.length})`;
    document.addEventListener('clubs:filtered', filterListed);
    document.addEventListener('click', e => {
      const u = e.target.closest('[data-unsave]'); if (u) toggleSave(u.dataset.unsave);
      if (e.target.id === 'x-compare') compare();
    });
    $('#pane-saved').addEventListener('change', e => { const p = e.target.closest('[data-pick]'); if (p) { picked = picked.filter(i => i !== p.dataset.pick); if (p.checked) picked.push(p.dataset.pick); } });
    const lv = $('#view-list');
    lv.addEventListener('submit', e => { e.preventDefault(); submitListing(); });
    lv.addEventListener('change', e => {
      if (e.target.id !== 'li') return;
      const f = e.target.files[0]; limg = ''; if (!f) return;
      if (!f.type.startsWith('image/') || f.size > 150 * 1024) { e.target.value = ''; chk([['li', false, 'Choose a JPG or PNG under 150 KB.']]); return; }
      chk([['li', true, '']]);
      const rd = new FileReader(); rd.onload = () => { limg = rd.result; }; rd.readAsDataURL(f);
    });
  }

  /* ---------- Router: the hash picks which page is visible ---------- */
  const VIEWS = { home: ['Home', 'home'], clubs: ['Clubs', 'clubs'], myclubs: ['Clubs', 'clubs'], events: ['Events', 'events'], start: ['Start a club', 'start'], officer: ['Officer portal', 'officer'], faq: ['FAQ', 'faq'], saved: ['Saved clubs', 'clubs'], list: ['List a club', 'list'] };
  const NAVFOR = { events: 'home', faq: 'home' };
  const RENDER = { events: renderEvents, start: renderStart, officer: renderOfficer, faq: renderFaq, list: renderList };
  let current = 'home';
  function route() {
    const h = location.hash.slice(1);
    if (h && !VIEWS[h]) return;
    const key = h || 'home', [title, view] = VIEWS[key], sub = view !== 'home';
    current = view;
    $$('.view').forEach(v => { v.hidden = v.id !== 'view-' + view; });
    $('#ap-back').hidden = !sub; $('#page-title').hidden = !sub; $('#page-title').textContent = title;
    $('.ap-top').toggleAttribute('data-sub', sub);
    document.title = title + ' · BINUS @Senayan Clubs';
    $$('.ap-bottom [data-nav]').forEach(a => { if (a.dataset.nav === (NAVFOR[view] || view)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    renderWidgets();
    if (view === 'clubs') showTab({ myclubs: 'mine', saved: 'saved' }[key] || 'browse');
    if (RENDER[view]) RENDER[view]();
    scrollTo(0, 0);
  }

  /* ---------- Events ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    applyOverrides();
    document.addEventListener('click', e => {
      if (e.target.closest('[data-profile]')) $('#open-profile-btn').click();
      const o = e.target.closest('[data-open]');
      if (o) { const b = document.querySelector(`.club-card[data-id="${o.dataset.open}"] .card-details-btn`); if (b) b.click(); }
      const p = e.target.closest('[data-pane]');
      if (p) location.hash = { mine: '#myclubs', saved: '#saved' }[p.dataset.pane] || '#clubs';
      if (e.target.closest('[data-search]')) setTimeout(() => $('#club-search').focus(), 80);
      if (e.target.closest('#ap-back')) location.hash = '#home';
    });
    const start = $('#view-start'), off = $('#view-officer');
    start.addEventListener('input', e => {
      if (e.target.closest('#x-reqs')) updReqs();
      if (e.target.id === 'xn') { const m = overlap(e.target.value); $('#x-over').textContent = m.length ? 'Similar club: ' + m.slice(0, 2).join(', ') + '. Could members join it instead?' : ''; }
    });
    start.addEventListener('change', e => {
      if (e.target.id !== 'xi') return;
      const f = e.target.files[0]; if (!f) return;
      if (!f.type.startsWith('image/')) { e.target.value = ''; chk([['xi', false, 'Choose an image file, such as JPG or PNG.']]); return; }
      chk([['xi', true, '']]);
      const rd = new FileReader(); rd.onload = () => { img = rd.result; showImg(); }; rd.readAsDataURL(f);
    });
    start.addEventListener('click', e => {
      if (e.target.id === 'x-rm') { img = ''; $('#xi').value = ''; showImg(); }
      const v = e.target.closest('[data-vote]'); if (v) { toggleVote(S.ideas[+v.dataset.vote]); save(); renderIdeas(); }
    });
    start.addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.id === 'x-form') sendProposal();
      if (e.target.id === 'x-idea-form') {
        if (!chk([['xin', val('xin').length >= 3, 'Type a club idea of at least 3 letters.']])) return;
        S.ideas.push({ name: val('xin'), votes: 1, voted: true }); save(); renderIdeas(); $('#xin').value = '';
      }
    });

    off.addEventListener('change', e => { if (e.target.id === 'x-club') { oc = e.target.value; renderOfficer(); } });
    off.addEventListener('input', e => { if (e.target.id === 'xd') descSync(); });
    off.addEventListener('click', e => {
      const b = e.target.closest('[data-x]');
      if (b && b.tagName === 'BUTTON') {
        const id = b.dataset.id;
        if (b.dataset.x === 'accept') setStatus(id, 'accepted', 'Accepted');
        if (b.dataset.x === 'decline') setStatus(id, 'declined', 'Declined');
        if (b.dataset.x === 'reopen') setStatus(id, 'pending', 'Moved back to pending:');
        if (b.dataset.x === 'approve') setListing(id, 'approved');
        if (b.dataset.x === 'reject') setListing(id, 'declined');
      }
      if (e.target.id === 'xd-discard') { $('#xd').value = clubs()[oc].description || ''; descSync(); }
    });
    off.addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.dataset.x === 'answer') postAnswer(e.target.dataset.id);
      if (e.target.id === 'x-desc') saveDesc();
      if (e.target.id === 'x-ev') postEvent();
    });

    initExtra();
    addEventListener('hashchange', route);
    route();
  });
})();
