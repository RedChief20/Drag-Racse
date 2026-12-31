const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`
window.checkHoods=async ()=>{
 const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
 sheet.width=288;sheet.height=576
 await atlas.decode()
 const examples=[0,1,2,11,22,91]
 for(const car of CARS){
  const id=car.id
  if(frames[id]){
   loadSheet(id)
   await sheets.get(frames[id][0]).decode()
  }
  state.activeCarId=id
  for(const [stance,bodykit] of (id===0?[[0,0],[0,3],[2,2],[2,0]]:[[0,0],[2,0]])){
   const draft={...blankBuild(),stance,bodykit}
   drawPartSamples('hoodStyle',draft,-218,0,1)
   const icons=pickers.hoodStyle.map(btn=>btn.firstElementChild)
   if(new Set(icons.map(icon=>icon.toDataURL())).size!==3)throw Error('Missing hood '+id)
   const stock=icons[0].getContext("2d").getImageData(0,0,96,96).data
   const row=examples.indexOf(id)
   icons.forEach((icon,i)=>{
    if(row>=0&&stance)ctx.drawImage(icon,i*96,row*96)
    const g=icon.getContext('2d')
    if(i){
     const pixels=g.getImageData(0,0,96,96).data
     let changed=0
     for(let j=0;j<pixels.length;j+=4){
      if(pixels[j]===stock[j]&&pixels[j+1]===stock[j+1]&&pixels[j+2]===stock[j+2])continue
      const x=j/4%96,y=Math.floor(j/384)
      if(!x||x===95||!y||y===95)throw Error('Clipped hood '+id)
      changed++
     }
     if(changed<40)throw Error('Small hood '+id)
    }
   })
  }
 }
 return sheet.toDataURL()
}
render();resetRace();
if(`)}))
await p.goto('http://127.0.0.1:8765/index.html')
const url=await p.evaluate(()=>checkHoods())
if(process.env.SHEET)fs.writeFileSync(process.env.SHEET,Buffer.from(url.split(',')[1],'base64'))
await p.reload()
await p.setViewportSize({width:568,height:220})
const device=await p.context().newCDPSession(p)
const shop=async()=>{
 await p.tap('[data-tab=tune]')
 await p.tap('#jumpStyle')
}
const hood=i=>p.locator('[data-hood="'+i+'"]')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
await shop()
const stock=await preview()
const images=new Set([stock])
for(const [i,left,right] of [[1,47,0],[2,0,47],[1,47,47]]){
 await device.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,bottom:21}})
 await hood(i).tap()
 await p.waitForFunction(([l,r])=>{
  const buttons=document.querySelectorAll('#hoodPicker button,#applyAppearance,#undoAppearance,#compareLook')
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
await p.screenshot({path:'/tmp/hood151.png'})
await p.tap('#compareLook')
assert(await preview()===stock)
await p.tap('#compareLook')
await p.tap('#applyAppearance')
assert.match(await p.innerText('#money'),/2200/)
assert.match(await hood(2).innerText(),/200 ₡/)
await hood(2).tap()
const scoop=await preview()
await p.tap('#applyAppearance')
await p.reload()
await shop()
assert(await preview()===scoop)
assert.match(await hood(2).innerText(),/Fent/)
for(const level of [0,1,2]){
 await hood(level).tap()
 await p.tap('#applyAppearance')
 assert.match(await hood(level).innerText(),/Fent/)
 assert.match(await p.innerText('#money'),/2000/)
 if(!level)assert(await preview()===stock)
}
assert(!errors.length)
}finally{await b.close()}
})()
