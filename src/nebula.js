(function(root){
"use strict";
const C=root.ChronosCore,V=root.ChronosVisual;
const palette={bg:"#111526",surface:"#1b2237",surface2:"#26304a",ink:"#f6f2ff",muted:"#c3c8dd",dim:"#99a2bf",line:"#49516b",accent:"#bdeadd",accent2:"#d6c2ff",halo:"#9787c8",soft:"#323b57"};
const shades={State:"#a4b9f1",City:"#a8e5d8",Person:"#f4cdb5",Technology:"#c8b7ff",Culture:"#f4c7dc",Institution:"#b9dfce",Event:"#f5d0b9",Other:"#bac2d6"};
const esc=V.esc,cut=(s,n)=>String(s||"").length>n?String(s).slice(0,n-1)+"…":String(s||"");
const date=r=>Number.isInteger(r?.start)?C.yearLabel(r.start):"Date not indexed";
const defaultFocus=s=>s.intent.type==="topic"?(s.focus?.id||null):s.cohort.find(r=>r.id==="football-2026"&&s.year===2026)?.id||s.cohort.find(r=>r.start===s.year&&r.kind==="Event")?.id||s.cohort.find(r=>r.start===s.year)?.id||s.cohort[0]?.id||null;
const months=["January","February","March","April","May","June","July","August","September","October","November","December"];
function dayOrder(r){const t=String(r.dateBasis||"");const m=months.findIndex(x=>new RegExp("\\b"+x+"\\b","i").test(t));if(m<0)return 999;const d=new RegExp(months[m]+"\\s+(\\d{1,2})","i").exec(t);return m*32+(d?Number(d[1]):1)}
function build(s,pack,selected,depth=2,kind="All",region="All"){
const allowed=r=>(kind==="All"||r.kind===kind)&&(region==="All"||r.region===region);
const pool=new Map([...pack.records,...s.extras,...s.nodes].map(r=>[r.id,r]));const focus=pool.get(selected)||null;
const edges=s.edges.filter(e=>e.from!==e.to&&pool.has(e.from)&&pool.has(e.to));
const adj=new Map();for(const e of edges){for(const [a,b] of [[e.from,e.to],[e.to,e.from]]){if(!adj.has(a))adj.set(a,[]);adj.get(a).push({id:b,edge:e})}}
const dist=new Map(),walk=[],q=[];if(focus){dist.set(focus.id,0);walk.push(focus);q.push(focus.id)}
while(q.length&&walk.length<17){let id=q.shift(),level=dist.get(id);if(level>=depth)continue;const candidates=(adj.get(id)||[]).slice().sort((a,b)=>{const x=pool.get(a.id),y=pool.get(b.id);return Number(allowed(y))-Number(allowed(x))||Number(y.start===s.year)-Number(x.start===s.year)||Math.abs((x.start??s.year)-s.year)-Math.abs((y.start??s.year)-s.year)||x.label.localeCompare(y.label,"en")});for(const x of candidates){if(walk.length>=17)break;if(dist.has(x.id)||!allowed(pool.get(x.id)))continue;dist.set(x.id,level+1);walk.push(pool.get(x.id));q.push(x.id)}}
const context=[...new Map([...s.hits,...s.cohort].filter(r=>allowed(r)&&!dist.has(r.id)).map(r=>[r.id,r])).values()].sort((a,b)=>Number(b.start===s.year)-Number(a.start===s.year)||Number(b.kind==="Event")-Number(a.kind==="Event")||a.label.localeCompare(b.label,"en")).slice(0,12);
const items=[...walk,...context],ids=new Set(items.map(r=>r.id)),links=edges.filter(e=>dist.has(e.from)&&dist.has(e.to)),direct=links.filter(e=>e.from===selected||e.to===selected);
const dated=walk.filter(r=>Number.isInteger(r.start)).sort((a,b)=>a.start-b.start||dayOrder(a)-dayOrder(b)||a.label.localeCompare(b.label,"en"));
const exact=s.cohort.filter(r=>r.start===s.year&&allowed(r)).sort((a,b)=>a.label.localeCompare(b.label,"en"));
return {focus,items,walk,context,links,direct,dist,dated,exact,pool,year:s.year,ids,coverage:s.coverage.indexed,kind,region,depth}
}
// A semantic diagram, not an ornamental constellation. The two sides encode
// earlier/later dates relative to the focus; same-year/undated links are explicit.
const glyphs={Event:"diamond",Person:"circle",Institution:"hex",State:"hex",City:"square",Technology:"square",Culture:"triangle",Other:"circle"};
const inks={Event:"#9c6247",Person:"#725b9d",Institution:"#397e72",State:"#397e72",City:"#56779c",Technology:"#56779c",Culture:"#9c5981",Other:"#667085"};
function layout(m){
 const pos=new Map();if(!m.focus)return pos;
 pos.set(m.focus.id,{x:480,y:70,rad:30,level:0,side:0});
 const rows=m.walk.filter(r=>r.id!==m.focus.id).sort((a,b)=>(Number.isInteger(a.start)?a.start:99999)-(Number.isInteger(b.start)?b.start:99999)||dayOrder(a)-dayOrder(b)||a.label.localeCompare(b.label,"en"));
 const cols=Math.min(4,Math.max(1,rows.length)),count=Math.ceil(rows.length/cols),step=count<=1?0:Math.min(112,300/(count-1));
 rows.forEach((r,k)=>{const row=Math.floor(k/cols),items=Math.min(cols,rows.length-row*cols),column=k%cols,x=480+(column-(items-1)/2)*Math.min(222,790/Math.max(1,items-1)),y=count===1?303:190+row*step;pos.set(r.id,{x,y,rad:m.dist.get(r.id)===1?20:15,level:m.dist.get(r.id)||1,side:0})});return pos
}
function shape(kind,x,y,r,fill,stroke,width=1.6){const g=glyphs[kind]||"circle",attrs=' fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"';if(g==="circle")return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+attrs+'/>';if(g==="square")return '<rect x="'+(x-r*.83)+'" y="'+(y-r*.83)+'" width="'+(r*1.66)+'" height="'+(r*1.66)+'" rx="'+(r*.19)+'"'+attrs+'/>';const count=g==="hex"?6:g==="triangle"?3:4,pts=Array.from({length:count},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/count;return (x+r*Math.cos(a)).toFixed(2)+","+(y+r*Math.sin(a)).toFixed(2)}).join(" ");return '<polygon points="'+pts+'"'+attrs+'/>'}
function render(m){
 const p=layout(m),n=x=>Math.round(x*10)/10;
 const label=(x,y,t,size=15,fill="#344054",extra="")=>'<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" fill="'+fill+'" '+extra+'>'+esc(t)+'</text>';
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 566" role="group" aria-label="Interactive relationship diagram" font-family="Inter, Public Sans, Arial, sans-serif"><defs><linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#f5f7fb"/></linearGradient><radialGradient id="focus-light"><stop stop-color="#dcd5f3" stop-opacity=".75"/><stop offset="1" stop-color="#ece9f7" stop-opacity="0"/></radialGradient><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L6 3.5L0 7" fill="none" stroke="#758098" stroke-width="1.2"/></marker></defs><rect x="1" y="1" width="958" height="564" rx="22" fill="url(#paper)"/><ellipse cx="480" cy="70" rx="165" ry="106" fill="url(#focus-light)"/>';
 for(const x of [])svg+='<path d="M'+x+' 47V519" stroke="#dbe0e8" stroke-width="1" stroke-dasharray="2 7"/>';
 svg+=label(25,29,"TIME-ORDERED RELATIONSHIPS",11,"#697386",'letter-spacing="1.5" font-weight="600"');
 for(const e of m.links){const a=p.get(e.from),b=p.get(e.to);if(!a||!b)continue;const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len,x1=a.x+ux*(a.rad+5),y1=a.y+uy*(a.rad+5),x2=b.x-ux*(b.rad+8),y2=b.y-uy*(b.rad+8),hot=a.level===0||b.level===0;const bend=Math.max(30,Math.abs(y2-y1)*.48),sign=y2>=y1?1:-1;const d="M"+n(x1)+" "+n(y1)+" C"+n(x1)+" "+n(y1+sign*bend)+" "+n(x2)+" "+n(y2-sign*bend)+" "+n(x2)+" "+n(y2);svg+='<path class="evidence-edge" data-from="'+esc(e.from)+'" data-to="'+esc(e.to)+'" d="'+d+'" fill="none" stroke="'+(hot?"#8573b1":"#9da9b9")+'" stroke-width="'+(hot?1.8:1.3)+'" '+(hot?'':'stroke-dasharray="5 4" ')+'marker-end="url(#arrow)"><title>'+esc(e.label)+'</title></path>'}
 let order=0;for(const r of m.walk){const a=p.get(r.id);if(!a)continue;const {x,y,rad,level,side}=a,ink=inks[r.kind]||inks.Other,col=shades[r.kind]||shades.Other;let b='';
 if(level===0)b+='<circle cx="'+x+'" cy="'+y+'" r="49" fill="#fff" stroke="#d5cbe8" stroke-width="1.4"/><circle cx="'+x+'" cy="'+y+'" r="41" fill="none" stroke="#b5a4d4" stroke-dasharray="2 5"/>';
 b+=shape(r.kind,x,y,rad,level===2?"#fff":col,ink,level===0?2.1:1.6);
 if(level===1)b+='<circle cx="'+x+'" cy="'+y+'" r="2.5" fill="'+ink+'"/>';
 b+='<circle cx="'+x+'" cy="'+y+'" r="'+Math.max(23,rad+7)+'" fill="transparent"/>';
 svg+='<g class="orb-node" style="--step:'+Math.min(order++,12)+'" tabindex="0" role="button" data-node="'+esc(r.id)+'" data-kind="'+esc(r.kind)+'" aria-label="'+esc(r.label+", "+date(r))+'"><title>'+esc(r.label)+'</title>'+b+'</g>';
 if(level===0){svg+=label(x,y+64,cut(r.label,37),23,"#262b39",'text-anchor="middle" font-weight="650" pointer-events="none"')+label(x,y+82,date(r)+" · "+r.kind,14,"#697386",'text-anchor="middle" pointer-events="none"')}
 else{svg+=label(x,y+rad+19,cut(r.label,25),15,"#303747",'text-anchor="middle" font-weight="600" pointer-events="none" paint-order="stroke" stroke="#f9fafc" stroke-width="4"')+label(x,y+rad+34,date(r),12,"#687486",'text-anchor="middle" pointer-events="none"')}
 }
 if(!m.focus)svg+=label(480,278,"No selected record",24,"#697386",'text-anchor="middle"');
 if(m.focus&&m.links.length===0)svg+=label(480,435,"No indexed relationships for this record.",15,"#697386",'text-anchor="middle"');
 return svg+'</svg>'
}
root.ChronosNebula={build,layout,render,defaultFocus,date,palette,shades,cut};
})(globalThis);