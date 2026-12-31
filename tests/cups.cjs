const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert');
(async()=>{
let b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
let p=await b.newPage({serviceWorkers:'block'}),errors=[];
await p.route('**/*',r=>!r.request().url().startsWith('http://127.')?r.abort():r.fulfill({path:'.'+new URL(r.request().url()).pathname}));p.setDefaultTimeout(5000)
p.on('pageerror',e=>{errors.push(e);console.log(e.message)});
await p.route('**/index.html',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8').replace('render();resetRace();\nif(',`window.api={timePrize,previewParts,tankAtFinish,gauge(){
 const b=activeBuild(),saved=b.nitroLevel
 const read=()=>[$('nitroLeft').textContent,$('nitro').disabled,$('nitroGauge').hidden,$('nitroFill').style.transform,$('nitro').dataset.low,$('nitro').dataset.flow]
 b.nitroLevel=0;resetRace()
 const result=[read()]
 b.nitroLevel=1;resetRace();result.push(read())
 for(const left of [1.5,.75,0]){
  nitroRemaining=left;updateNitroGauge(true);result.push(read())
 }
 resetRace();result.push(read())
 for(const left of [1+1e-12,.099,.01,.005,.001]){
  nitroRemaining=left;updateNitroGauge()
  result.push([$('nitroLeft').textContent,$('nitro').disabled,$('nitro').getAttribute('aria-label')])
 }
 b.nitroLevel=saved;resetRace()
 return result
},launchSeconds,shiftBoost(level){
 const b=activeBuild(),saved=b.nitroLevel
 b.nitroLevel=level
 resetRace()
 running=gas=nitro=true
 gear=1
 rpm=6000
 const read=()=>[$('nitroTitle').textContent,$('nitro').dataset.paused,$('nitro').dataset.flow,nitroRemaining]
 updateNitroGauge(true)
 const rows=[read()]
 $('shift').click()
 rows.push(read())
 const delay=shiftTime
 for(const dt of [delay/2,delay/2+.01]){
  const before=nitroRemaining
  accelerationSeconds(2,dt,1,b)
  updateNitroGauge(before>nitroRemaining)
  rows.push(read())
 }
 b.nitroLevel=saved
 resetRace()
 rows.push(read())
 return rows
},repressBoost(level){
 const b=activeBuild(),saved=b.nitroLevel
 b.nitroLevel=level
 resetRace()
 running=true
 gear=1
 rpm=6000
 const touch=(type,id)=>$('nitro').dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch'}))
 const key=(type,ctrlKey=false)=>window.dispatchEvent(new KeyboardEvent(type,{code:'KeyN',ctrlKey}))
 const titles=[]
 const read=()=>titles.push($('nitroTitle').textContent)
 throttleInput.press(1)
 touch('pointerdown',2)
 $('shift').click()
 read()
 touch('pointercancel',2)
 key('keydown',true)
 read()
 touch('pointerdown',3)
 touch('pointerdown',4)
 touch('lostpointercapture',3)
 read()
 throttleInput.release(1)
 read()
 throttleInput.press(1)
 read()
 key('keydown')
 touch('pointerup',4)
 read()
 const delay=shiftTime
 accelerationSeconds(2,delay,1,b)
 const full=nitroRemaining
 accelerationSeconds(2.01,.01,1,b)
 updateNitroGauge(nitroRemaining<full)
 read()
 key('keyup')
 read()
 const left=nitroRemaining
 b.nitroLevel=saved
 resetRace()
 return {titles,full,left}
},lastBoost(level,release){
 const b=activeBuild(),saved=b.nitroLevel
 b.nitroLevel=level
 resetRace()
 running=gas=true
 gear=1
 rpm=6000
 nitroRemaining=.005
 nitroInput.press(1)
 $('shift').click()
 const delay=shiftTime
 if(release)nitroInput.release(1)
 const title=$('nitroTitle').textContent
 const seconds=accelerationSeconds(2,delay+.02,1,b)
 updateNitroGauge(nitroRemaining<.005)
 const result={title,seconds,left:nitroRemaining,gas,nitro,disabled:$('nitro').disabled,label:$('nitroLeft').textContent}
 b.nitroLevel=saved
 resetRace()
 return result
},checkNitro(){
 for(const [nitroLevel,bonus] of [0,.22,.38,.55].entries()){
  const build={nitroLevel}
  for(const fps of [25,60,120]){
   resetRace();nitro=true;gas=false;gear=1
   accelerationSeconds(2,.04,1,build)
   gas=true;shiftTime=.04
   accelerationSeconds(2.04,.04,1,build)
   if(nitroRemaining!==3)throw Error('Wasted nitro')
   let total=0
   for(let i=1;i<=4*fps;i++)total+=accelerationSeconds(2+i/fps,1/fps,1,build)
   if(Math.abs(total-4-3*bonus)>1e-8||nitroRemaining!==(bonus?0:3))throw Error('Nitro duration')
  }
 }
 nitroRemaining=.01;shiftTime=.01
 const result=accelerationSeconds(1.21,.04,1.32,{nitroLevel:3})
 if(Math.abs(result-(.02*1.32+.01+.01*1.32*.55))>1e-9)throw Error('Partial boost')
 resetRace()
},nitroTiming(){
 const build=activeBuild(),saved=build.nitroLevel
 build.nitroLevel=1
 resetRace()
 gear=2;elapsed=1.04
 nitroRemaining=tankAtFinish(3,2.98,.02,.01)
 recordNitro(3,.02,.01)
 if(firstNitro!==null)throw Error('Nitro after finish')
 nitroRemaining=2.98;recordNitro(3,.02,.04)
 gear=3;elapsed=5.04
 nitroRemaining=tankAtFinish(.015,0,.01,.02)
 recordNitro(.015,.01,.02)
 if(emptyNitro)throw Error('Empty after finish')
 nitroRemaining=tankAtFinish(.015,0,.01,.04)
 recordNitro(.015,.01,.04)
 gear=4;elapsed=6;recordNitro(0,0,.04)
 finished=true;raceMenu()
 const text=$('nitroAdvice').textContent
 resetRace()
 if(emptyNitro||firstNitro!==null)throw Error('Stale nitro timing')
 elapsed=.04;nitroRemaining=2.96;recordNitro(3,0,.04)
 if(firstNitro.ms!==0)throw Error('Nitro at launch')
 build.nitroLevel=saved;resetRace()
 return text
},nitroTips(){
 const build=activeBuild(),saved=build.nitroLevel
 build.nitroLevel=1
 const rows=[3,1.5,.01,.004,0,.001,2.999].map(left=>{
  resetRace();nitroRemaining=left;finished=true;raceMenu()
  return $('nitroAdvice').textContent
 })
 build.nitroLevel=saved;resetRace()
 return rows
},startTips(){
 const old=state.bestReactionMs
 state.bestReactionMs=120
 const tips=[[3100,350,false],[4700,120,false],[4000,null,true],[4000,null,false]].map(([rev,time,held])=>{
  resetRace();rpm=rev;gas=held;markGreen();reactionMs=time
  finished=true;raceMenu()
  return $('startAdvice').textContent
 })
 state.bestReactionMs=old
 resetRace()
 return tips
},launchResults(){
 const rows=[3199,3199.6,3200,4600,4600.6,7800].map(rev=>{
  resetRace();rpm=rev;markGreen()
  const message=$('split').textContent
  rpm=900;finished=true;raceMenu()
  const report=$('launchReport')
  if(!report.textContent.includes(message))throw Error('Launch feedback mismatch')
  return [report.dataset.quality,launchFactor,report.textContent]
 })
 resetRace();finished=true;raceMenu()
 if($('launchReport')||$('startAdvice'))throw Error('Stale launch')
 resetRace()
 return rows
},recordPower,hp,tq,checkDelta(){
 const carId=activeModel().id
 const mixed=recordDelta({carId,hp:hp()-15,torque:tq()+8})
 return [mixed.querySelector('.up').textContent,mixed.querySelector('.down').textContent,
  recordDelta({carId,hp:hp(),torque:null}).textContent,
  recordDelta({carId:-1,hp:200}),recordDelta({carId,torque:-1})]
},recordOwners(){
 const saved={bestTimes:state.bestTimes,recordCars:state.recordCars,activeCarId:state.activeCarId}
 state.bestTimes={[track]:12};state.recordCars={}
 const owners=[]
 for(const [id,time] of [[0,12],[0,11],[1,11],[1,12],[1,10]]){
  state.activeCarId=id;elapsed=time;recordWinningTime()
  owners.push(recordCar(track)?.id??null)
 }
 state.recordCars[track].seconds=11
 owners.push(recordCar(track))
 state.recordCars[track]={seconds:10,carId:-1}
 owners.push(recordCar(track))
 Object.assign(state,saved);resetRace()
 return owners
},historyPreview(){
 const {lastStarts,sixtyByCar,bestReactionMs}=state;
 const distance=201.168,key=startKey(distance),id=activeModel().id;
 state.lastStarts={[key]:{ms:2200,reaction:350}};
 const rows=[];
 for(const [ms,rt] of [[2100,345],[2200,350],[null,null],[2300,355]]){
  state.sixtyByCar={[id]:ms};state.bestReactionMs=rt;
  showStartHistory(distance);rows.push($('startHistory').textContent)
 }
 Object.assign(state,{lastStarts,sixtyByCar,bestReactionMs});
 resetRace();return rows
},launchComparison,previousStarts(){
 const id=state.activeCarId,saved=state.lastStarts;
 state.lastStarts={};
 const attempt=(car,line,ms,rt,rev=null)=>{
  launchRev=rev;
  state.activeCarId=car;track=line;sixtyMs=ms;reactionMs=rt;
  return recordStart()
 }
 const results=[attempt(0,201.168,2200,350),attempt(1,201.168,3000,400),attempt(0,402.336,2500,350)];
 state.lastStarts=JSON.parse(JSON.stringify(state.lastStarts));
 results.push(attempt(0,201.168,null,50),attempt(0,201.168,2300,300,3100),attempt(0,201.168,2250,300,3200),attempt(0,201.168,2250,null,3200));
 state.activeCarId=id;
 if(saved===undefined)delete state.lastStarts;else state.lastStarts=saved;
 resetRace();return results
},sixtyTest(){
 const id=state.activeCarId
 const results=[]
 for(const [car,ms] of [['civic',2200],[1,2700],[0,2100],[0,2100],[0,2300]]){
  state.activeCarId=car;resetRace()
  launchRev=[3300,4100,4200,3900,3700][results.length]
  elapsed=ms/1000+.02;dist=19.288;recordSplits(17.288,.04)
  const live=$('liveSplit')
  if(live.hidden)throw Error('Missing live split')
  const snapshot=[live.textContent,live.dataset.pace]
  const before=bestSixty()
  finishSixty()
  results.push([before,bestSixty(),sixtyMessage,bestLaunchRev(),...snapshot])
 }
 launchRev=4200;finishSixty()
 if(!sixtyMessage.includes('Eltérés: 0 RPM'))throw Error('Equal launch RPM')
 state.activeCarId=1
 if(bestLaunchRev()!==4100)throw Error('Car record overwritten')
 state.sixtyLaunch[1].ms=3000
 if(bestLaunchRev()!==null)throw Error('Mismatched time')
 delete state.sixtyLaunch
 if(bestLaunchRev()!==null||bestSixty()!==2700)throw Error('Legacy save')
 finishSixty()
 if(sixtyMessage.includes('Eltérés'))throw Error('Invented legacy comparison')
 state.activeCarId=id;delete state.sixtyByCar;resetRace()
 return results
},pedalCues(){
 resetRace();staging=true
 const sample=(id,rev)=>{rpm=rev;meter();return $(id).dataset.cue}
 const gasCues=[3199,3200,4600,4601].map(rev=>sample('gas',rev))
 for(const [rev,hint] of [[900,'↑ 2300 RPM'],[3199,'↑ 1 RPM'],[3200,'TARTSD!'],[4600,'TARTSD!'],[4601,'↓ 1 RPM'],[7800,'↓ 3200 RPM']]){
  sample('gas',rev)
  if($('launchReadout').hidden||$('launchValue').textContent!==rev+' RPM'||$('launchHint').textContent!==hint)throw Error('Launch cue '+rev)
 }
 staging=false;running=true
 for(const [rev,word] of [[5900,'ideális'],[6801,'magas'],[4000,'Váltás']]){
  sample('shift',rev)
  const label=$('shift').getAttribute('aria-label')
  if(!label.includes(word)||!label.includes('1. fokozat'))throw Error(label)
 }
 for(const [rev,n,cue] of [[4399,0,'idle'],[4400,1,'idle'],[5899,5,'idle'],[5900,6,'ready'],[6800,6,'ready'],[6801,6,'late'],[4000,0,'idle']]){
  sample('shift',rev)
  const lights=$('shiftLights')
  if(lights.hidden||lights.querySelectorAll('.on').length!==n||lights.dataset.cue!==cue||$('coach').dataset.cue!==cue)throw Error('Shift lights '+rev)
 }
 const cues=[5899,5899.6,5900,6800,6800.6].map(rev=>sample('shift',rev))
 if(!$('launchReadout').hidden)throw Error('Launch cue after green')
 gear=4;rpm=6100;$('shift').click()
 if(!$('shiftLights').hidden||!$('coach').textContent.includes('VÁLTÁS…'))throw Error('Busy lights')
 cues.push($('shift').dataset.cue)
 poweredSeconds(.4);cues.push(sample('shift',6100))
 if(!$('shiftLights').hidden||!$('coach').textContent.includes('PADLÓGÁZ'))throw Error('Top gear lights')
 resetRace()
 return [gasCues,cues,$('shift').textContent,$('gas').textContent]
},practice(revs){
 resetRace();running=true
 for(const rev of revs){rpm=rev;$('shift').click();poweredSeconds(.4)}
 const report=shiftReport()
 const result=[report.querySelector('.shiftTip')?.textContent||'',Array.from(report.querySelectorAll('.practice'),e=>e.textContent.slice(0,3))]
 resetRace()
 return result
},recapFor(revs){
 resetRace()
 running=true
 for(const rev of revs){
  rpm=rev;$('shift').click();poweredSeconds(.4)
 }
 running=false;finished=true;raceMenu()
 $('shiftReport').open=true
 $('shiftReport').querySelector('button').click()
 const recap=$('lastShiftHelp').innerText
 $('controlsHelp').close()
 resetRace()
 return recap
},shiftSummary(){
 resetRace();$('shift').click()
 running=true
 const feedback=[]
 for(const rev of [5899,5900,6800,6801,6100]){
  rpm=rev;$('shift').click();$('shift').click();poweredSeconds(.4)
  feedback.push($('split').textContent)
 }
 elapsed=1.49;meter();feedback.push($('split').textContent)
 elapsed=1.5;meter();feedback.push($('split').textContent)
 running=false;finished=true;raceMenu()
 const result=[...feedback,$('shiftReport').querySelector('footer').textContent,$('shiftReport').querySelector('summary').textContent,
  ...Array.from($('shiftReport').querySelectorAll('li'),el=>el.textContent)]
 resetRace()
 return [...result,shiftReport().textContent]
},shiftDelays(){
 const b=activeBuild(),saved=b.gearbox,results=[]
 for(const level of [0,1,2]){
  b.gearbox=level
  for(const rev of [5899,5900,6800,6801]){
   shifts.length=0
   running=true;gear=1;rpm=rev;$('shift').click()
   const delay=shiftTime
   const lastShift=shifts.at(-1)
   if(lastShift.extraMs!==(rev<5900||rev>6800?270+20*level:0))throw Error('Gearbox penalty')
   if(lastShift.quality==='pontos'&&shiftReport().querySelector('footer').textContent!=='Minden váltás pontos!')throw Error('Perfect run')
   results.push(delay*1000)
   for(const frames of [25,60,120]){
    shiftTime=delay
    let powered=0
    for(let i=0;i<frames;i++)powered+=poweredSeconds(1/frames)
    if(Math.abs(powered-(1-delay))>1e-9)throw Error('Frame-dependent shift delay')
   }
  }
 }
 b.gearbox=saved;resetRace()
 return results
},drawBody,finishFrame,finishMargin,finishChart,render,settleFinish,tie(){
 resetRace();elapsed=10;
 const result=finishFrame(track,track-1,track+1,track-2,track+2)
 dist=result.distance;aiDist=result.rivalDistance
 settleFinish(result)
},state,activeBuild,multiTouch(){
 startRace();clearTimeout(timer);cancelAnimationFrame(frame);staging=false;running=true;
 const touch=(type,id)=>$('gas').dispatchEvent(new PointerEvent(type,{pointerId:id}));
 const log=[];
 touch('pointerdown',1);touch('pointerdown',2);
 touch('pointercancel',1);touch('lostpointercapture',1);log.push(gas);
 touch('pointerup',2);log.push(gas);
 touch('pointerdown',3);
 window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));
 touch('pointerleave',3);log.push(gas);
 window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space'}));log.push(gas);
 touch('pointerdown',4);window.dispatchEvent(new Event('pagehide'));log.push(gas);
 if(running||staging||!pedals.hidden||$('startRace').disabled)throw Error('Background race');
 startRace();touch('pointerdown',4);log.push(gas);resetRace();log.push(gas);
 return log
},checkControls(){
 startRace();clearTimeout(timer);cancelAnimationFrame(frame);staging=false;running=true;
 const key=(code,repeat=false)=>window.dispatchEvent(new KeyboardEvent('keydown',{code,repeat,cancelable:true}));
 key('ArrowUp');key('ArrowUp',true);key('Space');key('ArrowDown');nitro=true;
 const before=[gear,gas,braking,nitro];
 window.dispatchEvent(new Event('blur'));key('Space',true);
 const after=[gear,gas,braking,nitro];resetRace();
 return [before,after]
},record(ms){reactionMs=ms;finishReaction();return state.bestReactionMs},run(win){
 startRace();clearTimeout(timer);cancelAnimationFrame(frame);staging=false;running=true;gas=win;launchFactor=1.32;if(!mode)aiPower=0.45; // Fixed opponent for repeatable split checks.
 const marks=[...document.querySelectorAll('#race .splitMark')];
 const expected=[18.288,201.168,402.336,804.672].filter(m=>m<track);
 if(marks.length!==expected.length||marks.some((m,i)=>Math.abs(parseFloat(m.style.left)-expected[i]/track*100)>.001))throw Error('Split positions');
 let previousMeters=Infinity;
 function checkMarks(){
  const counter=$('remaining'),meters=parseInt(counter.textContent);
  if(meters>previousMeters||Math.abs(meters-(track-dist))>1||(meters===0)!==(dist>=track))throw Error('Distance countdown');
  if(counter.classList.contains('finalStretch')!==(dist<track&&dist>=track-100))throw Error('Final stretch');
  previousMeters=meters;
  if(marks.some((m,i)=>m.classList.contains('passed')!==(i<splits.length)||m.classList.contains('next')!==(i===splits.length)))throw Error('Split highlight')
 }
 checkMarks();
 const meters=track;let time=last;
 for(let i=0;running&&i<5000;i++){if(running&&splits.length>1&&$('liveSplit').textContent!==splits.at(-1))throw Error('Stale split');if(rpm>6100&&gear<5)$('shift').click();loop(time+=40);cancelAnimationFrame(raf);checkMarks()}
 if(running)throw Error('timeout');return [meters,$('raceStatus').textContent,state.money,elapsed]
 }};render();resetRace();
