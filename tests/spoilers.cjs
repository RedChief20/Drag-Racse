const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`
window.models=async ids=>{
 for(const id of ids)if(frames[id])loadSheet(id)
 await Promise.all([atlas,...sheets.values()].map(img=>img.decode()))
 return ids.map(id=>{
  state.activeCarId=id
  return [0,1,2].map(spoilerLevel=>{
   const cv=document.createElement('canvas')
   cv.width=110;cv.height=85
   drawingBuild={...blankBuild(),spoilerLevel}
   try{drawCar(cv.getContext('2d'),5,5,1,'#8d55d9',activeModel())}finally{drawingBuild=null}
   if(id===80){
    const alpha=(x,y)=>cv.getContext("2d").getImageData(x,y,1,1).data[3]
    for(const a of [alpha(16,40),alpha(17,25)])if(spoilerLevel?a>10:a<200)throw Error("Factory wing or support mismatch")
    if(alpha(25,60)<200)throw Error("Missing tail light")
   }
   return cv.toDataURL()
  })
 })
}
render();resetRace();
if(`)}))
await p.goto('http://127.0.0.1:8765/index.html')
const ids=[0,1,2,3,4,5,11,22,80,91]
const rows=await p.evaluate(ids=>models(ids),ids)
for(const [i,row] of rows.entries()){
 if(process.env.SHEET)row.forEach((url,j)=>fs.writeFileSync(process.env.SHEET+i+j+'.png',Buffer.from(url.split(',')[1],'base64')))
 assert.equal(new Set(row).size,3,'model '+ids[i])
}
assert(!errors.length)
}finally{await b.close()}
})()
