/*
 * イワシんシティ：まちの施設訪問と通学中の子ども v1
 * Original game hooks are wrapped additively; saved data is not changed.
 */
(function () {
  'use strict';
  if (window.__iwashinTownLifeV1) return;
  if (typeof actorQueue !== 'function' || typeof paintNpc !== 'function' ||
      typeof NPC_LINES !== 'object' || typeof walkingRoads !== 'function' ||
      typeof roadRoute !== 'function' || typeof actorPosition !== 'function' ||
      typeof actorDepth !== 'function' || typeof s !== 'object') return;

  const studentLines = {
    student_elementary_boy: ['学校の帰りに海を見ていくよ','氷見の魚、給食でも食べたよ','ランドセルで歩くと海風が気持ちいいね','公園で友だちと待ち合わせ！','雨晴海岸の景色を見てみたいな','お母さんにお土産を買おう'],
    student_elementary_girl: ['学校で氷見の魚を勉強したよ','海の色がきれいだね','帰りに番屋街へ寄ってみよう','友だちと公園で遊ぶの','今日の給食はお魚かな？','おじいちゃんに干物を届けるよ'],
    student_high_boy: ['氷見高校から海が見えるんだ','部活のあとに港を通って帰ろう','地元の魚のことをもっと知りたい','駅前で友だちと待ち合わせ中','この景色、写真に撮りたくなるな','卒業しても氷見に帰ってきたいな'],
    student_high_girl: ['放課後に海辺を歩くのが好き','氷見の景色を授業で紹介したよ','部活の仲間と番屋街へ行こう','夕方の港ってきれいだね','地元の魚を使った料理を考えたいな','友だちと駅まで一緒に帰るよ']
  };
  Object.assign(NPC_LINES, studentLines);

  const base = actorQueue;
  const visits = new Map();
  const hash = value => {
    let n = 2166136261;
    for (let i = 0; i < value.length; i++) n = Math.imul(n ^ value.charCodeAt(i), 16777619);
    return n >>> 0;
  };
  const between = (seed, min, max) => min + ((Math.imul(seed ^ 0x9e3779b9, 1664525) >>> 0) % (max - min + 1));
  const facilities = route => {
    const entries = Object.entries(s.buildings || {}).filter(([, b]) => b && b.t && b.t !== 'home' && b.t !== 'road');
    return entries.map(([key, b]) => {
      const parts = key.split(',').map(Number);
      const bx = Number.isFinite(b.x) ? b.x : parts[0];
      const by = Number.isFinite(b.y) ? b.y : parts[1];
      if (!Number.isFinite(bx) || !Number.isFinite(by)) return null;
      let best = null;
      route.forEach((p, index) => {
        const d = Math.abs(p[0] - bx) + Math.abs(p[1] - by);
        if (!best || d < best.d) best = { x: p[0], y: p[1], d, index };
      });
      return best && best.d <= 4 ? { type: b.t, ...best } : null;
    }).filter(Boolean);
  };

  actorQueue = function (now, ww, hh) {
    const actors = base(now, ww, hh);
    try {
      const schoolBuilt = Object.values(s.buildings || {}).some(b => b && b.t === 'school');
      const roads = walkingRoads();
      const route = roads.length > 1 ? roadRoute(roads) : [];

      // Existing boy/girl sprites serve as junior-high students. Re-skin the
      // younger child when a school has been built, without increasing crowds.
      if (schoolBuilt) {
        const children = actors.filter(a => a.role === 'resident_child');
        children.forEach((child, index) => {
          const id = child.id, x = child.x, y = child.y;
          child.role = index % 2 ? 'student_elementary_girl' : 'student_elementary_boy';
          child.paint = () => paintNpc(id, child.role, x, y, false, ww * .34, hh * 1.05, 0, hh);
        });
        // High-school students join only when the town has a school.
        if (route.length > 2) {
          const currentCrowd = actors.filter(a => a.id !== 'mascot' && !a.id.startsWith('boat-') && !a.id.startsWith('pet-')).length;
          for (let i = 0; i < 2; i++) {
            const role = i ? 'student_high_girl' : 'student_high_boy';
            const id = 'school-' + role;
            const pos = actorPosition(route, now / 3.2 + (currentCrowd + i + .5) * route.length / (currentCrowd + 2));
            if (!pos) continue;
            const x = pos.x, y = pos.y, flip = pos.flip;
            actors.push({ id, role, x, y, depth: actorDepth(x, y),
              paint: () => paintNpc(id, role, x, y, flip, ww * .34, hh * 1.05, Math.abs(Math.sin(now * 9 + i)) * hh * .045, hh) });
          }
        }
      }

      if (route.length < 2) return actors.sort((a,b) => a.depth-b.depth);
      const destinations = facilities(route);
      if (!destinations.length) return actors.sort((a,b) => a.depth-b.depth);

      for (const actor of actors) {
        if (actor.id === 'boat-0' || actor.id.startsWith('pet-')) continue;
        let state = visits.get(actor.id);
        if (!state) {
          const seed = hash(actor.id);
          state = { seed, count: 0, nextTry: now + between(seed, 18, 48), pending: null, hiddenUntil: 0, exitUntil: 0, exit: null };
          visits.set(actor.id, state);
        }

        if (state.hiddenUntil > now) {
          actor._townLifeHide = true;
          continue;
        }
        if (state.hiddenUntil && state.hiddenUntil <= now) {
          state.hiddenUntil = 0;
          state.exitUntil = now + 1.1;
        }
        if (state.exitUntil > now && state.exit) {
          const id = actor.id, role = actor.role, x = state.exit.x, y = state.exit.y;
          actor.paint = () => paintNpc(id, role, x, y, false, ww * .34, hh * 1.05, 0, hh);
        } else if (state.exitUntil) {
          state.exitUntil = 0;
          state.exit = null;
        }

        if (!state.pending && now >= state.nextTry) {
          state.count++;
          const pick = (state.seed + state.count * 7919) % destinations.length;
          state.pending = { ...destinations[pick], deadline: now + 34 };
        }
        if (state.pending) {
          const target = state.pending;
          const distance = Math.abs(actor.x - target.x) + Math.abs(actor.y - target.y);
          if (distance <= .48) {
            state.exit = { x: target.x, y: target.y };
            state.hiddenUntil = now + between(state.seed + state.count * 3571, 7, 14);
            state.pending = null;
            state.nextTry = state.hiddenUntil + between(state.seed + state.count * 1013, 24, 48);
            if (typeof npcSpeech !== 'undefined' && npcSpeech && npcSpeech.id === actor.id) npcSpeech.until = now;
            actor._townLifeHide = true;
          } else if (now >= target.deadline) {
            state.pending = null;
            state.nextTry = now + 9;
          }
        }
      }
      return actors.filter(a => !a._townLifeHide).sort((a,b) => a.depth-b.depth);
    } catch (err) {
      if (!window.__iwashinTownLifeErrorLogged) {
        window.__iwashinTownLifeErrorLogged = true;
        console.warn('town-life add-on skipped this frame', err);
      }
      return actors.filter(a => !a._townLifeHide).sort((a,b) => a.depth-b.depth);
    }
  };
  window.__iwashinTownLifeV1 = true;
})();
