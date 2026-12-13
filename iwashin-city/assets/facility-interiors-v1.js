/* Iwashin City: four Himi venue interiors and venue-specific play. */
(() => {
  'use strict';
  if (window.__iwashinFacilityInteriorsV1) return;
  if (typeof B === 'undefined' || typeof renderDetail !== 'function' || typeof runAction !== 'function') {
    console.error('[facility-interiors] incompatible game version; no changes applied');
    return;
  }

  const SCENES = {
    asahiya: 'assets/interior_asahiya.webp',
    imigre: 'assets/interior_imigre.webp',
    matsuki: 'assets/interior_matsuki.webp',
    shishimai: 'assets/interior_shishimai.webp'
  };
  const VENUE_ACTIONS = {
    asahiya: [
      ['asahiya_meal', '旬の魚膳を整える', '季節の魚料理を順に盛り付ける'],
      ['asahiya_bath', '貸切風呂を整える', '湯どころをきれいに整えてお迎え'],
      ['asahiya_guest', '宿泊のお客様を迎える', '客室と個室食事処の支度を確認']
    ],
    imigre: [
      ['imigre_course', 'フレンチのコースを整える', '前菜からデザートまで順に用意'],
      ['imigre_breakfast', '漁師飯風の朝食を用意', '朝食の品を順に並べる'],
      ['imigre_view', '海の見える席へご案内', '富山湾を楽しむ席へお迎え']
    ],
    matsuki: [
      ['matsuki_sweets', '季節のお菓子を選ぶ', 'お客様のご希望に合う和菓子を選択'],
      ['matsuki_wrap', '贈答用に包む', '注文に合った掛け紙と包装を選ぶ']
    ],
    shishimai: [
      ['shishimai_exhibit', '展示を案内する', '獅子頭や天狗面をゆっくり見学'],
      ['shishimai_rhythm', '獅子舞の拍子に挑戦', '太鼓の拍に合わせて4回打つ']
    ]
  };

  function upgradeAction(b) {
    const d = B[b.t];
    if (b.l < 5) return action('upgrade', 'レベルアップ', `${d.c * b.l}コイン・Lv.${b.l + 1}`);
    return '<div class="action"><strong>最大レベル</strong><small>Lv.5に到達！</small></div>';
  }
  function actionsFor(b) {
    const actions = VENUE_ACTIONS[b.t].map(([id, title, desc]) => action(id, title, desc));
    actions.push(upgradeAction(b));
    return actions.join('');
  }
  function setInterior() {
    const b = s.buildings[detailKey];
    if (!b || !SCENES[b.t]) return;
    const scene = $('detail').querySelector('.scene');
    if (!scene) return;
    scene.classList.remove('outdoor', 'aqua');
    scene.classList.add('painted', 'venueInterior');
    scene.style.backgroundImage = `url("${SCENES[b.t]}")`;
    scene.style.backgroundPosition = 'center';
    scene.style.aspectRatio = '1448 / 1086';
    const badge = scene.querySelector('.badge')?.outerHTML || '';
    scene.innerHTML = badge + fixture('mascot', 53, 91, 11, 'mascot');
    const grid = $('detail').querySelector('.actionsGrid');
    if (grid) grid.innerHTML = actionsFor(b);
    const logBox = $('detail').querySelector('.log');
    if (logBox) {
      const notes = {
        asahiya: '館内：天然温泉の貸切風呂3か所・個室食事処をイメージ',
        imigre: '館内：富山湾を望む劇場型レストラン・宿泊施設をイメージ',
        matsuki: '館内：家族で手作りする和菓子・贈答菓子のお店をイメージ',
        shishimai: '館内：獅子頭・天狗面の展示と獅子舞体験をイメージ'
      };
      logBox.textContent = `${notes[b.t]}　${s.log}`;
    }
  }
  const baseRenderDetail = renderDetail;
  renderDetail = function () {
    baseRenderDetail.apply(this, arguments);
    setInterior();
  };

  function closeFacilityMini() {
    const cancel = $('modalBody').querySelector('[data-facility-cancel]');
    if (cancel) cancel.onclick = closeModal;
  }
  function sequenceMini(b, spec) {
    if (!need('energy', spec.energy)) return;
    if (spec.fish && !need('fish', spec.fish)) return;
    let step = 0, misses = 0, active = true;
    const token = beginMini(() => { active = false; });
    const finish = (won) => {
      if (!active || !miniActive(token)) return;
      active = false;
      closeModal();
      change(won ? spec.success : spec.tryAgain, () => {
        s.energy = Math.max(0, s.energy - spec.energy);
        if (spec.fish) s.fish = Math.max(0, s.fish - spec.fish);
        if (won) spec.reward(b);
        else s.smile += 1;
      });
    };
    const draw = () => {
      const current = spec.steps[step];
      $('modalBody').innerHTML = `<h3>${spec.title}</h3><p>${spec.help}</p><div class="challengeTarget"><strong>${current.prompt}</strong><div class="progress"><span style="width:${Math.round(step / spec.steps.length * 100)}%"></span></div><small>${step + 1}/${spec.steps.length}　${misses ? `おしい：${misses}回` : ''}</small></div><div class="minirow">${current.choices.map((choice) => `<button class="venueChoice" data-value="${choice.value}">${choice.label}</button>`).join('')}</div><button class="wide" data-facility-cancel>やめる</button>`;
      closeFacilityMini();
      $('modalBody').querySelectorAll('[data-value]').forEach((button) => {
        button.onclick = () => {
          if (!active || !miniActive(token)) return;
          if (button.dataset.value === current.answer) {
            step += 1;
            if (step >= spec.steps.length) finish(true);
            else draw();
          } else {
            misses += 1;
            if (misses >= 3) finish(false);
            else draw();
          }
        };
      });
    };
    $('modal').classList.add('show');
    draw();
  }
  function choiceMini(b, spec) {
    if (!need('energy', spec.energy)) return;
    const choices = spec.choices;
    const answer = spec.answer;
    let active = true;
    const token = beginMini(() => { active = false; });
    $('modalBody').innerHTML = `<h3>${spec.title}</h3><p>${spec.help}</p><div class="challengeTarget"><strong>${spec.prompt}</strong></div><div class="minirow">${choices.map((choice) => `<button class="venueChoice" data-value="${choice.value}">${choice.label}</button>`).join('')}</div><button class="wide" data-facility-cancel>やめる</button>`;
    $('modal').classList.add('show');
    closeFacilityMini();
    $('modalBody').querySelectorAll('[data-value]').forEach((button) => {
      button.onclick = () => {
        if (!active || !miniActive(token)) return;
        active = false;
        const won = button.dataset.value === answer;
        closeModal();
        change(won ? spec.success : spec.tryAgain, () => {
          s.energy = Math.max(0, s.energy - spec.energy);
          if (won) spec.reward(b);
          else s.smile += 1;
        });
      };
    });
  }
  function rhythmMini(b) {
    if (!need('energy', 5)) return;
    let hit = 0, taps = 0, done = false;
    const start = performance.now(), lead = 850, gap = 680, timers = [];
    const token = beginMini(() => timers.forEach(clearTimeout));
    const end = () => {
      if (done || !miniActive(token)) return;
      done = true;
      closeModal();
      const win = hit >= 3;
      change(win ? '獅子舞の拍子がそろった！記念印を受け取ったよ。' : '拍子を体験したよ。次は3つ以上合わせてみよう。', () => {
        s.energy = Math.max(0, s.energy - 5);
        s.smile += win ? 4 + Math.min(2, b.staff || 0) : 1;
        b.work += hit;
        if (win && !b.items.includes('獅子舞の見学記念印')) {
          b.items.push('獅子舞の見学記念印');
          if (!s.collection.includes('獅子舞の見学記念印')) s.collection.push('獅子舞の見学記念印');
        }
      });
    };
    $('modalBody').innerHTML = `<h3>獅子舞の拍子に挑戦</h3><p>光る拍に合わせて「打つ」を4回。3回合えば成功だよ。</p><div class="challengeTarget"><div id="shishiBeatLights" class="shishiBeatLights">${[0, 1, 2, 3].map((i) => `<span data-beat="${i}"></span>`).join('')}</div><small id="shishiBeatCount">0 / 4</small></div><button id="shishiStrike" class="primary wide" style="min-height:62px;font-size:20px">🥁 打つ</button><button class="wide" data-facility-cancel>やめる</button>`;
    $('modal').classList.add('show');
    closeFacilityMini();
    for (let i = 0; i < 4; i++) {
      timers.push(setTimeout(() => {
        const pip = $('modalBody').querySelector(`[data-beat="${i}"]`);
        if (pip) pip.classList.add('now');
        timers.push(setTimeout(() => pip?.classList.remove('now'), 300));
      }, lead + i * gap));
    }
    timers.push(setTimeout(end, lead + 4 * gap + 700));
    $('shishiStrike').onclick = () => {
      if (done || !miniActive(token) || taps >= 4) return;
      const expected = start + lead + taps * gap;
      if (Math.abs(performance.now() - expected) <= 250) hit += 1;
      taps += 1;
      $('shishiBeatCount').textContent = `${taps} / 4　合った拍 ${hit}`;
      if (taps === 4) end();
    };
  }

  const baseRunAction = runAction;
  runAction = function (id) {
    const b = s.buildings[detailKey];
    if (!b) return baseRunAction.apply(this, arguments);
    const level = b.l;
    switch (id) {
      case 'asahiya_meal':
        sequenceMini(b, {
          title: 'あさひやの旬魚のお膳', help: 'お客様の膳に、料理を順に整えよう。3回間違える前に仕上げてね。',
          energy: 4, fish: 1, success: '旬の魚膳をお出しできたよ！', tryAgain: 'お膳づくりを体験したよ。魚は1匹使ったよ。',
          steps: [
            {prompt: 'まず、お造りを盛る', answer: 'sashimi', choices: [{value: 'sashimi', label: '🐟 お造り'}, {value: 'soup', label: '🍲 汁物'}, {value: 'sweet', label: '🍡 甘味'}]},
            {prompt: '次に、温かい一品を添える', answer: 'warm', choices: [{value: 'warm', label: '🍲 温かい一品'}, {value: 'tea', label: '🍵 お茶'}, {value: 'sashimi', label: '🐟 お造り'}]},
            {prompt: '最後に、季節の小鉢を置く', answer: 'seasonal', choices: [{value: 'seasonal', label: '🥗 季節の小鉢'}, {value: 'sweet', label: '🍡 甘味'}, {value: 'warm', label: '🍲 温かい一品'}]}
          ],
          reward: (building) => { s.coins += 32 + level * 9 + building.staff * 3; s.smile += 4; building.work += 1; }
        }); return;
      case 'asahiya_bath':
        if (!need('energy', 2)) return;
        change('貸切風呂を整えたよ。ゆっくり過ごせる支度ができた！', () => { s.energy -= 2; s.smile += 2 + Math.min(2, b.staff || 0); b.work += 1; }); return;
      case 'asahiya_guest':
        if (!need('energy', 3)) return;
        change('宿泊のお客様をお迎えしたよ！', () => { s.energy -= 3; s.coins += 25 + level * 8 + b.staff * 4; s.smile += 3; b.work += 1; }); return;
      case 'imigre_course':
        sequenceMini(b, {
          title: '海を望むコース料理', help: '劇場型レストランで、コースの流れを整えよう。',
          energy: 5, fish: 1, success: 'コース料理を気持ちよくお出しできたよ！', tryAgain: 'コースの順番を体験したよ。魚は1匹使ったよ。',
          steps: [
            {prompt: '一皿目を用意', answer: 'starter', choices: [{value: 'starter', label: '🥗 前菜'}, {value: 'main', label: '🍽️ メイン'}, {value: 'dessert', label: '🍰 デザート'}]},
            {prompt: '続いて主菜を用意', answer: 'main', choices: [{value: 'starter', label: '🥗 前菜'}, {value: 'main', label: '🍽️ メイン'}, {value: 'dessert', label: '🍰 デザート'}]},
            {prompt: '最後にデザートを用意', answer: 'dessert', choices: [{value: 'starter', label: '🥗 前菜'}, {value: 'main', label: '🍽️ メイン'}, {value: 'dessert', label: '🍰 デザート'}]}
          ],
          reward: (building) => { s.coins += 40 + level * 10 + building.staff * 4; s.smile += 4; building.work += 1; }
        }); return;
      case 'imigre_breakfast':
        sequenceMini(b, {
          title: '氷見の朝ごはん', help: '漁師飯風の和朝食を、食卓に順番に並べよう。',
          energy: 3, fish: 0, success: '海を眺めながらの朝食を用意できたよ！', tryAgain: '氷見の朝食づくりを体験したよ。',
          steps: [
            {prompt: '最初に主食を置く', answer: 'rice', choices: [{value: 'rice', label: '🍚 ごはん'}, {value: 'tea', label: '🍵 お茶'}, {value: 'fruit', label: '🍊 果物'}]},
            {prompt: '次に汁物を添える', answer: 'soup', choices: [{value: 'soup', label: '🍲 汁物'}, {value: 'rice', label: '🍚 ごはん'}, {value: 'sweet', label: '🍡 甘味'}]},
            {prompt: '最後に魚のおかずを置く', answer: 'fish', choices: [{value: 'fish', label: '🐟 魚のおかず'}, {value: 'tea', label: '🍵 お茶'}, {value: 'fruit', label: '🍊 果物'}]}
          ],
          reward: (building) => { s.coins += 24 + level * 7 + building.staff * 3; s.smile += 3; building.work += 1; }
        }); return;
      case 'imigre_view':
        if (!need('energy', 2)) return;
        change('海の見える席へご案内。富山湾の景色も楽しんでもらえたよ。', () => { s.energy -= 2; s.coins += 18 + level * 5; s.smile += 3; b.work += 1; }); return;
      case 'matsuki_sweets': {
        const sweets = [{value: 'seasonal', label: '🌸 季節の上生菓子'}, {value: 'cycle', label: '🍵 CYCLEようかん'}, {value: 'mushi', label: '♨️ 蒸ヨンカク'}];
        const target = sweets[Math.floor(Math.random() * sweets.length)];
        choiceMini(b, {
          title: '松木菓子舗のおつかい', help: 'お客様の希望に合うお菓子を一つ選ぼう。', prompt: `「${target.label.replace(/^\S+\s/, '')}をお願いします」`,
          energy: 2, choices: sweets, answer: target.value, success: 'ご希望のお菓子を選べたよ！', tryAgain: '和菓子選びを体験したよ。',
          reward: (building) => { s.coins += 20 + level * 7 + building.staff * 3; s.smile += 2; building.work += 1; }
        }); return;
      }
      case 'matsuki_wrap':
        choiceMini(b, {
          title: '贈り菓子の包装', help: '注文に合わせた掛け紙を選ぼう。', prompt: '「お祝いの贈りものにしたいです」',
          energy: 3, choices: [{value: 'celebration', label: '🎀 祝いの掛け紙'}, {value: 'quiet', label: '📦 落ち着いた掛け紙'}, {value: 'none', label: '🛍️ 包装なし'}], answer: 'celebration',
          success: 'お祝いのお菓子をきれいに包めたよ！', tryAgain: '贈答用の包装を体験したよ。',
          reward: (building) => { s.coins += 24 + level * 7 + building.staff * 3; s.smile += 2; building.work += 1; }
        }); return;
      case 'shishimai_exhibit':
        if (!need('energy', 2)) return;
        change('獅子頭と天狗面を見学したよ。見学の記念印を受け取った！', () => {
          s.energy -= 2; s.smile += 3; b.work += 1;
          if (!b.items.includes('獅子舞の見学記念印')) {
            b.items.push('獅子舞の見学記念印');
            if (!s.collection.includes('獅子舞の見学記念印')) s.collection.push('獅子舞の見学記念印');
          }
        }); return;
      case 'shishimai_rhythm': rhythmMini(b); return;
      default: return baseRunAction.apply(this, arguments);
    }
  };

  const style = document.createElement('style');
  style.textContent = '.scene.venueInterior{background-size:cover;background-repeat:no-repeat}.scene.venueInterior .badge{max-width:90%;white-space:normal}.venueChoice{min-height:50px;flex:1 1 30%;font-size:13px}.shishiBeatLights{display:flex;justify-content:center;gap:12px;padding:12px}.shishiBeatLights span{display:block;width:22px;height:22px;border-radius:50%;background:#c7d7ca;box-shadow:inset 0 1px 4px #47625450;transition:transform .12s,background .12s}.shishiBeatLights span.now{background:#ffd35e;transform:scale(1.35);box-shadow:0 0 16px #ffc34c}.venueInterior .mascot{width:11%;height:24%;object-fit:contain}';
  document.head.appendChild(style);
  window.__iwashinFacilityInteriorsV1 = { venues: Object.keys(SCENES), sourceCommit: 'cba519b' };
  render();
  if (detailKey) renderDetail();
  console.info('[facility-interiors] ready', window.__iwashinFacilityInteriorsV1);
})();
