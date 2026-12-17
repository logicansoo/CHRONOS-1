const {test}=require("node:test"),assert=require("node:assert/strict"),{once}=require("node:events"),{createServer}=require("../tools/serve.cjs");
test("local Node server serves only allowlisted application assets",async t=>{
 const server=createServer();server.listen(0,"127.0.0.1");await once(server,"listening");t.after(()=>new Promise(r=>server.close(r)));const base="http://127.0.0.1:"+server.address().port;
 for(const p of ["/","/dist/chronos.html","/src/studio.js","/src/aurora.css"]){const r=await fetch(base+p);assert.equal(r.status,200);assert.equal(r.headers.get("x-content-type-options"),"nosniff");assert((await r.text()).length>100)}
 for(const p of ["/.git/config","/package.json","/tools/serve.cjs","/foo/../README.md"]){const r=await fetch(base+p);assert.equal(r.status,404);await r.text()}
 assert.equal((await fetch(base+"/",{method:"POST"})).status,405);assert.equal((await fetch(base+"/",{method:"HEAD"})).status,200);
});
