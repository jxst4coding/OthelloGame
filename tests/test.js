const R=require('../js/rules.js'),A=require('../js/ai.js');let ok=0,bad=0;const t=(n,c)=>{c?ok++:(bad++,console.log('FAIL',n))};
const b0=R.newBoard();t('init counts',R.count(b0)[1]===2&&R.count(b0)[2]===2&&b0[27]===2&&b0[28]===1);
t('black 4 legal opening',R.moves(b0,1).length===4);t('occupied illegal',!R.flips(b0,27,1).length);
const e=()=>Array(64).fill(0);let b=e();b[27]=1;b[3*8+3]=1;
// 8 direction test: centre 27 white... place black at 27 neighbors white, black ends
for(const[dr,dc]of DIRS=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){b=e();const c=3*8+3;b[c]=2;b[(3+dr)*8+3+dc]=1;/*dummy*/b=e();b[(3+dr)*8+3+dc]=2;b[(3+2*dr)*8+3+2*dc]=1;t('dir '+dr+','+dc,R.flips(b,c,1).length===1)}
b=e();b[27]=2;b[28]=2;b[26]=1;b[29]=1;b[35]=2;b[43]=1;b[19]=2;b[11]=1;const f=R.flips(b,27+0,1);// occupied
b=e();const c=3*8+3;[[0,1],[1,0],[1,1]].forEach(([dr,dc])=>{b[(3+dr)*8+3+dc]=2;b[(3+2*dr)*8+3+2*dc]=1});t('multi-direction',R.flips(b,c,1).length===3);
// random playouts incl. pass/end, AI legality
let passes=0;for(let g=0;g<150;g++){let bd=R.newBoard(),p=1,pass=0,n=0;while(pass<2&&n++<200){const ms=R.moves(bd,p);if(!ms.length){pass++;passes++;p=3-p;continue}pass=0;
 const m=(g%3===0&&p===2)?A.aiMove(bd,p,3):-1;const mv=m>=0?ms.find(x=>x.i===m):ms[Math.random()*ms.length|0];t('ai legal',!!mv);bd=R.apply(bd,mv.i,p,mv.f);p=3-p}
 const c=R.count(bd);t('total',c[0]+c[1]+c[2]===64);t('ended',pass===2)}
console.log('passes seen',passes);
// alpha-beta == plain minimax value at depth 3
function mm(bd,p,me,d,ps){const ms=R.moves(bd,p);if(!ms.length){if(ps||!R.moves(bd,3-p).length){const c=R.count(bd);return(c[me]-c[3-me])*1000}return mm(bd,3-p,me,d,true)}if(!d)return A.evaluate(bd,me);
 const v=ms.map(m=>mm(R.apply(bd,m.i,p,m.f),3-p,me,d-1,false));return p===me?Math.max(...v):Math.min(...v)}
let bd=R.newBoard();bd=R.apply(bd,19,1,R.flips(bd,19,1));t('ab==minimax',A.search(bd,2,2,3,-Infinity,Infinity,false)===mm(bd,2,2,3,false));
let T=Date.now(),mx=0;bd=R.newBoard();let p=1;for(let k=0;k<20;k++){const ms=R.moves(bd,p);if(!ms.length){p=3-p;continue}const s=Date.now();const m=A.aiMove(bd,p,5);mx=Math.max(mx,Date.now()-s);bd=R.apply(bd,m,p,R.flips(bd,m,p));p=3-p}
console.log('max AI ms (depth5):',mx);
console.log(ok+' passed, '+bad+' failed');process.exit(bad?1:0)
