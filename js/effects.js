const FX=(()=>{const fx=document.getElementById('fx'),wrap=document.getElementById('wrap');let timers=[],anims=[];
const ctr=el=>{const R=fx.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-R.left+r.width/2,y:r.top-R.top+r.height/2}};
const an=(el,k,o)=>{const a=el.animate(k,o);anims.push(a);return a};
function burst(x,y,n,cols,sp,dur){for(let i=0;i<n;i++){const p=document.createElement('i');p.className='pt';p.style.cssText=`left:${x}px;top:${y}px;background:${cols[i%cols.length]}`;fx.appendChild(p);
 const a=Math.random()*6.28,d=sp*(.4+Math.random());an(p,[{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-sp*.3}px) scale(.1)`,opacity:0}],{duration:dur*(.6+Math.random()*.6)}).onfinish=()=>p.remove()}}
return{clear(){timers.forEach(clearTimeout);timers=[];anims.forEach(a=>{try{a.cancel()}catch(e){}});anims=[];fx.innerHTML=''},
 sparkle(el){const{x,y}=ctr(el);burst(x,y,8,['#f6d88a','#fff'],26,400)},
 fire(cells){for(const c of cells){const{x,y}=ctr(c);burst(x,y,9,['#ff6a00','#ff2a00','#ffc400'],42,700)}},
 hit(cell,p,onImpact){return new Promise(res=>{const{x,y}=ctr(cell),h=document.createElement('div');h.className='hand';h.style.left=x+'px';h.style.top=y+'px';
  h.innerHTML=`<svg viewBox="0 0 100 150"><rect x="33" y="-60" width="34" height="100" rx="14" fill="#f0c28f" stroke="#4a2c14" stroke-width="3"/><rect x="22" y="32" width="56" height="42" rx="20" fill="#f0c28f" stroke="#4a2c14" stroke-width="3"/>
  <g fill="#f0c28f" stroke="#4a2c14" stroke-width="3"><rect x="14" y="58" width="16" height="42" rx="8"/><rect x="30" y="66" width="16" height="46" rx="8"/><rect x="54" y="66" width="16" height="46" rx="8"/><rect x="70" y="58" width="16" height="42" rx="8"/></g>
  <circle class="hd" cx="50" cy="112" r="25" fill="${p===1?'#111':'#f4f4f4'}" stroke="#4a2c14" stroke-width="3"/><rect x="26" y="95" width="48" height="12" rx="6" fill="#f0c28f" stroke="#4a2c14" stroke-width="3"/></svg>`;
  fx.appendChild(h);const T=(o)=>`translate(-50%,calc(-77% + ${o}px))`;
  an(h,[{transform:T(-y-220)},{transform:T(-40),offset:.4},{transform:T(0),offset:.5},{transform:T(0),offset:.62},{transform:T(-y-220)}],{duration:1000,easing:'ease-in-out'}).onfinish=()=>{h.remove();res()};
  timers.push(setTimeout(()=>{h.querySelector('.hd')?.remove();onImpact&&onImpact();AU.play('hit');AU.play('wave');an(wrap,[{transform:'translate(0,0)'},{transform:'translate(-6px,5px)'},{transform:'translate(6px,-4px)'},{transform:'translate(-4px,-3px)'},{transform:'translate(0,0)'}],{duration:350});
   const r=document.createElement('div');r.className='ring';r.style.left=x+'px';r.style.top=y+'px';fx.appendChild(r);an(r,[{transform:'translate(-50%,-50%) scale(.2)',opacity:.9},{transform:'translate(-50%,-50%) scale(9)',opacity:0}],{duration:700}).onfinish=()=>r.remove();
   burst(x,y,26,['#ffd84d','#fff3b0','#f6d88a'],90,700)},500))})}}})();
