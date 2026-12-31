// The report groups all binary inputs first, then checks the preparation order.
function report(){
  const group=M.group(n,k), legal=group.filter(M.possible);
  const count=64/group.length, mixed=legal.includes(63)&&legal.length>1;
  const note=!k?'noMerge':!legal.length?'noneFeasible':mixed?'detail':'refuse';
  const display=group.map(a=>{
    const label=!M.possible(a)?t('order'):a===63?t('ready'):t('blocked');
    return `<button data-n="${a}" aria-pressed="${a===n}" title="${label}" aria-label="${M.number(a)} · ${M.bits(a)} · ${label}">${hex(a)}<span>${M.number(a)}<small>${M.bits(a)}</small></span></button>`;
  }).join('');
  return `<h3>${t('lossTitle')}</h3><p class="desc">${t('lossIntro')}</p>
    ${choices('maps',k)}
    <div class="row"><span class="big">${short(n)} → ${short(M.project(n,k))}</span>${button('pair',t('pair'))}</div>
    <div class="stats">${[['reports',count],['states',group.length],['info',Math.log2(count)]].map(([key,num])=>`<div><small>${t(key)}</small><strong>${num}</strong></div>`).join('')}</div>
    <p class="desc">${t('uniform')}</p>
    <div class="row"><b>${t('same')}</b><span class="small">${t('feasible')} · ${legal.length}/${group.length}</span></div>
    <div class="mini">${display}</div>
    ${warn(!legal.length?t('order'):t(mixed?'ambig':'notAmbig'),t(note),mixed||!legal.length)}
    <p><b>${t('selection')} · ${M.number(n)}</b> · ${t(!M.possible(n)?'order':n===63?'ready':'blocked')}</p>
    <div class="row"><label for="prob">${t('prob')}</label><output id="probOut" for="prob"></output></div>
    <input type="range" id="prob" min="0" max="1000" step="1" value="${Math.round(p*1000)}">
    <div id="costOutput" aria-live="polite"></div>
    <div class="row inline">${button('go0','← '+list('tabs')[0])}${button('go2',list('tabs')[2]+' →')}</div>`;
}
function costs(){
  if(!$('probOut'))return;
  $('probOut').textContent=fmt(p*100,1)+'%';
  const decision=M.decide(n,p),unavailable=decision==='inconsistent'||decision==='blocked';
  $('costOutput').innerHTML=`<div class="row"><span>${t('expected')} <strong>${fmt(8*p,3)}</strong></span><span>${t('delay')} <strong>1</strong></span></div>
    ${warn(t(unavailable?'noPermit':decision),t('threshold'),unavailable)}`;
}

function update(){
  return `<h3>${t('update')}</h3><div class="small">Human-Centered Learning Mechanics (HCLM)</div><p class="desc">${t('intro')}</p>
    ${choices('directions',v)}
    <div class="row"><label for="h">${t('rate')}</label><output id="hOut" for="h"></output></div>
    <input type="range" id="h" min="0" max="500" step="1" value="${Math.round(h*1000)}">
    <div class="row"><div class="inline">${button('try','h = '+fmt(.25,2))}${button('safe','√5 − 2 ≈ '+fmt(.236,3))}</div>
    <span class="code">v = (${fmt(.8,1)}, ${fmt([-.6,0,-.1][v],1)})</span></div>
    <div id="riskPlot"></div>
    <div class="key"><span>${t('exact')}</span><span>${t('lin')}</span><span>${t('limit')} · ${fmt(v===2?.05:.04,2)}</span></div>
    <div id="stepOutput" aria-live="polite"></div>
    <p class="desc"><b>${t('selection')} ${M.number(n)} · ${t(!M.possible(n)?'order':n===63?'ready':'blocked')}</b></p><p class="desc">${t('check')}</p>
    <div class="inline">${button('go0','← '+list('tabs')[0])}${button('go1',list('tabs')[1])}</div>`;
}
function evaluateUpdate(){
  if(!$('hOut'))return;
  const dy=[-.6,0,-.1][v], limit=v===2?.05:.04, start=M.step(0,dy), end=M.step(h,dy);
  $('hOut').textContent=fmt(h,3);
  // Zoom the y axis for the projected and revised cases, retaining labelled ticks.
  const lo=v===0?0:.03,hi=v===0?.26:.07;
  const X=a=>54+820*a,Y=r=>159-144*(r-lo)/(hi-lo);
  const grid=(v===0?[0,.04,.10,.15,.20,.25]:[.03,.04,.05,.06,.07]).map(r=>`
    <path d="M54 ${Y(r)}H464" stroke="#d6ded4"/><text x="45" y="${Y(r)+4}" text-anchor="end">${fmt(r,2)}</text>`).join('');
  const xs=Array.from({length:6},(_,i)=>`<text x="${X(i/10)}" y="179" text-anchor="middle">${fmt(i/10,1)}</text>`).join('');
  const path=Array.from({length:101},(_,i)=>`${X(i/200)},${Y(M.step(i/200,dy).risk)}`).join(' ');
  $('riskPlot').innerHTML=`<svg class="plot" role="img" aria-label="${t('exact')} ${fmt(end.risk,6)} · ${t('limit')} ${fmt(limit,2)}" viewBox="0 0 498 190" fill="#526862" font-size="13">
    ${grid}${xs}<text x="485" y="179">h</text><text x="9" y="15">R</text>
    <path d="M54 ${Y(limit)}H464" stroke="#ad3e22" stroke-width="2.5" stroke-dasharray="9 5"/>
    <polyline fill="none" stroke="#0e6258" stroke-width="3" points="${path}"/>
    <path d="M54 ${Y(.04)}L464 ${Y(M.step(.5,dy).linear)}" stroke="#597887" stroke-width="2.5" stroke-dasharray="4 4"/>
    <path d="M${X(h)} 159V${Y(end.risk)}" stroke="#526862" stroke-dasharray="3 3"/>
    <circle cx="${X(h)}" cy="${Y(end.linear)}" r="4" fill="#597887"/>
    <circle cx="${X(h)}" cy="${Y(end.risk)}" r="5" stroke="white" stroke-width="1.5" fill="#0e6258"/>
    </svg>`;
  const rows=[['lt','loss'],['ent','entropy'],['lin','linear'],['exact','risk']].map(([label,field])=>
    `<tr><th scope="row">${t(label)}</th><td>${fmt(start[field],6)}</td><td class="${field==='risk'&&!end.pass?'bad':''}">${fmt(end[field],6)}</td></tr>`).join('');
  $('stepOutput').innerHTML=`<table><thead><tr><th>${t('metric')}</th><th>${t('base')}</th><th>${t('after')}</th></tr></thead><tbody>${rows}</tbody></table>
    ${warn(t(end.pass?'pass':'fail'),t(h===0?'hold':['avoid','fix','curve'][v]),!end.pass)}`;
}
