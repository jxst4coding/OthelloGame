const DIRS=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
function newBoard(){const b=Array(64).fill(0);b[27]=b[36]=2;b[28]=b[35]=1;return b}
function flips(b,i,p){if(b[i])return[];const r=i>>3,c=i&7,o=3-p,out=[];
 for(const[dr,dc]of DIRS){let y=r+dr,x=c+dc;const t=[];
  while(y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]===o){t.push(y*8+x);y+=dr;x+=dc}
  if(t.length&&y>=0&&y<8&&x>=0&&x<8&&b[y*8+x]===p)out.push(...t)}
 return out}
function moves(b,p){const m=[];for(let i=0;i<64;i++)if(!b[i]){const f=flips(b,i,p);if(f.length)m.push({i,f})}return m}
function apply(b,i,p,f){const n=b.slice();n[i]=p;for(const k of f)n[k]=p;return n}
function count(b){const c=[0,0,0];for(const v of b)c[v]++;return c}
if(typeof module!=='undefined')module.exports={newBoard,flips,moves,apply,count};
