// Capture the actual product in a fresh, network-isolated browser.
const {chromium}=require("playwright"),{createServer}=require("./serve.cjs"),{once}=require("node:events"),assert=require("node:assert/strict"),fs=require("node:fs/promises"),path=require("node:path");
const out=path.resolve(__dirname,"../assets/screens");
(async()=>{
 const server=createServer();server.listen(0,"127.0.0.1");await once(server,"listening");
 const origin="http://127.0.0.1:"+server.address().port;let browser;
 try{
  await fs.mkdir(out,{recursive:true});browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:"reduce",acceptDownloads:true});
  const page=await context.newPage(),errors=[],external=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{const u=route.request().url();if(u.startsWith(origin+"/")||u.startsWith("blob:")||u.startsWith("data:"))return route.continue();external.push(u);return route.abort()});
  await page.goto(origin+"/dist/chronos.html");await page.locator("#query").waitFor();
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator("#query").inputValue(),"");assert.equal(await page.locator(".universe").isVisible(),false);
  await page.screenshot({path:path.join(out,"01-home.png"),animations:"disabled"});
  await page.setViewportSize({width:1440,height:1120});
  await page.locator("#query").fill("OpenAI");await page.locator("#query").press("Enter");
  await page.locator("#graph svg").waitFor();assert.match(await page.locator("#detail h3").textContent(),/^OpenAI$/);assert((await page.locator("#graph [data-node]").count())>=9);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("chronos.public.notes.v1")||"[]").length),0);
  await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(out,"02-openai.png"),animations:"disabled"});
  const download=page.waitForEvent("download",{timeout:30000});await page.locator("#savePNG").click();await (await download).saveAs(path.join(out,"03-briefing.png"));
  for(const [name,w,h] of [["01-home.png",1440,900],["02-openai.png",1440,1120],["03-briefing.png",1800,1440]]){
   const bytes=await fs.readFile(path.join(out,name));assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");assert.equal(bytes.readUInt32BE(16),w);assert.equal(bytes.readUInt32BE(20),h);assert(bytes.length>10000);console.log("Verified "+name+" "+w+"x"+h);
  }
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log("PASS clean-profile actual screenshots and same-query briefing");
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
