/* Himidden City map-first release, build HD-2026.12.21-v7.9.11 */
(()=>{'use strict';const BUILD='HD-2026.12.21-v7.9.11';const row=(tag,n,x1,x2,y,w,h)=>{const names={'吊り干物':'吊り干物の列','手前の箱の干物':'手前の木箱の干物','左の浅い魚箱の干物':'左手前の魚箱の干物','工房の窓ガラス':'工房の窓','黄色い箱の魚':'黄色い魚箱の中の魚','青い箱の魚':'青い魚箱の中の魚','市場の作業員の帽子':'市場の作業員の帽子','市場の窓ガラス':'市場の窓','石垣の石':'石垣の石','木の葉のかたまり':'木の葉','遊歩道の柵の柱':'遊歩道の柵','小道の平たい石':'小道の平たい石','赤い屋根の瓦筋':'赤い屋根の瓦','建物の窓ガラス':'建物の窓','あじさいの花房':'あじさいの花房','湯船まわりの石':'湯船まわりの石','手すりの柱':'木の手すり','山並みの白い峰':'山並みの白い峰','ベンチの板':'青いベンチ','松の幹':'松の木','池のハスの葉':'池のハス','池のふちの石':'池のふちの石','海辺の白い泡':'波打ち際の白い泡','古墳前の木柵の柱':'古墳前の木柵','階段の踏み板':'石段の踏み板','説明板の彫刻模様':'説明板の模様','木造館の窓ガラス':'木造館の窓','水面のハスの葉':'水面のハス','橋の欄干の柱':'橋の欄干','水面の波紋':'水面の波紋','アオサギの羽の模様':'アオサギ','カモの目と羽の模様':'カモ','吊るし衣装の色柄':'吊るし衣装','太鼓の結びひも':'太鼓の結びひも','獅子の胴幕の渦模様':'獅子舞の胴幕','床板の木目':'床板','建物の窓枠':'建物の窓枠','校舎の窓ガラス':'校舎の窓','稲架にかかった稲束':'稲架の稲束','稲架を支える柱':'稲架','小川の飛び石':'小川の飛び石'};const name=names[tag]||tag,cx=Math.round(((x1+x2)/2)*10)/10,span=Math.min(100,Math.abs(x2-x1)+w),spots=Array.from({length:n},(_,i)=>[Math.round((x1+(x2-x1)*(n===1 ? 0.5 : i/(n-1)))*10)/10,y,w,h]);return [[name,cx,y,span,h,spots]]};const group=(name,spots)=>{const left=Math.min(...spots.map(s=>s[0]-s[2]/2)),right=Math.max(...spots.map(s=>s[0]+s[2]/2)),top=Math.min(...spots.map(s=>s[1]-s[3]/2)),bottom=Math.max(...spots.map(s=>s[1]+s[3]/2));return [[name,(left+right)/2,(top+bottom)/2,right-left,bottom-top,spots]]};
const STAGES=[
{name:'中村海産の工房',area:'氷見市街地',asset:'stage-01-left.webp',targets:[['青いホース',13,48,13,36],['赤いブラシ',42,93,14,10],['手前の木箱',53,74,39,32],['ステンレスのボウル',22,85,10,12],...row('吊り干物',8,64,94,37,3.8,25),...row('手前の箱の干物',4,40,68,75,6.5,16),...row('工房の窓ガラス',4,30,46,27,5,11),...row('左の浅い魚箱の干物',4,6,21,73,3.8,7),['シンクの蛇口',34,53,6,8],['青い魚箱',88,64,15,16],['白いしま模様のタオル',77,92,15,9],['天井の蛍光灯',37,6,22,4],['ステンレス台の縁',56,60,18,4],['黄色い作業道具',28,92,7,4],['右側の魚箱',90,78,16,18],['吊り干物の竿',79,17,28,3]]},
{name:'氷見漁港の魚市場',area:'氷見漁港',asset:'stage-02-left.webp',targets:[['黄色い魚箱',22,84,37,30],['魚の看板',89,24,21,23],['青い魚箱の取っ手',60,67,10,12],...row('黄色い箱の魚',5,12,31,82,4,6),...row('青い箱の魚',5,41,60,66,4,6),...row('市場の作業員の帽子',4,32,82,41,4.5,6),...row('市場の窓ガラス',4,29,52,20,4.5,10),['計量器の文字盤',70,49,16,25],['計量器の針',72,47,2,9],['計量器の分銅',82,57,7,11],['漁船のマスト',12,18,4,22],['漁船の船首',18,42,18,8],['手前の赤魚トレー',57,87,23,16],['天井の蛍光灯',44,12,30,4],['白い魚箱',96,67,7,20]]},
{name:'阿尾城跡',area:'灘浦',asset:'stage-03-left.webp',targets:[['石灯籠',12,75,10,22],['石垣の草',38,63,7,7],['石垣の白い花',51,66,7,8],...group('カモメ',[[92,18,8,8],[81,28,7,7]]),...row('石垣の石',8,18,56,37,5.5,7),...row('木の葉のかたまり',4,8,50,12,8,10),...row('遊歩道の柵の柱',4,67,94,69,2.8,14),...group('石段わきの草花',[[20,82,5,7],[31,83,5,7],[43,77,5,7],[55,73,5,7]]),...row('小道の平たい石',4,48,72,84,4,4),['海岸線の白波',78,58,13,3],['海面の光',87,67,12,3],['桜の枝先',18,7,9,10]]},
{name:'九殿浜の展望露天風呂',area:'灘浦',asset:'stage-04-left.webp',targets:[['白いタオル',83,89,11,15],['手すりの金具',59,67,6,7],['灯籠',96,86,6,12],['露天風呂の湯面',54,78,25,20],['赤い屋根',20,15,40,24],['手すりの木の節',75,64,7,7],...row('建物の窓ガラス',4,8,28,35,4,9),...row('あじさいの花房',4,3,18,83,5,7),...row('湯船まわりの石',4,37,61,79,5,7),...row('手すりの柱',4,63,89,68,2.5,13),...row('山並みの白い峰',5,50,88,22,8,8)]},
{name:'島尾海浜公園',area:'島尾',asset:'stage-05-left.webp',targets:[['青いベンチ',20,65,24,26],['青いバケツ',92,76,8,24],['松ぼっくりの筋',87,15,7,21],['ハスの葉脈',64,91,8,9],['紫の野花',9,89,18,18],['波打ち際の白波',75,62,20,5],['沖の防波堤',80,55,16,5],...row('松の幹',5,5,43,48,3,30),...row('池のハスの葉',4,47,80,84,9,6),...row('池のふちの石',4,34,66,78,5,6),['青いスコップの柄',94,66,3,15],['松の枝先',75,15,14,7],['砂浜と波の境目',63,68,12,3]]},
{name:'柳田布尾山古墳公園',area:'柳田',asset:'stage-06-left.webp',targets:[['古墳の説明板',80,81,40,35],['古墳の階段',29,49,8,28],['草地の石',52,83,9,11],['古墳の芝の筋',53,39,8,6],['前方後円墳の丘',43,48,45,29],['木造館',87,39,25,31],...row('古墳前の木柵の柱',8,5,68,58,2.4,13),...row('あじさいの花房',4,4,16,84,5,7),...row('説明板の彫刻模様',4,74,86,79,3,4),...row('木造館の窓ガラス',5,80,94,43,3.5,8)]},
{name:'十二町潟水郷公園',area:'十二町潟',asset:'stage-07-left.webp',targets:[['ピンクのハス',22,67,17,18],['橋の手すり',56,39,30,14],['アオサギのくちばし',89,26,5,5],['カモのくちばし',67,72,5,5],['ハスの葉脈',17,88,7,6],['水辺のヨシ',94,79,8,22],['柳の垂れ枝',8,27,6,18],...row('水面のハスの葉',5,13,75,82,8,6),...row('水面の波紋',4,34,70,64,7,4),...row('アオサギの羽の模様',4,87,92,33,4,5),...row('カモの目と羽の模様',4,48,66,77,3,5),['奥の柳の幹',4,15,6,31],['手前のカモの尾羽',54,80,6,5]]},
{name:'ひみ獅子舞ミュージアム',area:'氷見市街地',asset:'stage-08-left.webp',targets:[['赤いちょうちん',86,18,10,26],['獅子頭の目',32,49,5,5],['太鼓のひも',86,59,7,18],['はっぴの胸の模様',51,46,7,9],['獅子頭の白い毛',39,41,8,12],['太鼓の縁の金具',78,58,7,11],['吊るし衣装のえり',8,27,7,11],['獅子舞の青い胴幕',21,80,37,35],['太鼓のばち先',68,84,8,24],['田んぼの稲穂',92,77,8,10],...row('吊るし衣装の色柄',5,3,49,35,5,20),...row('床板の木目',4,40,90,92,8,2.5),...row('建物の窓枠',5,37,60,34,3,13)]},
{name:'速川の山あいの学校',area:'速川',asset:'stage-09-left.webp',targets:[['青い校旗',55,8,10,12],['校舎の玄関格子',55,50,7,11],['白い靴ひも',14,80,10,10],['小川の丸い石',80,82,8,8],['花壇の小さな花',61,74,8,8],['奥山の杉の木',88,25,8,12],['屋根の瓦の境目',49,25,7,9],...row('校舎の窓ガラス',5,7,52,37,3.5,9),...row('あじさいの花房',4,4,17,54,4.5,7),['橋の手すり',91,65,18,14],...row('小川の白い石',4,65,89,85,5,5),...row('山の杉の木',5,63,94,20,6,11)]},
{name:'久目の棚田と学校跡',area:'久目',asset:'stage-10-left.webp',targets:[['かばんの留め具',17,74,10,12],['稲架の結び目',50,58,7,9],['水車の中心軸',92,73,8,10],['石垣の小花',38,93,8,9],['水車の軸の木目',94,72,8,8],['棚田のあぜ線',82,30,8,7],['稲架の横木の節',67,62,7,8],['小川の白い泡',77,90,8,7],...row('校舎の窓ガラス',5,9,51,36,3.5,9),...row('稲架にかかった稲束',5,37,72,69,5,18),...row('稲架を支える柱',4,31,72,64,2.5,26),...group('水車の羽根',[[93,57,7,12],[97,68,6,12],[93,82,7,10],[87,78,7,10]]),...row('小川の飛び石',4,66,87,89,5,5)]}];function itemOnlyName(n){const names={'青いホース':'ホース','赤いブラシ':'ブラシ','手前の木箱':'木箱','ステンレスのボウル':'ボウル','吊り干物の列':'干物','手前の木箱の干物':'干物','左手前の魚箱の干物':'干物','工房の窓':'窓ガラス','シンクの蛇口':'蛇口','青い魚箱':'魚箱','白いしま模様のタオル':'タオル','天井の蛍光灯':'蛍光灯','ステンレス台の縁':'台','黄色い作業道具':'道具','右側の魚箱':'魚箱','吊り干物の竿':'竿','黄色い魚箱':'魚箱','魚の看板':'看板','青い魚箱の取っ手':'取っ手','黄色い魚箱の中の魚':'魚','青い魚箱の中の魚':'魚','市場の作業員の帽子':'帽子','市場の窓':'窓ガラス','計量器の文字盤':'文字盤','計量器の針':'針','計量器の分銅':'分銅','漁船のマスト':'マスト','漁船の船首':'船首','手前の赤魚トレー':'トレー','白い魚箱':'魚箱','石灯籠':'石灯籠','石垣の草':'草','石垣の白い花':'花','石垣の石':'石','木の葉':'葉','遊歩道の柵':'柵','石段わきの草花':'花','小道の平たい石':'石','海岸線の白波':'白波','海面の光':'光','桜の枝先':'枝','白いタオル':'タオル','手すりの金具':'金具','露天風呂の湯面':'湯','赤い屋根':'屋根','手すりの木の節':'節','建物の窓':'窓ガラス','あじさいの花房':'あじさい','湯船まわりの石':'石','木の手すり':'手すり','山並みの白い峰':'山','青いベンチ':'ベンチ','青いバケツ':'バケツ','松ぼっくりの筋':'松ぼっくり','ハスの葉脈':'ハス','紫の野花':'花','波打ち際の白波':'波','沖の防波堤':'防波堤','松の木':'松','池のハス':'ハス','池のふちの石':'石','青いスコップの柄':'スコップ','松の枝先':'枝','砂浜と波の境目':'波','古墳の説明板':'説明板','古墳の階段':'階段','草地の石':'石','古墳の芝の筋':'芝','前方後円墳の丘':'古墳','木造館':'館','古墳前の木柵':'柵','説明板の模様':'模様','木造館の窓':'窓ガラス','ピンクのハス':'ハス','橋の手すり':'手すり','アオサギのくちばし':'アオサギのくちばし','カモのくちばし':'カモのくちばし','水辺のヨシ':'ヨシ','柳の垂れ枝':'柳','水面のハス':'ハス','水面の波紋':'波紋','奥の柳の幹':'柳','手前のカモの尾羽':'カモの尾羽','赤いちょうちん':'ちょうちん','獅子頭の目':'目','太鼓のひも':'ひも','はっぴの胸の模様':'模様','獅子頭の白い毛':'毛','太鼓の縁の金具':'金具','吊るし衣装のえり':'えり','獅子舞の青い胴幕':'胴幕','太鼓のばち先':'ばち','田んぼの稲穂':'稲穂','吊るし衣装':'衣装','建物の窓枠':'窓枠','青い校旗':'校旗','校舎の玄関格子':'格子','白い靴ひも':'靴ひも','小川の丸い石':'石','花壇の小さな花':'花','奥山の杉の木':'杉','屋根の瓦の境目':'瓦','校舎の窓':'窓ガラス','小川の白い石':'石','山の杉の木':'杉','かばんの留め具':'留め具','稲架の結び目':'結び目','水車の中心軸':'軸','石垣の小花':'花','水車の軸の木目':'木目','棚田のあぜ線':'あぜ線','稲架の横木の節':'節','小川の白い泡':'泡','稲架の稲束':'稲束','小川の飛び石':'石'};return names[n]||n}
STAGES.push(
{name:'氷見漁港',area:'氷見漁港',asset:'stage-port.webp',portrait:true,targets:[
['魚の飾り',20,17,15,9],['青いバケツ',86,54,18,16],['長ぐつ',43,72,21,13],['水筒',22,52,9,17],['ビーチボール',44,60,13,11],['救命浮環',27,25,17,24],['錨',10,78,15,26],['かに',16,89,15,10],['係船柱',91,44,10,15],
...group('貝殻',[[71,78,10,7],[10,95,13,7]]),...group('魚かご',[[53,53,18,14],[51,61,18,13],[21,71,20,14]]),...group('漁網',[[43,43,20,25],[5,31,11,17],[35,75,12,14]]),...group('ロープ',[[55,90,29,10],[80,80,16,8],[17,88,11,8]])
]},
{name:'氷見の水族館',area:'氷見市街地',asset:'stage-aquarium.webp',portrait:true,targets:[
['魚のキーホルダー',15,55,15,9],['黄色い長ぐつ',43,53,11,14],['青いバケツ',82,49,16,16],['水筒',11,78,9,16],['ビーチボール',35,80,14,14],['ダイバー人形',18,35,12,14],['漁船の模型',88,26,18,13],['えさスコップ',50,53,12,18],['切符スタンプ',29,53,12,15],
...group('貝殻',[[78,62,18,16],[81,83,11,8]]),...group('小魚',[[15,17,18,11],[17,25,19,10],[82,26,18,10],[82,35,18,9],[50,28,20,10]]),...group('サンゴ',[[12,29,16,19],[82,82,15,15],[76,88,12,8]])
]},
{name:'氷見の街なか',area:'氷見市街地',asset:'stage-town.webp',portrait:true,targets:[
['魚の飾り',15,15,17,10],['赤いちょうちん',36,30,13,18],['長ぐつ',26,80,16,12],['青いバケツ',69,62,13,13],['水筒',34,63,8,17],['ビーチボール',90,83,14,13],['手網',95,40,9,18],['扇子',26,49,17,12],['かに',38,51,12,11],['鉄瓶',45,64,14,14],['波模様ののれん',18,37,28,22],
...group('貝殻',[[20,66,18,10],[19,70,15,10]]),...group('あじさい',[[78,59,16,13],[86,70,19,16],[72,82,20,16]]),...group('魚',[[7,61,18,12],[10,70,20,13],[6,79,18,13],[18,84,15,11]])
]},
{name:'海越しの立山連峰',area:'氷見沖',asset:'stage-tateyama-sea.webp',portrait:true,targets:[
['赤いかに浮き',79,43,20,14],['青いバケツ',12,83,20,16],['水筒',93,72,8,18],['ビーチボール',82,89,18,15],['白い羽',56,93,12,9],['船の置物',56,60,18,10],['黄色い救命浮環',17,49,20,15],['青いタオル',63,78,17,10],['双眼鏡',47,77,17,9],['貝殻',11,94,12,7],['魚のチャーム',82,72,6,12],
...group('ロープ',[[50,85,23,10],[23,48,8,20],[65,51,9,14]]),...group('白波',[[14,38,17,3],[52,33,18,3],[88,40,18,3]])
]}
);
const makeTarget=(n,x,y,w,h,spots)=>{const a=spots||[[x,y,w,h]];return [n,x,y,w,h,a.map(z=>z.slice())]};
const makeGroup=(n,spots)=>{const xs=spots.map(z=>z[0]),ys=spots.map(z=>z[1]);return [n,(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2,Math.max(...spots.map(z=>z[2])),Math.max(...spots.map(z=>z[3])),spots.map(z=>z.slice())]};
const V7_TARGETS=[
 [
  makeTarget('吊り干物',80,31,18,22,[[18,24,14,23],[80,30,18,22],[82,39,18,24]]),
  makeTarget('作業員の帽子',49,31,18,14,[[47,28,18,15],[62,37,18,16],[54,33,20,16]]),
  makeTarget('木製の干物トレー',53,53,28,16,[[47,43,28,17],[55,56,32,17],[57,51,32,17]]),
  makeTarget('ステンレスのボウル',49,48,18,14,[[48,48,20,15],[63,48,18,15],[37,53,19,15]]),
  makeTarget('青いホース',15,45,15,24,[[12,43,15,24],[20,51,14,23],[11,58,16,23]]),
  makeTarget('黄色い長ぐつ',83,61,15,18,[[86,61,16,18],[15,51,14,18],[39,75,15,18]]),
  makeTarget('青い魚箱',18,75,22,19,[[18,75,22,19],[83,52,22,19],[16,81,23,19]]),
  makeTarget('赤い容器',27,56,12,16,[[27,55,12,16],[88,64,13,17],[30,74,13,16]]),
  makeTarget('蛍光灯',50,6,35,8,[[49,6,35,8],[47,6,35,8],[55,6,35,8]]),
  makeTarget('海の見える窓',52,15,54,16,[[50,15,54,17],[52,14,54,17],[50,15,54,17]]),
  makeTarget('魚の浅いトレー',23,81,23,16,[[22,80,24,17],[61,67,24,17],[18,66,24,17]]),
  makeTarget('段ボール箱',89,84,17,18,[[88,84,18,18],[90,83,18,18],[90,85,18,18]]),
  makeTarget('魚干し棚',83,39,18,26,[[83,39,18,26],[86,40,18,27],[78,43,19,27]])
 ],
 [
  makeTarget('手前の魚トレー',50,57,30,19,[[48,58,30,20],[49,57,31,20],[51,58,30,20]]),
  makeTarget('青い魚箱',56,50,24,18,[[57,49,24,18],[53,50,24,18],[54,50,24,18]]),
  makeTarget('市場の人の帽子',55,33,18,13,[[38,31,18,14],[58,34,18,14],[71,34,18,14]]),
  makeTarget('黄色い長ぐつ',77,72,15,19,[[73,72,15,19],[73,71,15,19],[81,72,15,19]]),
  makeTarget('青いバケツ',89,71,13,17,[[90,71,13,17],[88,72,13,17],[89,72,13,17]]),
  makeTarget('魚網のかご',92,87,15,18,[[93,88,15,18],[92,87,15,18],[94,87,15,18]]),
  makeTarget('赤いボトル',24,68,10,16,[[24,68,10,16],[24,65,10,16],[84,84,10,16]]),
  makeTarget('旗の魚模様',16,13,17,17,[[16,13,17,17],[17,13,17,17],[16,12,17,17]]),
  makeTarget('奥の魚箱',56,50,24,17,[[56,50,24,17],[48,48,24,17],[59,51,24,17]]),
  makeTarget('大きな魚の頭',25,53,18,15,[[25,52,18,15],[26,54,18,15],[24,52,18,15]]),
  makeTarget('白い魚',67,55,17,14,[[66,54,17,14],[64,57,17,14],[67,54,17,14]]),
  makeTarget('木の台',44,71,28,14,[[37,67,28,14],[51,70,28,14],[44,72,28,14]]),
  makeTarget('吊り照明',59,8,14,12,[[59,8,14,12],[60,8,14,12],[78,9,14,12]])
 ],
 [
  makeTarget('石灯籠',14,59,14,23),makeTarget('石段の踏み板',50,56,24,8,[[44,48,22,7],[49,56,22,7],[54,64,22,7]]),
  makeTarget('石垣の草花',22,55,18,18),makeTarget('松の枝',21,11,32,18),makeTarget('海の白波',77,41,22,6),
  makeTarget('遊歩道の柵',82,59,27,18,[[71,58,7,18],[82,59,7,18],[93,60,7,18]]),
  makeTarget('石垣の石',35,45,24,17,[[29,43,12,10],[39,48,13,10],[47,51,12,10]]),
  makeTarget('桜の花',15,86,24,20),makeTarget('青い海',80,30,25,17),makeTarget('海面の光',70,44,20,8),
  makeTarget('小道の丸石',51,79,18,11,[[44,78,10,9],[53,82,10,9],[62,80,10,9]]),makeTarget('桜の花房',79,10,22,20)
 ],
 [
  makeTarget('赤い瓦屋根',31,10,58,18),makeTarget('露天風呂の湯面',52,65,53,21),makeTarget('白いタオル',13,77,20,18),
  makeTarget('木桶',34,87,17,14),makeTarget('石灯籠',17,47,17,21),
  makeTarget('沖の灯台',87.2,35.5,2.8,5.2),makeTarget('沖の防波堤左側',58,35.5,43,3.4),
  makeTarget('右上の松枝',86,5,25,10),makeTarget('青い植木鉢',38,47,7,8),
  makeTarget('立山連峰中央の主峰',77,21.5,8.5,9),makeTarget('富山湾の青い海',90,41.5,18,5.5),
  makeTarget('手すりの真鍮金具',59.5,48.4,6.2,7.2)
 ],
 [
  makeTarget('青いベンチ',19,31,24,14),makeTarget('海辺で遊ぶ人',48,37,22,20),makeTarget('青いバケツ',76,51,11,16),
  makeTarget('波打ち際の白波',77,44,27,7),makeTarget('池のハス',18,73,25,22),makeTarget('松の幹',14,49,12,31),
  makeTarget('花壇の花',88,84,20,18),makeTarget('松ぼっくり',34,85,10,8),makeTarget('砂遊びのスコップ',87,56,10,13),
  makeTarget('沖の防波堤',82,33,24,8),makeTarget('海辺の石',46,81,27,18,[[38,81,11,10],[48,84,11,10],[59,79,11,10]]),
  makeTarget('水辺の草花',67,85,20,19)
 ],
 [
  makeTarget('古墳の案内板',83,49,26,23),makeTarget('石段',43,53,22,37),makeTarget('木柵',51,79,47,11),
  makeTarget('あじさい',18,89,25,17),makeTarget('古墳の芝生',60,36,34,27),makeTarget('木造の建物',23,31,38,25),
  makeTarget('松の枝',17,10,27,18),makeTarget('石段わきの手すり',19,58,11,27),makeTarget('石垣の丸石',67,68,15,12),
  makeTarget('石垣の石',33,61,27,16),makeTarget('木柵の柱',52,79,45,11,[[30,79,5,12],[52,79,5,12],[74,79,5,12]]),
  makeTarget('草むらの白い花',68,64,13,14)
 ],
 [
  makeTarget('アオサギ',15,52,24,34),makeTarget('水鳥',70,61,27,18,[[70,61,27,18],[82,59,20,15],[70,61,27,18]]),makeTarget('しだれ柳',20,22,35,39),makeTarget('木の橋',55,36,43,16),
  makeTarget('水面のハス',43,91,23,18,[[43,91,23,18],[16,70,13,15],[66,76,27,20]]),makeTarget('水面のハスの葉',40,71,18,12),
  makeTarget('水の波紋',50,61,39,8,[[39,60,11,7],[52,63,11,7],[66,60,11,7]]),makeTarget('滝の白泡',9,82,18,18),
  makeTarget('川辺の石',31,83,23,17,[[22,84,12,11],[34,85,12,11],[44,82,12,11]]),makeTarget('ヨシ',96,72,8,26),
  makeTarget('遠くの立山',58,19,34,12),makeTarget('ハスのつぼみ',17,70,10,15)
 ],
 [
  makeTarget('獅子頭',46,47,36,34),makeTarget('赤い提灯',15,16,17,18),makeTarget('太鼓',78,47,27,27),
  makeTarget('赤い祭り衣装',33,22,27,21),makeTarget('青い祭り衣装',70,22,25,19),makeTarget('木の腰掛け',77,81,20,19),
  makeTarget('ばち',64,82,10,14),makeTarget('獅子の胴幕',42,66,40,25),makeTarget('太鼓の結びひも',80,52,17,10),
  makeTarget('窓の格子',92,24,13,27),makeTarget('床板',52,94,38,7),makeTarget('祭り旗の模様',18,59,20,23)
 ],
 [
  makeTarget('木造校舎',57,40,52,27),makeTarget('校旗',94,21,13,21),makeTarget('橋の欄干',52,64,58,19),makeTarget('小川',50,84,55,23),
  makeTarget('あじさい',17,77,27,21),makeTarget('校舎の窓',46,38,28,13),makeTarget('瓦屋根',51,29,52,17),makeTarget('飛び石',48,92,25,8),
  makeTarget('杉の木',78,17,25,24),makeTarget('川辺の岩',82,74,22,16),makeTarget('校庭の柵',25,50,34,13),makeTarget('花壇の花',20,88,20,18)
 ],
 [
  makeTarget('山あいの校舎',22,28,40,24),makeTarget('稲架の稲束',55,64,38,21),makeTarget('水車',89,68,20,21),makeTarget('赤いリュック',11,77,19,17),
  makeTarget('棚田のあぜ道',65,33,58,19),makeTarget('稲架の支柱',45,58,14,30,[[33,58,5,30],[47,58,5,30],[61,58,5,30]]),
  makeTarget('小川',68,86,54,22),makeTarget('川辺の石',49,82,22,16,[[38,82,11,10],[50,85,11,10],[62,81,11,10]]),
  makeTarget('草花',15,46,18,13),makeTarget('校舎の窓',24,30,25,12),makeTarget('木の枝葉',23,11,34,23),makeTarget('水車の羽根',91,64,19,20,[[84,55,9,12],[95,66,8,13],[89,79,9,12]])
 ],
 [
  makeTarget('魚の飾り',24,15,17,10),makeTarget('救命浮環',27,34,17,21),makeTarget('漁網',43,48,18,26),makeTarget('青い魚箱',22,78,25,20),
  makeTarget('長ぐつ',42,81,20,20),makeTarget('ロープの輪',57,90,31,12),makeTarget('ビーチボール',44,58,14,13),makeTarget('青いバケツ',88,65,14,18),
  makeTarget('貝殻',66,79,13,9),makeTarget('赤いかに',21,89,14,12),
  makeTarget('錨',11,80,15,23),makeTarget('水筒',25,48,9,17),makeTarget('船のマスト',62,27,5,25)
 ],
 [
  makeTarget('泳ぐ魚',64,30,20,17),makeTarget('大水槽のトンネル',51,42,43,25),makeTarget('黄色い長ぐつ',42,60,15,15),makeTarget('青いバケツ',84,50,16,19),
  makeTarget('赤いカニのおもちゃ',17,55,13,11),makeTarget('魚の網',48,42,12,20),makeTarget('白い貝殻',80,58,17,15),
  makeTarget('水筒',11,78,10,18),makeTarget('ビーチボール',34,79,15,16),makeTarget('水槽のサンゴ',10,31,19,20),
  makeTarget('魚の模型',50,7,26,13),makeTarget('水槽の小魚',18,24,19,12,[[18,24,19,12],[68,32,19,12],[92,28,14,11]])
 ],
 [
  makeTarget('魚の飾り',15,16,15,10),makeTarget('赤い提灯',35,28,10,12),makeTarget('長ぐつ',27,77,16,14),makeTarget('青いバケツ',68,56,9,11),
  makeTarget('水筒',34,61,7,14),makeTarget('ビーチボール',89.5,82,10,11),makeTarget('手網',95,49,10,28),makeTarget('扇子',25,48,17,10),
  makeTarget('かに',38.5,48.5,11,8),makeTarget('鉄瓶',44.5,59,14,11),makeTarget('波模様ののれん',17,33.5,28,16),
  makeTarget('温泉マーク',70.5,36.5,7,7),makeTarget('赤い灯台',66,21.5,2.8,5),
  makeTarget('海の白い漁船',49.5,22,11,7)
 ],
 [
  makeTarget('赤いかに浮き',81,41,23,13),makeTarget('青いバケツ',10,73.5,18,11),makeTarget('水筒',94,63,10,15),makeTarget('ビーチボール',82,79,18,13),
  makeTarget('白い羽',62,83,14,8),makeTarget('船の置物',57,54,17,10),makeTarget('黄色い救命浮環',15,49,19,15),makeTarget('青いタオル',70,68,20,7),
  makeTarget('双眼鏡',43,70,20,7),makeTarget('貝殻',13,83.5,11,5),makeTarget('魚のチャーム',83,56,6,7),
  makeTarget('ロープ',42,78,29,9),makeTarget('白波',51,29,54,5,[[18,29,20,4],[56,28,14,3],[68,27,17,3]])
 ]
];
const V7_ASSETS=[
 {assets:{easy:[1,2,3].map(n=>'factory-easy-0'+n+'.webp'),normal:[1,2,3].map(n=>'factory-normal-0'+n+'.webp'),hard:[1,2,3].map(n=>'factory-hard-0'+n+'.webp')},ratio:941/1672},
 {assets:{easy:[1,2,3].map(n=>'fish-market-easy-0'+n+'.webp'),normal:[1,2,3].map(n=>'fish-market-normal-0'+n+'.webp'),hard:[1,2,3].map(n=>'fish-market-hard-0'+n+'.webp')},ratio:941/1672},
 {asset:'stage-castle.webp',ratio:941/1672},{asset:'stage-onsen.webp',ratio:1051/1496},{asset:'stage-beach-park.webp',ratio:1051/1497},
 {asset:'stage-kofun.webp',ratio:941/1672},{asset:'stage-wetland.webp',ratio:1053/1493},{asset:'stage-lion-dance.webp',ratio:941/1672},
 {asset:'stage-mountain-school.webp',ratio:1051/1496},{asset:'stage-rice-terraces.webp',ratio:1053/1494},
 {asset:'stage-port.webp',ratio:1054/1492},{asset:'stage-aquarium.webp',ratio:1054/1492},{asset:'stage-town.webp',ratio:1052/1495},{asset:'stage-tateyama-sea.webp',ratio:941/1672}
];
function cleanSpot(z){let w=Math.max(2,Math.min(68,Number(z[2])||8)),h=Math.max(2,Math.min(55,Number(z[3])||7));const x=Math.min(100-w/2,Math.max(w/2,Number(z[0])||50)),y=Math.min(100-h/2,Math.max(h/2,Number(z[1])||50));return [Math.round(x*10)/10,Math.round(y*10)/10,Math.round(w*10)/10,Math.round(h*10)/10]}
STAGES.forEach((st,i)=>{const c=V7_ASSETS[i];st.asset=c.asset||c.assets.easy[0];st.assets=c.assets||null;st.ratio=c.ratio;st.portrait=true;st.targets=V7_TARGETS[i].map(t=>{const spots=(t[5]||[[t[1],t[2],t[3],t[4]]]).map(cleanSpot);return [t[0],spots[0][0],spots[0][1],spots[0][2],spots[0][3],spots]})});
const DIFFS=[['easy','かんたん',5],['normal','ふつう',8],['hard','むずかしい',11]], MODES={items:'アイテム探し',dark:'暗闇探索'};
const TIMES={items:Array.from({length:14},()=>[720,540,420]),dark:Array.from({length:14},()=>[840,720,540])};
const pad=n=>String(n).padStart(2,'0'), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEBUG_TARGETS=new URLSearchParams(location.search).get('debug')==='targets';const root=document.createElement('div');root.id='himidden-context-game';document.body.appendChild(root);if(DEBUG_TARGETS)root.classList.add('hc-debug-targets');document.body.style.margin='0';
const css=document.createElement('style');css.textContent=[
'#himidden-context-game{position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#f5f1e8;color:#23323c;font:16px/1.45 system-ui,-apple-system,"Noto Sans JP",sans-serif;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box}#himidden-context-game *{box-sizing:border-box}#himidden-context-game button{font:inherit;cursor:pointer}#hc-main{max-width:1400px;margin:auto}.hc-head{display:flex;align-items:center;gap:12px;margin:6px 0 14px}.hc-title{font-size:clamp(24px,4vw,38px);margin:0;color:#12394d}.hc-btn{border:1px solid #bac8ce;border-radius:10px;background:white;color:#23404b;padding:9px 14px;min-height:44px;font-w',
'eight:750}.hc-primary{background:#067d8c;color:white;border-color:#067d8c}.hc-hero{background:#d9eff0;border-radius:18px;padding:16px;margin-bottom:18px}.hc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.hc-card{display:grid;grid-template-columns:120px 1fr;padding:0;overflow:hidden;text-align:left;border:1px solid #d0d8d8;border-radius:14px;background:white;min-height:100px;color:#203642}.hc-card img{width:120px;height:100%;object-fit:cover}.hc-info{padding:12px;display:flex;flex-direction:column;justify-content:center;gap:3px}.hc-name{font-weight:850}.hc-muted{color:#61747c;font-size:13px}.hc-config{max-width:800px;background:white;border-radius:18px;padding:clamp(16px,4vw,30px);margin:25px auto}.hc-row{display:f',
'lex;gap:10px;flex-wrap:wrap;margin:10px 0 20px}.hc-choice[aria-pressed=true]{outline:3px solid #07808a}.hc-choice:disabled{opacity:.38;cursor:not-allowed}.hc-hud{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.hc-chip{background:#173c4c;color:white;border-radius:8px;padding:6px 10px;font-weight:800}.hc-scene{position:relative;width:100%;aspect-ratio:376/197;overflow:hidden;border-radius:10px;isolation:isolate;touch-action:manipulation;user-select:none;background:#bdcbc8}.hc-scene.hc-scene-portrait{width:min(100%,430px);height:auto;aspect-ratio:var(--scene-ratio,2/3);margin:0 auto}.hc-scene.hc-scene-portrait .hc-bg{object-fit:contain}.hc-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:0}.hc-hotspot{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);transform:translate(-50%,-50%);padding:0;border:0;background:transparent;border-radius:0;z-index:6;opac',
'ity:0;color:transparent;pointer-events:none}.hc-hotspot{clip-path:var(--object-outline)}.hc-hotspot.hint{opacity:1;border:2px solid #ffdf36;background:#fff2a333;box-shadow:0 0 8px #fff49b;animation:hintpulse .7s ease-in-out infinite alternate}.hc-hotspot.found{opacity:1;border:2px solid #49bd78;background:#19a9511c;box-shadow:0 0 10px #49bd7866}.hc-dark{position:absolute;inset:0;z-index:5;pointer-events:none;background:radial-gradien',
't(ellipse var(--lx,30%) var(--ly,38%) at var(--fx,50%) var(--fy,50%),#0000 0%,#0003 53%,#000e 100%)}.hc-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:6px 10px;background:white;border-radius:12px;padding:10px 12px;margin-top:10px}.hc-item{padding:5px 4px;border-bottom:1px solid #e0e5e4;font-weight:700}.hc-found{color:#14824a}.hc-note{background:white;border-radius:10px;padding:9px;margin-top:8px}.hc-overlay{position:fixed;inset:0;background:#102a37c9;z-index:30;display:grid;place-items:center;padding:20px}.hc-dialog{background:white;border-radius:16px;padding:24px;max-width:440px;width:100%;text-align:center}@keyframes hintpulse{to{box-shadow:0 0 16px #fff49b;transform:translate(-50%,-50%) scale(1.08)}}@media',
'(max-width:700px){.hc-grid{grid-template-columns:1fr}.hc-card{grid-template-columns:96px 1fr}.hc-card img{width:96px}.hc-row{display:grid;grid-template-columns:1fr}.hc-list{grid-template-columns:repeat(2,minmax(0,1fr))}}'
].join('');document.head.appendChild(css);const hubCss=document.createElement('style');hubCss.textContent='#hc-main{max-width:none;min-height:100%;padding:0}.hc-map-home{width:min(100%,520px);margin:0 auto;padding:8px 10px 12px}.hc-map-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 4px 8px}.hc-map-heading .hc-title{font-size:clamp(18px,5vw,27px);margin:0}.hc-map-frame{position:relative;width:min(100%,calc((100dvh - 110px)*.5625));aspect-ratio:9/16;margin:0 auto;border-radius:16px;overflow:hidden;background:#b8d9e9;box-shadow:0 6px 22px #14334222;touch-action:manipulation}.hc-map-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.hc-pin{position:absolute;left:var(--x);top:var(--y);transform:translate(-50%,-50%);width:clamp(34px,9vw,46px);height:clamp(34px,9vw,46px);border:0;border-radius:50%;background:#ffd63877;display:grid;place-items:center;z-index:2;touch-action:manipulation}.hc-pin span{width:13px;height:13px;border:2px solid white;border-radius:50%;background:#ffd124;box-shadow:0 1px 6px #23323c88}.hc-pin:active{transform:translate(-50%,-50%) scale(.9)}.hc-pin-soon span{background:#a7aeb2}.hc-map-caption{text-align:center;color:#526972;font-size:13px;margin:7px 0}.hc-extra-trigger{display:block;margin:0 auto 8px}.hc-extra-list{display:grid;grid-template-columns:1fr;gap:8px;margin:12px 0}.hc-extra-list .hc-btn{text-align:left;min-height:46px}.hc-dialog{position:relative;max-height:calc(100dvh - 40px);overflow:auto}.hc-dialog-close{position:absolute;right:10px;top:10px;min-width:38px;min-height:38px;font-size:22px;padding:0}.hc-dialog h2{padding:8px 35px 0;margin:0;color:#12394d}.hc-dialog .hc-row{justify-content:center}.hc-dialog .hc-choice{flex:1;min-width:100px}.hc-celebration{position:relative;overflow:hidden;background:linear-gradient(160deg,#fff9db,#e8fbff);border:2px solid #ffd34a}.hc-iwashin-happy{width:min(42vw,190px);height:auto;max-height:220px;object-fit:contain;display:inline-block;animation:iwashin-hop .55s ease-in-out infinite alternate}.hc-confetti{font-size:32px;letter-spacing:10px;animation:iwashin-sparkle .75s ease-in-out infinite alternate}.hc-win-title{color:#0b7d55}@keyframes iwashin-hop{to{transform:translateY(-14px) rotate(-7deg)}}@keyframes iwashin-sparkle{to{transform:scale(1.15);filter:brightness(1.15)}}@media(max-height:650px){.hc-map-home{padding-top:2px}.hc-map-heading{padding-bottom:3px}.hc-map-frame{width:min(100%,calc((100dvh - 78px)*.5625))}.hc-map-caption{margin:3px 0}}';document.head.appendChild(hubCss);const debugCss=document.createElement('style');debugCss.textContent='#himidden-context-game.hc-debug-targets .hc-hotspot{opacity:1!important;border:2px dashed #ff315d!important;background:#ff315d22!important;color:transparent!important}.hc-debug-targets .hc-note{font-weight:800}#himidden-context-game.hc-debug-targets .hc-hotspot{pointer-events:auto}#himidden-context-game.hc-debug-targets .hc-hotspot.hc-overlap-warning{border:2px solid #ff8a00!important;background:#ff6a0028!important}.hc-item{display:flex;align-items:center;gap:7px;min-height:48px}.hc-item-crop{display:inline-block;flex:0 0 38px;width:38px;max-height:48px;border:1px solid #83949a;border-radius:5px;background-repeat:no-repeat;background-color:#e2e8e8}';document.head.appendChild(debugCss);
let config={stage:0,mode:'',difficulty:''},game=null,timer=null;const main=document.createElement('main');main.id='hc-main';root.appendChild(main);
const SHAPE_POLYGONS={
organic:[[.18,.03],[.57,.06],[.86,.18],[.98,.43],[.9,.72],[.69,.94],[.4,.98],[.13,.82],[.02,.55],[.07,.27]],
fishcharm:[[.5,.02],[.72,.1],[.84,.25],[.78,.4],[.98,.5],[.78,.6],[.84,.75],[.72,.9],[.5,.98],[.28,.9],[.16,.75],[.22,.6],[.02,.5],[.22,.4],[.16,.25],[.28,.1]],
ropecoil:[[.5,.02],[.74,.05],[.91,.17],[.98,.38],[.94,.65],[.82,.87],[.62,.98],[.38,.96],[.17,.84],[.04,.64],[.02,.38],[.12,.17],[.3,.06]],
fish:[[0,.5],[.13,.33],[.33,.2],[.56,.12],[.78,.25],[1,.5],[.78,.75],[.56,.88],[.33,.8],[.13,.67]],
boot:[[.22,.03],[.72,.03],[.73,.62],[.94,.68],[.99,.82],[.95,.97],[.12,.97],[.05,.87],[.13,.75],[.24,.67]],
bucket:[[.09,.1],[.24,.16],[.76,.16],[.91,.1],[.86,.8],[.78,.96],[.2,.96],[.12,.8]],
kettle:[[.02,.62],[.12,.52],[.28,.48],[.32,.35],[.28,.17],[.36,.04],[.5,0],[.67,.02],[.81,.14],[.82,.43],[.91,.44],[1,.56],[.98,.67],[.92,.79],[.82,.87],[.66,.94],[.51,.98],[.34,.96],[.2,.91],[.1,.81],[.04,.69]],
bottle:[[.36,.03],[.64,.03],[.66,.23],[.78,.3],[.85,.42],[.82,.94],[.18,.94],[.15,.42],[.22,.3],[.34,.23]],
ball:[[.5,.01],[.72,.07],[.9,.22],[.99,.46],[.92,.72],[.76,.9],[.51,.99],[.27,.92],[.08,.77],[.01,.52],[.09,.27],[.28,.08]],
pinecone:[[.5,.02],[.7,.13],[.86,.28],[.97,.49],[.9,.73],[.74,.91],[.5,.99],[.26,.91],[.1,.73],[.03,.49],[.14,.28],[.3,.13]],
shell:[[.5,.98],[.12,.73],[.02,.5],[.11,.25],[.29,.1],[.5,.03],[.71,.1],[.89,.25],[.98,.5],[.88,.73]],
ring:[[.5,.02],[.78,.09],[.95,.28],[.99,.52],[.87,.79],[.63,.97],[.37,.97],[.13,.79],[.01,.52],[.05,.28],[.22,.09]],
net:[[.07,.08],[.93,.08],[.99,.25],[.93,.9],[.77,.98],[.15,.93],[.01,.75]],
flower:[[.5,.02],[.62,.16],[.79,.07],[.83,.27],[.99,.36],[.87,.52],[.97,.71],[.75,.76],[.68,.97],[.5,.84],[.32,.98],[.25,.77],[.04,.72],[.15,.52],[.01,.35],[.2,.27],[.23,.07],[.4,.17]],
leaf:[[.5,.01],[.69,.16],[.88,.3],[.99,.5],[.83,.68],[.65,.83],[.5,.99],[.34,.83],[.16,.68],[.01,.5],[.13,.31],[.31,.16]],
foliage:[[.47,.01],[.66,.13],[.75,.09],[.81,.27],[.98,.32],[.89,.48],[.99,.62],[.82,.69],[.85,.9],[.63,.84],[.5,.99],[.36,.83],[.15,.92],[.18,.7],[.01,.64],[.13,.46],[.03,.3],[.25,.24],[.29,.08]],
mountain:[[0,.78],[.12,.63],[.25,.7],[.41,.23],[.51,.39],[.65,.06],[.77,.35],[.86,.23],[1,.73],[1,.98],[0,.98]],
water:[[0,.2],[.12,.13],[.25,.19],[.38,.11],[.51,.19],[.65,.12],[.78,.19],[.9,.12],[1,.2],[.96,.8],[.84,.88],[.72,.81],[.58,.9],[.45,.82],[.3,.91],[.18,.82],[.06,.9],[0,.82]],
line:[[0,.4],[.12,.19],[.83,.19],[1,.4],[1,.6],[.83,.81],[.12,.81],[0,.6]],
box:[[.08,.08],[.92,.03],[.98,.92],[.03,.97]],
tray:[[.02,.18],[.12,.04],[.88,.04],[.98,.18],[.91,.91],[.82,.98],[.16,.98],[.08,.9]],
roof:[[0,.3],[.5,.02],[1,.3],[.95,.97],[.04,.97]],
building:[[.08,.28],[.5,.02],[.92,.28],[.98,.98],[.02,.98]],
board:[[.08,.04],[.92,.04],[.98,.95],[.02,.95]],
lantern:[[.22,.04],[.78,.04],[.72,.18],[.88,.27],[.82,.79],[.65,.91],[.5,.98],[.35,.91],[.18,.79],[.12,.27],[.28,.18]],
hat:[[.26,.38],[.36,.14],[.5,.05],[.66,.16],[.75,.39],[.99,.59],[.94,.75],[.08,.75],[.01,.63]],
cloth:[[.12,.04],[.88,.04],[.94,.97],[.52,.86],[.08,.98]],
fan:[[.5,.95],[.12,.72],[.01,.24],[.22,.05],[.5,.26],[.78,.05],[.99,.24],[.88,.72]],
wheel:[[.5,.01],[.67,.14],[.9,.1],[.85,.33],[.99,.5],[.85,.67],[.9,.9],[.67,.85],[.5,.99],[.33,.85],[.1,.9],[.15,.67],[.01,.5],[.15,.33],[.1,.1],[.33,.14]],
drum:[[.2,.04],[.8,.04],[.94,.16],[.94,.84],[.8,.96],[.2,.96],[.06,.84],[.06,.16]],
boat:[[.04,.36],[.96,.36],[.82,.72],[.65,.9],[.2,.88],[.08,.68]],
window:[[.05,.04],[.95,.04],[.95,.96],[.05,.96]],
step:[[.08,.12],[.93,.12],[.93,.35],[.77,.35],[.77,.58],[.59,.58],[.59,.81],[.39,.81],[.39,.96],[.07,.96]],
stone:[[.13,.14],[.42,.03],[.78,.11],[.97,.42],[.89,.77],[.61,.96],[.25,.9],[.03,.63]],
crab:[[.31,.09],[.23,.16],[.16,.15],[.11,.25],[.14,.35],[.23,.44],[.15,.37],[.07,.39],[.02,.53],[.14,.57],[.04,.65],[.08,.76],[.2,.65],[.2,.79],[.3,.75],[.39,.86],[.46,.78],[.54,.78],[.61,.86],[.7,.75],[.8,.79],[.8,.65],[.92,.76],[.96,.65],[.84,.57],[.98,.53],[.93,.39],[.85,.37],[.77,.44],[.86,.35],[.89,.25],[.84,.15],[.77,.16],[.69,.09],[.61,.16],[.56,.3],[.5,.28],[.44,.3],[.39,.16]],
bird:[[.03,.39],[.26,.28],[.41,.08],[.53,.28],[.78,.12],[.7,.39],[.99,.29],[.81,.52],[.63,.64],[.48,.88],[.34,.66],[.14,.6]],
person:[[.39,.03],[.6,.03],[.68,.16],[.61,.29],[.69,.42],[.85,.51],[.83,.62],[.65,.59],[.65,.98],[.51,.98],[.48,.7],[.36,.98],[.22,.98],[.34,.55],[.16,.61],[.04,.54],[.23,.42],[.38,.35],[.32,.22]],
rack:[[.08,.04],[.92,.04],[.97,.93],[.88,.98],[.12,.98],[.03,.93]],
bench:[[.04,.22],[.96,.22],[.91,.47],[.72,.47],[.7,.98],[.59,.98],[.55,.57],[.45,.57],[.41,.98],[.29,.98],[.27,.47],[.08,.47]],
bag:[[.25,.19],[.34,.05],[.66,.05],[.76,.19],[.9,.29],[.95,.94],[.05,.94],[.1,.29]],
shovel:[[.45,.02],[.55,.02],[.56,.64],[.77,.68],[.86,.83],[.74,.98],[.26,.98],[.14,.83],[.23,.68],[.44,.64]],
binoculars:[[.06,.18],[.42,.18],[.5,.34],[.58,.18],[.94,.18],[.98,.86],[.66,.92],[.5,.63],[.34,.92],[.02,.86]],
anchor:[[.36,.02],[.64,.02],[.63,.25],[.84,.25],[.84,.44],[.68,.54],[.9,.78],[.78,.96],[.5,.72],[.22,.96],[.1,.78],[.32,.54],[.16,.44],[.16,.25],[.37,.25]],
arch:[[.02,.96],[.02,.42],[.12,.16],[.32,.03],[.68,.03],[.88,.16],[.98,.42],[.98,.96],[.79,.96],[.7,.76],[.57,.66],[.43,.66],[.3,.76],[.21,.96]],
feather:[[.49,.01],[.68,.16],[.89,.38],[.99,.58],[.81,.83],[.53,.99],[.37,.76],[.13,.55],[.02,.36],[.26,.21]],
flag:[[.08,.04],[.92,.04],[.88,.69],[.52,.56],[.12,.75]],
coral:[[.45,.98],[.38,.68],[.18,.53],[.03,.32],[.14,.2],[.35,.42],[.39,.12],[.53,.02],[.62,.36],[.85,.17],[.98,.28],[.77,.57],[.59,.68],[.55,.98]],
lion:[[.5,.02],[.75,.12],[.9,.32],[.96,.56],[.84,.82],[.62,.97],[.38,.97],[.16,.82],[.04,.56],[.1,.32],[.25,.12]],
light:[[.04,.29],[.96,.29],[.86,.71],[.16,.71]],
 lotus:[[.5,.04],[.65,.23],[.87,.27],[.7,.43],[.97,.52],[.67,.62],[.79,.82],[.52,.69],[.4,.98],[.35,.68],[.08,.83],[.27,.59],[.01,.48],[.3,.4],[.13,.24],[.38,.25]],
 lighthouse:[[.4,.03],[.6,.03],[.63,.17],[.78,.2],[.78,.39],[.69,.43],[.74,.97],[.26,.97],[.31,.43],[.22,.39],[.22,.2],[.37,.17]],
 fitting:[[.16,.34],[.28,.16],[.49,.08],[.69,.18],[.76,.36],[.65,.5],[.81,.58],[.98,.65],[.93,.81],[.77,.9],[.62,.79],[.47,.68],[.29,.71],[.08,.59],[.02,.44]]
};
function shapeFor(n){
 if(/灯台/.test(n))return 'lighthouse'; if(/手すりの真鍮金具/.test(n))return 'fitting';
 if(/富山湾/.test(n))return 'water';
 if(/温泉マーク/.test(n))return 'board';
 if(/窓|格子|枠/.test(n))return 'window';
 if(/松ぼっくり/.test(n))return 'pinecone';
 if(/案内板|看板|説明板/.test(n))return 'board';
 if(/校舎|建物|館/.test(n))return 'building';
 if(/魚箱|木箱|段ボール|容器|切符スタンプ/.test(n))return 'box';
 if(/魚干し棚|干し棚/.test(n))return 'rack';
 if(/トレー|木の台/.test(n))return 'tray';
 if(/魚網のかご|魚の網|漁網|手網|網/.test(n))return 'net';
 if(/マスト|取っ手|靴ひも|ばち|ひも|紐|ホース|手すり|柵|欄干|支柱|結び目|軸|金具|柄|松の幹|柱|枝先|蛍光灯|吊り照明|あぜ道|あぜ線|防波堤|係船柱|木の橋/.test(n))return 'line';
 if(/波模様ののれん|のれん|衣装|胴幕|旗|タオル/.test(n))return 'cloth';
 if(/白い羽/.test(n))return 'feather';
 if(/窓|屋根|瓦/.test(n))return /屋根|瓦/.test(n)?'roof':'window';
 if(/ビーチボール|ボール/.test(n))return 'ball';
 if(/長ぐつ|長靴|靴/.test(n))return 'boot';
 if(/救命浮環|ロープの輪/.test(n))return 'ring'; if(/ロープ/.test(n))return 'ropecoil';
 if(/水筒|ボトル|水差し/.test(n))return 'bottle'; if(/鉄瓶/.test(n))return 'kettle'; if(/バケツ|桶|ボウル/.test(n))return 'bucket';
 if(/貝殻|貝/.test(n))return 'shell'; if(/かに|蟹|カニ/.test(n))return 'crab';
 if(/水車/.test(n))return 'wheel';
 if(/チャーム/.test(n))return 'fishcharm'; if(/魚/.test(n)||/干物/.test(n))return 'fish';
 if(/鳥|カモ|サギ|カモメ|水鳥/.test(n))return 'bird';
 if(/帽子/.test(n))return 'hat'; if(/遊ぶ人|作業員|ダイバー/.test(n))return 'person';
 if(/花|あじさい|野花/.test(n))return 'flower'; if(/ハス/.test(n))return 'lotus'; if(/珊瑚|サンゴ/.test(n))return 'coral';
 if(/山|峰|立山/.test(n))return 'mountain';
 if(/階段|石段|踏み板/.test(n))return 'step';
 if(/石灯籠|灯篭|提灯|ちょうちん|灯籠/.test(n))return 'lantern';
 if(/石|岩|丸石|飛び石/.test(n))return 'stone';
 if(/波|海|水面|小川|川辺|湯面|泡|波紋|池|滝/.test(n))return 'water';
 if(/船|舟/.test(n))return 'boat'; if(/扇子/.test(n))return 'fan'; if(/太鼓/.test(n))return 'drum';
 if(/ベンチ|腰掛け/.test(n))return 'bench'; if(/リュック|かばん/.test(n))return 'bag';
 if(/えさスコップ|砂遊びのスコップ|スコップ/.test(n))return 'shovel'; if(/双眼鏡/.test(n))return 'binoculars'; if(/錨/.test(n))return 'anchor';
 if(/トンネル/.test(n))return 'arch'; if(/獅子頭/.test(n))return 'lion';
 if(/芝生|芝|草花|木の葉|葉|枝葉|松|杉|柳|ヨシ|稲穂|稲束|草|花壇/.test(n))return 'foliage';
 if(/床板|板|木目/.test(n))return 'board';
 return 'organic';
}
function shapePoints(shape,aspect=1){const p=SHAPE_POLYGONS[shape]||SHAPE_POLYGONS.organic;if(shape==='line'&&aspect<1)return p.map(([x,y])=>[1-y,x]);return p}
function insidePoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]))c=!c}return c}
function insideShape(shape,x,y,aspect=1){return insidePoly(x,y,shapePoints(shape,aspect))}
function shapeClip(shape,aspect=1){return 'polygon('+shapePoints(shape,aspect).map(([x,y])=>(Math.round(x*1000)/10)+'% '+(Math.round(y*1000)/10)+'%').join(',')+')'}
function targetId(stageIndex,t){return 'stage-'+stageIndex+'-item-'+encodeURIComponent(t[0])}
function targetPolygon(t,z,stageIndex){const aspect=(z[2]*STAGES[stageIndex].ratio)/z[3];return shapePoints(shapeFor(t[0]),aspect).map(([u,v])=>[z[0]+(u-.5)*z[2],z[1]+(v-.5)*z[3]])}
function pointInsidePolygon(p,poly){return insidePoly(p[0],p[1],poly)}
function segmentsCross(a,b,c,d){const orient=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]),o1=orient(a,b,c),o2=orient(a,b,d),o3=orient(c,d,a),o4=orient(c,d,b);return o1*o2< -1e-8&&o3*o4< -1e-8}
function polygonsOverlap(a,b){for(let i=0;i<a.length;i++){const a1=a[i],a2=a[(i+1)%a.length];for(let j=0;j<b.length;j++)if(segmentsCross(a1,a2,b[j],b[(j+1)%b.length]))return true}return pointInsidePolygon(a[0],b)||pointInsidePolygon(b[0],a)}
function auditTargetOverlap(targets,stageIndex){const pairs=[];for(let i=0;i<targets.length;i++)for(let j=i+1;j<targets.length;j++){const a=targets[i],b=targets[j],az=a[5]||[[a[1],a[2],a[3],a[4]]],bz=b[5]||[[b[1],b[2],b[3],b[4]]];if(az.some(x=>bz.some(y=>polygonsOverlap(targetPolygon(a,x,stageIndex),targetPolygon(b,y,stageIndex)))))pairs.push([i,j])}return pairs}
function itemCropStyle(asset,t,stageIndex){const z=(t[5]||[[t[1],t[2],t[3],t[4]]])[0],[x,y,w,h]=z,bx=(x-w/2)/(100-w)*100,by=(y-h/2)/(100-h)*100,aspect=Math.min(2.4,Math.max(.45,w*STAGES[stageIndex].ratio/h));return 'background-image:url('+esc(asset)+'?v=20261221-v7.9.11);background-size:'+(10000/w).toFixed(2)+'% '+(10000/h).toFixed(2)+'%;background-position:'+bx.toFixed(2)+'% '+by.toFixed(2)+'%;aspect-ratio:'+aspect.toFixed(3)}
const V7_SPOT_OVERRIDES={
0:{
 '吊り干物':{easy:[[83,39,18,23]],normal:[[87,39,18,23]],hard:[[88,28,11,7],[84,36,11,7],[84,34,11,9]]},
 '魚干し棚':{hard:[[97,40,4,18],[96,42,4,18],[95,43,4,18]]},
 '作業員の帽子':{easy:[[49,34,18,15]],normal:[[59,36,18,15]],hard:[[61,37,18,15]]},
 '木製の干物トレー':{easy:[[60,54,30,17]],normal:[[53,48,30,17]],hard:[[65,53,30,17]]},
 '黄色い長ぐつ':{easy:[[84,77,15,18]],normal:[[18,85,15,18]],hard:[[93,89,15,18]]},
 '青い魚箱':{easy:[[18,78,22,19]],normal:[[18,87,22,19]],hard:[[20,91,22,19]]},
 '赤い容器':{easy:[[15,68,12,17]],normal:[[15,19,10,16]],hard:[[24,18,10,16]]},
 '段ボール箱':{easy:[[91,93,18,13]],normal:[[90,76,18,18]],hard:[[91,92,18,15]]},
 '魚の浅いトレー':{easy:[[19,84,24,17]],normal:[[17,87,24,17]],hard:[[18,87,24,17]]}
},
1:{'赤いボトル':{
 easy:[[17,18,9,17],[9,72,8,18],[48,73,8,17]],
 normal:[[17,18,9,17],[14,20,9,17],[88,82,8,18]],
 hard:[[16,19,9,17],[61,83,9,17],[16,29,9,17]]
}}
};
const patternPlans=new Map(),patternRuns=new Map();
function getPatternPlans(st,diff,stageIndex){const key=stageIndex+'-'+diff;if(!patternPlans.has(key)){const d=DIFFS.findIndex(x=>x[0]===diff),count=DIFFS[d][2],ranked=st.targets.map((t,i)=>({t,i,area:t[3]*t[4]})).sort((a,b)=>(d===2?a.area-b.area:b.area-a.area)||a.i-b.i),offset=Math.max(1,Math.ceil(ranked.length/3)),plans=[],used=new Set();for(let p=0;p<3;p++){const candidates=ranked.map((entry,rankPos)=>{const t=entry.t.slice(),spots=t[5]||[[t[1],t[2],t[3],t[4]]],override=V7_SPOT_OVERRIDES[stageIndex]?.[t[0]]?.[diff]?.[p],patternSpot=st.assets?spots[(p+stageIndex)%spots.length]:spots[0],z=cleanSpot(override||patternSpot);t[1]=z[0];t[2]=z[1];t[3]=z[2];t[4]=z[3];t[5]=[z];return {sourceIndex:entry.i,rankPos,t}}),desired=new Set(Array.from({length:count},(_,j)=>ranked[(p*offset+j)%ranked.length].i)),conflicts=candidates.map((a,i)=>candidates.map((b,j)=>i<j&&polygonsOverlap(targetPolygon(a.t,a.t[5][0],stageIndex),targetPolygon(b.t,b.t[5][0],stageIndex)))),chosen=[];let best={pairs:Infinity,deviation:Infinity,signature:'',targets:null};function search(start,pairs){if(chosen.length===count){const signature=chosen.map(i=>candidates[i].sourceIndex).sort((a,b)=>a-b).join(',');if(used.has(signature))return;let deviation=0;for(const i of chosen)if(!desired.has(candidates[i].sourceIndex))deviation++;if(pairs<best.pairs||(pairs===best.pairs&&deviation<best.deviation)){best={pairs,deviation,signature,targets:chosen.map(i=>candidates[i].t)}}return}if(ranked.length-start<count-chosen.length)return;for(let i=start;i<ranked.length;i++){if(ranked.length-i<count-chosen.length)break;let added=0;for(const j of chosen)if(conflicts[Math.min(i,j)][Math.max(i,j)])added++;if(pairs+added>best.pairs)continue;chosen.push(i);search(i+1,pairs+added);chosen.pop()}}search(0,0);const fallback=candidates.slice(0,count).map(c=>c.t);const plan=best.targets||fallback;used.add(best.signature||plan.map(t=>t[0]).sort().join('|'));plans.push(plan)}patternPlans.set(key,plans)}return patternPlans.get(key)}
function auditAllTargetLayouts(){const layouts=[],overlaps=[],duplicates=[],outOfBounds=[];STAGES.forEach((st,stageIndex)=>DIFFS.forEach(([diff])=>getPatternPlans(st,diff,stageIndex).forEach((targets,pattern)=>{layouts.push({stageIndex,diff,pattern});auditTargetOverlap(targets,stageIndex).forEach(([a,b])=>overlaps.push({stageIndex,diff,pattern,items:[targets[a][0],targets[b][0]]}));const ids=targets.map(t=>targetId(stageIndex,t));ids.forEach((id,i)=>{if(ids.indexOf(id)!==i)duplicates.push({stageIndex,diff,pattern,item:targets[i][0]})});targets.forEach(t=>(t[5]||[[t[1],t[2],t[3],t[4]]]).forEach(z=>{if(z[0]-z[2]/2<0||z[1]-z[3]/2<0||z[0]+z[2]/2>100||z[1]+z[3]/2>100)outOfBounds.push({stageIndex,diff,pattern,item:t[0]})}))})));return {layoutCount:layouts.length,overlaps,duplicates,outOfBounds}}
let debugLayoutAudit=null;
function nextPattern(stageIndex,diff){const key='himidden-pattern-'+stageIndex+'-'+diff;let n=patternRuns.get(key)||0;try{const stored=Number(localStorage.getItem(key)||0);if(Number.isFinite(stored)&&stored>=0)n=stored}catch(e){}const result=n%3;patternRuns.set(key,n+1);try{localStorage.setItem(key,String(n+1))}catch(e){}return result}
function selected(st,diff){return game&&st===STAGES[game.stage]?game.items:[]}
const AMBIGUOUS_HIT='__ambiguous__',ALREADY_FOUND_HIT='__already_found__';function polygonEdgeDistancePx(shape,u,v,aspect,widthPx,heightPx){const points=shapePoints(shape,aspect);let best=Infinity;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],ax=a[0]*widthPx,ay=a[1]*heightPx,bx=b[0]*widthPx,by=b[1]*heightPx,px=u*widthPx,py=v*heightPx,dx=bx-ax,dy=by-ay,len2=dx*dx+dy*dy,t=len2?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/len2)):0,ex=px-(ax+t*dx),ey=py-(ay+t*dy);best=Math.min(best,Math.hypot(ex,ey))}return best}function hitTarget(scene,clientX,clientY){const img=scene.querySelector('.hc-bg'),r=img.getBoundingClientRect(),nw=img.naturalWidth||r.width,nh=img.naturalHeight||r.height,scale=Math.min(r.width/nw,r.height/nh),iw=nw*scale,ih=nh*scale,left=r.left+(r.width-iw)/2,top=r.top+(r.height-ih)/2;if(clientX<left||clientX>left+iw||clientY<top||clientY>top+ih)return null;const targets=selected(STAGES[game.stage],game.difficulty),px=(clientX-left)/iw*100,py=(clientY-top)/ih*100,matches=[];targets.forEach((t,i)=>{const id=targetId(game.stage,t),found=game.found.has(i);(t[5]||[[t[1],t[2],t[3],t[4]]]).forEach(z=>{const u=(px-(z[0]-z[2]/2))/z[2],v=(py-(z[1]-z[3]/2))/z[3],aspect=(z[2]*iw)/(z[3]*ih),shape=shapeFor(t[0]),dx=(u-.5)*z[2]*iw/100,dy=(v-.5)*z[3]*ih/100,score=dx*dx+dy*dy;if(insideShape(shape,u,v,aspect))matches.push({id,score,found,edgePx:polygonEdgeDistancePx(shape,u,v,aspect,z[2]*iw/100,z[3]*ih/100)})})});if(!matches.length)return null;matches.sort((a,b)=>a.score-b.score);if(matches.length>1&&matches[0].id!==matches[1].id){if(Math.abs(matches[0].score-matches[1].score)<1)return AMBIGUOUS_HIT;if(matches[0].score>4&&matches.some(m=>m.edgePx<=3))return AMBIGUOUS_HIT}return matches[0].found?ALREADY_FOUND_HIT:matches[0].id}function validDiffs(st){return DIFFS.filter(d=>st.targets.length>=d[2])}const HUB_LOCATIONS=[
{id:'port',name:'氷見漁港',stage:10,x:41.7,y:21.5},
{id:'factory',name:'中村海産の工房',stage:0,x:73.5,y:29.9},
{id:'market',name:'氷見漁港の魚市場',stage:1,x:28.7,y:42.5},
{id:'aquarium',name:'氷見の水族館',stage:11,x:29.5,y:56.7},
{id:'hotspring',name:'九殿浜の展望露天風呂',stage:3,x:68.5,y:53.5},
{id:'town',name:'氷見の街なか',stage:12,x:76,y:83.6},
{id:'tateyama',name:'海越しの立山連峰',stage:13,x:52,y:7.2}
];
const EXTRA_LOCATIONS=[2,4,5,6,7,8,9].map(i=>({id:'legacy-'+i,name:STAGES[i].name,stage:i}));function showExtraStages(){main.insertAdjacentHTML('beforeend','<div class="hc-overlay" id="hc-extra-dialog"><section class="hc-dialog"><button class="hc-dialog-close hc-btn" data-act="map" aria-label="閉じる">×</button><h2>ほかの7ステージ</h2><p>地図の黄色い丸以外の場所はこちらから選べます。</p><div class="hc-extra-list">'+EXTRA_LOCATIONS.map(loc=>'<button class="hc-btn" data-location="'+loc.id+'">'+esc(loc.name)+'</button>').join('')+'</div></section></div>')}function showLocation(id){const loc=HUB_LOCATIONS.find(x=>x.id===id)||EXTRA_LOCATIONS.find(x=>x.id===id);if(!loc)return;config={stage:loc.stage??0,mode:'items',difficulty:''};const stage=loc.stage===null?null:STAGES[loc.stage];const choices=stage?DIFFS.filter(d=>stage.targets.length>=d[2]):[];const content=stage?'<p class="hc-muted">'+esc(stage.name)+'の絵で探します。難易度ごとに配置が異なる3パターンです。</p><b>難易度を選ぶ</b><div class="hc-row">'+choices.map(d=>'<button class="hc-btn hc-choice" data-diff="'+d[0]+'" aria-pressed="false">'+d[1]+'・'+d[2]+'個</button>').join('')+'</div><p class="hc-muted" id="hc-choice-note">難易度を選ぶとゲームを始められます。</p><button class="hc-btn hc-primary" data-act="start" disabled>ゲームスタート</button>':'<p>この場所のステージは準備中です。場所に合う絵とアイテムをそろえてから追加します。</p>';main.insertAdjacentHTML('beforeend','<div class="hc-overlay" id="hc-map-dialog"><section class="hc-dialog"><button class="hc-dialog-close hc-btn" data-act="map" aria-label="閉じる">×</button><h2>'+esc(loc.name)+'</h2>'+content+'</section></div>')}
function map(){clearInterval(timer);game=null;document.documentElement.dataset.himiddenBuild=BUILD;main.innerHTML='<section class="hc-map-home"><div class="hc-map-heading"><a class="hc-btn" href="https://himi-iwashin.github.io/">メインへ</a><h1 class="hc-title">ヒミドゥンシティ</h1></div><div class="hc-map-frame"><img class="hc-map-image" src="main-map.webp" alt="氷見の港から街なかまでを描いたステージマップ" draggable="false">'+HUB_LOCATIONS.map(loc=>'<button class="hc-pin '+(loc.stage===null?'hc-pin-soon':'')+'" style="--x:'+loc.x+'%;--y:'+loc.y+'%" data-location="'+loc.id+'" aria-label="'+esc(loc.name)+'を選ぶ"><span></span></button>').join('')+'</div><p class="hc-map-caption">黄色い丸をタップして、遊ぶ場所を選んでください。</p><button class="hc-btn hc-extra-trigger" data-act="more-stages">ほかの7ステージ</button></section>'}
function setup(){const st=STAGES[config.stage];main.innerHTML='<div class="hc-head"><button class="hc-btn" data-act="map">← 地点一覧</button><div><div class="hc-muted">第'+pad(config.stage+1)+'話・'+esc(st.area)+'</div><h1 class="hc-title">'+esc(st.name)+'</h1></div></div><section class="hc-config"><h2>遊び方を選ぶ</h2><p>この場面には '+st.targets.length+' 個の候補があります。難易度ごとに同じ場所を保ったまま、探す品の配置だけが変わる3パターンを遊べます。</p><b>モード</b><div class="hc-row">'+Object.entries(MODES).map(([k,v])=>'<button class="hc-btn hc-choice" data-mode="'+k+'" aria-pressed="'+(config.mode===k)+'">'+v+'</button>').join('')+'</div><b>難易度</b><div class="hc-row">'+DIFFS.map(d=>'<button class="hc-btn hc-choice" data-diff="'+d[0]+'" '+(st.targets.length<d[2]?'disabled':'')+' aria-pressed="'+(config.difficulty===d[0])+'">'+d[1]+'・'+d[2]+'個</button>').join('')+'</div><p>'+ (config.mode&&config.difficulty?('制限時間 '+Math.floor(TIMES[config.mode][config.stage][DIFFS.findIndex(d=>d[0]===config.difficulty)]/60)+'分'+TIMES[config.mode][config.stage][DIFFS.findIndex(d=>d[0]===config.difficulty)]%60+'秒・ライフ3'):'モードと難易度を選んで開始してください。')+'</p><button class="hc-btn hc-primary" data-act="start" '+(!(config.mode&&config.difficulty)?'disabled':'')+'>開始</button></section>'}function auditNames(targets){const hits=Array.from(main.querySelectorAll('.hc-hotspot')),rows=Array.from(main.querySelectorAll('.hc-item')),bad=[];targets.forEach((t,i)=>{const hs=hits.filter(h=>Number(h.dataset.target)===i),r=rows[i],id=targetId(game.stage,t),shape=shapeFor(t[0]);if(!hs.length||!r||hs.some(h=>h.dataset.itemName!==t[0]||h.dataset.itemId!==id||h.dataset.itemShape!==shape||h.dataset.targetKey!==r.dataset.targetKey||h.getAttribute('aria-label')!==t[0]+'を見つけた')||r.dataset.itemId!==id||r.dataset.itemShape!==shape)bad.push(t[0])});if(bad.length)console.error('アイテムID・名前・判定枠の不一致',bad);const overlaps=auditTargetOverlap(targets,game.stage),overlapIndices=new Set(overlaps.flatMap(p=>p));hits.forEach(h=>{if(overlapIndices.has(Number(h.dataset.target)))h.classList.add('hc-overlap-warning')});if(overlaps.length)console.warn('この配置の判定領域が重なる対象',overlaps.map(([a,b])=>targets[a][0]+' × '+targets[b][0]));if(DEBUG_TARGETS){const all=debugLayoutAudit||(debugLayoutAudit=auditAllTargetLayouts()),note=main.querySelector('#hc-note');if(all.overlaps.length)console.warn('全ステージ・全配置で重なる判定領域',all.overlaps.map(o=>'第'+(o.stageIndex+1)+'話 '+o.diff+' P'+(o.pattern+1)+': '+o.items.join(' × ')).join(' | '));if(note)note.textContent=bad.length?'ID・品名・判定枠にずれ: '+bad.join('、'):'ID紐付け '+targets.length+'/'+targets.length+'件一致。'+(overlaps.length?'この配置の重なり '+overlaps.length+'組（'+overlaps.map(([a,b])=>targets[a][0]+' × '+targets[b][0]).join('、')+'）。':'この配置の重なりなし。')+' 全'+all.layoutCount+'配置を監査: 重なりペア '+all.overlaps.length+'組、重複ID '+all.duplicates.length+'件、画像外 '+all.outOfBounds.length+'件。赤枠とアイテム画像は同じID・座標です。'}return {total:targets.length,mismatches:bad,overlaps,allLayouts:debugLayoutAudit}}function render(){const st=STAGES[game.stage],targets=selected(st,game.difficulty),light=game.difficulty==='easy'?'42% 55%':game.difficulty==='normal'?'30% 40%':'21% 28%';main.innerHTML='<div class="hc-head"><button class="hc-btn" data-act="map">← 地点一覧</button><b>'+esc(st.name)+'</b><button class="hc-btn" data-act="hint" '+(game.hintUsed?'disabled':'')+'>ヒント'+(game.hintUsed?'済':'')+'</button><button class="hc-btn" data-act="pause">一時停止</button></div><div class="hc-hud"><span class="hc-chip">'+MODES[game.mode]+'</span><span class="hc-chip">'+game.difficulty+'</span><span class="hc-chip">パターン '+game.pattern+'/3</span><span class="hc-chip" id="hc-count">'+game.found.size+' / '+targets.length+' 個</span><span class="hc-chip" id="hc-lives">'+('♥ '.repeat(game.lives))+('♡ '.repeat(3-game.lives))+'</span><span class="hc-chip" id="hc-clock">--:--</span></div><p>絵の中の品をタップしてください。何もない場所を押すとライフが減ります。</p>'+ (DEBUG_TARGETS?'<div class="hc-note">開発確認画面です。赤い枠が判定範囲、品名は絵の下の一覧で確認してください。</div>':'')+'<div class="hc-scene '+(st.portrait?'hc-scene-portrait':'')+'" style="--scene-ratio:'+st.ratio+';--fx:50%;--fy:50%;--lx:'+light.split(' ')[0]+';--ly:'+light.split(' ')[1]+'"><img class="hc-bg" src="'+game.asset+'?v=20261221-v7.9.11" alt="'+esc(st.name)+'" draggable="false">'+targets.map((t,i)=>(t[5]||[[t[1],t[2],t[3],t[4]]]).map(z=>'<button class="hc-hotspot shape-'+shapeFor(t[0])+' '+(game.hint===i?'hint ':'')+(game.found.has(i)?'found':'')+'" data-target="'+i+'" data-target-key="'+game.stage+'-'+i+'" data-item-id="'+esc(targetId(game.stage,t))+'" data-item-shape="'+shapeFor(t[0])+'" data-item-name="'+esc(t[0])+'" style="--x:'+z[0]+'%;--y:'+z[1]+'%;--w:'+z[2]+'%;--h:'+z[3]+'%;--object-outline:'+shapeClip(shapeFor(t[0]),z[2]/z[3]*st.ratio)+'" aria-label="'+esc(t[0])+'を見つけた"> </button>').join('')).join('')+(game.mode==='dark'?'<div class="hc-dark"></div>':'')+'</div><div class="hc-list">'+targets.map((t,i)=>'<div class="hc-item '+(game.found.has(i)?'hc-found':'')+'" data-list="'+i+'" data-target-key="'+game.stage+'-'+i+'" data-item-id="'+esc(targetId(game.stage,t))+'" data-item-shape="'+shapeFor(t[0])+'">'+'<span class="hc-item-crop" aria-hidden="true" style="'+itemCropStyle(game.asset,t,game.stage)+'"></span>'+esc(t[0])+(game.found.has(i)?'　✓':'')+'</div>').join('')+'</div><div class="hc-note" id="hc-note">背景の中をよく見て探してみよう。</div>'+(game.paused?'<div class="hc-overlay"><div class="hc-dialog"><h2>一時停止中</h2><button class="hc-btn hc-primary" data-act="resume">再開</button></div></div>':'');auditNames(targets);if(game.deadline)updateClock();}
function updateClock(){if(!game||game.paused||game.done)return;let left=Math.max(0,Math.ceil((game.deadline-Date.now())/1000));const el=root.querySelector('#hc-clock');if(el)el.textContent=pad(Math.floor(left/60))+':'+pad(left%60);if(left<=0)finish(false)}function beginTimer(seconds){clearInterval(timer);game.deadline=Date.now()+seconds*1000;game.paused=false;timer=setInterval(updateClock,250);updateClock()}
function finish(win){if(game.done)return;game.done=true;clearInterval(timer);main.innerHTML='<section class="hc-config '+(win?'hc-celebration':'')+'"><div class="hc-confetti" aria-hidden="true">🎉 ✨ 🎊</div>'+(win?'<img class="hc-iwashin-happy" src="iwashin-happy.webp" alt="イワシん">':'')+'<h1 class="'+(win?'hc-win-title':'')+'">'+(win?'やったー！見つけた！':'今回はここまで')+'</h1><h2>'+game.found.size+' / '+selected(STAGES[game.stage],game.difficulty).length+'個</h2><p>'+(win?'イワシんも大よろこび！':'')+'</p><p>'+esc(STAGES[game.stage].name)+'</p><button class="hc-btn hc-primary" data-act="retry">もう一度</button> <button class="hc-btn" data-act="map">マップへ</button></section>'}
function start(){const st=STAGES[config.stage],diff=DIFFS.find(d=>d[0]===config.difficulty);if(!config.mode||!diff||st.targets.length<diff[2])return;const pattern=nextPattern(config.stage,config.difficulty),plans=getPatternPlans(st,config.difficulty,config.stage);game={stage:config.stage,mode:config.mode,difficulty:config.difficulty,items:plans[pattern].map(t=>t.slice()),asset:st.assets?st.assets[config.difficulty][pattern]:st.asset,pattern:pattern+1,found:new Set(),lives:3,hintUsed:false,hint:null,done:false,paused:false};render();const img=root.querySelector('.hc-bg');if(img.complete&&img.naturalWidth)beginTimer(Math.ceil(TIMES[game.mode][game.stage][DIFFS.findIndex(d=>d[0]===game.difficulty)]/1));else img.onload=()=>beginTimer(Math.ceil(TIMES[game.mode][game.stage][DIFFS.findIndex(d=>d[0]===game.difficulty)]/1));}
function act(a){if(a==='map'){map();return}if(a==='more-stages'){showExtraStages();return}if(a==='start'){start();return}if(a==='retry'){start();return}if(a==='pause'&&game&&!game.done){game.remaining=Math.max(0,game.deadline-Date.now());game.paused=true;clearInterval(timer);render();return}if(a==='resume'&&game){game.deadline=Date.now()+game.remaining;game.paused=false;render();timer=setInterval(updateClock,250);return}if(a==='hint'&&game&&!game.hintUsed){game.hintUsed=true;game.hint=selected(STAGES[game.stage],game.difficulty).findIndex((_,i)=>!game.found.has(i));render();return}}
root.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a){act(a.dataset.act);return}const pin=e.target.closest('[data-location]');if(pin){showLocation(pin.dataset.location);return}const d=e.target.closest('[data-diff]');if(d&&!d.disabled){config.difficulty=d.dataset.diff;main.querySelectorAll('[data-diff]').forEach(x=>x.setAttribute('aria-pressed',String(x===d)));const note=main.querySelector('#hc-choice-note');if(note)note.textContent='制限時間 '+Math.floor(TIMES.items[config.stage][DIFFS.findIndex(x=>x[0]===config.difficulty)]/60)+'分・ライフ3';const startButton=main.querySelector('[data-act="start"]');if(startButton)startButton.disabled=false;return}const scene=e.target.closest('.hc-scene');if(scene&&game&&!game.paused&&!game.done){const itemId=hitTarget(scene,e.clientX,e.clientY),i=itemId?game.items.findIndex(t=>targetId(game.stage,t)===itemId):-1;if(itemId===AMBIGUOUS_HIT){const note=root.querySelector('#hc-note');if(note)note.textContent='複数の判定範囲が重なっています。対象物の中央をタップしてください。';return}if(itemId===ALREADY_FOUND_HIT)return;if(i>=0){if(game.found.has(i))return;game.found.add(i);game.hint=null;if(game.found.size===selected(STAGES[game.stage],game.difficulty).length){finish(true);return}render();return}game.lives--;if(game.lives<=0){finish(false);return}const note=root.querySelector('#hc-note');if(note)note.textContent='そこにはありません。絵の中の細部を見てみよう。';const lives=root.querySelector('#hc-lives');if(lives)lives.textContent='♥ '.repeat(game.lives)+'♡ '.repeat(3-game.lives)}});
root.addEventListener('pointermove',e=>{if(!game||game.mode!=='dark')return;const scene=e.target.closest('.hc-scene');if(!scene)return;const r=scene.getBoundingClientRect();scene.style.setProperty('--fx',((e.clientX-r.left)/r.width*100)+'%');scene.style.setProperty('--fy',((e.clientY-r.top)/r.height*100)+'%')});
map();if(DEBUG_TARGETS){const qp=new URLSearchParams(location.search),debugStage=Number(qp.get('stage')),debugDiff=qp.get('diff');if(Number.isInteger(debugStage)&&STAGES[debugStage]&&DIFFS.some(d=>d[0]===debugDiff)){config={stage:debugStage,mode:'items',difficulty:debugDiff};start()}}})();
