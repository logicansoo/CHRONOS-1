(function(root){
"use strict";
const N=ChronosNebula,C=ChronosCore;
async function png(m,s){
const canvas=document.createElement("canvas");canvas.width=1800;canvas.height=1440;const c=canvas.getContext("2d");if(!c)throw Error("Canvas unavailable");
const color=(v)=>{c.fillStyle=v},round=(x,y,w,h,r,fill)=>{c.beginPath();c.roundRect(x,y,w,h,r);color(fill);c.fill()};
if(document.fonts){await Promise.allSettled([document.fonts.load("600 32px Inter"),document.fonts.load("400 24px \"Public Sans\"")])}
const font=(size,weight=400)=>c.font=weight+" "+size+"px "+(weight>=600?"Inter, Arial, sans-serif":"\"Public Sans\", Arial, sans-serif");
const text=(t,x,y,size,fill="#242936",weight=400,max=1600)=>{font(size,weight);color(fill);c.fillText(String(t??""),x,y,max)};
function lines(t,x,y,width,size,lh,max,fill="#4f596a",weight=400){font(size,weight);color(fill);let line="",arr=[];for(const w of String(t||"").split(/\s+/)){const q=line?line+" "+w:w;if(c.measureText(q).width>width&&line){arr.push(line);line=w}else line=q}if(line)arr.push(line);let clipped=arr.length>max;arr=arr.slice(0,max);if(clipped)arr[max-1]=N.cut(arr[max-1],Math.max(4,arr[max-1].length-2))+"…";arr.forEach((l,i)=>c.fillText(l,x,y+i*lh,width));return y+arr.length*lh}
const bg=c.createLinearGradient(0,0,1800,1440);bg.addColorStop(0,"#ffffff");bg.addColorStop(.5,"#f7f8fb");bg.addColorStop(1,"#edf0f5");color(bg);c.fillRect(0,0,1800,1440);
let light=c.createRadialGradient(1450,80,0,1450,80,850);light.addColorStop(0,"#ddd7ef55");light.addColorStop(1,"#ddd7ef00");color(light);c.fillRect(0,0,1800,1440);
text("CHRONOS  /  WORLD KNOWLEDGE ATLAS",64,72,20,"#716097",650);text("World briefing",64,145,55,"#242936",650);text(C.yearLabel(s.year)+"  ·  "+m.walk.length+" linked-field records  ·  "+m.links.length+" indexed relationships",66,192,23,"#39776c");
round(54,235,1040,690,29,"#ffffff");round(1120,235,626,690,29,"#f4f5f9");text("LIVING CONNECTIONS",86,282,18,"#716097",700);text("SELECTED STORY",1155,282,18,"#716097",700);
const svg=N.render(m).replace("<svg ","<svg width=\"960\" height=\"566\" ");const url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));try{const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(Error("Graph rasterization failed"));img.src=url});c.drawImage(img,72,295,1002,591)}finally{URL.revokeObjectURL(url)}
const r=m.focus;if(r){let y=lines(r.label,1155,345,545,40,46,3,"#242936",650);y=lines(r.dateBasis||N.date(r),1155,y+12,545,23,30,2,"#a05d43");y=lines(r.description||"No indexed description.",1155,y+18,545,23,32,6);text("SOURCE",1155,y+18,17,"#716097",650);let host="";try{host=new URL(r.source).hostname}catch{};lines(r.source||host,1155,y+47,545,18,23,3,"#39776c");let j=Math.max(y+129,700);for(const edge of m.direct.slice(0,3)){const o=m.pool.get(edge.from===r.id?edge.to:edge.from);if(j>886)break;text(N.cut(o?.label,36),1155,j,21,"#242936",600,545);text(N.cut(edge.label,47),1155,j+25,16,"#596170",400,545);j+=58}}else text("No selected entity",1155,345,28,"#596170");
round(54,948,1692,353,29,"#ffffff");text("THREADS THROUGH TIME  /  INDEXED RELATIONSHIPS",86,995,18,"#716097",650);
const rs=m.dated.slice(0,8),cols=4;for(const [i,r] of rs.entries()){const x=86+(i%cols)*419,y=1040+Math.floor(i/cols)*124;text(N.date(r),x,y,22,"#39776c",650);color("#8f7bb6");c.beginPath();c.arc(x+7,y+22,5,0,Math.PI*2);c.fill();lines(r.label,x,y+55,387,22,25,2,"#242936",600);text(N.cut(r.dateBasis||"",44),x,y+100,15,"#596170",400,387)}
text("Selective index · era context is not causation · connections are indexed statements",64,1354,20,"#596170");text("CHRONOS / WORLD ATLAS",64,1391,20,"#716097",650);text("github.com/logicansoo/CHRONOS",1280,1391,18,"#39776c",400,455);
return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("PNG encoding failed")),"image/png"))
}
root.ChronosBriefing={png};
})(globalThis);