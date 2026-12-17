/* CHRONOS optical art: original vector material studies. No external images. */
(function(root){
"use strict";
const esc=root.ChronosVisual.esc;
const n=x=>Math.round(x*100)/100;
function art(t,suffix=""){
const id="opt-"+t.key+suffix;
const ref=s=>"url(#"+id+"-"+s+")";
const fill=(s)=>'fill="'+ref(s)+'"';
const sphere=(x,y,r,g="body")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+fill(g)+' stroke="#f7f5ff" stroke-opacity=".22" stroke-width=".65"/>';
const line=(d,col="#e6edff",w=1,opacity=.65)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-opacity="'+opacity+'" stroke-linecap="round" stroke-linejoin="round"/>';
const ellipse=(x,y,rx,ry,angle,stroke="#e6edff",opacity=.35,w=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+angle+' '+x+' '+y+')" fill="none" stroke="'+stroke+'" stroke-opacity="'+opacity+'" stroke-width="'+w+'"/>';
const prism=(x,y,w,h,offset,topColor="top")=>'<g transform="translate('+x+' '+y+')"><path d="M0 0L'+w+' 0L'+w+' '+h+'L0 '+h+'Z" '+fill("metal")+'/><path d="M0 0L'+offset+' '+(-offset*.55)+'L'+(w+offset)+' '+(-offset*.55)+'L'+w+' 0Z" '+fill(topColor)+'/><path d="M'+w+' 0L'+(w+offset)+' '+(-offset*.55)+'L'+(w+offset)+' '+(h-offset*.55)+'L'+w+' '+h+'Z" '+fill("side")+'/>'+line('M0 0H'+w+'L'+(w+offset)+' '+(-offset*.55),"#fff",.75,.65)+'</g>';
const defs='<defs><radialGradient id="'+id+'-body" cx=".29" cy=".22" r=".83"><stop stop-color="#fffaf5"/><stop offset=".23" stop-color="'+t.b+'"/><stop offset=".55" stop-color="'+t.a+'"/><stop offset=".86" stop-color="#53678f"/><stop offset="1" stop-color="#28354f"/></radialGradient><radialGradient id="'+id+'-sat" cx=".25" cy=".21" r=".87"><stop stop-color="#fffaf4"/><stop offset=".32" stop-color="'+t.b+'"/><stop offset="1" stop-color="#63638b"/></radialGradient><linearGradient id="'+id+'-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7f5ff"/><stop offset=".19" stop-color="'+t.b+'"/><stop offset=".48" stop-color="'+t.a+'"/><stop offset="1" stop-color="#60708f"/></linearGradient><linearGradient id="'+id+'-side" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#596786"/><stop offset="1" stop-color="#1f2b42"/></linearGradient><linearGradient id="'+id+'-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff9f0"/><stop offset="1" stop-color="'+t.b+'"/></linearGradient><radialGradient id="'+id+'-halo"><stop stop-color="'+t.a+'" stop-opacity=".36"/><stop offset="1" stop-color="'+t.a+'" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'-shadow"><stop stop-color="#03091c" stop-opacity=".7"/><stop offset="1" stop-color="#03091c" stop-opacity="0"/></radialGradient><clipPath id="'+id+'-sphere"><circle cx="158" cy="94" r="59"/></clipPath><linearGradient id="'+id+'-ring" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fdfaff" stop-opacity=".12"/><stop offset=".45" stop-color="#e0dbf7"/><stop offset="1" stop-color="'+t.b+'" stop-opacity=".2"/></linearGradient></defs>';
let p='<ellipse cx="161" cy="94" rx="145" ry="99" '+fill("halo")+'/><ellipse cx="160" cy="172" rx="90" ry="15" '+fill("shadow")+'/>';
for(let i=0;i<17;i++){const x=20+(i*59)%279,y=12+(i*43)%152;p+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%4===0?1.1:.6)+'" fill="#e4ebf7" opacity="'+(i%4===0?.45:.19)+'"/>'}
if(t.key==="world"||t.key==="hero"){
p+=ellipse(158,94,110,43,-26,"#d6e6f5",.24)+ellipse(158,94,89,72,39,"#d6e6f5",.19);
p+=sphere(158,94,59);
p+='<g clip-path="url(#'+id+'-sphere)"><g fill="#456b85" opacity=".72"><path d="M113 50L127 38 153 39 159 47 146 56 151 67 133 70 126 85 111 78 103 63Z"/><path d="M134 84L147 92 157 108 151 122 141 144 132 128 126 105Z"/><path d="M169 48L192 44 210 58 218 75 206 82 192 74 184 85 166 78 161 62Z"/><path d="M175 82L193 84 198 101 188 118 179 124 165 100Z"/><path d="M198 129L215 119 226 135 211 147 194 140Z"/></g><g fill="none" stroke="#effbff" stroke-opacity=".28" stroke-width=".85">';
for(const rx of [21,43,57])p+='<ellipse cx="158" cy="94" rx="'+rx+'" ry="59"/>';
for(const y of [56,75,94,113,132])p+='<path d="M96 '+y+'Q158 '+(y+10)+' 220 '+y+'"/>';
p+='</g></g>'+ellipse(158,94,108,43,-26,"#dcebe7",.61,1.4)+sphere(244,49,10,"sat")+sphere(66,134,6,"sat");
p+=line("M120 54Q141 36 162 38","#fff",2,.65);
if(t.key==="hero"){p+=ellipse(158,94,133,61,18,"#d8c7fb",.4)+sphere(271,126,18,"sat")+sphere(45,60,13,"sat");p+=line("M244 49L271 126","#deeadf",.8,.45)+line("M66 134L45 60","#deeadf",.8,.45)}
}else if(t.key==="science"){
p+=ellipse(157,94,117,46,-29,"#d8d3ff",.25)+sphere(156,91,54);
p+='<g transform="rotate(-29 156 91)"><ellipse cx="156" cy="91" rx="104" ry="30" fill="none" stroke="'+ref("ring")+'" stroke-width="12" opacity=".64"/><ellipse cx="156" cy="91" rx="111" ry="36" fill="none" stroke="#eff4fa" stroke-opacity=".45" stroke-width="1"/><path d="M52 91C54 108 98 122 156 122S258 108 260 91" fill="none" stroke="'+ref("ring")+'" stroke-width="10"/></g>';
p+=sphere(237,42,15,"sat")+sphere(65,133,8,"sat")+ellipse(156,91,120,62,36,"#ccefe0",.23);
}else if(t.key==="tech"){
p+='<g transform="translate(156 88) rotate(-23) skewX(12)"><rect x="-54" y="-48" width="108" height="108" rx="17" '+fill("side")+' transform="translate(0 7)"/><rect x="-54" y="-54" width="108" height="108" rx="17" '+fill("metal")+' stroke="#fff" stroke-opacity=".5"/><rect x="-40" y="-40" width="80" height="80" rx="10" fill="#23334d" stroke="#e8f9ff" stroke-opacity=".65"/>';
for(let i=-35;i<=35;i+=10)p+=line('M'+i+' -54V-67M'+i+' 54V67M-54 '+i+'H-67M54 '+i+'H67',"#c7d7e5",2.1,.9);
for(let i=-24;i<=24;i+=12)p+=line('M-29 '+i+'H29M'+i+' -29V29',"#9edaca",.8,.55);
p+='<rect x="-14" y="-14" width="28" height="28" rx="5" '+fill("top")+'/></g>'+ellipse(156,94,111,54,13,"#d6eee4",.22);
}else if(t.key==="culture"){
p+='<g transform="translate(160 92) rotate(-14)"><rect x="-56" y="-48" width="112" height="96" rx="7" '+fill("side")+' transform="translate(5 8)"/><rect x="-56" y="-48" width="112" height="96" rx="7" '+fill("metal")+' stroke="#f5eaff" stroke-opacity=".55"/><rect x="-48" y="-40" width="96" height="80" rx="4" fill="#675d8c"/><circle cx="20" cy="-19" r="15" '+fill("sat")+'/><path d="M-48 16Q-30 -6 -10 12T48 0V40H-48Z" fill="#9899c5"/><path d="M-48 28Q-19 6 6 25T48 15V40H-48Z" fill="#d0aebf"/><path d="M-48 33Q-19 19 7 32T48 23V40H-48Z" fill="#eecdbb"/>'+line("M-40 -31H34","#fff",.7,.5)+'</g>';
p+=sphere(238,125,14,"sat")+ellipse(160,92,115,42,-18,"#f4e2f1",.24);
}else if(t.key==="sports"){
p+=ellipse(158,94,108,43,-28,"#f1e7d9",.32)+sphere(158,94,59);
p+='<g clip-path="url(#'+id+'-sphere)" stroke="#4e5473" stroke-width="1.8" stroke-linejoin="round"><path d="M157 63L183 81 173 111 142 111 132 81Z" fill="#4d597b"/><path d="M132 81L103 66 102 35 132 23 157 43 157 63M183 81L211 66 232 88 222 117 195 126 173 111M142 111L121 136 131 165 163 173 186 147 173 111" fill="none"/><path d="M103 66L91 83 94 112 121 136 128 112 117 87Z" fill="#576383"/><path d="M157 43L176 21 206 30 211 66 186 58Z" fill="#576383"/><path d="M195 126L214 150 187 172 163 173 186 147Z" fill="#576383"/></g>'+line("M113 65Q131 40 155 39","#fff",2.4,.8)+sphere(247,48,9,"sat");
}else if(t.key==="economy"){
p+=ellipse(158,112,114,39,-12,"#dbe9e1",.24);
p+=prism(83,119,31,39,14)+prism(124,92,31,66,14)+prism(165,58,31,100,14)+prism(206,33,31,125,14);
p+=line("M73 106L117 79 159 44 214 16","#f4d7b3",2.8,.95)+line("M198 16H214V32","#f4d7b3",2.5,.95)+sphere(71,107,4,"sat");
}else if(t.key==="nature"){
p+=sphere(158,94,56)+ellipse(158,94,109,45,-25,"#d9f2dc",.27);
p+='<path d="M103 112C98 60 139 37 216 35 207 111 180 140 134 132Z" '+fill("metal")+' stroke="#e8f6dd" stroke-opacity=".6"/><path d="M105 151Q136 107 204 46" fill="none" stroke="#416f72" stroke-width="3"/>';
for(const d of ["M129 119L125 82","M150 98L143 61","M170 79L169 51","M150 98L189 105","M170 79L203 80"])p+=line(d,"#477e76",1.45,.82);
p+=sphere(237,126,11,"sat")+sphere(74,59,7,"sat");
}else{
p+='<g transform="translate(158 94) rotate(-9)"><path d="M0 56C-25 30-65 7-65-24C-65-62-19-66 0-33C19-66 65-62 65-24C65 7 25 30 0 56Z" '+fill("side")+' transform="translate(0 5)"/><path d="M0 56C-25 30-65 7-65-24C-65-62-19-66 0-33C19-66 65-62 65-24C65 7 25 30 0 56Z" '+fill("body")+' stroke="#fff1f6" stroke-opacity=".4"/>'+line("M-49 -2H-21L-9-20 4 23 17-8 26-2H49","#fff9f2",3.4,.93)+line("M-49 -34Q-36 -49-20 -43","#fff",2.6,.65)+'</g>'+ellipse(158,94,116,44,-28,"#f3d0dd",.21);
}
return '<svg viewBox="0 0 320 190" role="img" aria-label="'+esc(t.name)+' illustration" xmlns="http://www.w3.org/2000/svg">'+defs+p+'</svg>';
}
root.ChronosArt={art};
})(globalThis);
