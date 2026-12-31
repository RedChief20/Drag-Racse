const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.setViewportSize({width:568,height:220})
await p.goto('http://127.0.0.1:8765/index.html')
await p.evaluate(()=>localStorage.setItem('dragRacseV53',JSON.stringify({money:20000,hasCivic:true,ownedCars:['civic'],activeCarId:'civic'})))
await p.reload()
const tab=name=>p.tap('[data-tab="'+name+'"]')
const buy=async()=>{
 await tab('dealer')
 await p.tap('button[data-car="1"]')
 await tab('tune')
}
await tab('tune')
await p.selectOption('#ecu','1')
await p.selectOption('#fitStance','2')
await buy()
assert.equal(await p.inputValue('#ecu'),'0')
assert.equal(await p.inputValue('#fitStance'),'0')
await p.selectOption('#fitDecal','3')
await tab('garage')
p.once('dialog',d=>d.accept())
await p.tap('#sellCar')
await tab('tune')
assert.equal(await p.inputValue('#ecu'),'1')
assert.equal(await p.inputValue('#fitStance'),'2')
await buy()
assert.equal(await p.inputValue('#fitDecal'),'0')
await p.reload()
await tab('dealer')
await p.tap('button[data-car="0"]')
assert.equal(await p.inputValue('#ecu'),'0')
assert.equal(await p.inputValue('#fitStance'),'0')
assert.deepEqual(errors,[])
}finally{await b.close()}
})()
