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
const kit=i=>p.locator('[data-kit="'+i+'"]')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
await shop()
const stock=await preview()
const images=new Set([stock])
for(const [i,left,right] of [[1,47,0],[2,0,47],[3,47,47]]){
 await device.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,bottom:21}})
 await kit(i).tap()
 await p.waitForFunction(([l,r])=>{
  const buttons=document.querySelectorAll('#kitPicker button,#applyAppearance,#undoAppearance,#compareLook')
  return buttons.length===7&&Array.from(buttons).every(el=>{
   const b=el.getBoundingClientRect()
   return b.top>=document.querySelector('#tune').getBoundingClientRect().top&&b.bottom<=innerHeight-21&&
    b.width>=44&&b.height>=44&&b.left>=l&&b.right<=innerWidth-r&&el.scrollWidth<=el.clientWidth&&
    el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
  })
 },[left,right],{timeout:2000})
 images.add(await preview())
}
assert.equal(images.size,4)
assert(await p.isDisabled('#applyAppearance'))
await p.screenshot({path:'/tmp/kits150.png'})
await p.tap('#compareLook')
assert(await preview()===stock)
await p.tap('#undoAppearance')
assert(await preview()===stock)
await kit(1).tap()
await p.tap('#applyAppearance')
assert.match(await p.innerText('#money'),/1600/)
assert.match(await kit(2).innerText(),/900 ₡/)
await kit(2).tap()
const wide=await preview()
await p.tap('#applyAppearance')
await p.reload()
await shop()
assert(await preview()===wide)
assert.match(await kit(2).innerText(),/Fent/)
for(const level of [0,1,2]){
 await kit(level).tap()
 await p.tap('#applyAppearance')
 assert.match(await kit(level).innerText(),/Fent/)
 assert.match(await p.innerText('#money'),/700/)
 if(!level)assert(await preview()===stock)
}
assert(!errors.length)
}finally{await b.close()}
})()