if(`)}))
await p.setViewportSize({width:844,height:390})
await p.goto('http://127.0.0.1:8765/index.html')
const click=s=>p.click(s),mode=i=>click('#modes button:nth-child('+(i+1)+')'),run=win=>p.evaluate(w=>api.run(w),win)
await p.evaluate(()=>{
 for(const clutch of [0,1,2,3])for(const factor of [.7,.8,1.32]){
  const multiplier=factor+[0,.035,.07,.105][clutch]
  for(const fps of [24,25,60,120]){
   let total=0
   for(let i=1;i<=2*fps;i++)total+=api.launchSeconds(i/fps,1/fps,factor,{clutch})
   if(Math.abs(total-(1.2*multiplier+.8))>1e-9)throw Error('Launch duration '+fps)
  }
  const partial=api.launchSeconds(1.21,.015,factor,{clutch})
  if(Math.abs(partial-(.005*multiplier+.01))>1e-9)throw Error('Shift at launch cutoff')
 }
})
const tank=await p.evaluate(()=>api.gauge())
assert.deepEqual(tank.slice(0,5),[
 ['Nincs',true,true,'scaleX(0)','false','false'],
 ['3,0 s',false,false,'scaleX(1)','false','false'],
 ['1,5 s',false,false,'scaleX(0.5)','false','true'],
 ['0,75 s',false,false,'scaleX(0.25)','true','true'],
 ['Üres',true,false,'scaleX(0)','false','false']
])
assert.deepEqual(tank[5],tank[1])
assert.deepEqual(tank.slice(6).map(row=>row[0]),['1,00 s','0,10 s','0,01 s','<0,01 s','<0,01 s'])
assert(tank.slice(6).every(([,disabled,label])=>!disabled&&label.includes('kevés nitró')))
assert.match(tank.at(-1)[2],/kevesebb mint egy századmásodperc/)
await p.evaluate(()=>api.checkNitro())
for(const [level,boost] of [[1,'+22%'],[2,'+38%'],[3,'+55%']]){
 assert.deepEqual(await p.evaluate(l=>api.repressBoost(l),level),{
  titles:['VÁLTÁS','NITRO','VÁLTÁS','GÁZT!','VÁLTÁS','VÁLTÁS',boost,'NITRO'],full:3,left:2.99
 })
 for(const release of [true,false]){
  const {seconds,...status}=await p.evaluate(([l,r])=>api.lastBoost(l,r),[level,release])
  assert.deepEqual(status,{title:release?'NITRO':'VÁLTÁS',left:release ? .005 : 0,gas:true,nitro:false,
   disabled:!release,label:release?'<0,01 s':'Üres'})
  const expected=.02+(release?0:.005*parseInt(boost)/100)
  assert(Math.abs(seconds-expected)<1e-9)
 }
 const rows=await p.evaluate(level=>api.shiftBoost(level),level)
 assert.deepEqual(rows,[
  [boost,'false','true',3],
  ['VÁLTÁS','true','false',3],
  ['VÁLTÁS','true','false',3],
  [boost,'false','true',2.99],
  ['NITRO','false','false',3]
 ])
}
assert.deepEqual(await p.evaluate(()=>[
 api.tankAtFinish(3,2.96,0,.015),
 api.tankAtFinish(3,2.98,.02,.01),
 api.tankAtFinish(3,2.98,.02,.035),
 api.tankAtFinish(.01,0,0,.02),
 api.tankAtFinish(2,2,0,.02)
]),[2.985,3,2.985,0,2])
assert.equal(await p.textContent('#sixtyBest'),'—')
assert.deepEqual(await p.evaluate(()=>[{}, {hp:-1,torque:'300'}, {hp:210}, {torque:320}, {hp:250,torque:420}].map(api.recordPower)),['','','210 LE','320 Nm','250 LE • 420 Nm'])
assert.deepEqual(await p.evaluate(()=>api.checkDelta()),['+15 LE','-8 Nm','Most 0 LE',null,null])
assert.deepEqual(await p.evaluate(()=>api.recordOwners()),[null,0,0,0,1,null,null])
const previews=await p.evaluate(()=>api.historyPreview())
assert.match(previews[0],/60 ft rekordtól \+0.100 s/)
assert(previews[0].includes('Reakció • 0.350 s (+0.005 s)'))
assert(previews[1].includes('Az autó 60 ft rekordja')&&previews[1].includes('(rekord)'))
assert.equal(previews[2],'Előző rajt • 60 ft 2.200 s\nReakció • 0.350 s')
assert.equal(previews[3],previews[2])
assert.deepEqual(await p.evaluate(()=>api.previousStarts()),[
 '','','','','Előző 60 ft • 2.200 s\n0.100 s lemaradás\nReakció • 0.050 s javulás',
 'Előző 60 ft • 2.300 s\n0.050 s javulás\nElőző rajt • 3100 RPM\nEltérés • +100 RPM\nalacsony → ideális\nReakció • azonos idő',
 'Előző 60 ft • 2.250 s\nazonos idő\nElőző rajt • 3200 RPM\nEltérés • 0 RPM\nMindkét rajt ideális'])
assert.deepEqual(await p.evaluate(()=>[undefined,null,899,7801,3100.5,'4200'].map(r=>api.launchComparison(r,4200))),Array(6).fill(''))
assert.equal(await p.evaluate(()=>api.launchComparison(7800,4600)),'Előző rajt • 7800 RPM\nEltérés • -3200 RPM\nmagas → ideális')
assert.match(await p.evaluate(()=>api.launchComparison(900,4601)),/alacsony → magas/)
const times60=await p.evaluate(()=>api.sixtyTest())
assert.deepEqual(times60.map(r=>r.slice(0,2)),[[null,2200],[null,2700],[2200,2100],[2100,2100],[2100,2100]])
assert.deepEqual(times60.map(r=>r.slice(4)),[
 ['60 ft · 2.200 s','neutral'],['60 ft · 2.700 s','neutral'],
 ['60 ft · 2.100 s • −0.100 s','ahead'],['60 ft · 2.100 s • Rekordbeállítás','equal'],
 ['60 ft · 2.300 s • +0.200 s','behind']])
assert.deepEqual(times60.map(r=>r[3]),[3300,4100,4200,4200,4200])
assert.match(times60[4][2],/4200 RPM/)
assert(!times60[0][2].includes('Eltérés'))
assert(!times60[1][2].includes('Eltérés'))
assert(times60[2][2].includes('Előző rekordrajt (3300 RPM) • Eltérés: +900 RPM'))
assert(times60[3][2].includes('Eltérés: -300 RPM'))
assert(times60[4][2].includes('Eltérés: -500 RPM'))
assert.match(times60[2][2],/0.100 s javulás/)
assert.match(times60[3][2],/Rekordbeállítás/)
assert.match(times60[4][2],/\+0.200 s/)
assert.match(await p.evaluate(()=>api.nitroTiming()),/Első nitró 1,020 s • 2. fokozat.*Kifogyott 5,025 s • 3. fokozat/)
const usage=await p.evaluate(()=>api.nitroTips())
assert.doesNotMatch(usage[0],/Első nitró/)
assert.match(usage[0],/ 0% .*Rajtnál/)
assert.match(usage[1],/ 50% .*Váltáskor nem fogy/)
assert.match(usage[2],/99,7%/)
assert.match(usage[3],/99,9% .*Tartsd/)
assert.match(usage[5],/>99,9% .*Tartsd/)
assert.match(usage[6],/<0,1% .*Tartsd/)
assert.match(usage[4],/100% .*teljes töltetet/)
const tips=await p.evaluate(()=>api.startTips())
assert.match(tips[0],/Pörgesd.*230 ms/)
assert.match(tips[1],/engedj vissza.*legjobb reakcióidődet/)
assert.match(tips[2],/Tartsd.*Reakcióméréshez/)
assert.equal(tips[3],'Zöldre adj gázt!')
const starts=await p.evaluate(()=>api.launchResults())
assert.deepEqual(starts.map(r=>r.slice(0,2)),[['low',.8],['ready',1.32],['ready',1.32],['ready',1.32],['late',.7],['late',.7]])
assert.match(starts[0][2],/3199 RPM.*1 RPM-mel több/)
assert.equal(starts[1][2],'Rajt • 3200 RPM • Tökéletes rajt!')
assert.match(starts[4][2],/4601 RPM.*1 RPM-mel kevesebb/)
assert.match(starts[5][2],/3200 RPM-mel kevesebb/)
assert.deepEqual(await p.evaluate(()=>api.pedalCues()),[
 ['low','ready','ready','late'],['idle','ready','ready','ready','late','busy','top'],'VÁLTÁS','GÁZ'])
for(const [revs,gear,word] of [
 [[5800,7200,6000],'2→3','korábban'],[[6801,5900,5000],'3→4','később'],
 [[5899,6801],'1→2','később'],[[5900,6800],'',''],[[],'','']
]){
 const [tip,marked]=await p.evaluate(revs=>api.practice(revs),revs)
 assert.deepEqual(marked,gear?[gear]:[])
 if(gear)assert(tip.startsWith(gear)&&tip.includes(word)&&tip.includes('5900–6800 RPM'))
 else assert.equal(tip,'')
}
const mixedRecap=await p.evaluate(()=>api.recapFor([5800,6100,7300,5700]))
assert.match(mixedRecap,/1 pontos • 2 korai • 1 késői/)
assert.match(mixedRecap,/810 ms/)
assert.match(mixedRecap,/3→4 7300 RPM • késői .*500 RPM/)
assert.match(mixedRecap,/Válts korábban/)
const perfectRecap=await p.evaluate(()=>api.recapFor([5900,6200,6400,6800]))
assert.match(perfectRecap,/4 pontos • 0 korai • 0 késői/)
assert.match(perfectRecap,/Minden váltás pontos!/)
assert.doesNotMatch(perfectRecap,/7300|Válts korábban|810 ms/)
assert.deepEqual(await p.evaluate(()=>api.shiftSummary()),[
 '1→2 korai • -1 RPM','2→3 pontos • 5900 RPM','3→4 pontos • 6800 RPM',
 '4→5 késői • +1 RPM','4→5 késői • +1 RPM','4→5 késői • +1 RPM','Pontos váltások • 2/4',
 'Váltási többletidő • 540 ms','2 pontos • 1 korai • 1 késői','1→2 5899 RPM • korai (-1 RPM) • 350 ms',
 '2→3 5900 RPM • pontos • 80 ms','3→4 6800 RPM • pontos • 80 ms',
 '4→5 6801 RPM • késői (+1 RPM) • 350 ms','Nem volt váltás'])
assert.deepEqual(await p.evaluate(()=>api.shiftDelays()),[350,80,80,350,350,60,60,350,350,40,40,350])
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
assert.equal(await p.innerText('[data-remove=turbo] .affordableWithout'),'Nélküle 700 ₡')
assert.equal(await p.locator('#cart .affordableWithout').count(),1)
await click('[data-remove=turbo]')
assert.equal(await p.locator('#cart .affordableWithout').count(),0)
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
 state.carBuilds['1']={...api.activeBuild(),paint:'#15191e',engineSwap:1,spoilerLevel:2}
 render()
})
assert.match(await p.innerText('#garageDescription'),/Hikari H20/)
assert.match(await p.textContent('#partsList'),/GT szárny/)
await click('#installed summary')
await click('[data-part=spoilerLevel]')
assert(await p.locator('#spoilerLevel').evaluate(el=>document.activeElement===el))
assert.equal(await p.inputValue('#spoilerLevel'),'2')
assert.equal(await p.innerText('#palette [data-color="#15191e"]'),'Fent')
await click('#palette [data-color="#4c8b62"]')
assert.equal(await p.innerText('#palette [data-color="#4c8b62"]'),'Gyári')
assert.match(await p.innerText('#appearanceCart'),/Ingyenes/)
await p.reload()
assert.equal(await p.innerText('#partCount'),'2 db')
assert(!/GT szárny/.test(await p.textContent('#partsList')))
assert.deepEqual(await p.evaluate(()=>[250,320,null,185].map(api.record)),[250,250,250,185])
await click('[data-tab=race]')
const target=p.locator('#targetTime')
const bars=()=>p.locator('#slip .finishChart progress').evaluateAll(items=>items.map(b=>b.position))
assert.deepStrictEqual(await p.evaluate(()=>[.25,5,75,180].map(gap=>{
 const chart=api.finishChart(200,200-gap,200)
 return [...chart.querySelectorAll('progress')].map(b=>b.position)
})),[[.75,1],[.5,1],[.25,1],[.1,1]])
const badge=p.locator('#slip .track-record')
assert.deepStrictEqual(await p.evaluate(()=>api.multiTouch()),[true,false,true,false,false,true,false])
assert.deepStrictEqual(await p.evaluate(()=>api.checkControls()),[[2,true,true,true],[2,false,false,false]])
assert.deepStrictEqual(await p.evaluate(()=>[0,75,99.999,100].map(d=>api.finishMargin(100,d,100))),[
 'Hátrány • 100.00 m a célig • 0.0% teljesítve',
 'Hátrány • 25.00 m a célig • 75.0% teljesítve',
 'Hátrány • < 0.01 m a célig • 99.9% teljesítve',
 'Holtverseny • 0.00 m'
])
assert.equal(await p.evaluate(()=>api.finishMargin(100,100,99.999)),'Előny • < 0.01 m')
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
assert.deepEqual(await p.evaluate(()=>[21,21.75,21.977,21.978,22,22.001,60].map(api.timePrize)),[22,6,1,0,0,0,0])
async function checkBalance(expected){
 const rows=await payout()
 assert.equal(credits(rows['Új egyenleg']),expected)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('dragRacseV53')).money),expected)
}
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
 await checkBalance(before.money)
 assert.deepStrictEqual(await stats(),{...before,races:before.races+1})
 assert.match(await p.innerText('#raceStatus'),/^HOLTVERSENY/)
 assert.equal((await payout())['Futamdíj'],'0 ₡');assert.equal((await payout())['Hírnév'],'+20');await checkCareer()
 assert.equal(await p.innerText('#startRace'),'ÚJRAFUTÁS')
 assert.deepStrictEqual(await bars(),[1,1])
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
 assert(await p.isVisible('#prizePreview'))
 assert.match(await p.innerText('#prizePreview'),/650 ₡.*180 ₡.*22 mp/)
 const balanceBefore=await p.evaluate(()=>api.state.money)
 const [meters,status,balanceAfter,seconds]=await run(true)
 const timeBonus=Math.max(0,Math.round((22-seconds)*22))
 await checkBalance(balanceAfter)
 const rewardRows=await payout()
 assert.equal(balanceAfter-balanceBefore,650+timeBonus)
 assert.equal(credits(rewardRows['Futamdíj']),650+timeBonus)
 assert.equal(credits(rewardRows['Ebből időbónusz']),timeBonus)
 assert(!await p.isVisible('#prizePreview'))
 await checkCareer()
 assert.equal(meters,d)
 assert((await bars())[0]===1&&(await bars())[1]<1)
 assert.match(await p.innerText('#slip small'),/^Előny • /)
 assert.match(await p.innerText('#slip'),/\d+[.]\d km.h • \d+[.]\d{3} s/)
 assert.match(await badge.innerText(),/^Első győztes idő/)
 assert(status.startsWith('GYŐZELEM'),status)
 expected[await p.locator('#distance').evaluate(el=>el.selectedIndex)]=status.split(' • ')[1].replace(' mp',' s')
 assert.deepStrictEqual(await records(),expected)
 assert((await target.innerText()).endsWith('Rekord '+status.split(' • ')[1].replace(' mp',' s')))
 const rows=await p.locator('#slip div').allTextContents()
 const times=rows.map(row=>parseFloat(row.split(' · ')[1]))
 assert.equal(await p.textContent('#sixtyBest'),times[0].toFixed(3)+' s')
 assert((await p.innerText('#sixtyReport')).includes(times[0].toFixed(3)+' s'))
 assert(times.every((t,i)=>t>(times[i-1]||0)))
 assert.equal(rows.length,1+[201.168,402.336,804.672].filter(m=>m<d).length)
}
const savedSixty=await p.textContent('#sixtyBest')
assert((await p.innerText('#trackRecords dt[aria-current=true]')).startsWith('1 mérföld'))
const recordPowerRows=()=>p.locator('#trackRecords .recordPower').allTextContents()
const currentPower=()=>p.evaluate(()=>api.hp()+' LE • '+api.tq()+' Nm')
assert.deepEqual(await recordPowerRows(),Array(4).fill(await currentPower()))
assert.deepEqual(await p.locator('#trackRecords .recordDelta').allTextContents(),Array(4).fill('Most 0 LE • 0 Nm'))
const recordNames=await p.locator('#trackRecords .recordCar').allTextContents()
assert.deepEqual(recordNames,Array(4).fill(await p.textContent('#activeName')))
await p.reload()
await click('[data-tab=race]')
assert.equal(await p.inputValue('#distance'),'1609.344')
await mode(1);console.log(await run(true));assert.equal(await badge.count(),0)
assert((await p.innerText('#previousStart')).startsWith('Előző 60 ft • '+savedSixty))
await p.reload();await click('[data-tab=race]')
assert.equal(await p.inputValue('#distance'),'1609.344')
await mode(1)
await checkTie()
assert.equal(await p.locator('#sixtyReport').count(),0)
assert.equal(await p.locator('#previousStart').count(),0)
await p.reload()
assert.equal(await p.textContent('#sixtyBest'),savedSixty)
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
assert.deepEqual(await p.locator('#trackRecords .recordCar').allTextContents(),recordNames)
const roundsBefore=await p.evaluate(()=>JSON.stringify(api.state.cupRounds))
for(const [i,d] of ['201.168','402.336','804.672','1609.344'].entries()){
 await p.locator('#trackRecords button').nth(i).press('Enter')
 assert.equal(await p.inputValue('#distance'),d)
 assert.equal(await p.getAttribute('#modes button:first-child','aria-pressed'),'true')
 assert(!await p.isVisible('#gas'))
 assert(await p.isEnabled('#startRace'))
 await click('[data-tab=garage]')
 assert.deepEqual(await records(),expected)
}
assert.equal(await p.evaluate(()=>JSON.stringify(api.state.cupRounds)),roundsBefore)
assert.match(await p.innerText('#trophyShelf button:first-child'),/Folytatás • 2\/3/)
await click('#trophyShelf button:first-child')
assert(await p.isVisible('#startRace'))
assert.equal(await p.getAttribute('#modes button:nth-child(2)','aria-pressed'),'true')
assert.equal(await p.evaluate(()=>api.state.cupRounds[1]),1)
assert.equal(await target.innerText(),'1/8 mérföld • Rekord '+expected[0])
assert.deepStrictEqual(await records(),expected)
const beforeInterrupt=await p.evaluate(()=>JSON.stringify(api.state))
await click('#startRace')
await p.evaluate(()=>{
 Object.defineProperty(document,'hidden',{configurable:true,value:true})
 document.dispatchEvent(new Event('visibilitychange'))
 delete document.hidden
 window.dispatchEvent(new Event('pagehide'))
})
await p.waitForTimeout(2400)
assert.equal(await p.evaluate(()=>JSON.stringify(api.state)),beforeInterrupt)
assert.equal(await p.innerText('#startRace'),'ÚJ RAJT')
assert(!await p.isVisible('#gas'))
assert(!await p.isVisible('#l4.go'))
const lossBefore=await p.evaluate(()=>api.state.money)
const lossRun=await run(false)
assert.equal(lossRun[2]-lossBefore,180)
await checkBalance(lossRun[2])
assert.equal(credits((await payout())['Futamdíj']),180)
assert.match(await p.innerText('#raceStatus'),/^VERESÉG • Ellenfél ideje /)
assert.deepStrictEqual(await bars(),[0,1])
assert.equal(await p.innerText('#slip small'),'Hátrány • 201.17 m a célig • 0.0% teljesítve')
await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
assert(await p.isVisible('#slip'))
assert.match(await p.innerText('#raceStatus'),/VERESÉG/)
assert.equal(await badge.count(),0);assert.equal(await p.locator("#slip div").count(),0);assert.equal(await p.evaluate(()=>api.state.cupRounds[1]),0)
assert.deepStrictEqual(await records(),expected)
await checkShelf(1,0)
await p.evaluate(()=>{api.activeBuild().engineSwap=4;api.activeBuild().tires=3})
for(let i of [1,2,3]){
 await mode(i)
 for(let j=0;j<(i===3?4:3);j++){
  await checkShelf(i,j)
  const remaining=routes[i-1].length-j
  const preview=p.locator('#cupInfo .finalPrize')
  const minimum=[1850,3050,5150][i-1]
  if(remaining===1){
   const finalDistance=await p.inputValue('#distance')
   await checkTie()
   assert.match(await p.innerText('#raceTitle'),/^Újrafutás • Döntő/)
   assert.match(await p.innerText('#raceStatus'),/fődíj még elérhető/)
   assert.equal(await p.inputValue('#distance'),finalDistance)
   assert.equal((await payout())['Fődíj'],undefined)
   assert.equal(await p.evaluate(i=>JSON.parse(localStorage.getItem('dragRacseV53')).cupRounds[i],i),j)
   assert.equal(credits(await preview.innerText()),minimum)
  }else{
   assert.equal(await preview.count(),0)
   assert((await p.innerText('#cupInfo')).includes('Még '+remaining+' győzelem'))
  }
  const [before,level]=await p.evaluate(()=>[api.state.money,Number(document.getElementById('careerLevel').textContent)])
  const [,status,after]=await run(true)
  const rows=await payout(),final=j===routes[i-1].length-1
  const bonus=final?[1200,2400,4500][i-1]:0
  await checkBalance(after)
  assert.equal(after-before,credits(rows['Futamdíj'])+bonus)
  assert.equal(rows['Hírnév'],'+120')
  await checkCareer()
  const newLevel=Number(await p.textContent('#careerLevel'))
  assert.equal(rows['Szintlépés'],newLevel>level?newLevel+'. szint':undefined)
  if(final){
   assert.equal(await preview.count(),0)
   assert(!await p.evaluate(i=>api.state.finalRematches?.[i],i))
   assert.equal(after-before,minimum+credits(rows['Ebből időbónusz']))
   assert.equal(credits(rows['Fődíj']),bonus)
   assert.equal(credits(rows['Összesen']),after-before)
   assert(status.includes('KUPAGYŐZELEM'))
   const settled=await p.evaluate(()=>api.state)
   await p.evaluate(()=>api.settleFinish({won:true,tied:false}))
   assert.deepStrictEqual(await p.evaluate(()=>api.state),settled)
   assert.equal(await p.locator('#payout').count(),1)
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
await mode(0);assert.equal(await p.inputValue('#distance'),'1609.344');assert(!await p.isVisible('#payout'));assert(!await p.isDisabled('#distance'));assert(!errors.length)
await p.selectOption('#distance','201.168')
const fastest=await records()
const savedPower=await recordPowerRows()
assert.equal(savedPower[0],await currentPower())
await p.evaluate(()=>{api.activeBuild().engineSwap=0;api.activeBuild().tires=0})
assert.notEqual(savedPower[0],await currentPower())
const [,slower]=await run(true)
assert(slower.startsWith('GYŐZELEM'))
const gap=parseFloat(slower.split(' • ')[1])-parseFloat(fastest[0])
assert(gap>0)
assert.equal(await badge.innerText(),'Lemaradás a rekordtól • '+gap.toFixed(2)+' s')
assert.deepStrictEqual(await records(),fastest)
assert.deepEqual(await recordPowerRows(),savedPower)
const delta=p.locator('#trackRecords .recordDelta').first()
assert.match(await delta.textContent(),/^Most -[0-9]+ LE • -[0-9]+ Nm$/)
const beforeReload=await delta.textContent()
await p.reload()
assert.equal(await delta.textContent(),beforeReload)
await click('[data-tab=tune]')
const comparison=p.locator('#cart .recordDelta')
assert.equal(await comparison.count(),0)
await p.selectOption('#engineSwap','4')
await p.setViewportSize({width:568,height:320})
assert.equal(await comparison.innerText(),'1/8 mérföld • Rekord '+fastest[0]+'\nTerv a rekordhoz képest • 0 LE • 0 Nm')
await p.locator('#cart').evaluate(el=>{el.scrollTop=el.scrollHeight})
await p.selectOption('#engineSwap','1')
assert.equal(await comparison.locator('.down').count(),2)
assert(await comparison.evaluate(el=>{
 const cart=el.parentElement
 return cart.scrollWidth<=cart.clientWidth && el.getBoundingClientRect().bottom<=cart.getBoundingClientRect().bottom &&
 el.getBoundingClientRect().top>=document.querySelector('#cartTotal').getBoundingClientRect().bottom
}))
await click('#cart [data-remove=engineSwap]')
assert.equal(await comparison.count(),0)
await p.reload()
assert.equal(await delta.textContent(),beforeReload)
await p.setViewportSize({width:568,height:320})
assert(await p.locator('#trackRecords').evaluate(e=>e.clientWidth>0&&e.scrollWidth<=e.clientWidth))
await p.setViewportSize({width:844,height:390})
assert.deepEqual(await recordPowerRows(),savedPower)
await checkCareer()
assert.equal(await p.innerText('#trophyTotal'),'3')
assert.deepStrictEqual(await p.locator('#trophyShelf b').allTextContents(),Array(3).fill('🏆 1'))
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),844)
p.once('dialog',dialog=>dialog.dismiss())
await click('#resetSave')
assert.equal(await p.innerText('#trophyTotal'),'3')
assert.equal(await p.inputValue('#distance'),'201.168')
p.once('dialog',dialog=>dialog.accept())
await click('#resetSave')
assert.equal(await p.inputValue('#distance'),'402.336')
assert.equal(await p.innerText('#trophyTotal'),'0')
await p.reload()
await checkCareer()
assert.equal(await p.innerText('#trophyTotal'),'0')
assert.deepStrictEqual(await records(),Array(4).fill('—'))
assert.equal(await p.locator('#trackRecords .recordCar').count(),0)
assert.deepEqual(await recordPowerRows(),[])
await click('[data-tab=tune]')
const exterior=p.locator('#appearanceCart')
const preview=()=>p.locator('#fitCanvas').evaluate(el=>el.toDataURL())
const stock=await preview()
const kitViews=new Set([stock])
for(const i of [1,2,3]){
 await click('[data-kit="'+i+'"]')
 assert.equal(await p.inputValue('#bodykit'),String(i))
 assert.equal(await p.getAttribute('[data-kit="'+i+'"]','aria-pressed'),'true')
 assert.equal(await p.isDisabled('#applyAppearance'),i===3)
 kitViews.add(await preview())
}
assert.equal(kitViews.size,4)
await click('#compareLook')
assert.equal(await preview(),stock)
await click('[data-remove=bodykit]')
assert.equal(await p.getAttribute('[data-kit="0"]','aria-pressed'),'true')
assert.equal(await preview(),stock)
const hoodViews=new Set([stock])
for(const [i,price] of [[1,300],[2,500]]){
 const button=p.locator('[data-hood="'+i+'"]')
 await button.click()
 assert.equal(await button.getAttribute('aria-pressed'),'true')
 assert.equal(await p.inputValue('#hoodStyle'),String(i))
 assert((await exterior.innerText()).includes(price+' ₡'))
 hoodViews.add(await preview())
}
assert.equal(hoodViews.size,3)
await click('#undoAppearance')
assert.equal(await preview(),stock)
assert.equal(await p.getAttribute('[data-hood="0"]','aria-pressed'),'true')
await p.selectOption('#ecu','1')
for(const key of ['bodykit','rimStyle','spoilerLevel','hoodStyle'])await p.selectOption('#'+key,'1')
await p.selectOption('#paint','#c52f3b')
assert.equal(await exterior.locator('[data-remove]').count(),5)
assert.equal(await p.innerText('#appearanceTotal'),'5 tétel • 2200 ₡')
const combined=p.locator('.combinedCost')
assert.deepEqual(await combined.allInnerTexts(),Array(2).fill('Két kosár • 2900 ₡\nHiányzik 400 ₡'))
assert(await p.isEnabled('#applyTune')&&await p.isEnabled('#applyAppearance'))
await click('[data-remove=spoilerLevel]')
assert.deepEqual(await combined.allInnerTexts(),Array(2).fill('Két kosár • 2500 ₡\nMarad 0 ₡'))
await p.selectOption('#spoilerLevel','1')
const originalLook=await preview()
await p.evaluate(()=>{api.state.money=1050})
await p.selectOption('#bodykit','2')
await click('#appearanceCart .budgetPlan')
assert.equal(await p.innerText('#appearanceTotal'),'3 tétel • 1050 ₡')
assert.equal(await p.evaluate(()=>api.state.money),1050)
assert(await p.isEnabled('#applyAppearance'))
await p.evaluate(()=>api.previewParts('Appearance'))
await click('#appearanceCart .undoPlan')
assert.equal(await p.inputValue('#bodykit'),'2')
assert.equal(await p.inputValue('#paint'),'#c52f3b')
await p.evaluate(()=>{api.state.money=2500})
await p.selectOption('#bodykit','1')
assert.equal(await preview(),originalLook)
await p.selectOption('#bodykit','2')
assert(await p.isDisabled('#applyAppearance'))
assert.match(await p.innerText('#noteAppearance'),/600 ₡/)
assert.equal(await exterior.locator('.affordableWithout').count(),1)
assert.equal(await p.innerText('[data-remove=bodykit] .affordableWithout'),'Nélküle 1300 ₡')
assert.equal(await p.evaluate(()=>api.state.money),2500)
await p.selectOption('#bodykit','1')
await p.selectOption('#spoilerLevel','2')
assert(await p.isEnabled('#applyAppearance'))
assert.equal(await exterior.locator('.affordableWithout').count(),0)
assert.equal(await p.innerText('#noteAppearance'),'Marad 0 ₡')
await p.selectOption('#hoodStyle','2')
assert.equal(await exterior.locator('.affordableWithout').count(),5)
assert.equal(await exterior.locator('.closestBudget').getAttribute('data-remove'),'paint')
assert.match(await exterior.locator('.closestBudget').getAttribute('aria-label'),/2450 ₡/)
await p.selectOption('#hoodStyle','1')
assert.equal(await exterior.locator('.closestBudget').count(),0)
await p.selectOption('#spoilerLevel','1')
assert.notEqual(await preview(),stock)
await click('[data-remove=bodykit]')
await click('[data-remove=rimStyle]')
await click('[data-remove=hoodStyle]')
assert.equal(await p.innerText('#appearanceTotal'),'2 tétel • 650 ₡')
assert.deepEqual(await combined.allInnerTexts(),Array(2).fill('Két kosár • 1350 ₡\nMarad 1150 ₡'))
await click('#applyAppearance')
assert.equal(await combined.count(),0)
assert.equal(await p.inputValue('#ecu'),'1')
assert.deepStrictEqual(await p.evaluate(()=>[api.state.money,api.activeBuild().paint,api.activeBuild().spoilerLevel]),[1850,'#c52f3b',1])
assert.equal(await exterior.locator('strong').count(),0)
await p.selectOption('#spoilerLevel','2')
await p.selectOption('#paint','#8d55d9')
assert.match(await exterior.innerText(),/Ingyenes/)
await click('#applyTune')
assert.equal(await p.evaluate(()=>api.state.money),1150)
assert.equal(await p.innerText('#appearanceTotal'),'2 tétel • 300 ₡ • 1 ingyenes')
await click('[data-remove=paint]')
assert.equal(await p.inputValue('#paint'),'#c52f3b')
await click('#applyAppearance')
await p.reload()
assert.deepStrictEqual(await p.evaluate(()=>[api.state.money,api.activeBuild().paint,api.activeBuild().spoilerLevel]),[850,'#c52f3b',2])
await click('[data-tab=tune]')
const wing=i=>p.locator('[data-spoiler="'+i+'"]')
assert.match(await wing(2).innerText(),/Fent/)
const gt=await preview()
const wings=new Set([gt])
for(const i of [0,1]){
 await wing(i).click()
 assert.equal(await p.inputValue('#spoilerLevel'),String(i))
 assert.match(await wing(i).innerText(),/Ingyenes/)
 wings.add(await preview())
}
assert.equal(wings.size,3)
assert.equal(await p.locator('#spoilerPicker canvas').evaluateAll(cs=>new Set(cs.map(c=>c.toDataURL())).size),3)
await click('#undoAppearance')
assert.equal(await preview(),gt)
assert.equal(await wing(2).getAttribute('aria-pressed'),'true')
// A factory wing marker above the deck or roof must disappear, while the lower body stays.
assert(await p.evaluate(()=>{
 const src=document.createElement('canvas'),dst=document.createElement('canvas')
 for(const c of [src,dst]){c.width=120;c.height=100}
 src.getContext('2d').fillRect(0,0,120,100)
 const ctx=dst.getContext('2d'),alpha=y=>ctx.getImageData(4,y,1,1).data[3]
 for(const roof of [false,true])for(const level of [0,1,2]){
  ctx.clearRect(0,0,120,100)
  api.drawBody(ctx,src,level,'#ffffff',40,50,1,70,roof)
  if(alpha(12)!==(level?0:255)||alpha(85)!==255)return false
 }
 return true
}))
const swatch=color=>p.locator('#palette [data-color="'+color+'"]')
assert.equal(await p.locator('#palette button').count(),7)
assert.equal(await swatch('#c52f3b').innerText(),'Fent')
assert.equal(await swatch('#8d55d9').innerText(),'Gyári')
await swatch('#246a9e').click()
assert.equal(await swatch('#246a9e').innerText(),'250 ₡')
assert.equal(await swatch('#246a9e').getAttribute('aria-pressed'),'true')
assert.equal(await p.inputValue('#paint'),'#246a9e')
await click('#undoAppearance')
assert.equal(await swatch('#c52f3b').getAttribute('aria-pressed'),'true')
await swatch('#8d55d9').click()
await click('#applyAppearance')
await p.reload()
await click('[data-tab=tune]')
assert.equal(await swatch('#c52f3b').innerText(),'Saját')
await swatch('#c52f3b').click()
assert.match(await exterior.innerText(),/Ingyenes/)
await click('#applyAppearance')
assert.deepEqual(await p.evaluate(()=>[api.state.money,api.activeBuild().paint]),[850,'#c52f3b'])
const fitted=await preview()
await p.selectOption('#bodykit','3')
assert(await p.isDisabled('#applyAppearance'))
await click('#undoAppearance')
assert.equal(await exterior.locator('[data-remove]').count(),0)
assert(await preview()===fitted)
const rim=i=>p.locator('[data-rim="'+i+'"]')
assert.equal(await p.locator('#rimPicker canvas').evaluateAll(icons=>new Set(icons.map(c=>c.toDataURL())).size),4)
const images=new Set([fitted])
for(const i of [1,2,3]){
 await rim(i).click()
 images.add(await preview())
 assert.equal(await p.inputValue('#rimStyle'),String(i))
 assert.equal(await rim(i).getAttribute('aria-pressed'),'true')
}
assert.equal(images.size,4)
await click('#undoAppearance')
assert(await preview()===fitted)
await rim(1).click()
await click('#applyAppearance')
assert.match(await rim(2).innerText(),/200 ₡/)
assert.match(await p.textContent('#rimStyle option[value="3"]'),/400 ₡/)
await p.selectOption('#rimStyle','3')
assert.match(await exterior.innerText(),/400 ₡/)
await click('#applyAppearance')
await p.reload()
await click('[data-tab=tune]')
assert.match(await rim(3).innerText(),/Fent/)
assert.match(await rim(2).innerText(),/Ingyenes/)
await rim(0).click()
await click('#applyAppearance')
assert.match(await rim(3).innerText(),/Ingyenes/)
assert.deepEqual(await p.evaluate(()=>[api.state.money,api.activeBuild().rimStyle]),[100,0])
const baseHeight=await preview()
const wingImages=()=>p.locator('#spoilerPicker canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()))
const stockImages=await wingImages()
await p.selectOption('#fitStance','2')
assert.notEqual(await preview(),baseHeight)
const lowImages=await wingImages()
assert(lowImages.every((img,i)=>img!==stockImages[i]))
await swatch('#246a9e').click()
assert((await wingImages()).every((img,i)=>img!==lowImages[i]))
assert(await p.isDisabled('#applyAppearance'))
assert.equal(await p.inputValue('#stance'),'0')
await click('[data-remove=stance]')
assert.equal(await p.inputValue('#paint'),'#246a9e')
await click('#undoAppearance')
assert.equal(await preview(),baseHeight)
await p.selectOption('#fitStance','2')
await click('#applyAppearance')
await p.reload()
assert.equal(await p.inputValue('#stance'),'2')
assert.equal(await p.inputValue('#fitStance'),'2')
assert.equal(await p.evaluate(()=>api.state.money),100)
assert.deepEqual(await wingImages(),lowImages)
await click('[data-tab=tune]')
const noDecal=await preview(),decals=new Set([noDecal])
const samples=()=>p.locator('#decalPicker canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()))
const originalSamples=await samples()
assert(await p.isHidden('#compareLook'))
await swatch('#246a9e').click()
assert((await samples()).every((img,i)=>img!==originalSamples[i]))
await click('#undoAppearance')
assert.deepEqual(await samples(),originalSamples)
for(const i of [1,2,3]){
 await click('[data-decal="'+i+'"]')
 assert.equal(await p.inputValue('#fitDecal'),String(i))
 assert.equal(await p.inputValue('#decal'),'0')
 decals.add(await preview())
}
assert.equal(decals.size,4)
const striped=await preview()
await click('#compareLook')
assert.equal(await preview(),noDecal)
assert.equal(await p.inputValue('#fitDecal'),'3')
await click('#compareLook')
assert.equal(await preview(),striped)
await click('#compareLook')
assert.equal(await p.locator('#decalPicker canvas').evaluateAll(cs=>new Set(cs.map(c=>c.toDataURL())).size),4)
await p.selectOption('#fitStance','1')
assert.equal(await p.getAttribute('#compareLook','data-installed'),'false')
await click('[data-remove=decal]')
assert.equal(await p.inputValue('#fitStance'),'1')
await click('#undoAppearance')
assert.equal(await preview(),noDecal)
await click('[data-decal="3"]')
await click('#applyAppearance')
await p.reload()
assert.equal(await p.inputValue('#decal'),'3')
assert.equal(await p.inputValue('#fitDecal'),'3')
assert.equal(await p.evaluate(()=>api.state.money),100)
await click('[data-tab=garage]')
await click('#installed summary')
await click('[data-part=decal]')
assert(await p.locator('#decal').evaluate(el=>document.activeElement===el))
await p.selectOption('#decal','0')
assert.equal(await p.inputValue('#fitDecal'),'0')
await click('[data-tab=garage]')
await click('#trophyShelf button:last-child')
assert.equal(await p.getAttribute('#modes button:last-child','aria-pressed'),'true')
p.once('dialog',dialog=>dialog.accept())
await click('[data-tab=garage]')
await click('#resetSave')
await p.reload()
await click('[data-tab=tune]')
await click('#categories button:last-child')
for(const [key,value] of Object.entries({tires:2,gearbox:2,clutch:1,nitroLevel:2}))await p.selectOption('#'+key,String(value))
await click('#cart .budgetPlan')
await click('#applyTune')
assert.equal(await p.locator('.undoPlan').count(),0)
assert(await p.isDisabled('#applyTune'))
const purchased=()=>p.evaluate(()=>{
 const {gearbox,clutch,tires,nitroLevel}=api.activeBuild()
 return [api.state.money,gearbox,clutch,tires,nitroLevel||0]
})
assert.deepEqual(await purchased(),[500,2,1,0,0])
await p.reload()
assert.deepEqual(await purchased(),[500,2,1,0,0])
await click('[data-tab=tune]')
await click('#categories button:last-child')
await p.selectOption('#tires','2')
await p.selectOption('#nitroLevel','2')
await p.selectOption('#gearbox','0')
await click('#cart .budgetPlan')
await p.evaluate(()=>{
 api.state.ownedCars.push('1')
 api.state.activeCarId='1'
 api.render()
})
assert.equal(await p.locator('.undoPlan').count(),0)
assert(await p.isDisabled('#applyTune'))
await p.reload()
assert.deepEqual(await purchased(),[500,2,1,0,0])
// A separate purchase can make an already reduced cart unaffordable.
p.once('dialog',dialog=>dialog.accept())
await click('[data-tab=garage]')
await click('#resetSave')
await p.reload()
await click('[data-tab=tune]')
await p.selectOption('#ecu','1')
await click('#categories button:nth-child(2)')
await p.selectOption('#turbo','1')
await click('#categories button:last-child')
for(const [key,value] of Object.entries({tires:1,gearbox:1,clutch:1,nitroLevel:3}))await p.selectOption('#'+key,String(value))
assert.equal(await p.innerText('#cartTotal'),'6 tétel • 7100 ₡')
await click('#cart .budgetPlan')
assert.equal(await p.innerText('#cartTotal'),'4 tétel • 2300 ₡')
for(const key of ['bodykit','rimStyle','spoilerLevel'])await p.selectOption('#'+key,'1')
await click('#applyAppearance')
assert.equal(await p.evaluate(()=>api.state.money),850)
assert(await p.isDisabled('#applyTune'))
assert.match(await p.innerText('#cart .budgetPlan'),/Új keret .*700 ₡/)
await click('#cart .budgetPlan')
assert.equal(await p.innerText('#cartTotal'),'1 tétel • 700 ₡')
assert(await p.isEnabled('#applyTune'))
await click('#cart .undoPlan')
assert.equal(await p.innerText('#cartTotal'),'6 tétel • 7100 ₡')
assert(await p.isDisabled('#applyTune'))
assert.equal(await p.evaluate(()=>api.state.money),850)
await p.reload()
assert.equal(await p.evaluate(()=>api.activeBuild().spoilerLevel),1)
assert.equal(await p.evaluate(()=>api.activeBuild().ecu),0)
// Both previews can coexist. A purchase must only clear its own undo.
await click('[data-tab=tune]')
await click('#categories button:last-child')
for(const [key,value] of Object.entries({tires:2,gearbox:2,clutch:1,nitroLevel:2}))await p.selectOption('#'+key,String(value))
await click('#cart .budgetPlan')
for(const [key,value] of Object.entries({bodykit:3,rimStyle:3,spoilerLevel:2,hoodStyle:2}))await p.selectOption('#'+key,String(value))
await p.selectOption('#paint','#c52f3b')
await click('#appearanceCart .budgetPlan')
assert.equal(await p.locator('.undoPlan').count(),2)
const planned=()=>p.evaluate(()=>['tires','gearbox','clutch','nitroLevel','bodykit','rimStyle','spoilerLevel','hoodStyle','paint'].map(id=>document.getElementById(id).value))
const beforeGarage=await planned()
await p.evaluate(()=>api.state.ownedCars.push('1'))
const switchCar=async id=>{
 await click('[data-tab=dealer]')
 await click('button[data-car="'+id+'"]')
 await click('[data-tab=tune]')
}
await switchCar(0)
assert.deepEqual(await planned(),beforeGarage)
await switchCar(1)
assert.equal(await p.locator('.undoPlan').count(),0)
assert(await p.isDisabled('#applyTune'))
assert(await p.isDisabled('#applyAppearance'))
await p.selectOption('#tires','1')
await p.selectOption('#fitDecal','2')
await switchCar(0)
assert.deepEqual(await planned(),beforeGarage)
assert.equal(await p.locator('.undoPlan').count(),2)
await switchCar(1)
assert.equal(await p.inputValue('#tires'),'1')
assert.equal(await p.inputValue('#fitDecal'),'2')
assert.equal(await p.evaluate(()=>api.activeBuild().tires),0)
await switchCar(0)
await click('[data-tab=garage]')
await p.selectOption('#stance','2')
await p.selectOption('#decal','3')
await click('[data-tab=tune]')
assert.deepEqual(await planned(),beforeGarage)
assert.equal(await p.locator('.undoPlan').count(),2)
assert.equal(await p.inputValue('#fitStance'),'2')
assert.equal(await p.inputValue('#fitDecal'),'3')
await click('#applyTune')
assert.equal(await p.evaluate(()=>api.state.money),350)
assert.equal(await p.locator('#cart .undoPlan').count(),0)
assert(await p.isDisabled('#applyAppearance'))
await click('#appearanceCart .undoPlan')
assert.equal(await p.inputValue('#bodykit'),'3')
assert.equal(await p.inputValue('#paint'),'#c52f3b')
assert.equal(await p.inputValue('#fitStance'),'2')
assert.equal(await p.inputValue('#fitDecal'),'3')
await p.reload()
assert.equal(await p.inputValue('#stance'),'2')
assert.equal(await p.inputValue('#decal'),'3')
assert.equal(await p.evaluate(()=>api.state.money),350)
assert.equal(await p.evaluate(()=>api.activeBuild().bodykit),1)
await click('[data-tab=race]')
for(const [level,percent] of [[2,38],[3,55]]){
 await p.evaluate(level=>{api.activeBuild().nitroLevel=level},level)
 await click('#openControls')
 assert((await p.innerText('#nitroHelp')).includes('+'+percent+'%, 3 s'))
 await p.keyboard.press('Escape')
}
// The help must use the installed gearbox even when the shop has another selection.
for(const [gearbox,name,delay] of [[0,'Gyári 5 fokozat',80],[1,'Rövid áttétel',60],[2,'Versenyváltó',40]]){
 await p.evaluate(level=>{
  api.activeBuild().gearbox=level
  document.querySelector('#gearbox').value=(level+1)%3
 },gearbox)
 await click('#openControls')
 assert.match(await p.innerText('#timePrizeHelp'),/20,5 mp.*33 ₡.*683 ₡/)
 assert.equal(await p.innerText('#gearboxName'),name)
 assert.equal(await p.innerText('#idealDelay'),delay+' ms')
 assert.equal(await p.innerText('#missDelay'),'350 ms (+'+(350-delay)+' ms)')
 await p.keyboard.press('Escape')
}
await p.setViewportSize({width:568,height:220})
await mode(0)
await p.evaluate(()=>{api.state.money=987654321012})
const largeRun=await run(true)
await checkBalance(largeRun[2])
assert(await p.locator('#payout dd.wideBalance').evaluate(el=>{
 const box=el.closest('#payout')
 return box.scrollWidth<=box.clientWidth&&el.scrollWidth<=el.clientWidth&&
  el.getBoundingClientRect().top>=el.previousElementSibling.getBoundingClientRect().bottom
}))
// Restore all three tied finals independently, then lose each rematch.
await p.setViewportSize({width:568,height:320})
await p.evaluate(()=>{api.state.cupRounds={1:2,2:2,3:3}})
for(let i=1;i<=3;i++){
 await mode(i)
 await checkTie()
}
for(let i=1;i<=3;i++){
 await p.reload()
 const card=p.locator('#trophyShelf button').nth(i-1)
 assert.match(await card.innerText(),/Döntő újrafutása/)
 await card.click()
 assert.equal(await p.innerText('#startRace'),'ÚJRAFUTÁS')
 assert.match(await p.innerText('#raceTitle'),/^Újrafutás • Döntő/)
 const before=await p.evaluate(()=>api.state)
 const savedBefore=await p.evaluate(()=>localStorage.getItem('dragRacseV53'))
 await p.setViewportSize({width:568,height:220})
 await click('#startRace')
 if(i!==1)await p.waitForSelector('#l4.go')
 await p.keyboard.down('Space')
 await p.evaluate(i=>{
  if(i===2){
   window.dispatchEvent(new Event('pagehide'))
   window.dispatchEvent(new Event('pageshow'))
  }else{
   Object.defineProperty(document,'hidden',{configurable:true,value:true})
   document.dispatchEvent(new Event('visibilitychange'))
   delete document.hidden
   document.dispatchEvent(new Event('visibilitychange'))
  }
 },i)
 await p.keyboard.up('Space')
 if(i===1)await p.waitForTimeout(2400)
 assert.deepStrictEqual(await p.evaluate(()=>api.state),before)
 assert.equal(await p.evaluate(()=>localStorage.getItem('dragRacseV53')),savedBefore)
 assert.equal(await p.innerText('#startRace'),'ÚJRAFUTÁS')
 assert.match(await p.innerText('#raceStatus'),/döntő megszakadt/)
 assert(!await p.isVisible('#gas'))
 assert(!await p.isVisible('#l4.go'))
 assert(await p.locator('#startRace').evaluate(el=>{
  const r=el.getBoundingClientRect()
  return !el.disabled&&r.bottom<=innerHeight&&el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
 }))
 await p.setViewportSize({width:568,height:320})
 const [distance,status,after]=await run(false)
 assert.equal(distance,[402.336,804.672,1609.344][i-1])
 assert.match(status,/Kiestél/)
 assert.equal(after-before.money,180)
 await checkBalance(after)
 assert.equal((await payout())['Fődíj'],undefined)
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('dragRacseV53')))
 assert.deepStrictEqual(saved.trophies,before.trophies)
 assert.equal(saved.cupRounds[i],0)
 assert(!saved.finalRematches[i])
 assert.equal(await p.innerText('#startRace'),'ÚJ TORNA')
}
await p.reload()
assert.doesNotMatch(await p.innerText('#trophyShelf'),/Döntő újrafutása/)
assert(!errors.length)
}finally{await b.close()}
})()
