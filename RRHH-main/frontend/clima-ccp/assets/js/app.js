(function(){
const D = window.DATOS;
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(typeof Chart === 'undefined'){ document.getElementById('errorBox').style.display='block'; return; }

function css(name){ return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
function fmt(v,d){ if(v==null||isNaN(v)) return '–'; d=(d===undefined)?2:d;
  return v.toLocaleString('es-CO',{minimumFractionDigits:d,maximumFractionDigits:d}); }
const pct = (v,d)=> fmt(v,d)+'%';
const pp = v => (v>0?'+':'')+fmt(v,2)+' pp';
// Semáforo (mismos cortes de 2025)
const RANGES = [
  {name:'Excepcional', label:'95% o más', min:95, max:1000, v:'--lvl5'},
  {name:'Satisfactorio', label:'80% a 94,99%', min:80, max:95, v:'--lvl4'},
  {name:'Intervención', label:'65% a 79,99%', min:65, max:80, v:'--lvl3'},
  {name:'Intervención inmediata', label:'menos de 65%', min:-1, max:65, v:'--lvl1'}
];
function level(v){ for(const r of RANGES){ if(v>=r.min && v<r.max) return r; } return RANGES[3]; }
function levelColor(v){ return css(level(v).v); }
function pill(v){ const l=level(v); return '<span class="pill'+(l.v==='--lvl3'?' lt':'')+'" style="background:'+css(l.v)+'">'+l.name+'</span>'; }
function tendHtml(t){ const c = t==='Sube'?'up':t==='Baja'?'down':'eq'; const a = t==='Sube'?'▲ ':t==='Baja'?'▼ ':'● ';
  return '<span class="tend '+c+'">'+a+t+'</span>'; }
function legendHtml(){ return RANGES.map(r=>'<span><i style="background:'+css(r.v)+'"></i>'+r.name+' ('+r.label+')</span>').join(''); }
function wrap(lbl,max){ if(!lbl||lbl.length<=max) return lbl; const out=[]; let line='';
  lbl.split(' ').forEach(w=>{ if(line && (line+' '+w).length>max){out.push(line);line=w;} else line=line?line+' '+w:w; });
  if(line) out.push(line); return out; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

const charts = {};
let firstPaintDone = false;
function kill(id){ if(charts[id]){ charts[id].destroy(); delete charts[id]; } }
function baseFont(){ Chart.defaults.font.family = "'Barlow','Segoe UI',Roboto,Arial,sans-serif"; Chart.defaults.font.size = 12;
  Chart.defaults.color = css('--muted'); Chart.defaults.animation = (reduced || firstPaintDone) ? false : {duration:700}; }
const tooltip = (extra)=>Object.assign({backgroundColor:'#0A2443', titleColor:'#fff', bodyColor:'#fff', padding:10, cornerRadius:6, displayColors:false,
  titleFont:{weight:'600'}, bodyFont:{size:13,weight:'700'}}, extra||{});
const valueLabels = {
  id:'valueLabels',
  afterDatasetsDraw(chart, args, opts){
    if(opts && opts.off) return;
    const ctx = chart.ctx, horiz = chart.options.indexAxis==='y', dec = (opts && opts.decimals!=null) ? opts.decimals : 2;
    const suf = (opts && opts.suffix!=null) ? opts.suffix : '%';
    chart.data.datasets.forEach((ds,di)=>{ const meta=chart.getDatasetMeta(di); if(meta.hidden || ds.noLabel) return;
      meta.data.forEach((bar,i)=>{ const v = ds.data[i]; if(v==null || typeof v==='object') return;
        ctx.save(); ctx.fillStyle = css('--ink'); ctx.font = "700 11.5px 'Barlow','Segoe UI',Arial,sans-serif";
        if(horiz){ ctx.textAlign='left'; ctx.textBaseline='middle'; ctx.fillText(fmt(v,dec)+suf, bar.x+6, bar.y); }
        else { ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.fillText(fmt(v,dec)+suf, bar.x, bar.y-4); }
        ctx.restore(); }); });
  }
};
Chart.register(valueLabels);
function scaleX(min,max,title){ return {min,max,grid:{color:css('--grid')},ticks:{callback:v=>v+'%'},title:title?{display:true,text:title}:undefined}; }

const I = D.indice;
const comp = D.dims.filter(d=>d.comparable);

// ---------- HERO ----------
function renderHero(){
  const lv = level(I.comp);
  document.getElementById('heroStats').innerHTML =
    '<div class="stat-card key"><span class="stat-num" data-t="'+I.comp+'" data-d="2" data-s="%">0</span><span class="stat-lbl">Índice general comparativo 2026 (47 ítems del núcleo)</span><span class="stat-delta">2025 equivalente: '+pct(I.base25)+' · '+I.tend+' ('+pp(I.diff)+')</span></div>'+
    '<div class="stat-card"><span class="stat-num" data-t="'+I.amp+'" data-d="2" data-s="%">0</span><span class="stat-lbl">Índice general ampliado 2026 (77 ítems de clima)</span><span class="stat-delta">Línea base 2026 · '+level(I.amp).name+'</span></div>'+
    '<div class="stat-card"><span class="stat-num" data-t="'+D.participacion+'" data-d="2" data-s="%">0</span><span class="stat-lbl">Participación</span><span class="stat-delta">'+D.recibidas+' de '+D.poblacion+' invitados</span></div>'+
    '<div class="stat-card"><span class="stat-num" data-t="'+D.validas+'" data-d="0" data-s="">0</span><span class="stat-lbl">Encuestas válidas</span><span class="stat-delta">'+D.excluidas+' excluidas en la depuración ('+pct(D.pctExcluidas)+')</span></div>'+
    '<div class="stat-card"><span class="stat-num" data-t="'+I.compTop+'" data-d="2" data-s="%">0</span><span class="stat-lbl">Top box: respuestas en 6 «Totalmente de acuerdo»</span><span class="stat-delta">Núcleo comparable</span></div>';
  document.querySelectorAll('#heroStats .stat-num').forEach(el=>countUp(el, parseFloat(el.dataset.t), parseInt(el.dataset.d), el.dataset.s));
}
function countUp(el, target, dec, suf, dur){
  dur = dur||1100; suf = suf||'';
  if(reduced){ el.textContent = fmt(target,dec)+suf; return; }
  const s = performance.now();
  (function tick(now){ const p=Math.min(1,(now-s)/dur), e=1-Math.pow(1-p,3);
    el.textContent = fmt(target*e,dec)+suf; if(p<1) requestAnimationFrame(tick); })(s);
}

// ---------- COMPARATIVO ----------
function renderComp(){
  document.getElementById('compNote').innerHTML =
    'Base 2025 = resultado 2025 de la dimensión recalculado sobre los ítems del núcleo. Las barras grises son 2025 y las de color, 2026 con su semáforo. '+
    'La tendencia se marca como «Sube» o «Baja» solo si la diferencia es de 2 puntos o más <b>y</b> la base 2025 queda fuera del intervalo de confianza del 95% del resultado 2026.';
  kill('chComp'); const rows = comp.slice().sort((a,b)=>b.core-a.core);
  charts.chComp = new Chart(document.getElementById('chComp'),{type:'bar',
    data:{labels:rows.map(r=>wrap(r.short,14)),datasets:[
      {label:'2025',data:rows.map(r=>r.base25),backgroundColor:css('--base25'),borderRadius:3},
      {label:'2026',data:rows.map(r=>r.core),backgroundColor:rows.map(r=>levelColor(r.core)),borderRadius:3}]},
    options:{maintainAspectRatio:false,scales:{y:{min:75,max:100,grid:{color:css('--grid')},ticks:{callback:v=>v+'%'}},x:{grid:{display:false}}},
      plugins:{legend:{position:'top',align:'end',labels:{boxWidth:12}},valueLabels:{decimals:1},
        tooltip:tooltip({displayColors:true,callbacks:{title:c=>rows[c[0].dataIndex].dim,label:c=>c.dataset.label+': '+pct(c.raw)}})}}});
  let h='<thead><tr><th>Dimensión 2026 (2025)</th><th class="num">Ítems núcleo</th><th class="num">Base 2025</th><th class="num">2026 comparativo</th><th class="num">IC 95% 2026</th><th class="num">Diferencia</th><th>Semáforo 2025</th><th>Semáforo 2026</th><th>Tendencia</th><th class="num">% favorable</th><th class="num">Top box</th><th class="num">% desfavorable</th></tr></thead><tbody>';
  rows.forEach(r=>{ h+='<tr><td><b>'+r.dim+'</b><br><small style="color:var(--muted)">'+r.dim25+'</small></td><td class="num">'+r.nCore+'</td><td class="num">'+pct(r.base25)+'</td><td class="num"><b>'+pct(r.core)+'</b></td><td class="num">'+fmt(r.ci[0])+' – '+fmt(r.ci[1])+'</td><td class="num">'+pp(r.diff)+'</td><td>'+pill(r.base25)+'</td><td>'+pill(r.core)+'</td><td>'+tendHtml(r.tend)+'</td><td class="num">'+pct(r.coreFavorable)+'</td><td class="num">'+pct(r.coreTop)+'</td><td class="num">'+pct(r.coreDesf)+'</td></tr>'; });
  h+='<tr><td><b>Índice general comparativo</b><br><small style="color:var(--muted)">47 ítems · referencia publicada 2025 sobre 66 ítems: '+pct(I.base25pub)+'</small></td><td class="num">47</td><td class="num">'+pct(I.base25)+'</td><td class="num"><b>'+pct(I.comp)+'</b></td><td class="num">'+fmt(I.ci[0])+' – '+fmt(I.ci[1])+'</td><td class="num">'+pp(I.diff)+'</td><td>'+pill(I.base25)+'</td><td>'+pill(I.comp)+'</td><td>'+tendHtml(I.tend)+'</td><td class="num">'+pct(I.compFavorable)+'</td><td class="num">'+pct(I.compTop)+'</td><td class="num">'+pct(I.compDesf)+'</td></tr></tbody>';
  document.getElementById('compTable').innerHTML=h;
  document.getElementById('legendComp').innerHTML = legendHtml();
  renderGauge();
}
function renderGauge(){
  const val = I.comp, svg = document.getElementById('gaugeSvg');
  const cx=140, cy=150, r=110, lo=60, hi=100, toA = v=>Math.PI - (Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*Math.PI;
  const P = a=>[cx+r*Math.cos(a), cy-r*Math.sin(a)];
  const arc=(a0,a1)=>{const p0=P(a0),p1=P(a1);return 'M '+p0[0]+' '+p0[1]+' A '+r+' '+r+' 0 0 1 '+p1[0]+' '+p1[1];};
  const segs=[[60,65,'--lvl1'],[65,80,'--lvl3'],[80,95,'--lvl4'],[95,100,'--lvl5']];
  const e=P(toA(val)), b=P(toA(I.base25)), bi=[cx+(r-22)*Math.cos(toA(I.base25)), cy-(r-22)*Math.sin(toA(I.base25))];
  svg.innerHTML = segs.map(s=>'<path d="'+arc(toA(s[0]),toA(s[1]))+'" stroke="'+css(s[2])+'" stroke-width="24" fill="none"/>').join('')+
    '<line x1="'+bi[0]+'" y1="'+bi[1]+'" x2="'+(cx+(r+16)*Math.cos(toA(I.base25)))+'" y2="'+(cy-(r+16)*Math.sin(toA(I.base25)))+'" stroke="'+css('--ink')+'" stroke-width="2" stroke-dasharray="3 2"/>'+
    '<line x1="'+cx+'" y1="'+cy+'" x2="'+e[0]+'" y2="'+e[1]+'" stroke="'+css('--ink')+'" stroke-width="3"/>'+
    '<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="'+css('--ink')+'"/>'+
    '<text x="'+(cx-r-6)+'" y="'+(cy+22)+'" font-size="12" fill="'+css('--muted')+'">60%</text>'+
    '<text x="'+(cx+r-22)+'" y="'+(cy+22)+'" font-size="12" fill="'+css('--muted')+'">100%</text>';
  document.getElementById('gaugeCaption').innerHTML = 'Índice general comparativo 2026 · '+level(val).name+'<br>Línea punteada: 2025 equivalente ('+pct(I.base25)+'). Diferencia '+pp(I.diff)+': '+I.tend.toLowerCase()+'.';
}

// ---------- DIMENSIONES 2026 ----------
const IND = [['fav','Favorabilidad'],['favorable','% favorable (4–6)'],['top','Top box (6)'],['desf','% desfavorable (1–3)']];
let dimInd='fav';
function renderDims(){
  const tabs=document.getElementById('dimTabs');
  if(!tabs.dataset.ready){ tabs.dataset.ready='1'; IND.forEach(([k,l])=>{ const b=document.createElement('button'); b.className='tab'; b.type='button'; b.setAttribute('role','tab'); b.dataset.k=k; b.textContent=l;
    b.addEventListener('click',()=>{ dimInd=k; renderDims(); }); tabs.appendChild(b); }); }
  tabs.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected', b.dataset.k===dimInd?'true':'false'));
  const rows = D.dims.map(d=>({lbl:d.dim+(d.comparable?'':' ·  línea base'),dim:d.dim,v:d[dimInd],n:d.nAmp,fav:d.fav}))
    .concat(D.sub.map(s=>({lbl:'↳ '+s.dim,dim:s.dim,v:s[dimInd],n:s.n,fav:s.fav}))).sort((a,b)=>dimInd==='desf'?a.v-b.v:b.v-a.v);
  const col = r => dimInd==='fav' ? levelColor(r.v) : dimInd==='desf' ? css('--lvl2') : css('--bar');
  kill('chDims'); charts.chDims = new Chart(document.getElementById('chDims'),{type:'bar',
    data:{labels:rows.map(r=>r.lbl),datasets:[{data:rows.map(r=>r.v),backgroundColor:rows.map(col),borderRadius:3,barPercentage:.8}]},
    options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:60}},
      scales:{x:dimInd==='desf'?scaleX(0,20):dimInd==='top'?scaleX(0,100):scaleX(60,100),y:{grid:{display:false},ticks:{font:{size:12.5,weight:'600'},color:css('--ink')}}},
      plugins:{legend:{display:false},tooltip:tooltip({callbacks:{title:c=>rows[c[0].dataIndex].dim,label:c=>IND.find(x=>x[0]===dimInd)[1]+': '+pct(c.raw)+' · '+rows[c.dataIndex].n+' ítems'}})}}});
  document.getElementById('legendDims').innerHTML = dimInd==='fav' ? legendHtml() : '<span>Escala 1–6: 4, 5 y 6 = favorable; 6 = top box; 1, 2 y 3 = desfavorable.</span>';
}

// ---------- ÍTEMS ----------
let itSort='fav', itDir='desc';
function renderRank(){
  const s = D.items.slice().sort((a,b)=>b.fav-a.fav);
  const li = i=>'<li><b>'+pct(i.fav)+'</b>'+esc(i.t)+'<small>'+i.dim+' · top box '+pct(i.top)+'</small></li>';
  document.getElementById('rankTop').innerHTML = s.slice(0,5).map(li).join('');
  document.getElementById('rankLow').innerHTML = s.slice(-5).reverse().map(li).join('');
  const sel=document.getElementById('itemDim'); const ds=[...new Set(D.items.map(i=>i.dim))];
  sel.innerHTML='<option value="">Todas</option>'+ds.map(d=>'<option>'+d+'</option>').join('');
  sel.addEventListener('change',renderItems); document.getElementById('itemTecho').addEventListener('change',renderItems);
}
function renderItems(){
  const fd=document.getElementById('itemDim').value, ft=document.getElementById('itemTecho').checked;
  let rows=D.items.filter(i=>(!fd||i.dim===fd)&&(!ft||i.techo));
  rows.sort((a,b)=>{ const av=a[itSort], bv=b[itSort]; if(typeof av==='string') return itDir==='asc'?av.localeCompare(bv):bv.localeCompare(av); return itDir==='asc'?av-bv:bv-av; });
  const cols=[['n','N°',1],['t','Ítem',0],['dim','Dimensión',0],['tipo','Tipo',0],['fav','Favorabilidad',1],['favorable','% favorable',1],['top','Top box',1],['desf','% desfav.',1]];
  let h='<thead><tr>'+cols.map(c=>'<th data-k="'+c[0]+'" class="'+(c[2]?'num ':'')+(c[0]===itSort?'sorted '+itDir:'')+'">'+c[1]+'</th>').join('')+'<th>Semáforo</th></tr></thead><tbody>';
  rows.forEach(i=>{ h+='<tr><td class="num">'+i.n+'</td><td>'+esc(i.t)+(i.techo?' <span class="tag">techo</span>':'')+'</td><td>'+i.dim+'</td><td><small>'+i.tipo+'</small></td><td class="num"><b>'+pct(i.fav)+'</b></td><td class="num">'+pct(i.favorable)+'</td><td class="num">'+pct(i.top)+'</td><td class="num">'+pct(i.desf)+'</td><td>'+pill(i.fav)+'</td></tr>'; });
  const t=document.getElementById('itemTable'); t.innerHTML=h+'</tbody>';
  t.querySelectorAll('th[data-k]').forEach(th=>th.addEventListener('click',()=>{ const k=th.dataset.k; if(itSort===k) itDir=itDir==='asc'?'desc':'asc'; else { itSort=k; itDir=(k==='t'||k==='dim'||k==='tipo'||k==='n')?'asc':'desc'; } renderItems(); }));
}

// ---------- SEGMENTOS ----------
const SEGS=['Área','Género','Edad','Nivel académico','Antigüedad','Nivel del cargo','Tipo de vinculación','Sede agrupada','Ciudad agrupada'];
const SEGLBL={'Sede agrupada':'Sede','Ciudad agrupada':'Ciudad'};
let segKey='Área', hSort='amp', hDir='desc';
function heatCell(v){ const lvl = level(v), p = {'--lvl5':35,'--lvl4':22,'--lvl3':45,'--lvl1':80}[lvl.v];
  return 'background:color-mix(in srgb, '+css(lvl.v)+' '+p+'%, var(--card));color:'+(lvl.v==='--lvl1'?'#fff':'var(--ink)'); }
function renderSeg(){
  const tabs=document.getElementById('segTabs');
  if(!tabs.dataset.ready){ tabs.dataset.ready='1'; SEGS.forEach(k=>{ const b=document.createElement('button'); b.className='tab'; b.type='button'; b.setAttribute('role','tab'); b.dataset.k=k; b.textContent=SEGLBL[k]||k;
    b.addEventListener('click',()=>{ segKey=k; hSort='amp'; hDir='desc'; renderSeg(); }); tabs.appendChild(b); }); }
  tabs.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected', b.dataset.k===segKey?'true':'false'));
  const S=D.seg[segKey], keys=D.dims.map(d=>d.short);
  const ok=S.rows.filter(r=>!r.insuf), bad=S.rows.filter(r=>r.insuf);
  const val=(r,k)=> k==='g'?r.g : k==='n'?r.n : k==='amp'?r.amp : k==='comp'?r.comp : k==='ps'?r.ps : k==='bo'?r.bo : r.v[k];
  ok.sort((a,b)=>{ const av=val(a,hSort), bv=val(b,hSort); if(typeof av==='string') return hDir==='asc'?av.localeCompare(bv):bv.localeCompare(av); return hDir==='asc'?av-bv:bv-av; });
  let h='<thead><tr><th data-k="g">'+(SEGLBL[segKey]||segKey)+'</th><th data-k="n">n válidas</th>'+keys.map((s,i)=>'<th data-k="'+i+'" title="'+D.dims[i].dim+'">'+s+(D.dims[i].comparable?'':' *')+'</th>').join('')+
    '<th data-k="ps">Salario</th><th data-k="bo">Benef. otorgados</th><th data-k="comp">Índice comparativo</th><th data-k="amp">Índice ampliado</th></tr></thead><tbody>';
  ok.forEach(r=>{ h+='<tr><td>'+esc(r.g)+'</td><td>'+r.n+'</td>'+r.v.map(v=>'<td style="'+heatCell(v)+'">'+fmt(v,1)+'</td>').join('')+
    '<td style="'+heatCell(r.ps)+'">'+fmt(r.ps,1)+'</td><td style="'+heatCell(r.bo)+'">'+fmt(r.bo,1)+'</td><td class="tot" style="'+heatCell(r.comp)+'">'+fmt(r.comp,2)+'</td><td class="tot" style="'+heatCell(r.amp)+'">'+fmt(r.amp,2)+'</td></tr>'; });
  bad.forEach(r=>{ h+='<tr><td>'+esc(r.g)+'</td><td>'+r.n+'</td><td class="insuf" colspan="'+(keys.length+4)+'">n insuficiente (menos de 5 personas válidas): no se reporta</td></tr>'; });
  h+='<tr class="avg"><td>CCP</td><td>'+D.validas+'</td>'+D.dims.map(d=>'<td>'+fmt(d.fav,1)+'</td>').join('')+'<td>'+fmt(D.sub[0].fav,1)+'</td><td>'+fmt(D.sub[1].fav,1)+'</td><td class="tot">'+fmt(I.comp,2)+'</td><td class="tot">'+fmt(I.amp,2)+'</td></tr></tbody>';
  const t=document.getElementById('heatTable'); t.innerHTML=h;
  t.querySelectorAll('th').forEach(th=>{ const k=th.dataset.k, kk=isNaN(+k)?k:+k; if(kk===hSort) th.classList.add('sorted',hDir);
    th.addEventListener('click',()=>{ if(hSort===kk) hDir=hDir==='asc'?'desc':'asc'; else { hSort=kk; hDir=kk==='g'?'asc':'desc'; } renderSeg(); }); });
  document.getElementById('legendHeat').innerHTML = legendHtml()+'<span>* Dimensión sin núcleo comparable (línea base 2026). Valores por dimensión = resultado ampliado 2026.</span>';
  let s='<h4>Diferencias significativas que superan 5 puntos</h4>';
  if(S.sig.length){ s+='<ul>'+S.sig.map(x=>'<li><b>'+x.dim+':</b> '+esc(x.a)+' frente a '+esc(x.b)+' · diferencia '+pp(x.diff)+' (p corregida por Holm = '+fmt(x.p,3)+')</li>').join('')+'</ul>'; }
  else s+='<p style="margin:0">No hay diferencias entre grupos que sean significativas y además superen 5 puntos. Las diferencias que se ven en la tabla deben leerse como variación normal.</p>';
  if(segKey==='Área') s+='<p class="mini">«Otras áreas» agrupa: '+D.otrasAreas.join(', ')+'.</p>';
  document.getElementById('sigBox').innerHTML=s;
}

// ---------- PRIORIDADES ----------
function renderDrivers(){
  document.getElementById('drvNote').innerHTML='Importancia relativa estimada con pesos relativos de Johnson (las 10 dimensiones explican el '+pct(D.R2*100,1)+' de la variación del ítem criterio). '+
    'Los cuadrantes se cortan en la mediana de importancia y de resultado. <b>Prioridad de intervención</b> = alta importancia y resultado por debajo de la mediana.';
  const cc={'Prioridad de intervención':css('--lvl1'),'Fortaleza a mantener':css('--lvl5'),'Fortaleza secundaria':css('--lvl4'),'Monitorear':css('--lvl3')};
  const mi=median(D.drivers.map(d=>d.pct)), mf=median(D.drivers.map(d=>d.fav));
  kill('chMatrix'); charts.chMatrix=new Chart(document.getElementById('chMatrix'),{type:'scatter',
    data:{datasets:[{data:D.drivers.map(d=>({x:d.fav,y:d.pct})),pointRadius:8,pointHoverRadius:10,backgroundColor:D.drivers.map(d=>cc[d.cuad]),noLabel:true}]},
    options:{maintainAspectRatio:false,layout:{padding:{right:20,top:10}},scales:{x:Object.assign(scaleX(80,96,'Resultado 2026 (favorabilidad ampliada)')),y:{min:0,grid:{color:css('--grid')},title:{display:true,text:'Importancia relativa (% del R²)'},ticks:{callback:v=>v+'%'}}},
      plugins:{legend:{display:false},valueLabels:{off:true},tooltip:tooltip({callbacks:{label:c=>{const d=D.drivers[c.dataIndex];return [d.dim,'Importancia '+pct(d.pct,1)+' · Resultado '+pct(d.fav),d.cuad];}}})}},
    plugins:[{id:'quad',beforeDatasetsDraw(ch){ const {ctx,scales:{x,y},chartArea:a}=ch; ctx.save(); ctx.strokeStyle=css('--muted'); ctx.setLineDash([4,4]);
        ctx.beginPath(); ctx.moveTo(x.getPixelForValue(mf),a.top); ctx.lineTo(x.getPixelForValue(mf),a.bottom); ctx.moveTo(a.left,y.getPixelForValue(mi)); ctx.lineTo(a.right,y.getPixelForValue(mi)); ctx.stroke();
        ctx.setLineDash([]); ctx.font="600 11px 'Barlow',Arial"; ctx.fillStyle=css('--muted');
        ctx.textAlign='left'; ctx.fillText('Prioridad de intervención',a.left+6,a.top+12); ctx.textAlign='right'; ctx.fillText('Fortaleza a mantener',a.right-6,a.top+12);
        ctx.textAlign='left'; ctx.fillText('Monitorear',a.left+6,a.bottom-8); ctx.textAlign='right'; ctx.fillText('Fortaleza secundaria',a.right-6,a.bottom-8); ctx.restore(); },
      afterDatasetsDraw(ch){ const {ctx}=ch, m=ch.getDatasetMeta(0); ctx.save(); ctx.font="700 11.5px 'Barlow',Arial"; ctx.fillStyle=css('--ink');
        const placed=[]; m.data.map((p,i)=>({p,i})).sort((a,b)=>a.p.y-b.p.y).forEach(({p,i})=>{ let ty=p.y+4;
          placed.forEach(q=>{ if(Math.abs(q.x-p.x)<110 && Math.abs(q.y-ty)<13) ty=q.y+13; }); placed.push({x:p.x,y:ty});
          ctx.textAlign='left'; ctx.fillText(D.drivers[i].short,p.x+11,ty); }); ctx.restore(); }}]});
  const rows=D.drivers.slice().sort((a,b)=>b.pct-a.pct);
  kill('chDrivers'); charts.chDrivers=new Chart(document.getElementById('chDrivers'),{type:'bar',
    data:{labels:rows.map(r=>r.short),datasets:[{data:rows.map(r=>r.pct),backgroundColor:rows.map(r=>cc[r.cuad]),borderRadius:3}]},
    options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:50}},scales:{x:{min:0,grid:{color:css('--grid')},ticks:{callback:v=>v+'%'},title:{display:true,text:'Importancia relativa (% del R²)'}},y:{grid:{display:false},ticks:{color:css('--ink'),font:{weight:'600'}}}},
      plugins:{legend:{display:false},valueLabels:{decimals:1},tooltip:tooltip({callbacks:{label:c=>rows[c.dataIndex].cuad}})}}});
}
function median(a){ const s=a.slice().sort((x,y)=>x-y), m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; }

