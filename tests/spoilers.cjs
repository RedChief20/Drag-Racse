const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`
window.models=async (ids,stance=0,paint="#8d55d9")=>{
 for(const id of ids)if(frames[id])loadSheet(id)
 await Promise.all([atlas,...sheets.values()].map(img=>img.decode()))
 return ids.map(id=>{
  state.activeCarId=id
  let lowerBody
  return [0,1,2,0].map(spoilerLevel=>{
   const cv=document.createElement('canvas')
   cv.width=110;cv.height=85
   drawingBuild={...blankBuild(),spoilerLevel,stance,paint}
   try{drawCar(cv.getContext('2d'),5,5,1,paint,activeModel())}finally{drawingBuild=null}
   if(id===2||mounts[id]?.[0]<0){
    const pixels=cv.getContext('2d').getImageData(0,48,110,37).data
    if(!lowerBody)lowerBody=pixels
    else if(pixels.some((v,i)=>v!==lowerBody[i]))throw Error('Roof edit changed lower body '+id)
   }
   if(id===80&&!stance){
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
const ids=[0,3,4,5,11,22,80,91,1,2,19,35,38,49,50,52,53,55,68,70,71,72,73,74,75,76,77,79,81,82]
const rows=await p.evaluate(ids=>models(ids),ids)
for(const [i,row] of rows.entries()){
 assert.equal(row.pop(),row[0],'stock restoration '+ids[i])
 if(process.env.SHEET)row.forEach((url,j)=>fs.writeFileSync(process.env.SHEET+i+j+'.png',Buffer.from(url.split(',')[1],'base64')))
 assert.equal(new Set(row).size,3,'model '+ids[i])
}
const lowered=await p.evaluate(ids=>models(ids,2),ids)
const repainted=await p.evaluate(ids=>models(ids,2,'#c52f3b'),ids)
for(const [i,row] of lowered.entries()){
 for(const variant of [row,repainted[i]]){
  assert.equal(variant[3],variant[0],'restore '+ids[i])
  assert.equal(new Set(variant).size,3,'spoilers '+ids[i])
 }
 for(let j=0;j<3;j++){
  assert(row[j]!==rows[i][j],'height '+ids[i])
  assert(row[j]!==repainted[i][j],'paint '+ids[i])
 }
}
assert(!errors.length)
}finally{await b.close()}
})()
