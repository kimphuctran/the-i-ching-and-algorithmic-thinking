/* Chapters 1–3 and 5 of The I Ching and Algorithmic Thinking (K. P. Tran).
   Addresses are ordinary integers. Display strings start at the bottom line. */
const Model=(()=>{
  // Each position is a received number minus one. Its value is the binary address.
  const addr = [63,0,17,34,23,58,2,16,55,59,7,56,61,47,4,8,25,38,3,48,41,37,32,1,57,39,33,30,18,45,28,14,60,15,40,5,53,43,20,10,35,49,31,62,24,6,26,22,29,46,9,36,52,11,13,44,54,27,50,19,51,12,21,42];
  const bits=n=>Array.from({length:6},(_,i)=>(n>>i)&1).join('');
  const number=n=>addr.indexOf(n)+1;
  const transform=(n,map)=>map.reduce((a,j,i)=>a|(((n>>(j-1))&1)<<i),0);
  const N=n=>transform(n,[2,3,4,3,4,5]);
  const R=n=>transform(n,[6,5,4,3,2,1]);
  const C=n=>63-n;
  const rules=[[1,3],[2,4],[3,5],[4,5],[5,6]];
  const conflicts=n=>rules.filter(([i,j])=>bits(n)[i-1]==='0'&&bits(n)[j-1]==='1');
  const possible=n=>!conflicts(n).length;
  const next=n=>possible(n)?[1,2,3,4,5,6].filter(i=>!(n&(1<<(i-1)))&&possible(n|(1<<(i-1)))):[];
  const count=n=>bits(n).split('1').length-1;
  const project=(n,k)=>[n,N(n),N(N(n))][k];
  const group=(n,k)=>addr.filter(a=>project(a,k)===project(n,k));
  const decide=(n,p)=>!possible(n)?'inconsistent':n!==63?'blocked':8*p<1?'release':8*p===1?'tie':'defer';
  const H=z=>{const u=1/(1+Math.exp(-z));return -u*Math.log2(u)-(1-u)*Math.log2(1-u)};
  function step(h,v){
    const y=-.2+h*v;
    const loss=.5*(.8*h-1)**2,risk=y**2,linear=.04-.4*h*v;
    return {loss,risk,linear,entropy:H(y),pass:risk<=(v===-.1?.05:.04)+1e-12};
  }
  return {addr,bits,number,N,R,C,conflicts,possible,next,count,project,group,decide,H,step};
})();
if(typeof module!=='undefined')module.exports=Model;
