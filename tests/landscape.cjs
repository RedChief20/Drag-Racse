const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.setViewportSize({width:390,height:844});await p.goto('http://127.0.0.1:8765/index.html')
assert(await p.isVisible('#rotate'))
for(let [width,height] of [[844,390],[568,320],[667,375]]){
await p.setViewportSize({width,height});await p.waitForTimeout(150)
assert(await p.isVisible('#expand'));await p.tap('[data-tab=garage]');await p.screenshot({path:'/tmp/g'+width+'.png'})
assert(await p.locator('#trophyShelf button').evaluateAll(cards=>cards.length===3&&cards.every(c=>c.scrollWidth<=c.clientWidth)))
await p.tap('[data-tab=tune]')
await p.tap('#categories button:first-child')
await p.tap('#ecu + div button:nth-child(2)')
await p.tap('#categories button:nth-child(2)')
await p.tap('#turbo + div button:nth-child(2)')
await p.screenshot({path:'/tmp/power'+width+'.png'})
assert.match(await p.innerText('#tunePower small'),/\+\d+ LE/)
assert.match(await p.innerText('#cartTotal'),/1700/)
assert(await p.evaluate(()=>{
 const shop=document.querySelector('#tune')
 return shop.scrollWidth<=shop.clientWidth&&['tunePower','cartTotal','applyTune','undoTune'].every(id=>{
  const r=document.getElementById(id).getBoundingClientRect()
  return r.top>=shop.getBoundingClientRect().top&&r.bottom<=innerHeight&&r.right<=innerWidth
 })
}))
await p.tap('[data-remove=turbo]')
assert.match(await p.innerText('#cartTotal'),/700/)
await p.tap('#undoTune')
assert(await p.isDisabled('#applyTune'))
await p.tap('#categories button:last-child')
await p.tap('#tires + div button:nth-child(2)')
assert.match(await p.innerText('#tunePower'),/Tapadás 100 → 121%/)
await p.tap('#clutch + div button:nth-child(2)')
assert.match(await p.innerText('#tunePower'),/Tapadás 100 → 124%/)
await p.tap('#gearbox + div button:nth-child(3)')
assert.match(await p.innerText('#tunePower'),/Pontos váltás 80 → 40 ms/)
await p.screenshot({path:'/tmp/drive'+width+'.png'})
assert(await p.locator('#applyTune').evaluate(el=>el.getBoundingClientRect().bottom<=innerHeight))
await p.tap('#undoTune')
assert.equal(await p.locator('.driveChange').count(),0)
await p.tap('#jumpStyle')
await p.tap('[data-kit="1"]')
await p.tap('[data-hood="1"]')
await p.screenshot({path:'/tmp/shop'+width+'.png'})
assert(await p.evaluate(()=>{
 const shop=document.querySelector('#tune'),top=shop.getBoundingClientRect().top
 return shop.scrollWidth<=shop.clientWidth&&['fitCanvas','compareLook','applyAppearance','undoAppearance'].every(id=>{
  const r=document.getElementById(id).getBoundingClientRect()
  return r.top>=top&&r.bottom<=innerHeight&&r.right<=innerWidth
 })
}))
await p.tap('#compareLook')
await p.tap('#undoAppearance')
if(width===568){
 await p.tap('[data-hood="1"]')
 await p.tap('#applyAppearance')
 assert.match(await p.innerText('#money'),/2200/)
 assert.match(await p.innerText('[data-hood="1"]'),/Fent/)
 await p.tap('[data-hood="0"]')
 await p.tap('#applyAppearance')
 assert.match(await p.innerText('#money'),/2200/)
}
await p.tap('#jumpPower')
assert.equal(await p.locator('#tune').evaluate(el=>el.scrollTop),0)
await p.tap('[data-tab=garage]')
await p.tap('#trophyShelf button:last-child')
assert.equal(await p.getAttribute('#modes button:last-child','aria-pressed'),'true')
assert(await p.isVisible('#expand'));assert(!await p.isVisible('#gas'))
await p.screenshot({path:'/tmp/r'+width+'.png'})
console.log(width,await p.evaluate(()=>['.wrap','#race','#raceOptions','.tabs','#garage'].map(s=>{let e=document.querySelector(s);return [s,e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]})))
}
await p.tap('#startRace');assert(!await p.isVisible('#targetTime'));assert(await p.isVisible('#gas'));assert(!await p.isVisible('#shift'));const gas=await p.locator('#gas').boundingBox();const cdp=await p.context().newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:gas.x+gas.width/2,y:gas.y+gas.height/2}]});await p.waitForTimeout(3300);assert(parseInt(await p.innerText('#speed'))>0);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert(await p.isVisible('#shift'));assert(await p.evaluate(()=>document.querySelector('#gas').getBoundingClientRect().bottom<=innerHeight));await p.screenshot({path:'/tmp/busy.png'})
assert((await p.innerText('#raceStatus')).includes('Előre nyomott gáz'))
await p.setViewportSize({width:375,height:667});await p.waitForTimeout(200);assert(await p.isVisible('#rotate'))
await p.setViewportSize({width:667,height:375});await p.waitForTimeout(200);assert(await p.isEnabled('#startRace'));assert(!await p.isVisible('#gas'))
await p.tap('#startRace')
await p.waitForSelector('#l4.go')
await p.waitForTimeout(150)
await p.keyboard.press('Space')
const reaction=await p.innerText('#raceStatus')
assert(/^Reakció • [0-9]+[.][0-9]{3} s$/.test(reaction),reaction)
assert(parseFloat(reaction.split('•')[1])>=0.14)
await p.tap('#gas')
assert.equal(await p.innerText('#raceStatus'),reaction)
await p.waitForSelector('#slip span',{timeout:45000})
assert.equal(await p.innerText('#slip span'),reaction)
const best=reaction.split(' • ')[1]
assert.equal(await p.innerText('#slip strong'),'Legjobb reakció • '+best)
await p.reload()
assert.equal(await p.innerText('#reactionBest'),best)
await p.tap('#expand');await p.waitForTimeout(150);assert(await p.evaluate(()=>!!document.fullscreenElement));await p.tap('#expand');assert(!errors.length)
}finally{await b.close()}
})()
