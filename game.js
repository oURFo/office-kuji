const pools = {
  work: {name:'今天也有準時下班', art:'office', prizes:[
    {name:'準時下班桌燈', count:1, art:'lamp'},
    {name:'會議結束馬克杯', count:1, art:'mug'},
    {name:'午休貓咪頸枕', count:1, art:'pillow'},
    {name:'先喝咖啡杯墊', count:10, art:'coaster'},
    {name:'今日已讀貼紙組', count:15, art:'stickers'},
    {name:'貓咪伸縮證件扣', count:22, art:'work-badge'},
    {name:'貓掌桌面理線座', count:30, art:'work-cable'},
    {name:'午睡貓咪便利貼', count:40, art:'work-memo'}
  ]},
  tea: {name:'草莓茶水間', art:'tea-collection', prizes:[
    {name:'草莓午後小夜燈', count:1, art:'tea-light'},
    {name:'草莓拿鐵玻璃杯', count:1, art:'tea-latte'},
    {name:'草莓午茶抱枕', count:1, art:'tea-cushion'},
    {name:'雙草莓刺繡杯墊', count:10, art:'tea-mat'},
    {name:'茶水間便條貼', count:15, art:'tea-notes'},
    {name:'草莓造型濾茶器', count:22, art:'tea-infuser'},
    {name:'格紋草莓束口袋', count:30, art:'tea-pouch'},
    {name:'草莓藤蔓紙膠帶', count:40, art:'tea-washi'}
  ]},
  snow: {name:'雪地動物', art:'snow-collection', prizes:[
    {name:'圍巾小企鵝娃娃', count:1, art:'snow-penguin'},
    {name:'北極熊陶瓷蓋杯', count:1, art:'snow-bear-mug'},
    {name:'北極狐毛絨暖水袋', count:1, art:'snow-fox-warmer'},
    {name:'小海豹壓克力鑰匙圈', count:10, art:'snow-seal-keyring'},
    {name:'雪地動物貼紙組', count:15, art:'snow-stickers'},
    {name:'企鵝毛帽鑰匙套', count:22, art:'snow-key-cover'},
    {name:'雪花毛絨襪', count:30, art:'snow-socks'},
    {name:'雪地動物索引貼', count:40, art:'snow-flags'}
  ]}
};
const interval = 600_000;
const limit = 6;
const saveKey = 'office-kuji-v1';
const saveVersion = 2;
const oldCapacity = {work:[1,3,6,15,25], tea:[2,4,8,14,22]};
const initialPool = id => pools[id].prizes.map(prize => prize.count);
const sumStock = stock => stock.reduce((sum, count) => sum + count, 0);
const capacity = id => sumStock(initialPool(id));
const freshPool = id => ({stock:initialPool(id), result:null});
const fresh = () => ({
  version:saveVersion, chances:limit, since:Date.now(),
  pools:Object.fromEntries(Object.keys(pools).map(id => [id,freshPool(id)])),
  active:'work', pending:null, history:[]
});
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (!data) return fresh();
    const game = data.pools ? data : {
      ...data, active:'work', pools:{work:{stock:data.pool,result:data.result}},
      pending:data.pending == null ? null : {pool:'work',index:data.pending,locked:false,progress:0},
      history:data.history.map(entry => ({...entry,pool:'work'}))
    };
    for (const id of Object.keys(pools)) {
      const previous = game.pools[id];
      if (!previous) game.pools[id] = freshPool(id);
      else if (game.version !== saveVersion && oldCapacity[id]) {
        const withdrawn = oldCapacity[id].map((count,i) => count - previous.stock[i]);
        const expanded = initialPool(id).map((count,i) => count - (withdrawn[i] ?? 0));
        if (expanded.some(count => count < 0)) {
          // Close a round that has already awarded more of a tier than the new allocation.
          previous.stock = initialPool(id);
          if (game.pending?.pool === id && game.pending.locked) previous.stock[game.pending.index]--;
        } else {
          previous.stock = expanded;
        }
      }
    }
    game.version = saveVersion;
    return game;
  } catch { return fresh(); }
}
let state = load();
const requestedPage = location.hash.slice(1);
let page = ['home','pool','records'].includes(requestedPage) ? requestedPage :
  state.pending ? 'pool' : 'home';
