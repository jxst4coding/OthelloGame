(()=>{const $=s=>document.querySelector(s),B=$('#board'),cells=[];
for(let i=0;i<64;i++){const c=document.createElement('div');c.className='cell';c.dataset.i=i;B.appendChild(c);cells.push(c)}
const FIRE_MIN=7;let mode='ai',token=0,lock=false,thinking=false,hist=[],S;
const coord=i=>'ABCDEFGH'[i&7]+((i>>3)+1),nm=p=>p===1?'玩家 1（黑）':mode==='ai'?'電腦（白）':'玩家 2（白）',sleep=ms=>new Promise(r=>setTimeout(r,ms));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),1800)}
function init(m){token++;lock=thinking=false;if(m)mode=m;S={b:newBoard(),t:1,log:[],over:false};hist=[];FX.clear();cells.forEach(c=>c.innerHTML='');
 $('#result').hidden=true;$('#think').hidden=true;$('#n2').textContent=mode==='ai'?'電腦（白）':'玩家 2（白）';
 document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===mode));render()}
function humanTurn(){return !S.over&&!lock&&!thinking&&(mode==='local'||S.t===1)}
function render(){const ht=humanTurn()?new Set(moves(S.b,S.t).map(m=>m.i)):new Set();
 for(let i=0;i<64;i++){const c=cells[i],v=S.b[i];let w=c.querySelector('.wrap');
  if(v&&!w){c.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="disc${v===2?' w':''}"><i class="f bk"></i><i class="f wh"></i></div></div>`)}
  else if(!v&&w)w.remove();else if(v)w.firstChild.classList.toggle('w',v===2);
  c.classList.toggle('hint',ht.has(i));c.classList.remove('prev')}
 const n=count(S.b);$('#c1').textContent=n[1];$('#c2').textContent=n[2];$('#emp').textContent=n[0];$('#rnd').textContent=S.log.length+1;
 $('#p1').classList.toggle('act',!S.over&&S.t===1);$('#p2').classList.toggle('act',!S.over&&S.t===2);
 $('#turn').textContent=S.over?'遊戲結束':'輪到：'+nm(S.t);
 $('#log').innerHTML=S.log.map((e,k)=>`<li>#${k+1} ${nm(e.p)} → ${coord(e.i)}，翻 ${e.n} 顆</li>`).reverse().join('')}
async function commit(i,p){lock=true;const my=token,f=flips(S.b,i,p);if(!f.length||S.t!==p){lock=false;return}
 hist.push({b:S.b,t:S.t,n:S.log.length});const a0=count(S.b),beh=a0[p]<a0[3-p];S.b=apply(S.b,i,p,f);const a=count(S.b),rev=beh&&a[p]>a[3-p];
 S.log.push({p,i,n:f.length});
 const show=()=>{render();cells[i].firstChild.classList.add('new');FX.sparkle(cells[i]);AU.play(mode==='ai'&&p===2?'ai':'place');AU.play('flip');
  if(f.length>=FIRE_MIN){FX.fire(f.map(k=>cells[k]));AU.play('fire')}};
 if(rev){cells.forEach(c=>c.classList.remove('hint'));await FX.hit(cells[i],p,show)}else{show();await sleep(360)}
 if(my!==token)return;lock=false;next()}
function next(){const o=3-S.t;if(moves(S.b,o).length)S.t=o;else if(moves(S.b,S.t).length)toast(nm(o)+' 無合法步數，跳過回合');else return end();
 render();if(mode==='ai'&&S.t===2)think()}
function think(){thinking=true;const my=token;$('#think').hidden=false;render();
 setTimeout(()=>{if(my!==token)return;const m=aiMove(S.b,2,5);thinking=false;$('#think').hidden=true;if(m>=0)commit(m,2)},500)}
function end(){S.over=true;lock=false;render();const n=count(S.b),d=n[1]-n[2];let t,s;
 if(!d){t='平手';s='draw'}else if(mode==='ai'){t=d>0?'你贏了！':'電腦獲勝';s=d>0?'win':'lose'}else{t=d>0?'玩家 1（黑）獲勝':'玩家 2（白）獲勝';s='win'}
 AU.play(s);const r=$('#result');r.hidden=false;r.innerHTML=`<h2>${t}</h2><p>黑 ${n[1]} : 白 ${n[2]}　差距 ${Math.abs(d)}</p><button id="again">再來一局</button>`;$('#again').onclick=()=>init()}
B.addEventListener('click',e=>{AU.start();const c=e.target.closest('.cell');if(!c||!humanTurn())return;const i=+c.dataset.i;if(flips(S.b,i,S.t).length)commit(i,S.t)});
B.addEventListener('mouseover',e=>{const c=e.target.closest('.cell');cells.forEach(x=>x.classList.remove('prev'));
 if(!c||!humanTurn()){$('#pv').textContent='';return}const f=flips(S.b,+c.dataset.i,S.t);if(!f.length){$('#pv').textContent='此處不可落子';return}
 f.forEach(k=>cells[k].classList.add('prev'));$('#pv').textContent='預計翻轉 '+f.length+' 顆'});
B.addEventListener('mouseleave',()=>{cells.forEach(x=>x.classList.remove('prev'));$('#pv').textContent='將滑鼠移到合法位置可預覽翻轉數'});
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{if(b.dataset.mode===mode)return;if(confirm('切換模式將清除目前棋局，確定嗎？'))init(b.dataset.mode)});
$('#restart').onclick=()=>{if(confirm('確定要重新開始嗎？'))init()};
$('#undo').onclick=()=>{if(lock||!hist.length)return;token++;thinking=false;$('#think').hidden=true;let h;
 while(hist.length){h=hist.pop();if(mode!=='ai'||h.t===1)break}
 S.b=h.b;S.t=h.t;S.log.length=h.n;S.over=false;$('#result').hidden=true;render();if(mode==='ai'&&S.t===2)think()};
for(const[id,k]of[['musicOn','m'],['sfxOn','s']])$('#'+id).onchange=e=>{AU.start();AU.setOn(k,e.target.checked)};
for(const[id,k]of[['musicVol','m'],['sfxVol','s']])$('#'+id).oninput=e=>{AU.start();AU.setVol(k,e.target.value)};
document.addEventListener('pointerdown',()=>AU.start(),{once:true});init('ai')})();
