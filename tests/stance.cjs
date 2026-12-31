const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.setViewportSize({width:568,height:220})
await p.goto('http://127.0.0.1:8765/index.html')
const device=await p.context().newCDPSession(p)
const shop=async()=>{
 await p.tap('[data-tab=tune]')
 await p.tap('#jumpStyle')
}
const stance=i=>p.locator('[data-stance="'+i+'"]')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
await shop()
const stock=await preview()
const images=new Set([stock])
for(const [i,left,right] of [[1,47,0],[2,0,47],[1,47,47]]){
 await device.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,bottom:21}})
 await stance(i).tap()
 await p.waitForFunction(([l,r])=>{
  const buttons=document.querySelectorAll('#stancePicker button,#applyAppearance,#undoAppearance,#compareLook')
  return buttons.length===6&&Array.from(buttons).every(el=>{
   const b=el.getBoundingClientRect()
   return b.top>=document.querySelector('#tune').getBoundingClientRect().top&&b.bottom<=innerHeight-21&&
    b.width>=44&&b.height>=44&&b.left>=l&&b.right<=innerWidth-r&&el.scrollWidth<=el.clientWidth&&
    el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
  })
 },[left,right],{timeout:2000})
 images.add(await preview())
}
assert.equal(images.size,3)
const samples=()=>p.locator('#stancePicker canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()))
const icons=await samples()
assert.equal(new Set(icons).size,3)
await p.screenshot({path:'/tmp/stance153.png'})
assert.equal(await p.inputValue('#stance'),'0')
await p.tap('#compareLook')
assert(await preview()===stock)
await p.tap('#undoAppearance')
assert(await preview()===stock)
await stance(2).tap()
assert.deepEqual(await samples(),icons)
const low=await preview()
await p.tap('#applyAppearance')
await p.reload()
await shop()
assert(await preview()===low)
assert.equal(await p.inputValue('#stance'),'2')
assert.match(await stance(2).innerText(),/Fent/)
await p.selectOption('#fitStance','1')
assert.equal(await stance(1).getAttribute('aria-pressed'),'true')
await stance(0).tap()
await p.tap('#applyAppearance')
await p.reload()
assert.equal(await p.inputValue('#stance'),'0')
assert.match(await p.innerText('#money'),/2500/)
assert(!errors.length)
}finally{await b.close()}
})()
