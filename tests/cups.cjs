const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`window.api={finishFrame,render,tie(){
 resetRace();elapsed=10;
 const result=finishFrame(track,track-1,track+1,track-2,track+2)
 dist=result.distance;aiDist=result.rivalDistance
 settleFinish(result)
},state,activeBuild,checkControls(){
 startRace();clearTimeout(timer);cancelAnimationFrame(frame);staging=false;running=true;
 const key=(code,repeat=false)=>window.dispatchEvent(new KeyboardEvent('keydown',{code,repeat,cancelable:true}));
 key('ArrowUp');key('ArrowUp',true);key('Space');key('ArrowDown');nitro=true;
 const before=[gear,gas,braking,nitro];
 window.dispatchEvent(new Event('blur'));key('Space',true);
 const after=[gear,gas,braking,nitro];resetRace();
 return [before,after]
},record(ms){reactionMs=ms;finishReaction();return state.bestReactionMs},run(win){
 startRace();clearTimeout(timer);cancelAnimationFrame(frame);staging=false;running=true;gas=win;launchFactor=1.32;if(!mode)aiPower=0.45; // Fixed opponent for repeatable split checks.
 const meters=track;let time=last;
 for(let i=0;running&&i<5000;i++){if(rpm>6100&&gear<5)$('shift').click();loop(time+=40);cancelAnimationFrame(raf)}
 if(running)throw Error('timeout');return [meters,$('raceStatus').textContent,state.money]
 }};render();resetRace();
if(`)}))
await p.setViewportSize({width:844,height:390})
await p.goto('http://127.0.0.1:8765/index.html')
const click=s=>p.click(s),mode=i=>click('#modes button:nth-child('+(i+1)+')'),run=win=>p.evaluate(w=>api.run(w),win)
assert.equal(await p.innerText('#partCount'),'Gyári')
await click('#installed summary')
await click('#openShop');await click('#ecu + div button:nth-child(2)');await click('#categories button:nth-child(2)');await click('#turbo + div button:nth-child(2)');console.log(await p.innerText('#cart'))
assert.equal(await p.locator('#partsList dd').count(),0)
await click('#applyTune');assert.equal(await p.evaluate(()=>api.state.money),800)
await p.reload();assert.equal(await p.evaluate(()=>api.activeBuild().turbo),1)
await click('#installed summary')
assert.deepEqual(await p.locator('#partsList dd').allTextContents(),['Stage 1','Kis turbó'])
assert.match(await p.innerText('#powerDelta'),/\+59 LE/)
await click('[data-part=turbo]')
assert(await p.locator('#turbo').evaluate(el=>document.activeElement===el))
await p.selectOption('#turbo','2')
await click('[data-tab=garage]')
await click('[data-part=ecu]')
assert(await p.isVisible('#ecu'))
assert.equal(await p.inputValue('#turbo'),'2')
await p.selectOption('#ecu','2')
assert(await p.isDisabled('#applyTune'))
await click('[data-remove=turbo]')
assert.equal(await p.inputValue('#turbo'),'1')
assert.equal(await p.inputValue('#ecu'),'2')
assert(await p.isEnabled('#applyTune'))
assert.match(await p.innerText('#cart'),/700 ₡/)
await click('[data-remove=ecu]')
assert(await p.isDisabled('#applyTune'))
assert.equal(await p.evaluate(()=>api.state.money),800)
await click('[data-tab=garage]')
await p.selectOption('#stance','1')
await click('[data-part=stance]')
assert(await p.locator('#stance').evaluate(el=>document.activeElement===el))
assert.equal(await p.innerText('#partCount'),'3 db')
await p.selectOption('#stance','0')
await p.evaluate(()=>{
 const {state,render}=api
 state.ownedCars.push('1');state.activeCarId='1'
 state.carBuilds['1']={...api.activeBuild(),paint:'#4c8b62',engineSwap:1,spoilerLevel:2}
 render()
})
assert.match(await p.innerText('#garageDescription'),/Hikari H20/)
assert.match(await p.textContent('#partsList'),/GT szárny/)
await click('#installed summary')
await click('[data-part=spoilerLevel]')
assert(await p.locator('#spoilerLevel').evaluate(el=>document.activeElement===el))
assert.equal(await p.inputValue('#spoilerLevel'),'2')
await p.reload()
assert.equal(await p.innerText('#partCount'),'2 db')
assert(!/GT szárny/.test(await p.textContent('#partsList')))
assert.deepEqual(await p.evaluate(()=>[250,320,null,185].map(api.record)),[250,250,250,185])
await click('[data-tab=race]')
const target=p.locator('#targetTime')
const badge=p.locator('#slip .track-record')
assert.deepStrictEqual(await p.evaluate(()=>api.checkControls()),[[2,true,true,true],[2,false,false,false]])
const finish=(...args)=>p.evaluate(args=>api.finishFrame(100,...args),args)
assert.deepStrictEqual(await finish(99,103,99,101),{won:true,tied:false,fraction:.25,distance:100,rivalDistance:99.5})
assert.deepStrictEqual(await finish(99,101,99,103),{won:false,tied:false,fraction:.25,distance:99.5,rivalDistance:100})
assert.deepStrictEqual(await finish(0,0,99,100),{won:false,tied:false,fraction:1,distance:0,rivalDistance:100})
assert.deepStrictEqual(await finish(99,101,98,102),{won:false,tied:true,fraction:.5,distance:100,rivalDistance:100})
assert.equal((await finish(99,101,98,102.000001)).tied,false)
async function payout(){
 return p.locator('#payout').evaluate(list=>Object.fromEntries(
  [...list.querySelectorAll('dt')].map(dt=>[dt.textContent,dt.nextElementSibling.textContent])))
}
const credits=text=>Number(text.replace(/[^0-9]/g,''))
async function checkCareer(){
 const {wins,races}=await p.evaluate(()=>api.state)
 const points=wins*100+races*20
 assert.deepEqual(await p.locator('#careerProgress').evaluate(el=>[el.value,el.max]),[points%500,500])
 assert.equal(await p.textContent('#levelPoints'),(points%500)+' / 500')
 assert.equal(await p.textContent('#nextLevel'),'Cél • '+(2+Math.floor(points/500))+'. szint')
 assert.equal(await p.textContent('#winRate'),races?(100*wins/races).toFixed(1).replace('.',',')+'%':'—')
 if(await p.isVisible('#payout'))assert.equal((await payout())['A következő szintig'],(500-points%500)+' pont')
}
await checkCareer()
async function checkTie(){
 const stats=()=>p.evaluate(()=>{const {wins,money,races,trophies,cupRounds,bestTimes}=api.state;return {wins,money,races,trophies,cupRounds,bestTimes}})
 const before=await stats()
 await p.evaluate(()=>api.tie())
 assert.deepStrictEqual(await stats(),{...before,races:before.races+1})
 assert.match(await p.innerText('#raceStatus'),/^HOLTVERSENY/)
 assert.equal((await payout())['Futamdíj'],'0 ₡');assert.equal((await payout())['Hírnév'],'+20');await checkCareer()
 assert.equal(await p.innerText('#startRace'),'ÚJRAFUTÁS')
 assert.equal(await p.innerText('#slip small'),'Holtverseny • 0.00 m')
 const rep=before.wins*100+(before.races+1)*20
 assert.equal(await p.textContent('#careerLevel'),String(1+Math.floor(rep/500)))
 assert((await p.textContent('#careerGoal')).startsWith('Még '+(500-rep%500)+' '))
}
await checkTie()
const records=()=>p.locator('#trackRecords dd').allTextContents()
const expected=Array(4).fill('—')
assert.deepStrictEqual(await records(),expected)
for(let d of [201.168,402.336,804.672,1609.344]){
 await p.selectOption('#distance',String(d))
 assert((await target.innerText()).endsWith('Rekord —'))
 const [meters,status]=await run(true)
 await checkCareer()
 assert.equal(meters,d)
 assert.match(await p.innerText('#slip small'),/^Előny • /)
 assert.match(await p.innerText('#slip'),/\d+[.]\d km.h • \d+[.]\d{3} s/)
 assert.match(await badge.innerText(),/^Első győztes idő/)
 assert(status.startsWith('GYŐZELEM'),status)
 expected[await p.locator('#distance').evaluate(el=>el.selectedIndex)]=status.split(' • ')[1].replace(' mp',' s')
 assert.deepStrictEqual(await records(),expected)
 assert((await target.innerText()).endsWith('Rekord '+status.split(' • ')[1].replace(' mp',' s')))
 const rows=await p.locator('#slip div').allTextContents()
 const times=rows.map(row=>parseFloat(row.split(' · ')[1]))
 assert(times.every((t,i)=>t>(times[i-1]||0)))
 assert.equal(rows.length,1+[201.168,402.336,804.672].filter(m=>m<d).length)
}
await mode(1);console.log(await run(true));assert.equal(await badge.count(),0);await p.reload();await click('[data-tab=race]');await mode(1)
await checkTie()
await p.reload()
await checkCareer()
const routes=[['1/8','1/8','1/4'],['1/4','1/2','1/2'],['1/8','1/4','1/2','1']]
async function checkShelf(i,completed){
 const card=p.locator('#trophyShelf button').nth(i-1)
 const route=routes[i-1]
 const label=completed===route.length-1?'Döntő':'Következő'
 assert.equal(await card.locator('.leg').textContent(),label+' • '+route[completed]+' mérföld')
 assert.equal((await card.locator('.prize').textContent()).replace(/[^0-9]/g,''),String([1200,2400,4500][i-1]))
 assert.equal(await card.locator('.done').count(),completed)
 assert.equal(await card.locator('.next').count(),1)
 assert.equal(await card.locator('.stages i').count(),route.length)
}
await checkShelf(1,1)
assert.match(await p.innerText('#trophyShelf button:first-child'),/Folytatás • 2\/3/)
await click('#trophyShelf button:first-child')
assert(await p.isVisible('#startRace'))
assert.equal(await p.getAttribute('#modes button:nth-child(2)','aria-pressed'),'true')
assert.equal(await p.evaluate(()=>api.state.cupRounds[1]),1)
assert.equal(await target.innerText(),'1/8 mérföld • Rekord '+expected[0])
assert.deepStrictEqual(await records(),expected)
console.log(await run(false));assert.match(await p.innerText('#slip small'),/^Hátrány • /);assert.equal(await badge.count(),0);assert.equal(await p.locator("#slip div").count(),0);assert.equal(await p.evaluate(()=>api.state.cupRounds[1]),0)
assert.deepStrictEqual(await records(),expected)
await checkShelf(1,0)
await p.evaluate(()=>{api.activeBuild().engineSwap=4;api.activeBuild().tires=3})
for(let i of [1,2,3]){
 await mode(i)
 for(let j=0;j<(i===3?4:3);j++){
  await checkShelf(i,j)
  const [before,level]=await p.evaluate(()=>[api.state.money,Number(document.getElementById('careerLevel').textContent)])
  const [,status,after]=await run(true)
  const rows=await payout(),final=j===routes[i-1].length-1
  const bonus=final?[1200,2400,4500][i-1]:0
  assert.equal(after-before,credits(rows['Futamdíj'])+bonus)
  assert.equal(rows['Hírnév'],'+120')
  await checkCareer()
  const newLevel=Number(await p.textContent('#careerLevel'))
  assert.equal(rows['Szintlépés'],newLevel>level?newLevel+'. szint':undefined)
  if(final){
   assert.equal(credits(rows['Fődíj']),bonus)
   assert.equal(credits(rows['Összesen']),after-before)
   assert(status.includes('KUPAGYŐZELEM'))
  }else assert(!rows['Fődíj']&&!rows['Összesen'])
  await checkShelf(i,(j+1)%routes[i-1].length)
  if(i===1&&j===0){
   const gain=parseFloat(expected[0])-parseFloat((await records())[0])
   assert(gain>0)
   assert.equal(await badge.innerText(),'Új egyéni rekord! • '+gain.toFixed(2)+' s javulás')
  }
  if(i===1&&j===1){
   assert.equal(await badge.count(),0)
   assert.equal(await target.innerText(),'1/4 mérföld • Rekord '+expected[1])
  }
 }
 assert(!await p.isVisible('#gas'));assert(await p.isVisible('#slip'))
 assert.equal(await p.evaluate(i=>api.state.trophies[i],i),1)
}
await mode(0);assert(!await p.isVisible('#payout'));assert(!await p.isDisabled('#distance'));assert(!errors.length)
await p.selectOption('#distance','201.168')
const fastest=await records()
await p.evaluate(()=>{api.activeBuild().engineSwap=0;api.activeBuild().tires=0})
const [,slower]=await run(true)
assert(slower.startsWith('GYŐZELEM'))
const gap=parseFloat(slower.split(' • ')[1])-parseFloat(fastest[0])
assert(gap>0)
assert.equal(await badge.innerText(),'Lemaradás a rekordtól • '+gap.toFixed(2)+' s')
assert.deepStrictEqual(await records(),fastest)
await p.reload()
await checkCareer()
assert.equal(await p.innerText('#trophyTotal'),'3')
assert.deepStrictEqual(await p.locator('#trophyShelf b').allTextContents(),Array(3).fill('🏆 1'))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),844)
p.once('dialog',dialog=>dialog.dismiss())
await click('#resetSave')
assert.equal(await p.innerText('#trophyTotal'),'3')
p.once('dialog',dialog=>dialog.accept())
await click('#resetSave')
assert.equal(await p.innerText('#trophyTotal'),'0')
await p.reload()
await checkCareer()
assert.equal(await p.innerText('#trophyTotal'),'0')
assert.deepStrictEqual(await records(),Array(4).fill('—'))
await click('[data-tab=tune]')
const exterior=p.locator('#appearanceCart')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
const stock=await preview()
await p.selectOption('#ecu','1')
for(const key of ['bodykit','rimStyle','spoilerLevel','hoodStyle'])await p.selectOption('#'+key,'1')
await p.selectOption('#paint','#c52f3b')
assert.equal(await exterior.locator('button').count(),5)
assert.match(await exterior.innerText(),/2200 ₡/)
assert.notEqual(await preview(),stock)
await click('[data-remove=bodykit]')
await click('[data-remove=rimStyle]')
await click('[data-remove=hoodStyle]')
assert.match(await exterior.innerText(),/650 ₡/)
await click('#applyAppearance')
assert.equal(await p.inputValue('#ecu'),'1')
assert.equal(await p.evaluate(()=>api.state.money),1850)
await p.selectOption('#spoilerLevel','2')
await p.selectOption('#paint','#8d55d9')
assert.match(await exterior.innerText(),/Ingyenes/)
await click('#applyTune')
assert.equal(await p.evaluate(()=>api.state.money),1150)
assert.match(await exterior.innerText(),/300 ₡/)
await click('[data-remove=paint]')
assert.equal(await p.inputValue('#paint'),'#c52f3b')
await click('#applyAppearance')
await p.reload()
assert.deepStrictEqual(await p.evaluate(()=>[api.state.money,api.activeBuild().paint,api.activeBuild().spoilerLevel]),[850,'#c52f3b',2])
await click('[data-tab=tune]')
const fitted=await preview()
await p.selectOption('#bodykit','3')
assert(await p.isDisabled('#applyAppearance'))
await click('#undoAppearance')
assert.equal(await exterior.locator('button').count(),0)
assert(await preview()===fitted)
await click('[data-tab=garage]')
await click('#trophyShelf button:last-child')
assert.equal(await p.getAttribute('#modes button:last-child','aria-pressed'),'true')
assert(!errors.length)
}finally{await b.close()}
})()
