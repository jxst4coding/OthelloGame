if(typeof module!=="undefined")Object.assign(globalThis,require("./rules.js"));
const W=[100,-20,10,5,5,10,-20,100,-20,-50,-2,-2,-2,-2,-50,-20,10,-2,1,1,1,1,-2,10,5,-2,1,0,0,1,-2,5,
5,-2,1,0,0,1,-2,5,10,-2,1,1,1,1,-2,10,-20,-50,-2,-2,-2,-2,-50,-20,100,-20,10,5,5,10,-20,100];
const CORNERS=[0,7,56,63];
function stableEdge(b,p){let s=0;for(const[c,st,e]of[[0,1,7],[0,8,7],[7,-1,7],[7,8,7],[56,1,7],[56,-8,7],[63,-1,7],[63,-8,7]]){
 if(b[c]!==p)continue;let k=c;for(let n=0;n<e&&b[k]===p;n++){s++;k+=st;if(k<0||k>63)break}}return s}
function evaluate(b,me){const o=3-me,c=count(b),empt=c[0];let pos=0;
 for(let i=0;i<64;i++)if(b[i])pos+=(b[i]===me?1:-1)*W[i];
 const mm=moves(b,me).length,om=moves(b,o).length,mob=mm+om?100*(mm-om)/(mm+om):0;
 let cor=0;for(const k of CORNERS)cor+=b[k]===me?1:b[k]===o?-1:0;
 const st=stableEdge(b,me)-stableEdge(b,o),disc=100*(c[me]-c[o])/(c[me]+c[o]);
 const late=empt<14?1:0;
 return pos*(late?.4:1)+mob*(late?.8:1.5)+cor*250+st*25+disc*(late?3:.2)}
function search(b,p,me,d,a,be,passed){
 const ms=moves(b,p);
 if(!ms.length){if(passed||!moves(b,3-p).length){const c=count(b);return(c[me]-c[3-me])*1000}
  return search(b,3-p,me,d,a,be,true)}
 if(d===0)return evaluate(b,me);
 ms.sort((x,y)=>W[y.i]-W[x.i]);
 if(p===me){let v=-Infinity;for(const m of ms){v=Math.max(v,search(apply(b,m.i,p,m.f),3-p,me,d-1,a,be,false));a=Math.max(a,v);if(a>=be)break}return v}
 let v=Infinity;for(const m of ms){v=Math.min(v,search(apply(b,m.i,p,m.f),3-p,me,d-1,a,be,false));be=Math.min(be,v);if(a>=be)break}return v}
function aiMove(b,p,depth=5){const ms=moves(b,p);if(!ms.length)return -1;
 ms.sort((x,y)=>W[y.i]-W[x.i]);let best=ms[0].i,bv=-Infinity;
 for(const m of ms){const v=search(apply(b,m.i,p,m.f),3-p,p,depth-1,bv,Infinity,false);if(v>bv){bv=v;best=m.i}}return best}
if(typeof module!=='undefined')module.exports={aiMove,search,evaluate};
