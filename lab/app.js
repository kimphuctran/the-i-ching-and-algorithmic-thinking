
'use strict';
const $=id=>document.getElementById(id);
const languages=['en','fr','nl','vi'], M=Model;
const params=new URLSearchParams(location.search);
const integer=(key,max,def=0,min=0)=>{let x=Number(params.get(key));return params.has(key)&&Number.isInteger(x)&&x>=min&&x<=max?x:def};
let lang=Math.max(0,languages.indexOf(params.get('lang'))), n=M.addr[integer('hex',64,43,1)-1], page=integer('tab',2), k=integer('map',2,1), h=integer('h',500,250)/1000, v=integer('v',2), p=integer('p',1000,77)/1000;
const t=id=>words[id][lang],list=id=>t(id).split('/'),fmt=(x,d=3)=>x.toLocaleString(languages[lang],{minimumFractionDigits:d,maximumFractionDigits:d});
const label=a=>names[M.number(a)-1][2+lang];
const hex=a=>`<span class="hex" aria-hidden="true">${[...M.bits(a)].reverse().map(x=>`<i class="${x==='0'?'broken':''}"></i>`).join('')}</span>`;
const short=a=>`<span class="code">${M.bits(a)}</span>`;
const button=(act,content,attr='')=>`<button data-action="${act}" ${attr}>${content}</button>`;
const warn=(head,desc,bad=false)=>`<div class="feedback ${bad?'warn':''}" role="status"><b>${head}</b><p>${desc}</p></div>`;
const choices=(key,active)=>`<div class="controls">${list(key).map((s,i)=>button(key+i,s,`aria-pressed="${active===i}"`)).join('')}</div>`;
const strip=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/\s/g,'');
function sync(){
 const q=new URLSearchParams({lang:languages[lang],hex:M.number(n),tab:page,map:k,p:Math.round(p*1000),v,h:Math.round(h*1000)});
 if(location.protocol!=='file:')history.replaceState(null,'','?'+q);
 return location.href.split(/[?#]/)[0]+'?'+q;
}
function ridges(){
 let out='';
 for(let z=0;z<4;z++){
   const points=[];
   for(let x=0;x<=544;x+=3){
     const u=x/545, wave=6*Math.sin(x/18+z*2)+11*Math.cos(x/31+z*3)+9*Math.sin(x/36+z)+2*Math.sin(x*.45+z);
     const y=178-(76-z*14)*u-28*Math.exp(-((x-322-z*38)**2)/6300)+wave*(.15+u);
     points.push(`${x} ${y.toFixed(1)}`);
   }
   out+=`<path d="M${points.join(' L')}V190 H0Z" fill="${['#c4cec0','#91ae9e','#608e81','#255c57'][z]}" opacity=".9"/>`;
   for(let j=1;j<=7;j++)out+=`<path d="M${points.join(' L')}" transform="translate(${j*2},${j*3})" stroke="#fffbea" stroke-width=".75" fill="none" opacity=".22"/>`;
 }
 $('ranges').innerHTML=out;
}
function translate(){
 document.documentElement.lang=languages[lang];document.title=t('title')+' · Kim Phuc Tran';
 $('lang').value=languages[lang];
 document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t(e.dataset.k));
 $('lang').setAttribute('aria-label',['Language','Langue','Taal','Ngôn ngữ'][lang]);
 $('find').placeholder=t('find');$('find').setAttribute('aria-label',t('find'));$('sort').setAttribute('aria-label',t('sortlabel'));
 let previous=$('sort').selectedIndex;
 $('sort').innerHTML=list('sort').map(x=>`<option>${x}</option>`).join('');
 $('sort').selectedIndex=Math.max(0,previous);
 for(let id of ['prev','next'])$(id).setAttribute('aria-label',t(id));
 $('catalog').search='?lang='+languages[lang];
 $('notes').innerHTML=`<div><h3>${t('atlas')}</h3><p>${t('context')}</p><p class="code">1 → 3 → 5 → 6 &nbsp; · &nbsp; 2 → 4 → 5 → 6</p><p>${t('rules')}</p></div><div><h3>AI & HCLM</h3><p>N(x) = (x₂, x₃, x₄, x₃, x₄, x₅)</p><p>${t('theory')}</p><p>θ = (0, −0.2) + h · v<br>L = (θ₁ − 1)² / 2 &nbsp; · &nbsp; R = θ₂²<br>E = H₂(1 / (1 + exp(−θ₂)))</p><a href="https://github.com/kimphuctran/the-i-ching-and-algorithmic-thinking/tree/master/lab">${t('code')}</a></div>`;
}
function results(){
 const query=strip($('find').value),sort=$('sort').selectedIndex;
 const items=sort===1?[...M.addr].sort((a,b)=>a-b):M.addr;
 return items.filter(a=>{
  const i=M.number(a);
  if(sort===2&&!M.possible(a))return false;
  if(!query)return true;
  if(/^[01]{6}$/.test(query))return M.bits(a)===query;
  if(/^\d+$/.test(query))return Number(query)===i;
  return names[i-1].some(v=>strip(v).includes(query));
 });
}
function atlas(){
 const keys=results();
 $('matrix').innerHTML=keys.map(a=>{
   const title=`${M.number(a)} · ${label(a)} · ${names[M.number(a)-1][1]} · ${M.bits(a)}`;
   return `<button class="tile" data-n="${a}" title="${title}" aria-label="${title}" aria-pressed="${n===a}">${hex(a)}${M.number(a)}</button>`;
 }).join('');
 $('matches').innerHTML=keys.length?`${keys.length} / 64`:button('clear',t('none'));
}
function six(){
 const bits=M.bits(n),names6=list('labels'),missing=M.conflicts(n);
 const rows=Array.from({length:6},(_,j)=>{
   const i=6-j,on=bits[i-1]==='1';
   return button(`flip${i}`,`<span class="num">${i}</span><span class="bar ${on?'':'broken'}"></span><span>${names6[i-1]}</span><span class="value">${+on}</span>`,`class="line ${on?'':'off'}" aria-label="${t('line')} ${i} · ${names6[i-1]} · ${t(on?'confirmed':'absent')}" aria-pressed="${on}"`);
 }).join('');
 let msg=missing.length?warn(t('order'),t('needs')+'<br>'+missing.map(([i,j])=>`${i}. ${names6[i-1]} → ${j}. ${names6[j-1]}`).join('<br>'),true)
 :n===63?warn(t('ready'),t('optional')):warn(t('blocked'),(n===31?t('why')+'<br>':'')+t('nextStep')+`<br>${M.next(n).map(i=>button('flip'+i,`${i} · ${names6[i-1]}`)).join(' ')}`,true);
 return `<h3>${t('question')}</h3><p class="desc">${t('touch')}</p><div class="lines">${rows}</div><div class="row"><span class="small">${t('lower')} · ${list('trigram')[n&7]}</span><span class="small">${t('upper')} · ${list('trigram')[n>>3]}</span></div><div class="controls">${['reverse','complement','begin'].map(id=>button(id,t(id))).join('')}</div>${msg}<div class="inline">${button('pair',t('test'),'class="strong"')}</div>`;
}

function render(){
 $('purpose').textContent=t('purpose'+page);
 for(let i=0;i<4;i++)$('aimText'+i).textContent=t('aim'+page+'_'+i);
 const i=M.number(n),entry=names[i-1];
 $('tabs').innerHTML=list('tabs').map((s,j)=>button('go'+j,`<b>0${j+1}</b> ${s}`,`aria-pressed="${page===j}"`)).join('');
 $('chapter').textContent=list('chapter')[page]+'   /   '+list('tabs')[page];
 $('name').innerHTML=`<span lang="zh">${entry[0]}</span> ${i} · ${label(n)}`;
 $('pinyin').innerHTML=`${entry[1]} &nbsp; · &nbsp; ${short(n)} &nbsp; · &nbsp; ${t('address')} ${n}`;
 $('panel').innerHTML=[six,report,update][page]();if(page===1)costs();if(page===2)evaluateUpdate();
 atlas();sync();
}
function pick(a,force=false){
 n=a;
 if(force||!results().includes(n)){$('find').value='';$('sort').selectedIndex=0}
 render();
}
function walk(delta){
 const set=results(),j=set.indexOf(n);if(!set.length)return;
 pick(set[j<0?0:(j+delta+set.length)%set.length]);
}
$('lang').onchange=e=>{lang=languages.indexOf(e.target.value);translate();render()};
$('prev').onclick=()=>walk(-1);$('next').onclick=()=>walk(1);
$('jump').onclick=()=>$('atlas').scrollIntoView({block:'start'});
$('find').oninput=atlas;$('sort').onchange=atlas;
$('find').onkeydown=e=>{if(e.key==='Enter'&&results().length)pick(results()[0])};
$('random').onclick=()=>{let pool=results().filter(a=>a!==n);if(!pool.length)pool=M.addr.filter(a=>a!==n);pick(pool[Math.floor(Math.random()*pool.length)])};
$('restart').onclick=()=>{page=0;k=1;p=.077;v=0;h=.25;pick(31,true)};
let toast;
$('share').onclick=async()=>{const link=sync();try{await navigator.clipboard.writeText(link);$('toast').textContent=t('copied')}catch{window.prompt(t('share'),link)}clearTimeout(toast);toast=setTimeout(()=>$('toast').textContent='',2500)};
$('panel').oninput=e=>{
 if(e.target.id==='prob'){p=+e.target.value/1000;costs()}
 if(e.target.id==='h'){h=+e.target.value/1000;evaluateUpdate()}
 sync();
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-action],button[data-n]');if(!btn)return;
 const a=btn.dataset.action,fromAtlas=btn.classList.contains('tile'),focus=btn.matches(':focus-visible'),oldPage=page;
 if(btn.dataset.n!==undefined)pick(+btn.dataset.n);
 else if(a.startsWith('flip'))pick(n^(1<<(+a.slice(4)-1)));
 else if(a==='begin')pick(0);
 else if(a==='complement')pick(M.C(n));
 else if(a==='reverse')pick(M.R(n));
 else if(a==='clear')pick(n,true);
 else if(a==='pair'){page=1;k=1;pick(n===31&&oldPage===1?63:31,true)}
 else{
  if(a.startsWith('go'))page=+a.at(-1);
  if(a.startsWith('maps'))k=+a.at(-1);
  if(a.startsWith('directions'))v=+a.at(-1);
  if(a==='try')h=.25;
  if(a==='safe'){v=2;h=.236}
  render();
 }
 if(focus){
  const node=document.querySelector(a?`[data-action="${a}"]`:`.${fromAtlas?'atlas':'stage'} [data-n="${n}"]`);
  (node||$('next')).focus({preventScroll:true});
 }
 if((fromAtlas&&matchMedia('(max-width:880px)').matches&&!focus)||a==='pair'||(page!==oldPage&&!btn.closest('#tabs')))$('stage').scrollIntoView({block:'start'});
});
ridges();translate();render()