// ---------- SALARIO Y BENEFICIOS ----------
function renderCompensacion(){
  const k=D.sub.map(s=>'<div class="kpi" style="border-top-color:'+levelColor(s.fav)+'"><div class="v">'+pct(s.fav)+'</div><div class="l"><b>'+s.dim+'</b> · '+level(s.fav).name+'<br>% favorable '+pct(s.favorable)+' · top box '+pct(s.top)+' · desfavorable '+pct(s.desf)+'</div></div>').join('');
  const bb=D.dims.find(d=>d.k==='BB');
  document.getElementById('compKpis').innerHTML='<div class="kpi" style="border-top-color:'+levelColor(bb.core)+'"><div class="v">'+pct(bb.core)+'</div><div class="l"><b>Bienestar y Beneficios (núcleo)</b> · '+level(bb.core).name+'<br>2025: '+pct(bb.base25)+' · '+bb.tend+' ('+pp(bb.diff)+')</div></div>'+k;
  const its=D.items.filter(i=>/Bienestar/.test(i.dim));
  kill('chComp2'); charts.chComp2=new Chart(document.getElementById('chComp2'),{type:'bar',
    data:{labels:its.map(i=>wrap(i.t,60)),datasets:[{data:its.map(i=>i.fav),backgroundColor:its.map(i=>levelColor(i.fav)),borderRadius:3}]},
    options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:60}},scales:{x:scaleX(60,100),y:{grid:{display:false},ticks:{color:css('--ink'),font:{size:11.5}}}},
      plugins:{legend:{display:false},tooltip:tooltip({callbacks:{title:c=>its[c[0].dataIndex].dim,label:c=>'Favorabilidad '+pct(c.raw)+' · top box '+pct(its[c.dataIndex].top)}})}}});
}

