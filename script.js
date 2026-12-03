/* ---------- Data ---------- */
const posts = [
  { id: 1, name: 'Anjali Menon', color: '#e91e63', time: '2h', likes: 248, shares: 12,
    text: 'Just finished my first full-stack project! Three weeks of late nights and way too much chai. ☕',
    comments: [{ name: 'Rahul K', text: 'Congratulations! Share the repo 🔥' }, { name: 'Sneha P', text: 'So proud of you!' }] },
  { id: 2, name: 'Kerala Travel Diaries', color: '#0a8f5b', time: '4h', likes: 1520, shares: 143,
    text: 'Sunrise at Munnar. No filter needed. 🌄',
    media: 'linear-gradient(160deg,#ffb347,#ff7e5f 50%,#3a6073)', emoji: '🌄',
    comments: [{ name: 'Arjun V', text: 'Adding this to my bucket list.' }] },
  { id: 3, name: 'Rahul Krishnan', color: '#7b4dff', time: '6h', likes: 87, shares: 2,
    text: 'Hot take: you learn more from debugging one broken project than from watching ten tutorials.',
    comments: [] },
  { id: 4, name: 'Thrissur Foodies', color: '#ff7a00', time: '9h', likes: 934, shares: 61,
    text: 'Sunday biriyani plans sorted. Tag the friend who is paying. 🍛',
    media: 'linear-gradient(135deg,#f7971e,#ffd200)', emoji: '🍛',
    comments: [{ name: 'Midhun S', text: 'Tagging Anand 😂' }, { name: 'Fathima R', text: 'Where is this??' }] },
  { id: 5, name: 'Dev Community India', color: '#1877f2', time: '12h', likes: 612, shares: 74,
    text: 'Reminder: a clean README and a clear commit history say a lot about you as a developer.',
    comments: [{ name: 'Nikhil T', text: 'Needed this today.' }] },
  { id: 6, name: 'Sneha Pillai', color: '#00acc1', time: '1d', likes: 321, shares: 9,
    text: 'Weekend hike was worth every step!',
    media: 'linear-gradient(135deg,#00c6ff,#0072ff)', emoji: '⛰️',
    comments: [] }
];
const stories = [
  ['Anjali', '#e91e63,#ff9a9e'], ['Rahul', '#7b4dff,#a18cd1'], ['Sneha', '#00acc1,#84fab0'], ['Arjun', '#ff7a00,#fbc2eb']
];
const contacts = ['Anjali Menon', 'Rahul Krishnan', 'Sneha Pillai', 'Arjun Varma', 'Fathima Rahman'];
const colors = ['#e91e63', '#7b4dff', '#00acc1', '#ff7a00', '#0a8f5b'];
const $ = (s, r = document) => r.querySelector(s);
const esc = s => Object.assign(document.createElement('div'), { textContent: s }).innerHTML;
const initial = n => n.trim()[0].toUpperCase();

/* ---------- Stories + contacts ---------- */
$('#stories').innerHTML =
  `<div class="story add"><div class="plus">+</div>Create story</div>` +
  stories.map(([n, g]) => `<div class="story" style="background:linear-gradient(160deg,${g})"><span class="ring">${n[0]}</span>${n}</div>`).join('');
$('#contacts').innerHTML = contacts.map((c, i) =>
  `<li><span class="dot-wrap"><span class="avatar sm" style="--c:${colors[i]}">${initial(c)}</span></span>${c}</li>`).join('');

/* ---------- Posts ---------- */
const feed = $('#posts');
const state = {};

function commentHTML(c) {
  return `<div class="comment"><span class="avatar sm" style="--c:#888">${initial(c.name)}</span>
    <div class="bubble"><b>${esc(c.name)}</b><span>${esc(c.text)}</span></div></div>`;
}
function countsText(p, s) {
  return `<span>👍❤️ ${p.likes + (s.liked ? 1 : 0)}</span>
          <span><button class="show-comments">${p.comments.length} comments</button> · ${p.shares} shares</span>`;
}
function render(p) {
  state[p.id] = { liked: false };
  const el = document.createElement('article');
  el.className = 'card post';
  el.dataset.id = p.id;
  el.innerHTML = `
    <div class="post-head">
      <span class="avatar" style="--c:${p.color}">${initial(p.name)}</span>
      <div><a class="name" href="#">${esc(p.name)}</a><small>${p.time} · 🌐</small></div>
    </div>
    <p class="post-text">${esc(p.text)}</p>
    ${p.media ? `<div class="post-media" style="background:${p.media}" role="img" aria-label="Post image">${p.emoji}</div>` : ''}
    <div class="counts">${countsText(p, state[p.id])}</div>
    <div class="post-actions">
      <button class="like">👍 Like</button>
      <button class="comment-btn">💬 Comment</button>
      <button class="share">↪ Share</button>
    </div>
    <div class="comments" hidden>
      <div class="list">${p.comments.map(commentHTML).join('')}</div>
      <div class="comment-form"><input type="text" placeholder="Write a comment..." aria-label="Write a comment"></div>
    </div>`;
  feed.appendChild(el);
}
posts.forEach(render);

function refresh(el) {
  const p = posts.find(x => x.id == el.dataset.id);
  $('.counts', el).innerHTML = countsText(p, state[p.id]);
}
function toggleComments(el) {
  const box = $('.comments', el);
  box.hidden = !box.hidden;
  if (!box.hidden) $('input', box).focus();
}

feed.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const el = btn.closest('.post');
  const p = posts.find(x => x.id == el.dataset.id);
  if (btn.classList.contains('like')) {
    state[p.id].liked = !state[p.id].liked;
    btn.classList.toggle('liked', state[p.id].liked);
    refresh(el);
  } else if (btn.classList.contains('comment-btn') || btn.classList.contains('show-comments')) {
    toggleComments(el);
  } else if (btn.classList.contains('share')) {
    p.shares++; refresh(el); toast('Post shared');
  }
});

// Add a comment with Enter
feed.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.matches('.comment-form input')) return;
  const text = e.target.value.trim();
  if (!text) return;
  const el = e.target.closest('.post');
  const p = posts.find(x => x.id == el.dataset.id);
  const c = { name: 'You', text };
  p.comments.push(c);
  $('.list', el).insertAdjacentHTML('beforeend', commentHTML(c));
  e.target.value = '';
  refresh(el);
});

$('#composer-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.value.trim()) return;
  const p = { id: Date.now(), name: 'Your Name', color: '#1877f2', time: 'Just now', likes: 0, shares: 0, text: e.target.value.trim(), comments: [] };
  posts.unshift(p);
  render(p);
  feed.prepend(feed.lastElementChild);   // new post goes to the top
  e.target.value = '';
});

function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1600);
}

/* ---------- Dark mode toggle + persistence ---------- */
const root = document.documentElement;
const toggle = $('#theme-toggle');
function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  toggle.setAttribute('aria-checked', theme === 'dark');
  toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}
applyTheme(root.getAttribute('data-theme'));
toggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
});
