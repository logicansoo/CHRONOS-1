// Local-only developer server; never serves arbitrary repository files.
const http=require("node:http");
const path=require("node:path");
const fs=require("node:fs/promises");
const root=path.resolve(__dirname,"..");
const allowed=new Map([["/","index.html"],["/index.html","index.html"],["/dist/chronos.html","dist/chronos.html"],...["src/fonts.css","src/aurora.css","data/starter.js","src/core.js","src/wikimedia.js","src/pipeline.js","src/visuals.js","src/nebula.js","src/briefing.js","src/art.js","src/studio.js"].map(p=>["/"+p,p])]);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8"};
function createServer(){return http.createServer(async(req,res)=>{
 const headers={"X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","Cache-Control":"no-store"};
 if(!["GET","HEAD"].includes(req.method)){res.writeHead(405,{...headers,Allow:"GET, HEAD"});res.end();return}
 let pathname;try{pathname=new URL(req.url,"http://127.0.0.1").pathname}catch{res.writeHead(400,headers);res.end();return}
 const file=allowed.get(pathname);if(!file){res.writeHead(404,headers);res.end("Not found");return}
 try{const data=await fs.readFile(path.join(root,file));res.writeHead(200,{...headers,"Content-Type":types[path.extname(file)],"Content-Length":data.byteLength});res.end(req.method==="HEAD"?undefined:data)}catch{res.writeHead(500,headers);res.end("Unable to read application asset")}
})}
module.exports={createServer};
if(require.main===module){const port=Number(process.env.PORT||8000);if(!Number.isInteger(port)||port<1||port>65535)throw Error("Invalid PORT");createServer().listen(port,"127.0.0.1",()=>console.log("CHRONOS · http://127.0.0.1:"+port))}