let revealing = false;
let showResult = false;
const screen = document.querySelector('#screen');
const dialog = document.querySelector('#odds');
const localPreview = location.protocol === 'file:' ||
  ['localhost','127.0.0.1','[::1]'].includes(location.hostname);

const asset = name => 'assets/' + name + '.webp';
const rank = index => String.fromCharCode(65 + index) + ' 賞';
const current = () => state.pools[state.active];
const remaining = (id = state.active) => sumStock(state.pools[id].stock);
const image = (name, alt = '') => '<img src="' + asset(name) + '" alt="' + alt + '" draggable="false">';
const button = (action, label, style = 'soft', disabled = false) =>
  '<button class="' + style + '" data-action="' + action + '"' + (disabled ? ' disabled' : '') + '>' + label + '</button>';
if (localPreview) {
  document.querySelector('.wallet').insertAdjacentHTML('beforeend', button('advance','測試快轉 +10 分鐘','test'));
}
function accrue(now = Date.now()) {
  if (state.chances >= limit) return;
  const gained = Math.floor((now - state.since) / interval);
  if (gained <= 0) return;
  state.chances = Math.min(limit, state.chances + gained);
  state.since = state.chances === limit ? now : state.since + gained * interval;
}
function save() {
  try { localStorage.setItem(saveKey, JSON.stringify(state)); }
  catch { /* Continue playing when storage is disabled. */ }
}
function updateWallet() {
  document.querySelector('#count').textContent = state.chances;
  const seconds = Math.min(600, Math.max(0, Math.ceil((state.since + interval - Date.now()) / 1000)));
  const time = [Math.floor(seconds / 60), seconds % 60].map(number => String(number).padStart(2, '0')).join(':');
  document.querySelector('#clock').textContent = state.chances === limit ? '已存滿抽獎機會' : '下次機會 ' + time;
}
function updateOdds() {
  dialog.dataset.pool = state.active;
  const pending = state.pending;
  const held = pending?.locked && pending.pool === state.active;
  const total = remaining() + Number(Boolean(held));
  document.querySelector('#odds-title').textContent = pools[state.active].name + '｜獎項板';
  const rows = pools[state.active].prizes.map((prize, i) => {
    const count = current().stock[i] + Number(Boolean(held && pending.index === i));
    const pasted = prize.count - count;
    const percent = total ? new Intl.NumberFormat('zh-TW', {style:'percent', maximumFractionDigits:2}).format(count / total) : '—';
    const slots = Array.from({length:prize.count}, (_, slot) => {
      const number = String(slot + 1).padStart(2, '0');
      if (slot < pasted) {
        return '<li class="board-slot filled" aria-label="第 ' + number + ' 格，已開出"><b>' + rank(i) + '</b></li>';
      }
      return '<li class="board-slot" aria-label="第 ' + number + ' 格，尚未開出">' + number + '</li>';
    }).join('');
    return '<section class="board-row"><div class="board-item">' + image(prize.art) + '<div><h3>' +
      rank(i) + '・' + prize.name + '</h3><small>剩餘 ' + count + '／' + prize.count +
      ' 張 · 目前 ' + percent + '</small></div></div><ol class="board-slots">' + slots + '</ol></section>';
  }).join('');
  document.querySelector('#odds-list').innerHTML = '<div class="board-meta"><span>剩餘 ' + total +
    '／' + capacity(state.active) + ' 張</span><span>開出的半券會貼在對應獎項</span></div>' + rows;
}
function home() {
  const cards = Object.entries(pools).map(([id, pool]) => {
    const preview = pool.prizes.map(prize => '<li>' + image(prize.art, prize.name) + '</li>').join('');
    return '<article class="pool-card" data-pool="' + id + '">' + image(pool.art, pool.name) +
      '<div class="pool-copy"><p class="kicker">剩餘 ' + remaining(id) + '／' + capacity(id) + ' 張</p><h2>' + pool.name +
      '</h2><ul class="pool-prize-preview" aria-label="本池獎品">' + preview +
      '</ul><button class="primary" data-action="pool" data-pool="' + id + '">進入獎池</button></div></article>';
  }).join('');
  const resume = state.pending ? button('resume', '繼續處理「' + pools[state.pending.pool].name + '」的籤票') : '';
  return '<div class="section-head"><h1>抽獎池</h1></div>' + resume + '<div class="pool-grid">' + cards + '</div>';
}
function boxArt() {
  const tickets = Array.from({length:Math.min(12,remaining())}, () =>
    '<i class="loose-ticket" aria-hidden="true"></i>').join('');
  return '<button class="box-view" id="box" data-action="draw" aria-label="抽獎箱，滑動翻籤或直接點選一張票">' +
    '<div class="box-model"><div class="box-floor"></div><div class="box-back"></div>' +
    '<div class="box-side at-left"></div><div class="box-side at-right"></div>' + tickets +
    '<div class="box-front"></div></div></button>';
}
function ticketArt(pending, prize) {
  const strips = '<i></i>'.repeat(56);
  return '<div class="tear-stage"><div class="tear-ticket" id="ticket" style="--peel:' + pending.progress +
    '"><div class="prize-print" aria-hidden="true"><div class="prize-ink"><b>' + rank(pending.index) + '</b><strong>' +
    prize.name + '</strong></div></div><div class="paper-mesh" aria-hidden="true">' + strips + '</div>' +
    '<div class="tear-tab" aria-hidden="true">←</div></div></div>' +
    '<p class="hint" id="tear-hint">' + (pending.locked ? '這張籤票已鎖定，抓住紙片繼續向左拉。' :
      '從右側紙舌向左拉，掀開粉色紙片。') + '</p>' +
    '<div class="actions">' + (pending.locked ? '' : button('return','放回重抽')) +
    button('reveal','揭開籤票','primary') + '</div>';
}
function paintPaper(ticket, progress, lift = 0) {
  const mesh = ticket.querySelector('.paper-mesh');
  const width = mesh.clientWidth;
  if (!width) return;
  const step = width / mesh.children.length;
  mesh.style.setProperty('--print-width', width + 'px');
  const front = progress * width;
  const radius = width * (.065 + .022 * lift);
  const bend = Math.PI * (.78 + .09 * lift);
  const detached = Math.max(0, (progress - .96) / .04);
  ticket.style.setProperty('--reveal', Math.max(0, Math.min(100, (progress * 78 - 2) / 74 * 100)) + '%');
  ticket.style.setProperty('--peel',progress);
  mesh.style.opacity = progress >= 1 ? 0 : 1;
  for (let i = 0; i < mesh.children.length; i++) {
    const x = i * step;
    const peeled = Math.max(0, front - x);
    const angle = Math.min(bend, peeled / radius);
    const tail = Math.max(0, peeled - radius * bend);
    const position = peeled ? front - radius * Math.sin(angle) - tail * Math.cos(angle) : x;
    const height = radius * (1 - Math.cos(angle)) + tail * Math.sin(angle);
    const strip = mesh.children[i];
    const stripWidth = Math.min(step + .85, width - x);
    strip.style.width = stripWidth + 'px';
    strip.style.setProperty('--print-offset', (x + stripWidth - width) + 'px');
    strip.style.transform = 'translate3d(' + (-position - detached * 15) + 'px,0,' +
      (height + 2) + 'px) rotateY(' + (-angle) + 'rad)';
    strip.style.setProperty('--shade', Math.min(.26, Math.abs(Math.sin(angle)) * .25));
  }
}
function pool() {
  const selected = pools[state.active];
  const pending = state.pending;
  const total = remaining();
  let content;
  if (pending && pending.pool === state.active) {
    content = ticketArt(pending, selected.prizes[pending.index]);
  } else if (pending) {
    content = '<p class="hint">你在「' + pools[pending.pool].name + '」還有一張待處理的籤票。</p>' +
      button('resume','回到待開獎的籤票','primary');
  } else if (showResult && current().result !== null) {
    const i = current().result;
    const prize = selected.prizes[i];
    content = '<div class="result"><p class="rank">' + rank(i) + '</p><h2>' + prize.name + '</h2>' +
      image(prize.art,prize.name) + '</div><div class="actions">' + button('odds','看半券貼上獎項板') + button('records','查看獎品紀錄') +
      (total ? button('again','回到抽獎箱','primary') : button('reset','開啟下一輪','primary')) + '</div>';
  } else if (!total) {
    content = '<h2>本輪抽完</h2><p class="hint">' + capacity(state.active) + ' 張籤都開獎了。</p>' + button('reset','開啟下一輪','primary');
  } else {
    content = boxArt() + '<p class="hint">' +
      (state.chances ? '在箱內滑動翻籤，點選想抽的那張票' : '等待下一次抽獎機會，仍可滑動翻籤') +
      '</p>' + button('draw','抽一張','primary',!state.chances);
  }
  return '<section class="game" data-pool="' + state.active + '">' + button('home','‹ 返回獎池','back') +
    '<div class="game-head"><div><div class="kicker">剩餘 ' + total + '／' + capacity(state.active) + ' 張</div><h1>' +
    selected.name + '</h1></div>' + button('odds','查看獎項板') + '</div><div class="stage" aria-label="抽獎區">' +
    content + '</div></section>';
}
function records() {
  const list = Object.entries(pools).flatMap(([id, pool]) => pool.prizes.map((prize,i) => {
    const entries = state.history.filter(entry => entry.pool === id && entry.index === i).reverse();
    if (!entries.length) return '';
    return '<details class="entry"><summary>' + image(prize.art,prize.name) +
      '<div><strong>' + rank(i) + '・' + prize.name + '</strong><small>' + pool.name + ' · 最近 ' +
      new Date(entries[0].date).toLocaleString('zh-TW') + '</small></div><span class="qty">× ' +
      entries.length + '</span></summary><ul>' + entries.map(entry =>
        '<li>' + new Date(entry.date).toLocaleString('zh-TW') + '</li>').join('') + '</ul></details>';
  })).join('');
  return '<div class="section-head"><h2>獎品紀錄</h2><span>共取得 ' + state.history.length +
    ' 件</span></div><div class="list">' + (list || '<p class="empty">還沒有獎品。開出的獎品會收藏在這裡。</p>') + '</div>';
}
function render() {
  updateWallet();
  document.querySelector('#home-tab').setAttribute('aria-current', page !== 'records');
  document.querySelector('#records-tab').setAttribute('aria-current', page === 'records');
  screen.innerHTML = page === 'pool' ? pool() : page === 'records' ? records() : home();
  if (dialog.open) updateOdds();
  attachGestures();
}
function navigate(next) {
  page = next;
  showResult = false;
  history.replaceState(null, '', '#' + next);
  render();
}
function draw(selectedIndex) {
  const total = remaining();
  if (!state.chances || state.pending || !total) return false;
  let pick = Math.floor(Math.random() * total);
  const index = selectedIndex ?? current().stock.findIndex(count => (pick -= count) < 0);
  state.pending = {pool:state.active,index,locked:false,progress:0};
  current().result = null;
  showResult = false;
  sound(92);
  return true;
}
function lockTicket() {
  const pending = state.pending;
  if (!pending || pending.pool !== state.active) return false;
  if (pending.locked) return true;
  accrue();
  if (!state.chances) return false;
  if (state.chances === limit) state.since = Date.now();
  state.chances--;
  current().stock[pending.index]--;
  pending.locked = true;
  save();
  updateWallet();
  document.querySelector('[data-action=return]')?.remove();
  document.querySelector('#tear-hint').textContent = '已鎖定這張籤票，抓住紙片繼續向左拉。';
  return true;
}
function reveal() {
  if (revealing || !lockTicket()) return;
  const {index,pool,progress} = state.pending;
  state.pending = null;
  current().result = index;
  showResult = true;
  state.history.push({index,pool,date:Date.now()});
  save();
  const ticket = document.querySelector('#ticket');
  if (!ticket) { render(); return; }
  revealing = true;
  ticket.classList.remove('dragging');
  sound(210);
  const finish = () => { revealing = false; render(); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
  const start = performance.now();
  const duration = Math.max(150,(1 - progress) * 640);
  function animate(now) {
    const elapsed = Math.min(1,(now - start) / duration);
    paintPaper(ticket,progress + (1 - progress) * (1 - (1 - elapsed) ** 2));
    if (elapsed < 1) requestAnimationFrame(animate);
    else setTimeout(finish,330);
  }
  requestAnimationFrame(animate);
}
document.addEventListener('click', event => {
  const target = event.target.closest('button[data-action]');
  const action = target?.dataset.action;
  if (!action || revealing) return;
  accrue();
  switch (action) {
    case 'home': case 'records': navigate(action); break;
    case 'pool':
      if (Object.hasOwn(pools, target.dataset.pool)) state.active = target.dataset.pool;
      navigate('pool');
      break;
    case 'resume':
      if (state.pending) { state.active = state.pending.pool; navigate('pool'); }
      break;
    case 'odds': updateOdds(); dialog.showModal(); break;
    case 'close': dialog.close(); break;
    case 'advance':
      if (!localPreview) break;
      if (state.chances < limit) state.since -= interval;
      accrue();
      if (!state.pending || state.pending.pool !== state.active || page !== 'pool') render();
      else updateWallet();
      break;
    case 'again': showResult = false; render(); break;
    case 'draw': {
      const box = document.querySelector('#box');
      if (box?.drawTicket) box.drawTicket();
      else if (draw()) render();
      break;
    }
    case 'return':
      if (state.pending && !state.pending.locked) { state.pending = null; render(); }
      break;
    case 'reveal': reveal(); return;
    case 'reset':
      if (!remaining() && !state.pending) { state.pools[state.active] = freshPool(state.active); render(); }
      break;
  }
  save();
});
let audio;
function sound(duration) {
  try {
    audio ||= new AudioContext();
    if (audio.state === 'suspended') void audio.resume().catch(() => {});
    const size = Math.round(audio.sampleRate * duration / 1000);
    const buffer = audio.createBuffer(1,size,audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 2;
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    filter.type = 'bandpass';
    filter.frequency.value = 1750;
    gain.gain.value = .1;
    source.buffer = buffer;
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start();
  } catch { /* Animation still works without audio. */ }
}
function attachBox(box) {
  const model = box.querySelector('.box-model');
  const floor = box.querySelector('.box-floor');
  const stock = current().stock.flatMap((count,i) => Array(count).fill(i));
  const cards = [...box.querySelectorAll('.loose-ticket')].map((element,i) => {
    const pick = Math.floor(Math.random() * stock.length);
    const [prize] = stock.splice(pick,1);
    return {
      element, prize,
      x:((i % 4) - 1.5) * floor.offsetWidth * .205 + (Math.random() - .5) * 12,
      z:(Math.floor(i / 4) - 1) * floor.offsetHeight * .27 + (Math.random() - .5) * 13,
      lift:0, pitch:72 + Math.random() * 24, yaw:Math.random() * 52 - 26,
      vx:0,vz:0,vy:0,spin:0,twist:0
    };
  });
  let pointer, pressedCard, dragX, dragY, lastX, lastY, moved, nextSound;
  let frame, lastFrame = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function paint(card) {
    card.element.style.transform = 'translate(-50%,-50%) translate3d(' + card.x +
      'px,' + (-card.lift) + 'px,' + card.z + 'px) rotateY(' + card.yaw +
      'deg) rotateX(' + card.pitch + 'deg)';
  }
  cards.forEach(paint);

  function animate(now) {
    frame = undefined;
    if (!box.isConnected || revealing) return;
    const dt = Math.min(2, lastFrame ? (now - lastFrame) / 16.67 : 1);
    lastFrame = now;
    const xLimit = floor.offsetWidth * .39;
    const zLimit = floor.offsetHeight * .4;
    let moving = false;
    for (const card of cards) {
      card.x += card.vx * dt;
      card.z += card.vz * dt;
      if (Math.abs(card.x) > xLimit) {
        card.x = Math.sign(card.x) * xLimit;
        card.vx *= -.48;
      }
      if (Math.abs(card.z) > zLimit) {
        card.z = Math.sign(card.z) * zLimit;
        card.vz *= -.48;
      }
      card.vx *= .9 ** dt;
      card.vz *= .9 ** dt;
      card.lift = Math.max(0,card.lift + card.vy * dt);
      if (card.lift > 0) card.vy -= .88 * dt;
      else card.vy = card.vy < -2 ? -card.vy * .28 : 0;
      card.pitch += card.spin * dt;
      card.yaw += card.twist * dt;
      card.spin *= .91 ** dt;
      card.twist *= .94 ** dt;
      if (!card.lift && Math.abs(card.spin) < 3) {
        const flat = 90 + 180 * Math.round((card.pitch - 90) / 180);
        card.pitch += (flat - card.pitch) * .22 * dt;
        moving ||= Math.abs(flat - card.pitch) > .35;
      }
      moving ||= card.lift > 0 || Math.abs(card.vx) + Math.abs(card.vz) + Math.abs(card.spin) + Math.abs(card.twist) > .15;
      paint(card);
    }
    if (moving) frame = requestAnimationFrame(animate);
    else lastFrame = 0;
  }

  function launch(card) {
    if (!draw(card?.prize)) return;
    save();
    if (!card || reduced || !card.element.animate) { render(); return; }
    revealing = true;
    const source = card.element.getBoundingClientRect();
    const destination = box.getBoundingClientRect();
    const flyer = document.createElement('i');
    flyer.className = 'flying-ticket';
    flyer.style.left = (source.left - destination.left) + 'px';
    flyer.style.top = (source.top - destination.top) + 'px';
    flyer.style.width = Math.max(source.width,30) + 'px';
    flyer.style.height = Math.max(source.height,16) + 'px';
    const dx = destination.width / 2 - (source.left - destination.left + source.width / 2);
    const dy = destination.height * .29 - (source.top - destination.top + source.height / 2);
    card.element.style.visibility = 'hidden';
    box.append(flyer);
    const flight = flyer.animate([
      {transform:'translate(0,0) scale(1)', opacity:1},
      {transform:'translate(' + dx * .58 + 'px,' + (dy - 36) + 'px) rotate(12deg) scale(1.24)', opacity:1, offset:.66},
      {transform:'translate(' + dx + 'px,' + dy + 'px) rotate(0deg) scale(1.45)', opacity:1}
    ],{duration:510,easing:'cubic-bezier(.2,.66,.32,1)',fill:'forwards'});
    const finish = () => { revealing = false; render(); };
    flight.finished.then(finish,finish);
  }
  box.drawTicket = () => launch(cards[Math.floor(Math.random() * cards.length)]);

  box.addEventListener('pointerdown', event => {
    if (pointer !== undefined || event.button !== 0 || revealing) return;
    pressedCard = cards.find(card => card.element === event.target);
    pointer = event.pointerId;
    dragX = 0; dragY = 0; moved = false; nextSound = 0;
    lastX = event.clientX; lastY = event.clientY;
    box.setPointerCapture(pointer);
  });
  box.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer || revealing) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX; lastY = event.clientY;
    dragX += dx; dragY += dy;
    if (!moved && Math.hypot(dragX,dragY) < 8) return;
    moved = true;
    if (reduced) return;
    box.classList.add('dragging');
    box.style.setProperty('--yaw', Math.max(-15,Math.min(15,dragX / 6)) + 'deg');
    box.style.setProperty('--pitch', Math.max(-9,Math.min(9,dragY / 8)) + 'deg');
    const force = Math.min(18,Math.hypot(dx,dy));
    for (const card of cards) {
      if (Math.random() > .82) continue;
      card.vx = Math.max(-14,Math.min(14,card.vx + dx * .3 + (Math.random() - .5) * force));
      card.vz = Math.max(-12,Math.min(12,card.vz + dy * .33 + (Math.random() - .5) * force));
      card.vy = Math.min(10,Math.max(card.vy,force * (.12 + Math.random() * .48)));
      card.spin = Math.max(-36,Math.min(36,card.spin + (Math.random() - .5) * force * 2.2));
      card.twist = Math.max(-21,Math.min(21,card.twist + (Math.random() - .5) * force));
    }
    if (frame === undefined) frame = requestAnimationFrame(animate);
    if (performance.now() > nextSound) { sound(85); nextSound = performance.now() + 160; }
  });
  function settle(event) {
    if (pointer !== event.pointerId) return;
    pointer = undefined;
    if (event.type !== 'pointerup') pressedCard = undefined;
    box.classList.remove('dragging');
    box.style.removeProperty('--yaw');
    box.style.removeProperty('--pitch');
  }
  box.addEventListener('pointerup',settle);
  box.addEventListener('pointercancel',settle);
  box.addEventListener('click',event => {
    event.stopPropagation();
    if (revealing || (moved && event.detail)) return;
    if (pressedCard && event.detail) launch(pressedCard);
    else box.drawTicket();
    pressedCard = undefined;
  });
}
function attachGestures() {
  const box = document.querySelector('#box');
  const ticket = document.querySelector('#ticket');
  if (box) attachBox(box);
  if (ticket) {
    paintPaper(ticket,state.pending.progress);
    let pointer, startX, startY, startProgress;
    ticket.addEventListener('pointerdown', event => {
      if (pointer !== undefined || event.button !== 0 || revealing || !state.pending) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startProgress = state.pending.progress;
      ticket.setPointerCapture(pointer);
      ticket.classList.add('dragging');
    });
    ticket.addEventListener('pointermove',event => {
      if (pointer !== event.pointerId || revealing || !state.pending) return;
      const vertical = event.clientY - startY;
      const delta = startX - event.clientX + Math.max(0,-vertical) * .3;
      if (delta < 5 && !state.pending.locked) return;
      const firstTear = !state.pending.locked;
      if (!lockTicket()) return;
      if (firstTear) sound(110);
      const progress = Math.min(1, startProgress + Math.max(0, delta) / (ticket.clientWidth * .62));
      const previous = state.pending.progress;
      state.pending.progress = Math.max(previous, progress);
      if (Math.floor(previous * 10) !== Math.floor(state.pending.progress * 10)) save();
      paintPaper(ticket,state.pending.progress,Math.min(1,Math.abs(vertical) / 95));
      if (state.pending.progress >= .97) reveal();
    });
    function release(event) {
      if (pointer !== event.pointerId) return;
      pointer = undefined;
      ticket.classList.remove('dragging');
      if (state.pending?.locked) save();
    }
    ticket.addEventListener('pointerup',release);
    ticket.addEventListener('pointercancel',release);
    ticket.addEventListener('lostpointercapture',release);
  }
}

accrue();
save();
render();
setInterval(() => {
  const previous = state.chances;
  accrue();
  if (state.chances !== previous) {
    save();
    if (page === 'pool' && !state.pending && !revealing) render();
  }
  updateWallet();
}, 1000);
addEventListener('resize', () => {
  const ticket = document.querySelector('#ticket');
  if (ticket && state.pending && !revealing) paintPaper(ticket,state.pending.progress);
});
addEventListener('storage',event => {
  if (event.key === saveKey) { state = load(); if (!revealing) render(); }
});

