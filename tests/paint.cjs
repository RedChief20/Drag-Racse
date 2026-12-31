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
const swatch=color=>p.locator('[data-color="'+color+'"]')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
await shop()
const stock=await preview()
const colors=await p.locator('#palette button').evaluateAll(nodes=>nodes.map(n=>n.dataset.color))
assert.equal(colors.length,7)
const images=new Set()
for(const [i,color] of colors.entries()){
 const [left,right]=[[47,0],[0,47],[47,47]][i%3]
 await device.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,bottom:21}})
 await swatch(color).tap()
 assert.equal(await p.innerText('#paintChoice'),await swatch(color).getAttribute('aria-label'))
 await p.waitForFunction(([l,r])=>{
  const panel=document.querySelector('#palette').getBoundingClientRect()
  return panel.top>=document.querySelector('#tune').getBoundingClientRect().top&&panel.bottom<=innerHeight-21&&
   [...document.querySelectorAll('#palette button,#applyAppearance,#undoAppearance')].every(el=>{
    const b=el.getBoundingClientRect()
    return b.width>=44&&b.height>=44&&b.left>=l&&b.right<=innerWidth-r&&el.scrollWidth<=el.clientWidth&&
     el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
   })
 },[left,right],{timeout:2000})
 images.add(await preview())
 if(i===2)await p.screenshot({path:'/tmp/paint152.png'})
}
assert.equal(images.size,7)
await p.tap('#undoAppearance')
assert(await preview()===stock)
await swatch('#c52f3b').tap()
const red=await preview()
await p.tap('#compareLook')
assert(await preview()===stock)
await p.tap('#compareLook')
await p.tap('#applyAppearance')
await p.reload()
await shop()
assert(await preview()===red)
for(const color of ['#8d55d9','#c52f3b']){
 await swatch(color).tap()
 await p.tap('#applyAppearance')
 assert.match(await p.innerText('#money'),/2250/)
 assert.match(await p.innerText('#paintChoice'),/Fent/)
 assert(await preview()===(color==='#c52f3b'?red:stock))
}
assert(!errors.length)
}finally{await b.close()}
})()