// ---------- ABIERTAS ----------
function renderAbiertas(){
  [['AB-01','chAb1','--lvl5'],['AB-02','chAb2','--lvl3']].forEach(([k,id,c])=>{ const A=D.abiertas[k], rows=A.cats.filter(x=>x.n>0);
    kill(id); charts[id]=new Chart(document.getElementById(id),{type:'bar',
      data:{labels:rows.map(r=>wrap(r.cat,34)),datasets:[{data:rows.map(r=>r.pct),backgroundColor:css(c),borderRadius:3}]},
      options:{indexAxis:'y',maintainAspectRatio:false,layout:{padding:{right:50}},scales:{x:{min:0,grid:{color:css('--grid')},ticks:{callback:v=>v+'%'}},y:{grid:{display:false},ticks:{autoSkip:false,color:css('--ink'),font:{size:11.5}}}},
        plugins:{legend:{display:false},valueLabels:{decimals:1},tooltip:tooltip({callbacks:{label:x=>rows[x.dataIndex].n+' menciones · relacionado con '+rows[x.dataIndex].dim}})}}}); });
  const A=D.abiertas['AB-02']; document.getElementById('ab2Nada').textContent=A.nada+' de '+A.contenido+' respuestas con contenido ('+pct(A.nada/A.contenido*100,1)+') dicen que no cambiarían nada.';
}

