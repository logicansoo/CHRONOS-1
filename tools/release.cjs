// Reproducible release payload and integrity metadata, using the Node standard library.
const fs=require("node:fs"),path=require("node:path"),{createHash}=require("node:crypto");
const root=path.resolve(__dirname,".."),out=path.join(root,"release");fs.mkdirSync(out,{recursive:true});
const inputs={"chronos.html":"dist/chronos.html","LICENSE":"LICENSE","THIRD_PARTY.md":"THIRD_PARTY.md","PRIVACY.md":"PRIVACY.md"};
const files=Object.entries(inputs).map(([name,source])=>{const data=fs.readFileSync(path.join(root,source));fs.writeFileSync(path.join(out,name),data);return {file:name,bytes:data.length,sha256:createHash("sha256").update(data).digest("hex")}});
const manifest={schema:1,project:"CHRONOS",version:require("../package.json").version,node:process.versions.node,files};fs.writeFileSync(path.join(out,"manifest.json"),JSON.stringify(manifest,null,2)+"\n");console.log(JSON.stringify(manifest,null,2));
