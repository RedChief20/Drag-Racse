const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({hasTouch:true,isMobile:true,serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`
window.checkDecals=async ()=>{
 const sample=document.createElement('canvas')
 sample.width=720;sample.height=600
 const sheet=sample.getContext('2d')
 const cv=document.createElement('canvas')
 cv.width=350;cv.height=140
 const ctx=cv.getContext('2d',{willReadFrequently:true})
 const examples=[0,1,2,4,11,22,38,50,68,80,91,99]
 await atlas.decode()
 for(const car of CARS){
  const id=car.id
  if(frames[id]){
   loadSheet(id)
   await sheets.get(frames[id][0]).decode()
  }
  state.activeCarId=id
  const wheelCenters=frames[id]?.slice(5,7)
  for(const stance of [0,2]){
   drawPartSamples('decal',{...blankBuild(),stance},...doorView(car))
   const icons=pickers.decal.map(btn=>btn.firstElementChild)
   if(new Set(icons.map(icon=>icon.toDataURL())).size!==4)throw Error('Missing sample '+id)
   const clean=icons[0].getContext('2d').getImageData(0,0,96,96).data
   const striped=icons[1].getContext('2d').getImageData(0,0,96,96).data
   for(let k=0;k<clean.length;k+=4){
    const x=k/4%96,y=Math.floor(k/384)
    if((x===0||x===95||y===0||y===95)&&clean[k]!==striped[k])throw Error('Clipped stripe '+id)
   }
   let base
   const colors=new Set()
   for(const decal of [0,1,2,3]){
    drawingBuild={...blankBuild(),stance,decal,spoilerLevel:2}
    ctx.clearRect(0,0,350,140)
    try{drawCar(ctx,0,5,1,drawingBuild.paint,car)}finally{drawingBuild=null}
    const pixels=ctx.getImageData(0,0,350,140).data
    if(!decal){base=pixels;continue}
    const i=examples.indexOf(id)
    if(i>=0&&decal===1&&!stance)sheet.drawImage(cv,0,0,350,140,i%3*240,Math.floor(i/3)*150,240,96)
    let area=0,sumX=0,red=0
    for(let k=0;k<pixels.length;k+=4){
     if(pixels[k]===base[k]&&pixels[k+1]===base[k+1]&&pixels[k+2]===base[k+2])continue
     area++
     sumX+=(k/4)%350
     red+=pixels[k]
     if(base[k+3]<200)throw Error('Outside body '+id)
    }
    if(area<150)throw Error('Missing decal '+id)
    colors.add(red)
    if(wheelCenters){
     const [,left,,w,h]=frames[id]
     const center=175+((wheelCenters[0]+wheelCenters[1])/2-left-w/2)*Math.min(346/w,121/h)
     if(Math.abs(sumX/area-center)>2)throw Error('Off-center decal '+id+' '+sumX/area+' '+center)
    }
   }
   if(colors.size!==3)throw Error('Indistinguishable decals '+id)
  }
 }
 return sample.toDataURL()
}
render();resetRace();
if(`)}))
await p.goto('http://127.0.0.1:8765/index.html')
const url=await p.evaluate(()=>checkDecals())
if(process.env.SHEET)fs.writeFileSync(process.env.SHEET,Buffer.from(url.split(',')[1],'base64'))
await p.reload()
const device=await p.context().newCDPSession(p)
await p.setViewportSize({width:568,height:220})
await p.tap('[data-tab=tune]')
await p.tap('#jumpStyle')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
const stock=await preview(),images=new Set([stock])
const money=await p.innerText('#money')
for(const [i,left,right] of [[1,47,0],[2,0,47],[3,47,47]]){
 await device.send('Emulation.setSafeAreaInsetsOverride',{insets:{left,right,bottom:21}})
 await p.tap('[data-decal="'+i+'"]')
 await p.waitForFunction(([l,r])=>{
  const buttons=document.querySelectorAll('#decalPicker button,#applyAppearance,#undoAppearance,#compareLook')
  return buttons.length===7&&Array.from(buttons).every(el=>{
   const b=el.getBoundingClientRect()
   return b.top>=document.querySelector('#tune').getBoundingClientRect().top&&b.bottom<=innerHeight-21&&
    b.width>=44&&b.height>=44&&b.left>=l&&b.right<=innerWidth-r&&el.scrollWidth<=el.clientWidth&&
    el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
  })
 },[left,right],{timeout:2000})
 images.add(await preview())
 assert.equal(await p.inputValue('#decal'),'0')
}
assert.equal(images.size,4)
await p.screenshot({path:'/tmp/decals149.png'})
const graphite=await preview()
await p.tap('#compareLook')
assert(await preview()===stock)
await p.tap('#compareLook')
await p.tap('#applyAppearance')
await p.reload()
assert.equal(await p.inputValue('#decal'),'3')
await p.tap('[data-tab=tune]')
await p.tap('#jumpStyle')
assert(await preview()===graphite)
await p.tap('[data-decal="0"]')
await p.tap('#applyAppearance')
await p.reload()
assert.equal(await p.inputValue('#decal'),'0')
assert.equal(await p.innerText('#money'),money)
assert(!errors.length)
}finally{await b.close()}
})()
