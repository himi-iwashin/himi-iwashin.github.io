/* Iwashin City: staff names, profiles, and gentle randomized conversations for all 14 facility stages. */
(()=>{
'use strict';
if(window.__iwashinStaffTalkV1)return;
if(typeof s==='undefined'||typeof detailKey==='undefined'){console.warn('[staff-talk] game state unavailable');return;}
const PEOPLE={
port:[
{name:'浜野 亮',gender:'男性',age:58,lines:['今朝のブリ、身がきゅっと締まっとる。氷見の海の恵みやね。','仕事終わりは岸壁をひと回りするが、潮風で気持ちが切り替わるちゃ。','孫に魚の見分け方を教える約束したんや。まずは目を見てな。','晴れた日は海の向こうの立山が見えて、何度見てもええちゃ。']},
{name:'中田 由美',gender:'女性',age:41,lines:['水揚げの声を聞くと、港の一日が始まったなって思うが。','休みの日は魚屋さんをのぞいて、晩ごはんを決めとるよ。','このあたりの夕焼け、海まで色が続いてきれいやね。','きときとの魚、今日もみんなに届けんなんね。']},
{name:'島崎 悠斗',gender:'男性',age:24,lines:['朝は早いけど、船が戻ってくる景色を見ると目が覚めるちゃ。','最近、休憩時間に釣りの仕掛けを勉強しとるんです。','市場の人の魚の呼び方、少しずつ覚えてきたが。','氷見の海って、日によって色が違うがやね。']}
],
factory:[
{name:'山本 美香',gender:'女性',age:52,lines:['魚を並べる向きがそろうと、仕上がりも気持ちええが。','帰ったら畑の野菜で味噌汁を作る予定。季節のものが好き。','この仕事で、氷見の魚のことを前より好きになったちゃ。','休みは海沿いを歩いて、次に作るおかずを考えとるよ。']},
{name:'松井 健太',gender:'男性',age:33,lines:['手順を声に出すと、みんなの動きもそろいやすいが。','子どもの弁当に魚を入れたら、今日は完食やったちゃ。','雨晴の向こうに立山が見える朝は、ちょっと得した気分。','新しい人にも、わかりやすく伝えるのが自分の目標です。']},
{name:'林 佳奈',gender:'女性',age:27,lines:['計量は一袋ずつ丁寧に。小さな確認が大事なが。','通勤途中に見える海が好きで、つい写真を撮ってしまう。','帰りに商店街でおやつ買おうかな。氷見のパン屋さん巡り中。','みんなで声かけ合うと、忙しい時間もあっという間やね。']}
],
restaurant:[
{name:'北山 達也',gender:'男性',age:46,lines:['今日のおすすめは焼き魚。氷見の魚の味、まずはそのままで。','仕込みの前に港の様子を見てくるのが日課なんや。','子どものころ、家族で食べた魚の煮付けが忘れられんちゃ。','お客さんが「おいしかった」って言うと、疲れもあっかりする。']},
{name:'池田 千尋',gender:'女性',age:31,lines:['盛りつけに季節の色を一つ足すのが好きなが。','帰ったら猫が待っとるから、寄り道せずに帰らんなん。','氷見の魚は種類が多くて、献立を考えるのも楽しいちゃ。','この窓からの海、昼と夕方で雰囲気が変わるね。']},
{name:'田中 颯',gender:'男性',age:20,lines:['初めての接客、笑顔で返してもらえてほっとしたが。','休みの日は友だちと海岸を自転車で走っとるよ。','魚の名前を覚えたら、スーパーで見るのも楽しくなったちゃ。','まかないの魚料理、家でも作れるようになりたいな。']}
],
market:[
{name:'谷口 節子',gender:'女性',age:63,lines:['魚の目と身を見たら、朝の状態がわかるが。長年の勘やね。','店じまいのあと、近所の人とお茶飲む時間が楽しみ。','氷見の魚を選ぶなら、旬を聞いてみられ。今がいちばん。','昔から港の変化を見てきたけど、人の声は変わらんちゃ。']},
{name:'村上 直人',gender:'男性',age:38,lines:['箱の表示と数を指差し確認。慣れても基本は変えんよ。','子どもと週末に番屋街へ行くのが定番コースなが。','出荷先で「氷見の魚」と喜ばれると、こっちもうれしいちゃ。','今日はアジがよう入っとるね。晩はなめろうにしようかな。']},
{name:'小西 玲奈',gender:'女性',age:26,lines:['魚の名前、まだ勉強中。教えてもらえるのありがたいが。','朝の港は空気が澄んどって、深呼吸したくなるちゃ。','帰りに祖母の好きな魚を買って、顔を見に行く予定。','値札を書く字をきれいにするのが、最近の小さな目標です。']}
],
aquarium:[
{name:'高木 梨沙',gender:'女性',age:36,lines:['子どもが水槽の前で目を輝かせると、説明にも力が入るが。','水の状態は毎朝チェック。魚が落ち着いとると安心するちゃ。','休日は海岸で貝殻を拾って、家の窓辺に並べとる。','氷見の海には、まだ知らん生きものがたくさんおるんやね。']},
{name:'西村 修',gender:'男性',age:54,lines:['魚を見ていると、時間を忘れてしまう。これが自分の仕事やね。','朝の散歩で海鳥を数えるのが日課。今日は何羽おるかな。','この町で海の話を聞いて育ったから、伝える仕事がうれしい。','小さな魚の違いも、よく見ると個性があるが。']},
{name:'福田 海',gender:'男性',age:22,lines:['水槽を磨くと、魚の模様までよく見えて気持ちいいちゃ。','学校で習ったことを、来館した子に伝えられるのが楽しい。','休みの日は友だちと釣り。釣れん日も海を見とるだけで満足。','氷見の魚をもっと知ってもらえる案内を考えとるが。']}
],
hotel:[
{name:'大澤 朋子',gender:'女性',age:57,lines:['お客さまに「ただいま」って言われる宿にしたいが。','朝は窓を開けて、海の空気を部屋に入れるのが好き。','氷見の寒ブリの季節になると、町がそわそわするちゃ。','帰ったら孫と折り紙。最近は魚の形に挑戦しとるよ。']},
{name:'水口 俊介',gender:'男性',age:35,lines:['お風呂上がりに海風を感じてもらえたら最高やね。','おすすめ散歩道は、海が見える静かな道なが。朝が特にいい。','旅館の仕事を始めてから、地元の景色を見直したちゃ。','休みはランニング。坂道の先から海が見えると頑張れるが。']},
{name:'長谷川 みどり',gender:'女性',age:29,lines:['お客さまの旅の話を聞くのが好き。知らない町を知れるが。','休憩中に温泉まんじゅうを一つ。甘いものは別腹やね。','氷見の朝市や海の景色、ぜひ見ていってほしいちゃ。','小さなお子さん用のタオルを準備。気づいてもらえるとうれしい。']}
],
shops:[
{name:'杉本 早苗',gender:'女性',age:49,lines:['お土産を選ぶ人の話を聞くと、贈る相手まで見えてくるが。','閉店後に花壇の水やり。花が咲くと気分も明るいちゃ。','氷見の味を家に持ち帰ってもらえるの、ええ仕事やね。','休みは朝日山公園を歩いて、季節の花を見とるよ。']},
{name:'藤田 浩',gender:'男性',age:42,lines:['商品棚は手に取りやすく。見やすい並べ方を工夫しとる。','家では釣り道具の手入れ。次の休みが待ち遠しいちゃ。','ここに来る人に、氷見の人のあったかさも伝わるといいな。','地元のお菓子を新しく入れたが。どれが人気になるかな。']},
{name:'川端 結衣',gender:'女性',age:23,lines:['お客さんの「これ何け？」に答えられるよう勉強中なが。','海が見える休憩所でお昼を食べるのが小さな楽しみ。','友だちに氷見の景色を案内するなら、夕方の海を見せたい。','包装のリボン、季節の色に変えたら喜んでもらえたちゃ。']}
],
home:[
{name:'森下 真理',gender:'女性',age:44,lines:['朝ごはんの後、窓辺の花に水をあげるのが日課なが。','夕飯は旬の魚と野菜。家族の「おいしい」がうれしいちゃ。','雨の日は家で本を読む。窓に当たる雨音も悪くないね。','海と山の近くで暮らせるの、ありがたいことやと思う。']},
{name:'森下 和也',gender:'男性',age:47,lines:['仕事帰りに港を通ると、今日も一日終わったなと思うが。','週末は子どもと自転車で海岸まで。風が気持ちいいちゃ。','使った道具を元の場所へ。家も工場も片付けが大事やね。','晴れた朝の立山、家から見えるとちょっと得した気分。']},
{name:'森下 咲',gender:'女性',age:17,lines:['学校の帰りに友だちと海を見てから帰るのが好き。','家の魚料理、前より好きになった。作り方も教わりたいな。','週末は写真を撮る練習。氷見の夕焼けを上手に撮りたいちゃ。','朝はちょっと眠いけど、窓から海が見えると起きられるが。']}
],
park:[
{name:'前田 久美子',gender:'女性',age:68,lines:['朝の公園を歩くと、顔なじみと挨拶できて元気が出るが。','花壇の花が咲いたちゃ。来た人にも見てもらいたいね。','帰りに坂の上から海を眺めるのが、わたしのごほうび。','孫とどんぐり拾い。持ち帰りすぎんように言わんなん。']},
{name:'坂井 俊',gender:'男性',age:32,lines:['ベンチを拭いて、遊具の周りも確認。気持ちよく使ってほしい。','ランチはおにぎり持参。公園の風に当たりながら食べるが。','氷見の山と海を一度に見られる場所、もっと案内したいちゃ。','休みはランニング。ここを一周すると頭がすっきりするね。']},
{name:'石黒 さくら',gender:'女性',age:19,lines:['花の名前を調べながら水やりしとる。少しずつ覚えたが。','ベンチで本を読むのが好き。鳥の声も聞こえてくるちゃ。','夕方に遊びに来る子たちの笑い声、こっちまで元気になる。','朝日山の眺め、写真に撮ると色がきれいなが。']}
],
school:[
{name:'山岸 恵',gender:'女性',age:45,lines:['今日の授業は魚の体のしくみ。見て触れて覚えてほしいが。','給食に地元の魚が出る日は、子どもたちの話も弾むちゃ。','休みの日に市場へ行って、旬の魚を家族に紹介しとるよ。','「なんで？」を大切にする教室にしたいと思っとる。']},
{name:'堀田 誠',gender:'男性',age:51,lines:['校庭から山が見える学校、ええ環境やね。','放課後は花壇の手入れ。子どもが植えた苗が育っとるが。','氷見の魚を通じて、海を大事にする気持ちも伝えたいちゃ。','昔の教え子が町で声をかけてくれると、先生してよかった。']},
{name:'宮本 里奈',gender:'女性',age:28,lines:['休み時間の質問、どれも面白くて勉強になるが。','図書室に魚の本を増やしたよ。次は氷見の自然の本かな。','帰りに駅前で買い物して、夕飯の献立を考えとる。','子どもたちに氷見の好きな場所を聞くと、話が止まらんちゃ。']}
],
station:[
{name:'竹内 直子',gender:'女性',age:39,lines:['行ってらっしゃいとおかえりなさい、両方言える駅でいたい。','列車を待つ間、窓から海が見えるとほっとするが。','休日は家族で高岡へ。帰りの氷見線が旅の締めくくりちゃ。','旅行の人に道を聞かれたら、地元のお店も紹介しとるよ。']},
{name:'池永 誠二',gender:'男性',age:61,lines:['朝の列車に乗る人の顔、だんだん覚えてきたが。','氷見線の車窓から見る海、何度乗ってもええ景色やちゃ。','趣味は古い切符集め。町の思い出も一緒に残るが。','乗り換え案内はゆっくり確認。急がんでいいようにね。']},
{name:'小林 みのり',gender:'女性',age:25,lines:['観光の方に氷見の見どころを聞かれると、つい熱くなるちゃ。','駅前で見つけた小さなお店、今度の休みに行ってみる。','出発前の「ありがとう」が一番うれしいが。','休日はカメラを持って、列車と海を撮っとるよ。']}
],
warehouse:[
{name:'寺田 隆',gender:'男性',age:55,lines:['箱の向きをそろえると、出す時に迷わんが。','冷えた空気の中でも、声をかけ合えば仕事は進むちゃ。','帰ったら風呂で温まって、晩は魚を焼く予定や。','荷札は最後にもう一度。遠くまで届く荷物やからね。']},
{name:'吉田 あかね',gender:'女性',age:34,lines:['数を合わせて記録。小さな違いを見つけるのが得意なが。','休みは子どもと図書館。帰りに魚の絵本を借りるよ。','氷見からいろんな町へ魚が届くって、なんだか誇らしいちゃ。','積み方を少し変えたら通りやすくなったが。工夫は楽しい。']},
{name:'新田 修平',gender:'男性',age:21,lines:['フォークリフトの前後を確認してから動く。安全第一やね。','休日は友だちとサッカー。体を動かすとよく眠れるちゃ。','先輩の段取りを見て勉強中。早く任せてもらいたいが。','出荷の先で誰かの食卓になると思うと、丁寧に扱いたくなる。']}
],
tower:[
{name:'島田 恵子',gender:'女性',age:60,lines:['夕方の光で海の色が変わるの、展望台から見るのが好き。','来た人に景色を説明するため、山の名前を勉強し直しとる。','休みの日は野の花を撮りに行く。春は種類が多いが。','立山連峰が見えたら、今日は当たりやねって話になるちゃ。']},
{name:'大野 祐介',gender:'男性',age:29,lines:['景色の案内板を見直し中。初めての人にも伝わるかな。','朝の空気が澄んどる日は、遠くまでよく見えるが。','仕事のあと、友だちとラーメン。氷見の店を開拓しとる。','海と山が近い町って、やっぱりええちゃ。']},
{name:'坂本 玲',gender:'女性',age:33,lines:['写真を撮る人に、おすすめの時間を教えるのが好き。','子どもと来たら、まず方角を一緒に探すんやよ。','雲の形を見るのが趣味。今日の空は魚みたいなが。','帰り道に港へ寄って、夕暮れの船を眺めていくよ。']}
],
cafe:[
{name:'岡本 里美',gender:'女性',age:43,lines:['コーヒーを飲みながら海を眺める時間、わたしも好きなが。','朝の仕込みはパンの香りから。いい一日になりそうちゃ。','休みは家でパンを焼く。家族が味見係なんよ。','氷見の魚を使った軽食、季節ごとに考えとるよ。']},
{name:'野村 航',gender:'男性',age:30,lines:['窓際の席、晴れた日は海がよう見えるが。','新しいドリンクを試作中。甘さの加減がむずかしいちゃ。','休日は海辺を走って、帰りに自分の店で朝ごはん。','地元の人も旅の人も、気軽に休める場所にしたいな。']},
{name:'宮田 花',gender:'女性',age:22,lines:['注文を聞くとき、ゆっくり話してもらえると助かるが。','帰りに花屋さんへ。部屋に一輪飾るのが最近の習慣。','海の色に合わせて、店の小物を青くしてみたちゃ。','常連さんから教わる氷見の話、毎日ひとつずつ増えとる。']}
]
};
const style=document.createElement('style');style.textContent='.staffTalkBubble{position:absolute;z-index:60;width:min(190px,46%);padding:6px 8px;border:1.5px solid #73a9a0;border-radius:11px;background:#fffdf2;color:#174c55;box-shadow:0 3px 10px #193c3a44;transform:translate(-50%,-100%);pointer-events:none;text-align:center;line-height:1.3;animation:staffTalkIn .18s ease-out}.staffTalkBubble:after{content:"";position:absolute;left:50%;bottom:-7px;width:11px;height:11px;background:#fffdf2;border-right:1.5px solid #73a9a0;border-bottom:1.5px solid #73a9a0;transform:translateX(-50%) rotate(45deg)}.staffTalkBubble[hidden]{display:none}.staffTalkName{display:block;font-size:9px;font-weight:800;color:#39716e;margin-bottom:2px}.staffTalkLine{display:block;font-size:11px;font-weight:700;overflow-wrap:anywhere}@keyframes staffTalkIn{from{opacity:0;transform:translate(-50%,-94%)}to{opacity:1;transform:translate(-50%,-100%)}}@media(prefers-reduced-motion:reduce){.staffTalkBubble{animation:none}}';document.head.append(style);
let scene=null,facility='',staffCount=-1,nodes=[],bubbles=[],speaker=-1,lastSpeaker=-1,round=0,nextAt=0,hideAt=0,lastLines=new Map();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pick=(a)=>a[Math.floor(Math.random()*a.length)];
function clear(){bubbles.forEach(x=>x.remove());bubbles=[];nodes=[];scene=null;facility='';staffCount=-1;speaker=-1;lastSpeaker=-1;round=0;}
function sync(){const key=detailKey, b=key&&s.buildings[key], current=document.querySelector('#detail .scene');if(!b||!current||!current.isConnected){if(scene)clear();return;}const type=b.t, roster=PEOPLE[type];if(!roster)return;const count=Math.max(0,Math.min(3,b.staff|0));const found=[...current.querySelectorAll('.facilityStaff')].slice(0,count);if(!count||!found.length){if(scene)clear();return;}if(scene!==current||facility!==type||staffCount!==count){clear();scene=current;facility=type;staffCount=count;nodes=found;bubbles=nodes.map(()=>{const el=document.createElement('div');el.className='staffTalkBubble';el.hidden=true;el.setAttribute('aria-hidden','true');el.innerHTML='<span class="staffTalkName"></span><span class="staffTalkLine"></span>';scene.append(el);return el;});nextAt=Date.now()+1400;}
else if(found.length!==nodes.length){clear();scene=current;facility=type;staffCount=count;nodes=found;bubbles=nodes.map(()=>{const el=document.createElement('div');el.className='staffTalkBubble';el.hidden=true;el.setAttribute('aria-hidden','true');el.innerHTML='<span class="staffTalkName"></span><span class="staffTalkLine"></span>';scene.append(el);return el;});nextAt=Date.now()+1200;}
else nodes=found;
for(let i=0;i<nodes.length;i++){const r=nodes[i].getBoundingClientRect(),sr=scene.getBoundingClientRect();if(!sr.width||!sr.height)continue;const x=clamp((r.left+r.width/2-sr.left)/sr.width*100,24,76);const y=clamp((r.top-sr.top)/sr.height*100-2,20,91);bubbles[i].style.left=x+'%';bubbles[i].style.top=y+'%';}
const now=Date.now();if(speaker>=0&&now>=hideAt){bubbles[speaker].hidden=true;speaker=-1;if(round===1){round=2;nextAt=now+2300}else{round=0;nextAt=now+7000+Math.random()*5500;}}
if(speaker<0&&now>=nextAt){let n=nodes.length,who=round===2&&n>1?(lastSpeaker+1+Math.floor(Math.random()*(n-1)))%n:Math.floor(Math.random()*n);if(n>1&&who===lastSpeaker)who=(who+1+Math.floor(Math.random()*(n-1)))%n;const person=roster[who%roster.length],id=type+':'+who,prev=lastLines.get(id);let choices=person.lines.filter(line=>line!==prev);if(!choices.length)choices=person.lines;const line=pick(choices);lastLines.set(id,line);const bubble=bubbles[who];bubble.querySelector('.staffTalkName').textContent=person.name+'・'+person.gender+'・'+person.age+'歳';bubble.querySelector('.staffTalkLine').textContent='「'+line+'」';bubble.hidden=false;speaker=who;lastSpeaker=who;round=round===0?1:2;hideAt=now+3900;}
}
setInterval(()=>{try{sync()}catch(e){console.warn('[staff-talk]',e)}},500);
window.__iwashinStaffTalkV1={people:PEOPLE,clear};
console.info('[staff-talk] ready for 14 facility stages');
})();
