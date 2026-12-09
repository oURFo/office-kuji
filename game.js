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
const permanentIds = Object.keys(pools);
const dailyCounts = [1,1,1,10,15,22,30,40];
const reserve = {
  sakura:['櫻花野餐','#f6d7e3',['賞櫻兔兔娃娃','櫻花野餐便當盒','櫻花手柄陶瓷杯','粉格野餐巾','櫻花花瓣鑰匙圈','兔兔琺瑯徽章','櫻花紙膠帶','落櫻貼紙組']],
  cosmos:['星空觀測所','#dce1f5',['太空貓咪娃娃','月球小夜燈','銀河隨行杯','星座筆袋','小行星鑰匙圈','星星琺瑯徽章','銀河紙膠帶','行星貼紙組']],
  forest:['蘑菇森林','#dfebd3',['蘑菇刺蝟娃娃','蘑菇桌燈','森林陶瓷杯','苔綠束口袋','橡實鑰匙圈','蕨葉琺瑯徽章','蘑菇紙膠帶','森林貼紙組']],
  ocean:['夏日水族館','#d4edf0',['魟魚娃娃','水母氣氛燈','貝殼玻璃杯','珊瑚布袋','海馬鑰匙圈','貝殼琺瑯徽章','海浪紙膠帶','水族館貼紙組']],
  bakery:['貓咪麵包坊','#f3dfcf',['可頌貓咪娃娃','麵包造型盤','擀麵棍隔熱手套','吐司收納袋','馬卡龍鑰匙圈','蝴蝶餅琺瑯徽章','糕點紙膠帶','麵包坊貼紙組']],
  rain:['青蛙雨天咖啡館','#d7e9dc',['雨衣青蛙娃娃','小鴨手柄雨傘','雨滴馬克杯','青蛙束口袋','小雲朵鑰匙圈','黃色雨靴徽章','雨滴紙膠帶','雨天貼紙組']],
  book:['貓頭鷹圖書館','#eadeec',['閱讀貓頭鷹娃娃','花布書套','貓頭鷹陶瓷杯','布製書籤組','迷你書本鑰匙圈','眼鏡琺瑯徽章','圖書館紙膠帶','貓頭鷹貼紙組']],
  lemon:['檸檬汽水攤','#f1edcc',['檸檬小雞娃娃','檸檬水玻璃壺','檸檬切片玻璃杯','柑橘收納袋','檸檬鑰匙圈','汽水瓶徽章','檸檬紙膠帶','柑橘貼紙組']],
  moon:['月兔祭典','#e7ddf4',['賞月兔兔娃娃','月兔小夜燈','月餅陶瓷盤','淡紫月亮袋','星兔鑰匙圈','月餅琺瑯徽章','夜空紙膠帶','祭典貼紙組']],
  garden:['街角花店','#f0ddd5',['雛菊小貓娃娃','鬱金香陶瓷花器','花灑造型杯','植物圖案手提袋','鬱金香鑰匙圈','雛菊琺瑯徽章','植物紙膠帶','花店貼紙組']],
  rail:['山城鐵道','#dce9db',['山城列車比例模型','月台琺瑯時鐘','列車長公仔','車票帆布收納袋','蒸汽火車鑰匙圈','鐵道號誌徽章','路線圖紙膠帶','鐵道貼紙組']],
  robot:['復古機器人工坊','#d5eee7',['復古機器人可動公仔','機器人桌燈','迷你工具盒','機器人工具包','齒輪鑰匙圈','機器人徽章','齒輪紙膠帶','工坊貼紙組']],
  coffee:['晨間咖啡吧','#f1dfd0',['奶油白滴漏咖啡機','復古手搖磨豆機','焦糖濃縮咖啡杯盤組','濾紙收納布袋','咖啡豆鑰匙圈','濃縮咖啡徽章','咖啡紙膠帶','咖啡吧貼紙組']],
  space:['登月任務','#dce4f5',['登月艇地景模型','火箭造型夜燈','太空鼠公仔','星系筆袋','人造衛星鑰匙圈','登月紀念徽章','軌道紙膠帶','太空任務貼紙組']],
  music:['街角唱片行','#f0dce6',['蜜桃粉手提黑膠唱盤','奶油白迷你藍牙喇叭','迷你唱片展示架','音符手提袋','黑膠鑰匙圈','耳機徽章','五線譜紙膠帶','唱片行貼紙組']],
  dino:['恐龍博物館','#dde9dd',['三角龍地景模型','琥珀化石擺件','幼龍公仔','化石圖案收納袋','菊石鑰匙圈','恐龍琺瑯徽章','化石紙膠帶','史前動物貼紙組']],
  toast:['奶油吐司廚房','#f6e9c9',['奶油黃雙槽烤麵包機','陶瓷奶油保鮮盤','吐司造型餐盤','格紋隔熱手套','奶油鑰匙圈','麵包琺瑯徽章','吐司紙膠帶','早餐貼紙組']],
  festival:['夜祭狐町','#eddae3',['祭典和服狐公仔','迷你鳥居模型','紙燈籠擺件','靛藍束口袋','白狐鑰匙圈','團扇琺瑯徽章','祭典紙膠帶','狐町貼紙組']],
  greenhouse:['玻璃溫室','#e0ead7',['玻璃溫室建築模型','桌上型植物生長燈','陶瓷仙人掌盆','園藝手套組','澆水壺鑰匙圈','蕨葉徽章','植物紙膠帶','溫室貼紙組']],
  cinema:['週末小電影院','#f4dfd7',['奶油白迷你投影機','復古電影院招牌燈','爆米花攤車公仔','爆米花收納袋','底片盤鑰匙圈','電影票徽章','底片紙膠帶','電影貼紙組']]

};
const reserveIds = Object.keys(reserve);
for (const [id,[name,color,names]] of Object.entries(reserve)) {
  pools[id] = {name,color,art:'daily-' + id + '-cover',prizes:names.map((name,i) =>
    ({name,count:dailyCounts[i],art:'daily-' + id + '-' + (i + 1)}))};
}
const dayMs = 86_400_000;
// Taipei 04:00 is 20:00 UTC on the previous calendar day.
const dayOffset = 4 * 3_600_000;
const reserveExpansionDay = Math.floor((Date.parse('2026-12-10T04:00:00+08:00') + dayOffset) / dayMs);
const originalReserveIds = reserveIds.slice(0,10);
function dailyOrder(cycle,ids) {
  const order = [...ids];
  let seed = (Math.imul(cycle ^ 0x7f4a7c15,0x85ebca6b) | 1) >>> 0;
  for (let i = order.length - 1; i > 0; i--) {
    seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
    const j = (seed >>> 0) % (i + 1);
    [order[i],order[j]] = [order[j],order[i]];
  }
  return order;
}
function dailyPool(now = Date.now()) {
  const day = Math.floor((now + dayOffset) / dayMs);
  const expanded = day >= reserveExpansionDay;
  const ids = expanded ? reserveIds : originalReserveIds;
  const elapsed = expanded ? day - reserveExpansionDay : day;
  const cycle = Math.floor(elapsed / ids.length);
  const seed = expanded ? reserveExpansionDay + cycle : cycle;
  const order = dailyOrder(seed,ids);
  const previous = expanded && cycle === 0
    ? dailyPool((reserveExpansionDay - 1) * dayMs - dayOffset).theme
    : dailyOrder(seed - 1,ids).at(-1);
  if (order[0] === previous) [order[0],order[1]] = [order[1],order[0]];
  const theme = order[elapsed - cycle * ids.length];
  return {id:day + ':' + theme,theme,next:(day + 1) * dayMs - dayOffset};
}
const themeId = id => id.split(':').at(-1);
const poolInfo = id => pools[themeId(id)];
let daily = dailyPool();
const interval = 600_000;
const limit = 24;
const saleValues = [10,8,6,2,1,1,1,1];
const decorationShop = {
  star:{name:'金色小星星',price:3},
  blossom:{name:'櫻花小花瓶',price:5},
  bow:{name:'莓粉蝴蝶結',price:3},
  lantern:{name:'櫻花小提燈',price:8,category:'light',effect:'warm'},
  plant:{name:'粉盆小多肉',price:5},
  books:{name:'迷你手帳',price:4},
  mushroomLamp:{name:'暖光蘑菇燈',price:6,category:'light',effect:'warm'},
  moonLamp:{name:'月牙夜燈',price:8,category:'light',effect:'cool'},
  fairyLights:{name:'暖白小燈串',price:4,category:'light',effect:'garland'},
  lawn:{name:'野花小草皮',price:2,category:'ground',effect:'ground'},
  mossRocks:{name:'苔蘚造景石',price:3,category:'ground',effect:'ground'},
  stonePath:{name:'花園踏石步道',price:5,category:'ground',effect:'ground'}
};
const decorationCategories = {light:'燈光',ground:'草皮與造景',general:'其他小物'};
const cabinetDepths = {door:'櫃門',front:'前層',middle:'中層',back:'後層'};
const saveKey = 'office-kuji-v1';
const saveVersion = 2;
const oldCapacity = {work:[1,3,6,15,25], tea:[2,4,8,14,22]};
const initialPool = id => poolInfo(id).prizes.map(prize => prize.count);
const sumStock = stock => stock.reduce((sum, count) => sum + count, 0);
const capacity = id => sumStock(initialPool(id));
const freshPool = id => ({stock:initialPool(id), result:null});
const fresh = () => ({
  version:saveVersion, chances:limit, chanceLimit:limit, since:Date.now(),
  pools:Object.fromEntries([...permanentIds,daily.id].map(id => [id,freshPool(id)])),
  active:'work', pending:null, history:[]
});
function nextCabinetSlot(occupied) {
  let slot = 0;
  while (occupied.has(slot)) slot++;
  return slot;
}
function cabinetItems(game) {
  const items = new Map();
  const unplaced = [];
  for (const reward of game.history) {
    if (reward.status !== 'collected') continue;
    if (!Number.isSafeInteger(reward.slot) || reward.slot < 0 || items.has(reward.slot)) unplaced.push(reward);
    else items.set(reward.slot,reward);
  }
  for (const reward of unplaced) {
    reward.slot = nextCabinetSlot(items);
    items.set(reward.slot,reward);
  }
  return items;
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(saveKey));
    if (!data) return fresh();
    const game = data.pools ? data : {
      ...data, active:'work', pools:{work:{stock:data.pool,result:data.result}},
      pending:data.pending == null ? null : {pool:'work',index:data.pending,locked:false,progress:0},
      history:data.history.map(entry => ({...entry,pool:'work'}))
    };
    for (const id of permanentIds) {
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
    if (!game.pools[daily.id]) game.pools[daily.id] = freshPool(daily.id);
    if (!game.pools[game.active] || !poolInfo(game.active)) game.active = game.pending?.pool ?? 'work';
    const previousLimit = game.chanceLimit ?? 6;
    if (previousLimit < limit && game.chances >= previousLimit) game.since = Date.now();
    game.chanceLimit = limit;
    game.version = saveVersion;
    cabinetItems(game);
    return game;
  } catch { return fresh(); }
}
let state = load();
const requestedPage = location.hash.slice(1);
let page = ['home','pool','records','catalog','collection'].includes(requestedPage) ? requestedPage :
  state.pending ? 'pool' : 'home';
