/* 初期6クエストの達成を一件ずつ祝う */
(()=>{
  'use strict';
  if(window.__iwashinQuestCelebrationV1||typeof window.check!=='function')return;
  const quests=[
    ['漁港を建てよう',60],
    ['工場と食堂を建てよう',100],
    ['みりん干しを10個つくろう',120],
    ['建物を6つ建てよう',180],
    ['笑顔を30集めよう',200],
    ['水族館と温泉旅館を建てよう',300]
  ];
  const css=document.createElement('style');
  css.textContent='.questWin[hidden]{display:none!important}.questWin{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:18px;background:rgba(7,47,54,.72);backdrop-filter:blur(5px);animation:qwFade .22s ease-out}.questWinCard{position:relative;width:min(520px,94vw);padding:22px 22px 20px;border:4px solid #ffd66e;border-radius:28px;background:linear-gradient(160deg,#fffef5,#fff1c8);box-shadow:0 18px 60px #062d3d88;text-align:center;overflow:hidden;animation:qwPop .35s cubic-bezier(.2,1.5,.4,1)}.questWinCard:before{content:"✦　🎉　✦　🎊　✦";display:block;color:#e8a92e;font-size:25px;letter-spacing:7px}.questWinTitle{margin:8px 0;color:#087e91;font-size:clamp(27px,7vw,40px);font-weight:900}.questWinMascot{display:block;width:min(210px,48vw);height:160px;object-fit:contain;margin:0 auto 5px;filter:drop-shadow(0 6px 3px #6b4b3155);animation:qwBounce .8s ease-in-out infinite alternate}.questWinText{margin:6px 0 12px;color:#174c55;font-size:1.1rem;font-weight:800}.questWinName{display:inline-block;margin:5px 0 13px;padding:8px 14px;border-radius:999px;background:#e5f6ee;color:#174c55;font-size:1.08rem;font-weight:900}.questWinReward{margin:0 0 16px;color:#a56400;font-weight:900}.questWin button{min-height:54px;padding:10px 26px;border:0;border-radius:999px;background:#087e91;color:#fff;font-size:1.15rem;font-weight:900;box-shadow:0 4px 0 #055b68}.questWin button:focus-visible{outline:4px solid #f0a928;outline-offset:3px}@keyframes qwFade{from{opacity:0}to{opacity:1}}@keyframes qwPop{from{transform:scale(.75)}to{transform:scale(1)}}@keyframes qwBounce{to{transform:translateY(-9px) rotate(-3deg)}}@media(prefers-reduced-motion:reduce){.questWin,.questWinCard,.questWinMascot{animation:none}}';
  document.head.append(css);
  const overlay=document.createElement('div');overlay.className='questWin';overlay.hidden=true;overlay.innerHTML='<section class="questWinCard" role="dialog" aria-modal="true" aria-labelledby="questWinTitle"><div class="questWinTitle" id="questWinTitle">やったー！達成したよ！</div><img class="questWinMascot" src="assets/mascot.png" alt="大喜びするイワシん"><div class="questWinText">まちのみんなと力を合わせて、</div><div class="questWinName"></div><div class="questWinReward"></div><button type="button">次へ</button></section>';document.body.append(overlay);
  const title=overlay.querySelector('.questWinName'),reward=overlay.querySelector('.questWinReward'),button=overlay.querySelector('button'),queue=[];let showing=false;
  function next(){if(!queue.length){showing=false;overlay.hidden=true;return}const q=queue.shift();title.textContent=q[0];reward.textContent='ごほうび +'+q[1]+'コイン！';button.textContent=queue.length?'次のお祝いを見る':'町へ戻る';overlay.hidden=false;showing=true;button.focus({preventScroll:true})}
  button.addEventListener('click',next);document.addEventListener('keydown',e=>{if(showing&&e.key==='Escape'){e.preventDefault();next()}});
  function shownQuestIndex(){const text=document.getElementById('questNo')?.textContent||'';if(text.includes('クリア'))return quests.length;const m=text.match(/(\d+)\s*\/\s*(\d+)/);return m?Math.max(0,Math.min(quests.length,Number(m[1])-1)):0}
  let lastIndex=shownQuestIndex(),scheduled=false;
  const original=window.check;
  window.check=function(...args){const result=original.apply(this,args);if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;const current=shownQuestIndex();for(let i=lastIndex;i<current;i++)queue.push(quests[i]);lastIndex=current;if(queue.length&&!showing)next()})}return result};
  window.__iwashinQuestCelebrationV1=true;
})();
