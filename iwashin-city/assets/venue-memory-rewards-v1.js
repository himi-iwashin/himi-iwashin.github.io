/* Iwashin City: persistent keepsakes for the four adopted Himi venues. */
(() => {
  'use strict';
  if (window.__iwashinVenueMemoryV1) return;
  if (typeof s === 'undefined' || typeof change !== 'function' || typeof renderDetail !== 'function') return;

  const SET = [
    { type: 'asahiya', item: 'あさひや旬魚膳の箸置き', wins: ['旬の魚膳をお出しできたよ！'] },
    { type: 'imigre', item: 'イミグレ海景色の絵はがき', wins: ['コース料理を気持ちよくお出しできたよ！'] },
    { type: 'matsuki', item: '松木菓子舗季節菓子の包み紙', wins: ['ご希望のお菓子を選べたよ！', 'お祝いのお菓子をきれいに包めたよ！'] },
    { type: 'shishimai', item: '獅子舞の見学記念印', wins: ['獅子舞の拍子がそろった！'] }
  ];
  const byType = type => SET.find(item => item.type === type);
  const baseChange = change;
  change = function (message, apply) {
    const building = detailKey && s.buildings[detailKey];
    const entry = building && byType(building.t);
    if (!entry || !entry.wins.some(win => String(message).includes(win))) {
      return baseChange.apply(this, arguments);
    }
    const first = !s.collection.includes(entry.item);
    const nextMessage = first ? message + ' ／ はじめての記念品を「町の思い出帳」に加えたよ！' : message;
    const saveReward = function () {
      if (typeof apply === 'function') apply();
      if (!Array.isArray(s.collection)) s.collection = [];
      if (!s.collection.includes(entry.item)) s.collection.push(entry.item);
      if (Array.isArray(building.items) && !building.items.includes(entry.item)) building.items.push(entry.item);
    };
    return baseChange.call(this, nextMessage, saveReward);
  };

  const baseRenderDetail = renderDetail;
  renderDetail = function () {
    baseRenderDetail.apply(this, arguments);
    const building = detailKey && s.buildings[detailKey];
    const scene = $('detail').querySelector('.scene');
    const old = $('detail').querySelector('.venueMemoryPanel');
    if (old) old.remove();
    if (!building || !byType(building.t) || !scene) return;
    const panel = document.createElement('section');
    panel.className = 'venueMemoryPanel';
    panel.setAttribute('aria-label', '4施設の思い出記念品');
    const owned = SET.filter(entry => s.collection.includes(entry.item)).length;
    panel.innerHTML = '<strong>氷見の思い出帳　' + owned + ' / 4</strong><div>' + SET.map(entry => {
      const have = s.collection.includes(entry.item);
      return '<span class="' + (have ? 'owned' : '') + '" aria-label="' + (have ? '獲得済み：' : '未獲得：') + entry.item + '">' + (have ? '✓ ' : '・') + entry.item + '</span>';
    }).join('') + '</div><small>施設のミニゲームを成功すると、その場所の記念品が一度だけ残ります。</small>';
    scene.insertAdjacentElement('afterend', panel);
  };
  const style = document.createElement('style');
  style.textContent = '.venueMemoryPanel{display:grid;gap:6px;padding:10px 12px;background:linear-gradient(110deg,#fff6dc,#eff8ee);border:1px solid #d8c98d;border-radius:10px;color:#315f5d;font-size:12px}.venueMemoryPanel>div{display:flex;flex-wrap:wrap;gap:5px}.venueMemoryPanel span{padding:4px 7px;border-radius:8px;background:#e8ece4;color:#63736c}.venueMemoryPanel span.owned{background:#d9f0dc;color:#205c46;font-weight:700}.venueMemoryPanel small{line-height:1.5;color:#61736c}';
  document.head.appendChild(style);
  window.__iwashinVenueMemoryV1 = { items: SET.map(entry => entry.item) };
  if (detailKey) renderDetail();
  console.info('[venue-memory] ready', window.__iwashinVenueMemoryV1);
})();
