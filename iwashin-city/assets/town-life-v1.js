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
    student_elementary_boy: ['学校の帰りに海を見ていくよ','氷見の魚、給食でも食べたよ','ランドセルで歩くと海風が気持ちいいね','公園で友だちと待ち合わせ！','雨晴海岸の景色を見てみたいな','お母さんにお土産を買おう','朝の海、きらきらしとるね','今日は友だちと図書室に寄るよ','番屋街でお魚のおやつを見たいな','帰ったら宿題を先にやるよ','おじいちゃんと釣りの話をしたよ','氷見の寒ブリって大きいんだね','学校の花壇に水をあげてきたよ','雨晴から見る立山、すごいなあ','今日の給食のお魚、おいしかった','ほんなら、また明日もここ通ろう'] ,
    student_elementary_girl: ['学校で氷見の魚を勉強したよ','海の色がきれいだね','帰りに番屋街へ寄ってみよう','友だちと公園で遊ぶの','今日の給食はお魚かな？','おじいちゃんに干物を届けるよ','朝の空気がすーっと気持ちいいね','放課後は図書室で本を借りるの','お母さんと商店街で買い物するよ','海岸で貝がらを探してみたいな','宿題が終わったら公園で遊ぼう','氷見の魚、もっと知りたいな','友だちと一緒に駅まで歩くよ','雨晴の景色を絵に描いたんだ','今日はお手伝いでお皿を並べるの','だんだん暗うなってきたね、帰ろう'] ,
    student_high_boy: ['氷見高校から海が見えるんだ','部活のあとに港を通って帰ろう','地元の魚のことをもっと知りたい','駅前で友だちと待ち合わせ中','この景色、写真に撮りたくなるな','卒業しても氷見に帰ってきたいな','朝練の帰りに海沿いを走ってきた','今度の文化祭で地元の魚を紹介する','家では夕飯の片付けを手伝ってる','駅前で参考書を買って帰ろう','休日は友だちと釣りに行く予定','ブリの季節は町が活気づくね','進路のこと、先生に相談してみよう','夕焼けの港、写真に残しときたい','雨晴から立山が見えると嬉しいな','ほんなら、また明日ここで会おう'] ,
    student_high_girl: ['放課後に海辺を歩くのが好き','氷見の景色を授業で紹介したよ','部活の仲間と番屋街へ行こう','夕方の港ってきれいだね','地元の魚を使った料理を考えたいな','友だちと駅まで一緒に帰るよ','朝の電車で単語帳を見直してきた','家庭科で氷見の魚を使ってみたいな','帰ったら弟の宿題を見てあげる','商店街の本屋さんに寄って帰ろう','休日は海岸で写真を撮るのが好き','地元の景色を進学先でも紹介したい','部活の大会、家族が応援に来てくれる','雨晴の夕日、ほんとにきれいやちゃ','おばあちゃんに干物を届けてくるね','この町で過ごす時間、大事にしたいな']
  };
  Object.assign(NPC_LINES, studentLines);  const visitThemes = {
    port: ['船の帰港を間近で見られた','水揚げの活気を感じられた','氷見の魚の名前を教わることができた','漁港の道具を知ることができた','朝の港の景色を眺められた','魚が大切に扱われる様子を知れた','働く人の声かけを見られた','港町の一日を感じられた','船と海の近さを楽しめた','魚が食卓に届く流れを知れた','港の風を感じて歩くことができた','季節ごとの漁の違いを知れた','船を見ながら写真を撮れた','地元の人と魚の話ができた','氷見の漁港の魅力を味わえた'],
    factory: ['魚が丁寧に加工される流れを知れた','みりん干しの香りを楽しめた','魚を一枚ずつ扱う工夫を知れた','衛生に気を配ったものづくりを知れた','氷見の食を支える仕事を感じられた','できたての干物の魅力を知れた','魚が商品になるまでを学べた','昔から続く味への工夫を知れた','作り手の丁寧な仕事を感じられた','魚の加工を身近に学べた','みりん干しのおいしさを再発見できた','地元の魚を活かす考えを知れた','食べる人への思いやりを感じられた','氷見の味が生まれる背景を知れた','魚を無駄なく活かす工夫を知れた'],
    restaurant: ['焼きたての魚料理を味わえた','氷見ならではの魚の味に出会えた','料理に合う魚の説明を聞けた','落ち着いて食事を楽しめた','地元の味をゆっくり味わえた','魚の香ばしさを楽しめた','家族で食べたい料理を見つけられた','季節の魚料理を知れた','魚が苦手でも食べやすい工夫を知れた','あたたかな接客を受けられた','氷見の食文化を感じられた','旅の食事にぴったりの一品を味わえた','魚のおいしい食べ方を教わることができた','店のにぎわいを楽しめた','また食べたい味に出会えた'],
    market: ['朝どれの魚を見比べられた','旬の魚について話を聞けた','魚の鮮度を見分けるポイントを知れた','市場の活気を感じられた','初めて見る魚に出会えた','魚の名前や旬を教わることができた','魚が並ぶ様子を楽しめた','地元の人の買い物風景を見られた','氷見の魚の豊かさを感じられた','今日のおすすめを知ることができた','魚選びの相談ができた','季節で品ぞろえが変わることを知れた','港の水揚げと売り場のつながりを学べた','お土産にしたい魚を見つけられた','魚市場ならではの雰囲気を味わえた'],
    aquarium: ['泳ぐ魚の群れをゆっくり眺められた','水槽ごとの魚の違いを楽しめた','魚の泳ぎ方を近くで観察できた','海の中の景色に見入ることができた','色や模様の美しさを発見できた','氷見の海の生きものを知れた','魚が集まる水槽の迫力を感じられた','子どもと一緒に魚を探せた','水槽の飾りと魚の景色を楽しめた','魚の名前を新しく覚えられた','ゆったりした時間を過ごせた','水の中の光の揺れを楽しめた','魚の群れの動きに驚かされた','海の環境について考えることができた','また見たい魚を見つけられた'],
    hotel: ['温泉で旅の疲れをゆっくり癒せた','海の見える部屋でくつろげた','氷見の魚を使った夕食を味わえた','地元の朝ごはんを楽しめた','旅先でほっとする時間を過ごせた','スタッフに町の見どころを教わることができた','湯上がりに海風を感じられた','家族でゆっくり過ごせた','部屋からの景色を楽しめた','氷見らしいおもてなしに出会えた','旅の予定を相談できた','朝の港を散歩する楽しみを知れた','地元の魚のおいしさを堪能できた','また泊まりたいと思えた','町の魅力をゆっくり味わえた'],
    shops: ['氷見らしいお土産を見つけられた','地元の味を試すことができた','贈る相手に合う品を選べた','お店の人から食べ方を教わることができた','魚のおやつの種類を楽しめた','氷見の特産品を知れた','旅の思い出になる品に出会えた','季節の商品を見比べられた','町の人との会話を楽しめた','家族に買って帰りたい品を見つけられた','氷見の食の魅力を持ち帰れた','ゆっくり品物を選べた','地元の作り手の話を聞けた','休憩しながら買い物を楽しめた','また立ち寄りたいお店を見つけられた'],
    park: ['朝日山からの眺めを楽しめた','海と町を一緒に見られた','季節の花をゆっくり眺められた','木陰でひと休みできた','散歩に気持ちのよい場所を見つけられた','家族でのんびり過ごせた','ベンチから景色を楽しめた','氷見の自然を近くに感じられた','子どもが遊べる場所を見つけられた','花や木の名前を知ることができた','町歩きの途中で気分転換できた','海からの風を感じられた','写真に残したい景色を見つけられた','静かな時間を過ごせた','季節を変えてまた来たいと思えた'],
    school: ['魚のことを楽しく学べた','氷見の食と海のつながりを知れた','地元の魚について新しい発見ができた','魚を大切にする理由を考えられた','子どもと一緒に学ぶことができた','食育の展示を楽しめた','氷見の暮らしと海の関係を知れた','魚の体や生態について学べた','地域の学びの場を見られた','身近な魚に興味を持てた','家でも話したい知識を得られた','地元の食文化を知ることができた','学びながら町の魅力を感じられた','子どもの質問を一緒に考えられた','魚を食べる楽しみが増えた'],
    station: ['氷見線で町に着くわくわくを味わえた','駅から町歩きを始められた','地元の人に行き先を尋ねられた','列車と海の景色を楽しめた','氷見線の旅の思い出ができた','町の見どころを教わることができた','駅前の雰囲気をゆっくり感じられた','旅の計画を立てやすかった','初めての氷見でも安心して歩けた','列車を待つ時間も楽しめた','海の近い町に来た実感が湧いた','町のお店や施設を知れた','氷見へのアクセスの良さを感じられた','また列車で訪ねたいと思えた','旅の始まりにぴったりの場所だった'],
    warehouse: ['魚を新鮮に保つ工夫を知れた','保管から出荷までの流れを学べた','温度管理の大切さを感じられた','食品を安全に届ける仕事を知れた','魚が届くまでの裏側を見られた','箱や荷札の管理を知れた','氷見の魚を支える仕組みを学べた','丁寧な保管の工夫に気づけた','出荷を支える人の仕事を感じられた','魚の鮮度を守る工夫を知れた','食卓まで続く道のりを想像できた','地域の物流の役割を学べた','安全に届ける気配りを知れた','普段見られない仕事に出会えた','氷見の食を支える力を感じられた'],
    tower: ['展望台から海と山を見渡せた','立山連峰の眺めを楽しめた','氷見の町の広がりを感じられた','港と海岸線の景色を眺められた','晴れた日の遠景を楽しめた','町の位置関係がよく分かった','写真に残したい景色を見つけられた','高い場所から船を探せた','季節ごとに違う景色を知れた','氷見らしい海と山を一度に楽しめた','風を感じながら眺めを楽しめた','地元の景色を案内してもらえた','町歩きの場所を見つけられた','夕方の景色に見入ることができた','何度でも眺めたい景色に出会えた'],
    cafe: ['海を眺めながらひと休みできた','香りのよい飲み物を楽しめた','窓辺の席でゆったり過ごせた','魚を使った軽食に出会えた','町歩きの途中で疲れを癒せた','地元の食材について話を聞けた','海辺らしい景色を楽しめた','落ち着いた店内でくつろげた','旅の予定を話しながら休めた','氷見の味を気軽に楽しめた','ゆっくりお茶を味わえた','家族で休憩する場所を見つけられた','海風を感じながら過ごせた','また来たいお気に入りの席を見つけられた','景色と飲み物の両方を楽しめた'],
            asahiya: ['島尾海岸を歩いたあと、宿でひと休みできた','富山湾の魚を使った夕食を味わえた','個室で旬の魚料理をゆっくり味わえた','湯上がりに海辺の風を感じられた','家族で気兼ねなく宿の時間を過ごせた','海の近くで静かな夜を過ごせた','魚料理と宿泊を一緒に楽しめた','島尾海岸から戻ってゆっくりくつろげた','季節の魚を一品ずつ味わう夕食を楽しめた','宿の人とのあたたかなやりとりを楽しめた','朝の海辺を散歩したあと朝食を味わえた','小さな宿でゆったり過ごせた','魚の味を引き立てる食事を楽しめた','旅の疲れを癒す落ち着いた部屋で休めた','また泊まって魚料理を味わいたいと思えた'],
        imigre: ['窓辺から富山湾を眺めながら食事を楽しめた','海を見ながらコース料理を味わえた','魚を活かした一皿をゆっくり味わえた','夕暮れの海辺で食事を楽しめた','料理と景色を一緒に堪能できた','一棟宿ならではの落ち着いた時間を過ごせた','海を眺めながら朝のひとときを過ごせた','窓の外に広がる海の景色を楽しめた','季節の料理をゆっくり味わえた','宿とレストランで特別な時間を過ごせた','海辺の景色を楽しみながら夕食を味わえた','一皿ずつ料理の盛りつけを楽しめた','大切な人と静かな食事を楽しめた','富山湾を眺めながらゆったり滞在できた','また訪ねて料理を味わいたいと思えた'],
        matsuki: ['季節の上生菓子を選べた','和菓子の色や形を見比べて選べた','手づくりのお菓子を味わえた','贈り物に合う丁寧な包装をしてもらえた','お茶に合う和菓子を楽しめた','季節を映したお菓子の色合いを楽しめた','家族へのお土産をゆっくり選べた','贈る相手を思い浮かべながら菓子を選べた','お祝い用の和菓子を見つけられた','手に取って季節のお菓子を選べた','買い物の合間に甘いひと休みができた','形の違う和菓子をひとつずつ楽しめた','掛け紙や包みを選ぶ時間を楽しめた','お店の人に相談しながら品物を選べた','また季節の味を買いに来たいと思えた'],
    shishimai: ['獅子頭の表情を間近で見られた','天狗面の迫力ある展示に見入った','太鼓の拍子に合わせるリズム体験を楽しめた','獅子舞の道具や衣装をゆっくり眺められた','家族で体験展示を一緒に楽しめた','拍子に合わせて打つのが楽しかった','展示のあとに記念印を押せた','獅子頭の細かな飾りや色合いに見入った','音に合わせて体を動かす時間を楽しめた','展示室で獅子舞の雰囲気を感じられた','道具の迫力を近くで感じられた','記念印に見学の思い出を残せた','展示とリズム体験の両方を楽しめた','拍子合わせにもう一度挑戦したくなった','祭りの雰囲気を感じるひとときを過ごせた']

  };
  const localTails = ['のが印象に残ったちゃ。','のがええ思い出になったちゃ。','のがうれしかったね。','のが氷見らしくてええね。','のを家族にも見せたいちゃ。','のが楽しみやったが。','のが心に残っとるちゃ。','のがわくわくしたね。','のがまた来たくなる理由やちゃ。','のがよかったちゃ。','のがいちばん良かったがいね。','のが忘れられんね。','のがええ時間やったちゃ。','のをゆっくり楽しめたちゃ。','のがありがたかったちゃ。'];
  const visitorTails = ['のが旅の思い出になりました。','のがとても印象的でした。','のが一番うれしかったです。','のが氷見らしさを感じる時間でした。','のが家族にも話したい思い出です。','のが今回の旅の楽しみでした。','のが心に残っています。','のがわくわくしました。','のがまた訪ねたい理由になりました。','のが新しい発見でした。','のが想像以上でした。','のがゆっくり楽しめた時間でした。','のがうれしかったです。','のが忘れられない思い出です。','のがとてもよかったです。'];
  const facilityFeedback = Object.fromEntries(Object.entries(visitThemes).map(([type, themes]) => [type, themes.flatMap((theme, i) => [theme + localTails[i], theme + visitorTails[i]])]));
  const facilityLast = new Map();
  const showVisitFeedback = (id, type, now, role) => {
    const lines = facilityFeedback[type];
    if (!lines || !lines.length || typeof npcSpeech === 'undefined') return;
    const visitor = (String(id || '').startsWith('resident_tourist') || String(role || '').startsWith('resident_tourist')); const audienceLines = lines.filter((_, index) => index % 2 === (visitor ? 1 : 0)); const key = id + ':' + type + ':' + (visitor ? 'visitor' : 'local'), previous = facilityLast.get(key);
    const choices = audienceLines.filter(line => line !== previous); const pool = choices.length ? choices : audienceLines;
    const line = pool[Math.floor(Math.random() * pool.length)];
    facilityLast.set(key, line);
    npcSpeech = { id, text: line, until: now + 5.2 };
  };
  const walkingHimiLines = ['海の風、気持ちええちゃ。','この景色、何べん見てもええね。','今日はちょっこ遠回りしてみっか。','ほんながやちゃ、港の音が聞こえるね。','天気がよくて、歩くのが楽しいちゃ。','氷見の海、きれいやね。','あっちの道も歩いてみんまいけ。','ちょっこ休んで景色を見てかれ。','魚の香りがしてきたちゃ。','この町は歩いとるだけで楽しいね。','今日はええ日やね、出かけてよかったちゃ。','海を見ながら、ゆっくり行かんまいけ。','立山が見えると、うれしいがいね。','帰りにお店へ寄っていかんけ。','ほんなら、次はあっちを見てくるちゃ。'];
  const walkingTouristLines = ['海がすぐ近くにあって気持ちいいですね。','この景色は何度見てもきれいですね。','今日は少し遠回りしてみましょう。','港の音が聞こえてきますね。','天気がよくて歩くのが楽しいです。','氷見の海は本当にきれいですね。','あちらの道も歩いてみたいです。','少し休んで景色を眺めましょう。','魚のいい香りがしてきました。','この町は歩いているだけで楽しいですね。','今日は出かけてよかったです。','海を眺めながらゆっくり歩きます。','立山が見えるとうれしいですね。','帰りにお店へ寄ってみます。','次はあちらも見てみたいです。']; let nextWalkerTalk = 0;
  const maybeWalkerHimiTalk = (actors, now) => {
    if (now < nextWalkerTalk || (npcSpeech && now < npcSpeech.until)) return;
    const walkers = actors.filter(a => a && a.id !== 'boat-0' && !a.id.startsWith('pet-') && a.role !== 'mascot');
    if (!walkers.length) return;
    const actor = walkers[Math.floor(Math.random() * walkers.length)];
    const tourist = String(actor.id || '').startsWith('resident_tourist') || String(actor.role || '').startsWith('resident_tourist'); const lines = tourist ? walkingTouristLines : walkingHimiLines; const text = lines[Math.floor(Math.random() * lines.length)];
    npcSpeech = { id: actor.id, text, until: now + 4.5 };
    nextWalkerTalk = now + between(hash('himi-walker-' + Math.floor(now / 10)), 34, 58);
  };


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
    maybeWalkerHimiTalk(actors, now);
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

      if (route.length < 2) {
        maybeWalkerHimiTalk(actors, now);
        return actors.sort((a,b) => a.depth-b.depth);
      }
      const destinations = facilities(route);
      if (!destinations.length) {
        maybeWalkerHimiTalk(actors, now);
        return actors.sort((a,b) => a.depth-b.depth);
      }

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
          showVisitFeedback(actor.id, state.lastFacility, now, actor.role);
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
            state.lastFacility = target.type;
            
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
