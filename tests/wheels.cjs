const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`
window.checkWheels=async ()=>{
 const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
 sheet.width=384;sheet.height=576
 await atlas.decode()
 // Dimensions can be available before the image is ready to paint.
 state.activeCarId=0
 const drag=carSprites['civic-drag']
 try{
  carSprites['civic-drag']={complete:false,naturalWidth:682,naturalHeight:230}
  drawKitSamples({...blankBuild(),hoodStyle:2})
 }finally{carSprites['civic-drag']=drag}
 await drag.decode()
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
   drawKitSamples(draft)
   const kits=pickers.bodykit.map(btn=>btn.firstElementChild)
   if(new Set(kits.map(icon=>icon.toDataURL())).size!==4)throw Error('Duplicate kit '+id+' stance '+stance)
   for(const kit of kits){
    const {width,height}=kit
    const pixels=kit.getContext('2d').getImageData(0,0,width,height).data
    for(let j=3;j<pixels.length;j+=4){
     const x=(j-3)/4%width,y=Math.floor(j/(4*width))
     if((!x||x===width-1||!y||y===height-1)&&pixels[j]>32)throw Error('Clipped kit '+id)
    }
   }
   drawPartSamples('rimStyle',draft,...wheelView(car,draft))
   const icons=pickers.rimStyle.map(btn=>btn.firstElementChild)
   if(new Set(icons.map(icon=>icon.toDataURL())).size!==4)throw Error('Missing wheel '+id)
   const stock=icons[0].getContext("2d").getImageData(0,0,96,96).data
   const row=examples.indexOf(id)
   icons.forEach((icon,i)=>{
    if(row>=0&&stance)ctx.drawImage(icon,i*96,row*96)
    const g=icon.getContext('2d')
    if(g.getImageData(48,48,1,1).data[3]<200)throw Error('Empty hub '+id)
    if(i){
     const pixels=g.getImageData(0,0,96,96).data
     let left=96,right=0,top=96,bottom=0
     for(let j=0;j<pixels.length;j+=4){
      if(Math.abs(pixels[j]-stock[j])+Math.abs(pixels[j+1]-stock[j+1])+Math.abs(pixels[j+2]-stock[j+2])<4)continue
      const x=j/4%96,y=Math.floor(j/384)
      left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
     }
     if(right-left<40||Math.abs(right-left-bottom+top)>2||Math.abs(left+right-95)>2||Math.abs(top+bottom-95)>2)throw Error('Wheel alignment '+id+' '+[left,right,top,bottom])
    }
   })
  }
 }
 drawKitSamples(null)
 for(const button of pickers.bodykit)if(button.firstElementChild.getContext('2d').getImageData(0,0,288,116).data.some(Boolean))throw Error('Stale kit')
 return sheet.toDataURL()
}
render();resetRace();
if(`)}))
await p.goto('http://127.0.0.1:8765/index.html')
const url=await p.evaluate(()=>checkWheels())
if(process.env.SHEET)fs.writeFileSync(process.env.SHEET,Buffer.from(url.split(',')[1],'base64'))
assert(!errors.length)
}finally{await b.close()}
})()
