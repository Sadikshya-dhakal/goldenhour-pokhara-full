// ER pre-arrival board and countdown timers
/* ---------- ER board ---------- */
function renderER(){
 $('erh').innerHTML=H.map(h=>`<option value="${h.id}" ${h.id===S.erh?'selected':''}>${h.name}</option>`).join('');
 const base=[{id:'TRP-PKR-2214',hid:'manipal',arrive:T0+7*60000+20000,from:'Airport',ptype:'Chest pain / STEMI',req:['cath','icu'],mist:{mech:'Collapsed at home, chest pain 40 min',inj:[],v:{hr:104,bp:[146,92],spo2:96},tr:['aspirin','oxygen','ecg'],fl:[]}},
 {id:'TRP-PKR-2231',hid:'manipal',arrive:T0+13*60000,from:'Lakeside',ptype:'Suspected stroke',req:['ct','icu'],mist:{mech:'Sudden weakness, slurred speech',inj:[],v:{hr:88,bp:[182,104],spo2:97,gcs:14},tr:['oxygen'],fl:[]}},
 {id:'TRP-PKR-2198',hid:'charak',arrive:T0+9*60000,from:'Pardi',ptype:'Major trauma',req:['icu','vent','blood'],mist:{mech:'Fall from height',inj:['head','pelvis'],v:{hr:118,bp:[96,60],spo2:93,gcs:12},tr:['collar','iv fluids'],fl:[]}}];
 const all=base.slice();if(S.hold)all.unshift({id:S.hold.id,hid:S.hold.hid,arrive:S.hold.arrive,from:S.hold.from,ptype:S.hold.ptype,req:S.hold.req,mist:S.mist,live:1});
 const mine=all.filter(a=>a.hid===S.erh);if(!mine.find(a=>a.id===S.erSel))S.erSel=mine[0]&&mine[0].id;
 $('inb').innerHTML=mine.length?mine.map(a=>`<tr data-t="${a.id}" class="cursor-pointer ${a.id===S.erSel?'sel':''}"><td class="mono">${a.id}${a.live?' <span class="tag">NEW</span>':''}<div class="mt">from ${a.from}</div></td><td><span class="big cd" data-a="${a.arrive}"></span></td><td>${a.ptype}</td></tr>`).join(''):'<tr><td colspan="3" class="mt">No inbound units.</td></tr>';
 const a=mine.find(z=>z.id===S.erSel);
 $('erd').innerHTML=a?`<div class="kv"><div>Trip ID</div><div class="mono"><b>${a.id}</b></div><div>Coming from</div><div>${a.from}</div><div>Presentation</div><div>${a.ptype}</div></div>${H4}MIST</h4>${a.mist?mistHTML(a.mist):'<div class="mt">Awaiting paramedic report...</div>'}${H4}Prepare</h4><div class="chips">${a.req.map(k=>`<span class="chip ok">${capName(k)} ready</span>`).join('')}</div>${a.mist?a.mist.fl.filter(f=>f[0]==='wn').map(f=>`<div class="wn mt-2">&#9656; ${f[1]}</div>`).join(''):''}`:'<span class="mt">Select a trip.</span>';
 tick()}
$('erh').onchange=e=>{S.erh=e.target.value;renderER()};
$('inb').onclick=e=>{const r=e.target.closest('tr[data-t]');if(r){S.erSel=r.dataset.t;renderER()}};
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function tick(){document.querySelectorAll('.cd').forEach(el=>{el.textContent=mmss(Math.max(0,Math.round((+el.dataset.a-Date.now())/1000)))});
 if(S.hold&&$('hexp'))$('hexp').textContent=mmss(Math.max(0,Math.round((S.hold.exp-Date.now())/1000)));
 $('sync').textContent=Math.floor((Date.now()-T0)/1000)%30}