let revealing = false;
let showResult = false;
let cabinetSelection = null;
let viewedCabinet = null;
let selectedDecoration = null;
let selectedDepth = 'front';
let decorationNotice = '';
let cabinetRemoval = null;
const screen = document.querySelector('#screen');
document.querySelector('#count-limit').textContent = '／' + limit;
const dialog = document.querySelector('#odds');
const sideMenu = document.querySelector('#side-menu');
const cabinetDialog = document.querySelector('#cabinet-detail');
const cabinetEditor = document.querySelector('#cabinet-editor');
const cabinetWarning = document.querySelector('#cabinet-warning');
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
  state.localCabinetGrant ??= 3000;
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
  dialog.dataset.pool = themeId(state.active);
  dialog.style.cssText = poolSkin(state.active);
  const pending = state.pending;
  const held = pending?.locked && pending.pool === state.active;
  const total = remaining() + Number(Boolean(held));
  document.querySelector('#odds-title').textContent = poolInfo(state.active).name + '｜獎項板';
  const rows = poolInfo(state.active).prizes.map((prize, i) => {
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
function poolSkin(id) {
  const info = poolInfo(id);
  if (!info.color) return '';
  return '--daily-color:' + info.color + ';--box-front-art:url(' + asset(info.art) +
    ');--ticket-cover-art:url(' + asset(info.prizes[7].art) + ');--ticket-back-art:url(' + asset(info.prizes[6].art) + ')';
}
function poolLink(id, label = '進入獎池') {
  return '<button class="primary" data-action="pool" data-pool="' + id + '">' + label + '</button>';
}
function poolCard(id, featured = false) {
  const info = poolInfo(id);
  const preview = info.prizes.map(prize => '<li>' + image(prize.art,prize.name) + '</li>').join('');
  return '<article class="pool-card' + (featured ? ' daily-feature' : '') + '" data-pool="' + themeId(id) +
    '" style="' + poolSkin(id) + '">' + image(info.art,info.name) +
    '<div class="pool-copy"><p class="kicker">剩餘 ' + remaining(id) + '／' + capacity(id) + ' 張</p><h2>' + info.name +
    '</h2><ul class="pool-prize-preview" aria-label="本池獎品">' + preview + '</ul>' + poolLink(id) + '</div></article>';
}
function home() {
  const resume = state.pending ? button('resume','繼續處理「' + poolInfo(state.pending.pool).name + '」的籤票') : '';
  return '<div class="section-head"><h1>本日一番賞</h1></div>' + resume + poolCard(daily.id,true) +
    '<div class="section-head"><h2>常態一番賞</h2></div><div class="pool-grid">' +
    permanentIds.map(id => poolCard(id)).join('') + '</div>';
}
function catalog() {
  const tile = (id, status, active) => {
    const info = poolInfo(id);
    return '<li class="catalog-tile' + (active ? '' : ' catalog-idle') + '">' + image(info.art,info.name) +
      '<div><small>' + status + '</small><h3>' + info.name + '</h3><p>A 賞 ' + info.prizes[0].name +
      '</p>' + (active ? poolLink(id,'進入') : '') + '</div></li>';
  };
  return '<div class="section-head"><h1>所有一番賞</h1>' + button('home','返回首頁') + '</div>' +
    '<div class="section-head"><h2>開放中</h2><span>共 4 池</span></div><ul class="catalog-grid">' +
    tile(daily.id,'本日',true) + permanentIds.map(id => tile(id,'常態',true)).join('') +
    '</ul><div class="section-head"><h2>備存獎池</h2></div><ul class="catalog-grid">' +
    reserveIds.filter(id => id !== daily.theme).map(id => tile(id,'未開放',false)).join('') + '</ul>';
}
function updateDaily(now = Date.now()) {
  const next = dailyPool(now);
  const changed = next.id !== daily.id;
  daily = next;
  if (!state.pools[daily.id]) state.pools[daily.id] = freshPool(daily.id);
  for (const id of Object.keys(state.pools)) {
    if (id.includes(':') && id !== daily.id && id !== state.active && id !== state.pending?.pool) delete state.pools[id];
  }
  return changed;
}
function updateCountdown(now = Date.now()) {
  const seconds = Math.max(0,Math.ceil((daily.next - now) / 1000));
  document.querySelector('#daily-countdown').textContent = [
    Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60
  ].map(value => String(value).padStart(2,'0')).join(':');
}
function boxArt() {
  const tickets = Array.from({length:Math.min(24,remaining())}, () =>
    '<i class="loose-ticket" aria-hidden="true">' + '<span></span>'.repeat(4) + '</i>').join('');
  return '<button class="box-view" id="box" data-action="draw" aria-label="抽獎箱，滑動翻籤或直接點選一張票">' +
    '<div class="box-model"><div class="box-floor"></div><div class="box-back"></div>' +
    '<div class="box-side at-left"></div><div class="box-side at-right"></div>' + tickets +
    '<div class="box-front"></div></div><span class="box-hit-surface" aria-hidden="true"></span></button>';
}
function ticketArt(pending, prize) {
  const strips = '<i></i>'.repeat(56);
  return '<div class="tear-stage"><div class="tear-ticket" id="ticket" style="--peel:' + pending.progress +
    '"><div class="prize-print" aria-hidden="true"><div class="prize-ink"><b>' + rank(pending.index) + '</b><strong>' +
    prize.name + '</strong></div></div><div class="paper-mesh" aria-hidden="true">' + strips + '</div>' +
    '<div class="tear-tab" aria-hidden="true">←</div></div></div>' +
    '<p class="hint" id="tear-hint">' + (pending.locked ? '這張籤票已鎖定，抓住紙片繼續向左拉。' :
      '從右側紙舌向左拉，掀開票面。') + '</p>' +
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
  const selected = poolInfo(state.active);
  const pending = state.pending;
  const total = remaining();
  const isDaily = state.active.includes(':');
  const closed = isDaily && state.active !== daily.id;
  let content;
  if (pending && pending.pool === state.active) {
    content = ticketArt(pending, selected.prizes[pending.index]);
  } else if (pending) {
    content = '<p class="hint">你在「' + poolInfo(pending.pool).name + '」還有一張待處理的籤票。</p>' +
      button('resume','回到待開獎的籤票','primary');
  } else if (showResult && current().result !== null) {
    const i = current().result;
    const prize = selected.prizes[i];
    const rewardIndex = state.history.findLastIndex(entry => entry.pool === themeId(state.active) && entry.index === i);
    content = '<div class="result"><p class="rank">' + rank(i) + '</p><h2>' + prize.name + '</h2>' +
      image(prize.art,prize.name) + '</div>' + rewardActions(rewardIndex) + '<div class="actions">' + button('odds','看半券貼上獎項板') + button('records','查看獎品紀錄') +
      (closed ? button('home','返回首頁','primary') : total ? button('again','回到抽獎箱','primary') :
      isDaily ? button('home','返回首頁','primary') : button('reset','開啟下一輪','primary')) + '</div>';
  } else if (closed) {
    content = '<h2>這期本日一番賞已結束</h2>' + button('home','查看今天的獎池','primary');
  } else if (!total) {
    content = '<h2>本輪抽完</h2><p class="hint">' + capacity(state.active) + ' 張籤都開獎了。</p>' +
      (isDaily ? button('home','返回首頁','primary') : button('reset','開啟下一輪','primary'));
  } else {
    content = boxArt() + '<p class="hint">' +
      (state.chances ? '在箱內滑動翻籤，點選想抽的那張票' : '等待下一次抽獎機會，仍可滑動翻籤') +
      '</p>' + button('draw','抽一張','primary',!state.chances);
  }
  return '<section class="game" data-pool="' + themeId(state.active) + '" style="' + poolSkin(state.active) + '">' + button('home','‹ 返回獎池','back') +
    '<div class="game-head"><div><div class="kicker">剩餘 ' + total + '／' + capacity(state.active) + ' 張</div><h1>' +
    selected.name + '</h1></div>' + button('odds','查看獎項板') + '</div><div class="stage" aria-label="抽獎區">' +
    content + '</div></section>';
}
const rewardKey = reward => reward.pool + ':' + reward.index;
function collected(reward) {
  return state.history.some(entry => entry.status === 'collected' && rewardKey(entry) === rewardKey(reward));
}
function rewardActions(index) {
  const reward = state.history[index];
  if (!reward) return '';
  const value = saleValues[reward.index];
  if (reward.status === 'collected') return '<p class="reward-status" role="status">已放入收藏櫃</p>';
  if (reward.status === 'sold') return '<p class="reward-status" role="status">已販售 · 取得 ' + value + ' 金幣</p>';
  const store = collected(reward) ? '<span class="reward-full">已收藏此款</span>' :
    '<button class="soft" data-action="collect" data-entry="' + index + '">放入收藏櫃</button>';
  return '<div class="actions reward-actions">' + store + '<button class="soft sell-reward" data-action="sell" data-entry="' +
    index + '">販售 +' + value + ' 金幣</button></div>';
}
function records() {
  const groups = new Map();
  state.history.forEach((reward,index) => {
    const key = rewardKey(reward);
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(index);
  });
  const list = Object.entries(pools).flatMap(([id,pool]) => pool.prizes.map((prize,i) => {
    const entries = groups.get(id + ':' + i);
    if (!entries) return '';
    const latest = state.history[entries.at(-1)];
    return '<details class="entry" data-reward-group="' + id + ':' + i + '"><summary>' + image(prize.art,prize.name) +
      '<div><strong>' + rank(i) + '・' + prize.name + '</strong><small>' + pool.name + ' · 最近 ' +
      new Date(latest.date).toLocaleString('zh-TW') + '</small></div><span class="qty">× ' +
      entries.length + '</span></summary><ul class="reward-entries">' + entries.slice().reverse().map(index =>
        '<li><time>' + new Date(state.history[index].date).toLocaleString('zh-TW') + '</time>' +
        rewardActions(index) + '</li>').join('') + '</ul></details>';
  })).join('');
  return '<div class="section-head"><h2>獎品紀錄</h2><span>共取得 ' + state.history.length +
    ' 件</span></div><div class="list">' + (list || '<p class="empty">還沒有獎品。開出的獎品會記錄在這裡。</p>') + '</div>';
}
const cabinetRows = 3;
function cabinetColumnCount(items) {
  const last = Array.from(items.keys()).reduce((highest,slot) => Math.max(highest,slot),-1);
  return Math.max(2,state.cabinetColumns ?? 0,Math.ceil((last + 1) / cabinetRows));
}
function coinBalance() {
  const earned = state.history.reduce((total,reward) =>
    total + (reward.status === 'sold' ? saleValues[reward.index] : 0),0);
  const spent = (state.decorations ?? []).reduce((total,item) => total + (decorationShop[item.kind]?.price ?? 0),0);
  return earned - spent + (localPreview ? state.localCabinetGrant ?? 0 : 0);
}
function decorationPosition(item) {
  const effect = decorationShop[item.kind].effect;
  return {
    x:item.x ?? [.18,.5,.82][item.spot] ?? .5,
    y:item.y ?? (effect === 'garland' ? .22 : .76),
    depth:item.depth ?? 'front',
    size:item.size ?? 100
  };
}
function cabinetScene(reward,slot,editable = false) {
  const prize = reward && poolInfo(reward.pool).prizes[reward.index];
  const item = prize ? '<img class="cabinet-object" alt="' + prize.name + '" src="assets/cabinet-cutouts/' +
    prize.art + '.webp">' : '';
  const ornaments = (state.decorations ?? []).map((decoration,index) => {
    if (decoration.deleted || decoration.slot !== slot) return '';
    const product = decorationShop[decoration.kind];
    const {x,y,depth,size} = decorationPosition(decoration);
    const style = 'left:' + (x * 100) + '%;top:' + (y * 100) + '%;--item-scale:' + size / 100;
    const art = image('decor-' + decoration.kind,editable ? '' : product.name);
    const attrs = ' class="scene-decoration" data-effect="' + (product.effect ?? '') +
      '" data-depth="' + depth + '" style="' + style + '"';
    return editable ? '<button type="button"' + attrs + ' data-decoration="' + index + '" aria-label="' +
      product.name + '・' + cabinetDepths[depth] + '" aria-pressed="' + (index === selectedDecoration) +
      '">' + art + '</button>' : '<span' + attrs + '>' + art + '</span>';
  }).join('');
  return '<span class="cabinet-scene' + (editable ? ' editable-scene' : '') + '">' + item + ornaments + '</span>';
}
function collection() {
  const items = cabinetItems(state);
  const columns = cabinetColumnCount(items);
  const itemName = reward => poolInfo(reward.pool).prizes[reward.index].name;
  const groups = Array.from({length:columns},(_,column) => {
    const cells = Array.from({length:cabinetRows},(_,row) => {
      const slot = column * cabinetRows + row;
      const reward = items.get(slot);
      const prize = reward && poolInfo(reward.pool).prizes[reward.index];
      const label = '第 ' + (column + 1) + ' 組第 ' + (row + 1) + ' 格，' + (prize ? prize.name : '空櫃');
      const decorated = state.decorations?.some(item => item.slot === slot);
      return '<div class="cabinet-cell"><button class="cabinet-slot" data-action="cabinet-slot" data-slot="' + slot +
        '" aria-label="' + label + '" aria-pressed="' + (cabinetSelection === slot) +
        '"' + (!prize && cabinetSelection === null ? ' aria-disabled="true"' : '') + '>' + cabinetScene(reward,slot) +
        (prize ? '<span class="cabinet-label">' + prize.name + '</span>' :
          (!decorated || cabinetSelection !== null ?
            '<span class="cabinet-empty">' + (cabinetSelection === null ? '空櫃' : '放到這裡') + '</span>' : '')) +
        '</button><button class="cabinet-zoom" data-action="cabinet-zoom" data-slot="' + slot +
        '" aria-label="放大查看' + label + '">🔍</button></div>';
    }).join('');
    return '<div class="cabinet-column" role="group" aria-label="第 ' + (column + 1) + ' 組">' + cells + '</div>';
  }).join('');
  const selected = items.get(cabinetSelection);
  return '<div class="section-head"><h1>收藏櫃</h1><span>已收藏 ' + items.size + ' 款</span></div>' +
    '<p class="cabinet-instructions" role="status">' + (selected ?
      '已選取「' + itemName(selected) + '」。點空格移動，點另一件交換位置。' :
      '點獎品即可調整位置，往右滑可以看更多櫃子。') + '</p>' +
    '<div class="cabinet-room"><div class="cabinet-scroll" tabindex="0" aria-label="可橫向捲動的收藏櫃">' +
    '<div class="cabinet-track">' + groups +
    '<button class="cabinet-add soft" data-action="cabinet-extend">＋ 新增一組</button></div></div></div>';
}
function renderCabinetDetail() {
  const heading = document.querySelector('#cabinet-detail-title');
  const reward = cabinetItems(state).get(viewedCabinet);
  const prize = reward && poolInfo(reward.pool).prizes[reward.index];
  heading.textContent = '第 ' + (Math.floor(viewedCabinet / cabinetRows) + 1) + ' 組 · 第 ' +
    (viewedCabinet % cabinetRows + 1) + ' 格';
  const decorations = state.decorations ?? [];
  const selected = decorations[selectedDecoration];
  const available = decorations.map((item,index) => ({item,index})).filter(({item}) => !item.deleted && item.slot === null);
  const depths = Object.entries(cabinetDepths).map(([depth,label]) =>
    '<button class="soft decor-depth" data-action="decor-depth" data-depth="' + depth +
    '" aria-pressed="' + (depth === selectedDepth) + '">' + label + '</button>').join('');
  const inventory = available.length ? '<h3>已購買的小物</h3><div class="decor-grid">' +
    available.map(({item,index}) => decorationTile(item.kind,'decor-place',index,'放入櫃內',false)).join('') +
    '</div>' : '';
  const balance = coinBalance();
  const options = Object.entries(decorationCategories).map(([category,label]) => {
    const products = Object.entries(decorationShop).filter(([,product]) => (product.category ?? 'general') === category);
    return '<section class="decor-category"><h4>' + label + '</h4><div class="decor-grid">' +
      products.map(([kind,product]) => decorationTile(kind,'decor-buy',kind,'購買 · ' +
        product.price + ' 金幣',balance < product.price)).join('') + '</div></section>';
  }).join('');
  const placed = decorations.map((item,index) => {
    if (item.slot !== viewedCabinet) return '';
    const label = decorationShop[item.kind].name + ' · ' + cabinetDepths[decorationPosition(item).depth];
    return '<button class="soft decor-placed-item" data-action="decor-select" data-item="' + index +
      '" aria-pressed="' + (index === selectedDecoration) + '">' + label + '</button>';
  }).join('');
  const size = selected?.slot === viewedCabinet ? decorationPosition(selected).size : null;
  const edit = size !== null ?
    '<div class="decor-edit"><label for="decor-size">飾品大小</label><input id="decor-size" type="range" min="50" max="160" step="5" value="' +
      size + '"><output id="decor-size-value" for="decor-size">' + size + '%</output>' +
      button('decor-remove','刪除飾品','danger-action') + button('decor-done','完成編輯','primary') + '</div>' : '';
  const removePrize = prize ? '<div class="actions prize-removal">' + button('cabinet-reward-remove','移除藏品','danger-action') + '</div>' : '';
  cabinetEditor.innerHTML =
    '<div class="cabinet-preview editable-cabinet" tabindex="-1" aria-label="櫃內佈置區">' + cabinetScene(reward,viewedCabinet,true) +
    (prize ? '<span class="cabinet-label">' + prize.name + ' · 中層</span>' : '') + '</div>' +
    '<div class="actions decor-spots" aria-label="擺放深度">' + depths + '</div>' +
    (placed ? '<div class="actions decor-placed" aria-label="櫃內小物">' + placed + '</div>' : '') + edit + removePrize +
    '<p class="decor-feedback" role="status">' + (decorationNotice || '拖曳小物，或選取小物後點空位移動。用深度按鈕切換所在層，獎品固定在中層。') +
    '</p>' + inventory + '<div class="section-head decor-shop-heading"><h3>裝飾小物</h3><span>金幣 ' +
    balance + '</span></div>' + options;
}
function decorationTile(kind,action,id,label,disabled) {
  const product = decorationShop[kind];
  return '<div class="decor-option">' + image('decor-' + kind) + '<strong>' + product.name +
    '</strong><button class="soft" data-action="' + action + '" data-item="' + id + '"' +
    (disabled ? ' disabled' : '') + '>' + label + '</button></div>';
}
function handleDecoration(target,action) {
  if (viewedCabinet === null || !cabinetDialog.open) return;
  const slot = viewedCabinet;
  const depth = target.dataset.depth;
  const itemId = target.dataset.item;
  const index = selectedDecoration;
  if (action === 'decor-select') {
    if (selectDecoration(Number(itemId))) renderCabinetDetail();
    return;
  }
  if (action === 'decor-done') {
    decorDrag = null;
    selectedDecoration = null;
    decorationNotice = '已完成編輯。點選飾品可再調整。';
    renderCabinetDetail();
    cabinetEditor.querySelector('.editable-cabinet')?.focus({preventScroll:true});
    return;
  }
  if (action === 'decor-depth' && !Object.hasOwn(cabinetDepths,depth)) return;
  withLatestRewards(() => {
    if (!cabinetDialog.open || viewedCabinet !== slot) return;
    const decorations = state.decorations ??= [];
    const current = decorations[index];
    if (action === 'decor-depth') {
      selectedDepth = depth;
      if (current?.slot === slot) current.depth = depth;
      decorationNotice = (current?.slot === slot ? '已移到' : '新小物將放在') + cabinetDepths[depth] + '。';
    } else {
      let decoration;
      if (action === 'decor-buy') {
        const product = Object.hasOwn(decorationShop,itemId) && decorationShop[itemId];
        if (!product || coinBalance() < product.price) return;
        decoration = {kind:itemId,slot:null};
        decorations.push(decoration);
      } else {
        decoration = decorations[Number(itemId)];
        if (decoration?.slot !== null || decoration.deleted) return;
      }
      const count = decorations.filter(item => item.slot === slot && decorationPosition(item).depth === selectedDepth).length;
      decoration.x = .5 + (count % 3) * .11 - (count % 2) * .22;
      decoration.y = decorationShop[decoration.kind].effect === 'garland' ? .24 : .74;
      decoration.depth = selectedDepth;
      decoration.slot = slot;
      selectedDecoration = decorations.indexOf(decoration);
      decorationNotice = '已放到' + cabinetDepths[selectedDepth] + '，可拖曳調整位置。';
    }
    save();
    render();
  });
}
function prepareCabinetRemoval(action) {
  if (!cabinetDialog.open || viewedCabinet === null) return;
  const slot = viewedCabinet;
  const reward = cabinetItems(state).get(slot);
  const decoration = state.decorations?.[selectedDecoration];
  const removingPrize = action === 'cabinet-reward-remove';
  if (removingPrize ? !reward : decoration?.slot !== slot) return;
  cabinetRemoval = removingPrize ? {slot,reward} : {slot,item:selectedDecoration,kind:decoration.kind};
  document.querySelector('#cabinet-warning-title').textContent = removingPrize ? '移除藏品？' : '刪除飾品？';
  document.querySelector('#cabinet-warning-text').textContent = removingPrize ?
    '藏品會回到獎品紀錄。此櫃內的所有飾品都會永久刪除，金幣不會退回。' :
    '這件飾品會永久刪除，金幣不會退回。';
  document.querySelector('#cabinet-warning-confirm').textContent = removingPrize ? '確認移除' : '確認刪除';
  cabinetWarning.showModal();
}
function discardDecoration(item) {
  // Retain the purchase in the ledger so deletion never restores coins.
  item.deleted = true;
  item.slot = null;
}
function confirmCabinetRemoval() {
  const request = cabinetRemoval;
  if (!request || !cabinetWarning.open) return;
  cabinetRemoval = null;
  cabinetWarning.close();
  withLatestRewards(() => {
    if (!cabinetDialog.open || viewedCabinet !== request.slot) return;
    const decorations = state.decorations ?? [];
    if (request.reward) {
      const reward = cabinetItems(state).get(request.slot);
      if (!reward || rewardKey(reward) !== rewardKey(request.reward) || reward.date !== request.reward.date) return;
      delete reward.status;
      delete reward.slot;
      for (const item of decorations) {
        if (item.slot === request.slot) discardDecoration(item);
      }
      decorationNotice = '藏品已回到獎品紀錄，此櫃的飾品已刪除。';
    } else {
      const item = decorations[request.item];
      if (!item || item.deleted || item.kind !== request.kind || item.slot !== request.slot) return;
      discardDecoration(item);
      decorationNotice = '飾品已刪除，金幣不會退回。';
    }
    selectedDecoration = null;
    save();
    render();
  });
}
cabinetEditor.addEventListener('input',event => {
  if (event.target.id !== 'decor-size') return;
  const size = event.target.valueAsNumber;
  const sprite = cabinetEditor.querySelector('[data-decoration="' + selectedDecoration + '"]');
  sprite?.style.setProperty('--item-scale',size / 100);
  document.querySelector('#decor-size-value').value = size + '%';
});
cabinetEditor.addEventListener('change',event => {
  if (event.target.id !== 'decor-size') return;
  const size = event.target.valueAsNumber;
  const index = selectedDecoration;
  const slot = viewedCabinet;
  if (!Number.isFinite(size) || size < 50 || size > 160) return;
  withLatestRewards(() => {
    const item = state.decorations?.[index];
    if (!cabinetDialog.open || viewedCabinet !== slot || item?.slot !== slot || item.deleted) return;
    item.size = size;
    save();
    render();
    document.querySelector('#decor-size')?.focus({preventScroll:true});
  });
});
function selectDecoration(index) {
  const item = state.decorations?.[index];
  if (!item || item.slot !== viewedCabinet) return false;
  selectedDecoration = index;
  selectedDepth = decorationPosition(item).depth;
  decorationNotice = '已選取「' + decorationShop[item.kind].name + '」。拖曳或點空位移動。';
  return true;
}
const clampDecorationCoordinate = value => Math.max(.1,Math.min(.9,value));
function moveDecoration(index,x,y,restoreFocus = false) {
  const slot = viewedCabinet;
  withLatestRewards(() => {
    const item = state.decorations?.[index];
    if (!cabinetDialog.open || viewedCabinet !== slot || item?.slot !== slot) return;
    item.x = clampDecorationCoordinate(x);
    item.y = clampDecorationCoordinate(y);
    if (selectedDecoration === index) selectDecoration(index);
    save();
    render();
    if (restoreFocus) cabinetEditor.querySelector('[data-decoration="' + index + '"]')?.focus({preventScroll:true});
  });
}
let decorDrag;
cabinetEditor.addEventListener('pointerdown',event => {
  const preview = event.target.closest('.editable-cabinet');
  if (!preview || event.button !== 0 || decorDrag) return;
  const object = event.target.closest('[data-decoration]');
  const index = object ? Number(object.dataset.decoration) : selectedDecoration;
  if (index === null || !selectDecoration(index)) return;
  const sprite = object ?? preview.querySelector('[data-decoration="' + index + '"]');
  const position = decorationPosition(state.decorations[index]);
  decorDrag = {pointer:event.pointerId,index,preview,sprite,position,startX:event.clientX,startY:event.clientY,startedOnObject:Boolean(object)};
  preview.setPointerCapture(event.pointerId);
  event.preventDefault();
});
cabinetEditor.addEventListener('pointermove',event => {
  if (decorDrag?.pointer !== event.pointerId) return;
  const {preview,sprite,position,startX,startY,startedOnObject} = decorDrag;
  const rect = preview.getBoundingClientRect();
  const x = startedOnObject ? position.x + (event.clientX - startX) / rect.width : (event.clientX - rect.left) / rect.width;
  const y = startedOnObject ? position.y + (event.clientY - startY) / rect.height : (event.clientY - rect.top) / rect.height;
  sprite.style.left = clampDecorationCoordinate(x) * 100 + '%';
  sprite.style.top = clampDecorationCoordinate(y) * 100 + '%';
});
cabinetEditor.addEventListener('pointerup',event => {
  if (decorDrag?.pointer !== event.pointerId) return;
  const {index,preview,position,startX,startY,startedOnObject} = decorDrag;
  decorDrag = null;
  const dx = event.clientX - startX;
  const dy = event.clientY - startY;
  if (startedOnObject && Math.hypot(dx,dy) < 3) { renderCabinetDetail(); return; }
  const rect = preview.getBoundingClientRect();
  moveDecoration(index,startedOnObject ? position.x + dx / rect.width : (event.clientX - rect.left) / rect.width,
    startedOnObject ? position.y + dy / rect.height : (event.clientY - rect.top) / rect.height);
});
function cancelDecorationDrag(event) {
  if (decorDrag?.pointer !== event.pointerId) return;
  decorDrag = null;
  if (cabinetDialog.open) renderCabinetDetail();
}
cabinetEditor.addEventListener('pointercancel',cancelDecorationDrag);
cabinetEditor.addEventListener('lostpointercapture',cancelDecorationDrag);
cabinetEditor.addEventListener('keydown',event => {
  const object = event.target.closest('[data-decoration]');
  if (!object) return;
  const index = Number(object.dataset.decoration);
  const directions = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  const direction = directions[event.key];
  if (direction && selectDecoration(index)) {
    event.preventDefault();
    const {x,y} = decorationPosition(state.decorations[index]);
    moveDecoration(index,x + direction[0] * .025,y + direction[1] * .025,true);
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (selectDecoration(index)) {
      renderCabinetDetail();
      cabinetEditor.querySelector('[data-decoration="' + index + '"]')?.focus({preventScroll:true});
    }
  }
});
function handleCabinet(target,action) {
  const slot = Number(target.dataset.slot);
  if (action === 'cabinet-zoom') {
    if (!Number.isSafeInteger(slot) || slot < 0 || slot >= cabinetColumnCount(cabinetItems(state)) * cabinetRows) return;
    viewedCabinet = slot;
    selectedDecoration = null;
    selectedDepth = 'front';
    decorationNotice = '';
    renderCabinetDetail();
    cabinetDialog.showModal();
    return;
  }
  if (action === 'cabinet-extend') {
    state.cabinetColumns = cabinetColumnCount(cabinetItems(state)) + 1;
    save();
    render();
    const scroll = screen.querySelector('.cabinet-scroll');
    scroll.scrollLeft = scroll.scrollWidth;
    return;
  }
  if (!Number.isSafeInteger(slot) || slot < 0) return;
  const items = cabinetItems(state);
  if (slot >= cabinetColumnCount(items) * cabinetRows) return;
  if (cabinetSelection === slot) cabinetSelection = null;
  else if (cabinetSelection === null) {
    if (!items.has(slot)) return;
    cabinetSelection = slot;
  } else {
    const from = items.get(cabinetSelection);
    const to = items.get(slot);
    if (from) {
      from.slot = slot;
      if (to) to.slot = cabinetSelection;
      save();
    }
    cabinetSelection = null;
  }
  render();
  screen.querySelector('[data-slot="' + slot + '"]')?.focus({preventScroll:true});
}
function disposeReward(index,status) {
  const reward = state.history[index];
  if (!reward || reward.status || (status === 'collected' && collected(reward))) return;
  const slot = status === 'collected' ? nextCabinetSlot(cabinetItems(state)) : null;
  reward.status = status;
  if (slot !== null) reward.slot = slot;
  save();
}
function handleReward(target,action) {
  const index = Number(target.dataset.entry);
  if (!Number.isInteger(index) || index < 0) return;
  const expected = state.history[index];
  if (!expected) return;
  const group = target.closest('[data-reward-group]')?.dataset.rewardGroup;
  withLatestRewards(() => {
    const reward = state.history[index];
    if (reward && reward.date === expected.date && rewardKey(reward) === rewardKey(expected)) {
      disposeReward(index,action === 'collect' ? 'collected' : 'sold');
    }
    render();
    if (group && page === 'records') {
      const details = [...screen.querySelectorAll('[data-reward-group]')].find(item => item.dataset.rewardGroup === group);
      if (details) details.open = true;
    }
  });
}
function withLatestRewards(change) {
  const apply = () => {
    try { if (localStorage.getItem(saveKey)) state = load(); } catch {}
    change();
  };
  if (navigator.locks) void navigator.locks.request(saveKey + ':reward',apply).catch(apply);
  else apply();
}
function render() {
  const cabinetScroll = page === 'collection' ? screen.querySelector('.cabinet-scroll')?.scrollLeft : null;
  updateWallet();
  updateCountdown();
  document.querySelector('#coins').textContent = coinBalance();
  document.querySelector('#collection-tab').setAttribute('aria-current', page === 'collection');
  document.querySelector('#home-tab').setAttribute('aria-current', page === 'home' || page === 'pool');
  document.querySelector('#records-tab').setAttribute('aria-current', page === 'records');
  screen.innerHTML = page === 'pool' ? pool() : page === 'records' ? records() : page === 'catalog' ? catalog() : page === 'collection' ? collection() : home();
  if (cabinetScroll != null) screen.querySelector('.cabinet-scroll').scrollLeft = cabinetScroll;
  if (dialog.open) updateOdds();
  if (cabinetDialog.open) renderCabinetDetail();
  attachGestures();
}
function navigate(next) {
  if (sideMenu.open) sideMenu.close();
  cabinetSelection = null;
  page = next;
  showResult = false;
  history.replaceState(null, '', '#' + next);
  render();
  window.scrollTo(0,0);
}
function draw(selectedIndex) {
  if (state.active.includes(':') && state.active !== dailyPool().id) return false;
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
  state.history.push({index,pool:themeId(pool),date:Date.now()});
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
    case 'home': case 'records': case 'catalog': case 'collection': navigate(action); break;
    case 'menu': sideMenu.showModal(); return;
    case 'menu-close': sideMenu.close(); return;
    case 'cabinet-slot': case 'cabinet-extend': case 'cabinet-zoom': handleCabinet(target,action); return;
    case 'cabinet-detail-close': cabinetDialog.close(); return;
    case 'cabinet-reward-remove': case 'decor-remove': prepareCabinetRemoval(action); return;
    case 'cabinet-warning-cancel': cabinetWarning.close(); return;
    case 'cabinet-warning-confirm': confirmCabinetRemoval(); return;
    case 'decor-select': case 'decor-done': case 'decor-depth': case 'decor-buy': case 'decor-place':
      handleDecoration(target,action); return;
    case 'collect': case 'sell': handleReward(target,action); return;
    case 'pool':
      updateDaily();
      if (permanentIds.includes(target.dataset.pool) || target.dataset.pool === daily.id) {
        state.active = target.dataset.pool;
        navigate('pool');
      } else render();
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
      if (permanentIds.includes(state.active) && !remaining() && !state.pending) { state.pools[state.active] = freshPool(state.active); render(); }
      break;
  }
  save();
});
sideMenu.addEventListener('click',event => {
  if (event.target === sideMenu) sideMenu.close();
});
cabinetWarning.addEventListener('close',() => {
  if (!cabinetWarning.open) cabinetRemoval = null;
});
cabinetDialog.addEventListener('close',() => {
  const zoom = screen.querySelector('[data-action="cabinet-zoom"][data-slot="' + viewedCabinet + '"]');
  viewedCabinet = null;
  decorDrag = null;
  zoom?.focus({preventScroll:true});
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
  const floor = box.querySelector('.box-floor');
  const stock = current().stock.flatMap((count,i) => Array(count).fill(i));
  const elements = [...box.querySelectorAll('.loose-ticket')];
  const columns = Math.min(6,Math.ceil(Math.sqrt(elements.length * 1.5)));
  const rows = Math.ceil(elements.length / columns);
  const cards = elements.map((element,i) => {
    const pick = Math.floor(Math.random() * stock.length);
    const [prize] = stock.splice(pick,1);
    return {
      element, prize, corners:[...element.children],
      x:((i % columns) - (columns - 1) / 2) * floor.offsetWidth * .84 / columns + (Math.random() - .5) * 6,
      z:(Math.floor(i / columns) - (rows - 1) / 2) * floor.offsetHeight * .8 / rows + (Math.random() - .5) * 7,
      lift:0, pitch:78 + Math.random() * 24, yaw:Math.random() * 36 - 18,
      vx:0,vz:0,vy:0,spin:0,twist:0
    };
  });
  let pointer, pressedCard, hoveredCard, startX, startY, lastX, lastY, moved, nextSound;
  let lastPointerUp = -Infinity;
  let frame, lastFrame = 0, settleUntil = 0;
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
    }
    // Let settled tickets slide apart a little so the box does not collapse into one stack.
    const gapX = floor.offsetWidth * .13;
    const gapZ = floor.offsetHeight * .15;
    for (let i = 0; i < cards.length; i++) {
      const a = cards[i];
      if (a.lift > 2) continue;
      for (let j = i + 1; j < cards.length; j++) {
        const b = cards[j];
        if (b.lift > 2) continue;
        const dx = (a.x - b.x) / gapX;
        const dz = (a.z - b.z) / gapZ;
        const separation = Math.hypot(dx,dz);
        if (separation >= 1) continue;
        const push = (1 - separation) * .95 * dt;
        const shiftX = separation ? dx / separation * push : push;
        const shiftZ = separation ? dz / separation * push : 0;
        a.x = Math.max(-xLimit,Math.min(xLimit,a.x + shiftX));
        b.x = Math.max(-xLimit,Math.min(xLimit,b.x - shiftX));
        a.z = Math.max(-zLimit,Math.min(zLimit,a.z + shiftZ));
        b.z = Math.max(-zLimit,Math.min(zLimit,b.z - shiftZ));
        moving ||= push > .12;
      }
    }
    cards.forEach(paint);
    if (moving && now < settleUntil) frame = requestAnimationFrame(animate);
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

  function highlight(card) {
    if (card === hoveredCard) return;
    hoveredCard?.element.classList.remove('is-targeted');
    hoveredCard = card;
    hoveredCard?.element.classList.add('is-targeted');
    box.classList.toggle('has-target',Boolean(card));
  }
  function findCard(event) {
    const x = event.clientX;
    const y = event.clientY;
    const margin = event.pointerType === 'touch' ? 12 : 6;
    let hit, closest;
    let hitDepth = -Infinity;
    let nearest = Infinity;
    for (const card of cards) {
      const rect = card.element.getBoundingClientRect();
      const dx = Math.max(rect.left - x, x - rect.right, 0);
      const dy = Math.max(rect.top - y, y - rect.bottom, 0);
      if (Math.hypot(dx,dy) > margin) continue;
      const points = card.corners.map(corner => corner.getBoundingClientRect());
      let left = false, right = false;
      let edgeDistance = Infinity;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        const vx = b.left - a.left;
        const vy = b.top - a.top;
        const px = x - a.left;
        const py = y - a.top;
        const cross = vx * py - vy * px;
        left ||= cross > .05;
        right ||= cross < -.05;
        const length = vx * vx + vy * vy;
        const along = length ? Math.max(0,Math.min(1,(px * vx + py * vy) / length)) : 0;
        edgeDistance = Math.min(edgeDistance,Math.hypot(px - along * vx,py - along * vy));
      }
      if (left !== right) {
        const depth = card.z * .5 + card.lift * .87 + card.x * .16;
        if (depth > hitDepth) { hit = card; hitDepth = depth; }
      }
      if (edgeDistance <= margin && edgeDistance < nearest) {
        closest = card;
        nearest = edgeDistance;
      }
    }
    return hit ?? closest;
  }
  box.addEventListener('pointerdown', event => {
    if (pointer !== undefined || event.button !== 0 || revealing) return;
    pressedCard = findCard(event);
    highlight(pressedCard);
    pointer = event.pointerId;
    moved = false; nextSound = 0;
    startX = lastX = event.clientX;
    startY = lastY = event.clientY;
    box.setPointerCapture(pointer);
  });
  box.addEventListener('pointermove', event => {
    if (revealing) return;
    if (pointer === undefined) {
      if (event.pointerType !== 'touch') highlight(findCard(event));
      return;
    }
    if (event.pointerId !== pointer) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX; lastY = event.clientY;
    const dragX = event.clientX - startX;
    const dragY = event.clientY - startY;
    if (!moved && Math.hypot(dragX,dragY) < 8) return;
    moved = true;
    highlight(undefined);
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
    settleUntil = performance.now() + 1800;
    if (frame === undefined) frame = requestAnimationFrame(animate);
    if (performance.now() > nextSound) { sound(85); nextSound = performance.now() + 160; }
  });
  function settle(event) {
    if (pointer !== event.pointerId) return;
    const tapped = event.type === 'pointerup' && !moved &&
      Math.hypot(event.clientX - startX,event.clientY - startY) < 8;
    const card = pressedCard;
    pointer = undefined;
    pressedCard = undefined;
    lastPointerUp = performance.now();
    box.classList.remove('dragging');
    box.style.removeProperty('--yaw');
    box.style.removeProperty('--pitch');
    if (!tapped || event.pointerType === 'touch') highlight(undefined);
    if (tapped) {
      if (card) launch(card);
      else box.drawTicket();
    }
  }
  box.addEventListener('pointerup',settle);
  box.addEventListener('pointerleave', () => highlight(undefined));
  box.addEventListener('pointercancel',settle);
  box.addEventListener('lostpointercapture',settle);
  box.addEventListener('click',event => {
    event.stopPropagation();
    // The pointer handler has already resolved touch and mouse taps; retain keyboard activation.
    if (!revealing && !event.pointerType && !event.detail && performance.now() - lastPointerUp > 350) {
      box.drawTicket();
    }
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
  const dayChanged = updateDaily();
  if (dayChanged) {
    save();
    if (!revealing && (page !== 'pool' || !state.pending || state.pending.pool !== state.active)) render();
  }
  updateCountdown();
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