// ---------- CALIDAD ----------
function renderCalidad(){
  document.getElementById('depKpis').innerHTML=[[D.recibidas,'Encuestas recibidas'],[D.excluidas,'Excluidas ('+pct(D.pctExcluidas)+')'],[D.validas,'Válidas finales'],[D.marcadas,'Válidas con 1 alerta (marcadas)'],[pct(I.compTodas),'Índice comparativo con todas las encuestas (válidas: '+pct(I.comp)+')']]
    .map(x=>'<div class="kpi"><div class="v">'+x[0]+'</div><div class="l">'+x[1]+'</div></div>').join('');
  document.getElementById('depCrit').innerHTML='<thead><tr><th>Criterio</th><th class="num">Encuestas</th></tr></thead><tbody>'+Object.entries(D.porCriterio).map(([k,v])=>'<tr><td>'+k+'</td><td class="num">'+v+'</td></tr>').join('')+
    '</tbody><thead><tr><th>Alertas detectadas (todas las encuestas)</th><th class="num">Encuestas</th></tr></thead><tbody>'+Object.entries(D.alertas).map(([k,v])=>'<tr><td>'+({'DS':'Deseabilidad social (DS-01 y DS-02 en 6)','INV (pares)':'Inconsistencia en 3 o más pares invertidos','PAR (pares)':'Inconsistencia en 2 o más pares paralelos','Línea recta':'Línea recta (20 o más respuestas iguales seguidas)','ATN-01':'Falla ATN-01','ATN-02':'Falla ATN-02'}[k]||k)+'</td><td class="num">'+v+'</td></tr>').join('')+'</tbody>';
  const C=D.calidad, ok=(b)=>b?'✓':'✗';
  let c='<thead><tr><th>Control</th><th class="num">Resultado</th><th>Esperado</th><th>Cumple</th></tr></thead><tbody>'+
    [['ATN-01 aprueba',C.atn1,'95% o más',C.atn1>=95],['ATN-02 aprueba',C.atn2,'95% o más',C.atn2>=95],['INF-01 aprueba',C.inf,'95% o más',C.inf>=95],['SER-01 aprueba',C.ser,'95% o más',C.ser>=95],['DS-01 % en 6',C.ds1,'10% o menos',C.ds1<=10],['DS-02 % en 6',C.ds2,'10% o menos',C.ds2<=10]]
    .map(x=>'<tr><td>'+x[0]+'</td><td class="num">'+pct(x[1])+'</td><td>'+x[2]+'</td><td>'+ok(x[3])+'</td></tr>').join('')+
    C.inv.map(x=>'<tr><td>'+x.c+' (r con su par)</td><td class="num">'+fmt(x.r)+'</td><td>r ≤ −0,30</td><td>'+ok(x.r<=-0.30)+'</td></tr>').join('')+
    C.par.map(x=>'<tr><td>'+x.c+' (r con su par)</td><td class="num">'+fmt(x.r)+'</td><td>r ≥ 0,50</td><td>'+ok(x.r>=0.50)+'</td></tr>').join('')+
    '<tr><td>CRT-01 con índice general</td><td class="num">'+fmt(D.crt.r)+'</td><td>r ≥ 0,50</td><td>'+ok(D.crt.r>=0.5)+'</td></tr></tbody>';
  document.getElementById('ctrlTable').innerHTML=c;
  document.getElementById('relTable').innerHTML='<thead><tr><th>Dimensión</th><th>Versión</th><th class="num">Ítems</th><th class="num">Alfa</th><th class="num">Omega</th><th>Ítems con r ítem-total &lt; 0,30</th></tr></thead><tbody>'+
    D.rel.map(x=>'<tr><td>'+x.dim+'</td><td>'+x.tipo+'</td><td class="num">'+x.k+'</td><td class="num"'+(x.alpha<0.7?' style="color:var(--lvl1);font-weight:700"':'')+'>'+fmt(x.alpha,3)+'</td><td class="num">'+(x.omega==null?'–':fmt(x.omega,3))+'</td><td>'+(x.low.length?x.low.map(l=>'N° '+l.n+' (r = '+fmt(l.ritc)+'; alfa sin él = '+fmt(l.asin,3)+')').join('; '):'–')+'</td></tr>').join('')+'</tbody>';
  document.getElementById('relNote').textContent='Criterio: alfa y omega de 0,70 o más. Con 2 ítems (Percepción Salarial y Beneficios Otorgados) no se calcula omega. El análisis factorial confirmatorio de 10 factores no se estimó: '+D.validas+' encuestas válidas no alcanzan para un modelo de ese tamaño. En su lugar se revisó la matriz de correlaciones entre dimensiones: ningún par supera r = 0,85.';
  const sel=document.getElementById('depFilter'); if(!sel.dataset.ready){ sel.dataset.ready='1'; sel.addEventListener('change',renderDep); }
  renderDep();
}
function renderDep(){
  const f=document.getElementById('depFilter').value; const rows=D.dep.filter(r=>f==='all'||r.decision===f);
  const cs=['ATN-01','ATN-02','INF-01','SER-01','DS','INV (pares)','PAR (pares)','Línea recta','Faltantes >10%'];
  let h='<thead><tr><th>ID encuesta</th>'+cs.map(c=>'<th>'+c+'</th>').join('')+'<th class="num">Alertas</th><th>Decisión</th><th>Motivo</th></tr></thead><tbody>';
  rows.forEach(r=>{ h+='<tr><td>'+r.id+'</td>'+cs.map(c=>'<td style="'+(r[c]==='Falla'?'color:var(--lvl1);font-weight:700':'color:var(--muted)')+'">'+r[c]+'</td>').join('')+'<td class="num">'+r.alertas+'</td><td><b>'+r.decision+'</b></td><td>'+(r.motivo||'')+'</td></tr>'; });
  document.getElementById('depTable').innerHTML=h+'</tbody>';
}

// ---------- RENDER ----------
function renderCharts(){
  baseFont();
  [renderComp, renderDims, renderSeg, renderDrivers, renderCompensacion, renderAbiertas].forEach(f=>{ try{ f(); }catch(e){ console.error(e); } });
}
renderHero(); renderRank(); renderItems(); renderCalidad();
renderCharts();
firstPaintDone = true;
countUp(document.getElementById('gaugeValue'), I.comp, 2, '%', 1300);
if(window.matchMedia){ const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const h=()=>{ renderCharts(); renderItems(); renderCalidad(); document.getElementById('gaugeValue').textContent=pct(I.comp); }; if(mq.addEventListener) mq.addEventListener('change',h); else if(mq.addListener) mq.addListener(h); }

// ---------- NAV ----------
const links = Array.from(document.querySelectorAll('nav.topnav ul a'));
const secs = links.map(a=>document.querySelector(a.getAttribute('href')));
const toTop = document.getElementById('toTop');
function onScroll(){
  const y = window.scrollY + 120; let idx = -1;
  secs.forEach((s,i)=>{ if(s && s.offsetTop <= y) idx = i; });
  links.forEach((a,i)=>a.classList.toggle('active', i===idx));
  toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
})();
