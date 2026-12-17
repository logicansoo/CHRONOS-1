const fs=require("node:fs"),path=require("node:path"),base=path.resolve(__dirname,"..");
const get=p=>fs.readFileSync(path.join(base,p),"utf8");
const html=get("index.html").replace(/<link rel="stylesheet" href="([^"]+)">/g,(_,p)=>"<style>\n"+get(p)+"\n</style>").replace(/<script src="([^"]+)"><\/script>/g,(_,p)=>"<script>\n"+get(p).replace(/<\/script/gi,"<\\/script")+"\n</script>");
fs.mkdirSync(path.join(base,"dist"),{recursive:true});
const out=path.join(base,"dist","chronos.html");
if(process.argv.includes("--check")){if(fs.readFileSync(out,"utf8")!==html)throw Error("Stale standalone build");console.log("Standalone build matches source")}else{fs.writeFileSync(out,html);console.log("Built dist/chronos.html")}
