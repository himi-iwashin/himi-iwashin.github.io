/* イワシんシティ追加キャラクター・犬猫 v1.0
 * Source game: v0.20.7, pure additive hook. No existing saves or assets modified.
 * Load this file after the game's original inline script.
 */
(function () {
  'use strict';
  if (window.__iwashinPetsInstalledV1) return;
  if (typeof actorQueue !== 'function' || typeof paintNpc !== 'function' ||
      typeof NPC_LINES !== 'object' || typeof walkingRoads !== 'function' ||
      typeof roadRoute !== 'function' || typeof actorPosition !== 'function' ||
      typeof actorDepth !== 'function') return;

  const kinds = ['shiba', 'calico', 'white_dog', 'gray_cat'];
  const lines = {
    shiba: ['わん！おさんぽ大好き！','港の風が気持ちいいワン','今日も元気いっぱい！','みんなと遊びたいな','お魚のいいにおい！','あっ、船が来たよ！','公園まで走ろう！','なでてくれる？','ひと休みしようかな','また一緒に歩こうね'],
    white_dog: ['わふっ！こんにちは！','おひさまがぽかぽか','おやつの時間かな？','お散歩うれしいな！','海がきらきらだね','あそぼう、あそぼう！','おなかがすいたワン','ゆっくり歩こうね','お友だちを見つけた！','この街が大好き！'],
    calico: ['にゃーん！こんにちは','ここは日当たりがいいね','お昼寝したいにゃ','お魚のにおいがする！','しっぽを見てみて','公園が好きだにゃ','のんびりしたいな','今日もいい天気にゃ','やさしくなでてね','また会おうにゃ！'],
    gray_cat: ['にゃっ、見つかった！','毛づくろいの時間だよ','海を眺めていたの','静かな場所が好き','一緒にひなたぼっこ？','ちょっと眠いにゃ','遊びに行こうかな','あそこに鳥がいるよ','ゆっくり歩いてね','にゃあ、おやすみ！']
  };
  for (const kind of kinds) {
    for (const pose of ['idle','walk','sit','sleep']) {
      NPC_LINES['pet_'+kind+'_'+pose] = lines[kind];
    }
  }
  const base = actorQueue;
  actorQueue = function (now, ww, hh) {
    const actors = base(now, ww, hh);
    try {
      const homes = Object.values(s.buildings || {}).filter(b => b.t === 'home');
      const homeLevels = homes.reduce((n,b) => n+(b.l || 1),0);
      const parkCount = Object.values(s.buildings || {}).filter(b => b.t === 'park').length;
      const roads = walkingRoads();
      if (homeLevels < 1 || roads.length < 2) return actors;
      const route = roadRoute(roads);
      if (route.length < 2) return actors;
      // Increase gradually with housing, parks and usable road length.
      const desired = Math.min(4, Math.max(1,Math.ceil(homeLevels/2)+Math.min(1,parkCount)),Math.ceil(roads.length/3));
      for(let i=0;i<desired;i++) {
        const kind=kinds[i], id='pet-'+kind+'-'+i;
        const night=s.time === 3;
        const elapsed=now+i*2.1;
        const cycle=Math.floor(elapsed/8), within=elapsed-cycle*8;
        const movingTime=cycle*5+Math.min(within,5);
        const phase=night?(i+.3)*route.length/(desired+1):movingTime/(i%2?4.4:3.8)+(i+.3)*route.length/desired;
        const pos=actorPosition(route,phase);
        if(!pos)continue;
        const pose=night?'sleep':within<5?'walk':within<6?'idle':'sit';
        const role='pet_'+kind+'_'+pose;
        const x=pos.x, y=pos.y, flip=pos.flip;
        const w=ww*.43, h=hh*1.12;
        actors.push({
          id,role,x,y,depth:actorDepth(x,y),
          paint:()=>paintNpc(id,role,x,y,flip,w,h,0,hh)
        });
      }
      actors.sort((a,b)=>a.depth-b.depth);
    } catch(err) {
      // An optional add-on must never break the original game.
      if(!window.__iwashinPetErrorLogged){window.__iwashinPetErrorLogged=true;console.warn('pets-v1 add-on disabled on this frame',err)}
    }
    return actors;
  };
  window.__iwashinPetsInstalledV1=true;
})();
