'use strict';
const assert=require('node:assert/strict'),M=require('./model');
assert.deepEqual([...M.addr].sort((a,b)=>a-b),Array.from({length:64},(_,i)=>i));
const samples={1:'111111',2:'000000',3:'100010',11:'111000',12:'000111',43:'111110',63:'101010',64:'010101'};
for(const [i,s] of Object.entries(samples))assert.equal(M.bits(M.addr[i-1]),s);
for(let n=0;n<64;n++){
  assert.equal(M.C(M.C(n)),n);
  assert.equal(M.R(M.R(n)),n);
  assert.equal(M.N(M.N(M.N(M.N(n)))),M.N(M.N(n)));
  assert.equal(M.bits(M.N(n)),[1,2,3,2,3,4].map(j=>M.bits(n)[j]).join(''));
  for(let k=0;k<3;k++)assert.equal(M.group(n,k).length,4**k);
  for(let i=0;i<6;i++)assert.equal(M.count(n^(n^(1<<i))),1);
}
assert.equal(M.addr.filter(M.possible).length,11);
function paths(n){return n===63?1:M.next(n).reduce((a,j)=>a+paths(n|(1<<(j-1))),0)}
assert.equal(paths(0),6);
assert.equal(M.N(31),M.N(63));
assert.equal(M.decide(31,0),'blocked');
assert.equal(M.decide(63,1/13),'release');
assert.equal(M.decide(63,.125),'tie');
assert.equal(M.decide(63,.126),'defer');
for(const [v,r,H] of [[-.6,.1225,.978242],[0,.04,.992822]]){
 const z=M.step(.25,v);
 assert.ok(Math.abs(z.loss-.32)<1e-12 && Math.abs(z.risk-r)<1e-12 && Math.abs(z.entropy-H)<.000001);
}
assert.ok(Math.abs(M.step(.25,-.1).risk-.050625)<1e-12);
for(let i=0;i<=500;i++){
 assert.equal(M.step(i/1000,-.1).pass,i<=236);
 assert.equal(M.step(i/1000,0).pass,true);
 assert.equal(M.step(i/1000,-.6).pass,i===0);
}
console.log('64 states, six paths, three reports, release costs and 1,503 learning steps passed.');
