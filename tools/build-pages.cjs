const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,".."),out=path.join(root,"_site");fs.mkdirSync(out,{recursive:true});
// Only explicit public payloads. Never copy the repository or local notes.
for(const [src,dst] of [["dist/chronos.html","index.html"],["dist/chronos.html","chronos.html"],["LICENSE","LICENSE"],["PRIVACY.md","PRIVACY.md"],["THIRD_PARTY.md","THIRD_PARTY.md"]])fs.copyFileSync(path.join(root,src),path.join(out,dst));
fs.writeFileSync(path.join(out,".nojekyll"),"");console.log("GitHub Pages payload: "+fs.readdirSync(out).join(", "));
