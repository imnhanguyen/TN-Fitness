const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').split('<script>')[1].split('</script>')[0];
const nodes=new Map(), listeners={}, data=new Map();
function node(id){if(!nodes.has(id))nodes.set(id,{id,innerHTML:'',textContent:'',value:'',hidden:false,checked:false,addEventListener:(type,callback)=>listeners[id+type]=callback,setAttribute(){},removeAttribute(){}});return nodes.get(id)}
const ctx=vm.createContext({document:{getElementById:node,querySelectorAll:()=>[]},localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},Date,Intl,crypto:require('node:crypto').webcrypto,console,setInterval(){},setTimeout(){},clearTimeout(){},window:{scrollTo(){}},confirm:()=>true});
vm.runInContext(source,ctx);
function click(action){listeners.viewclick({target:{closest:()=>({dataset:{action}})}})}
function put(id,value){node(id).value=String(value)}
const snapshot=()=>JSON.parse(data.get('tn-fitness-prototype-v1'));
click('water250');assert.equal(Object.values(snapshot().days)[0].water,250);
click('undoWater');assert.equal(Object.values(snapshot().days)[0].water,0);
click('opengym');put('sessionName','Test gym');click('start');assert.equal(snapshot().active.name,'Test gym');
put('exercise','Test exercise');put('load',20);put('reps',8);put('rpe',5);click('addSet');assert.equal(snapshot().active.sets.length,1);
click('rest60');assert(snapshot().active.restEnd>Date.now());
click('finish');assert.equal(snapshot().active,null);assert.equal(Object.values(snapshot().days)[0].sessions[0].sets.length,1);
click('openhealth');put('weight',70);put('sleep',7);put('energy','Mệt');node('pain').checked=true;click('checkin');assert.equal(Object.values(snapshot().days)[0].pain,true);
click('opengym');put('sessionName','Blocked');click('start');assert.equal(snapshot().active,null);
click('openhealth');put('meal','Test meal');click('meal');assert.equal(Object.values(snapshot().days)[0].meals.length,1);
put('restMinutes',15);click('logRest');assert.equal(Object.values(snapshot().days)[0].restMinutes,15);
click('openplan');put('eventTitle','Gym');put('eventDate','2026-12-25');put('eventTime','18:00');put('eventPlace','Demo place');click('event');assert.equal(snapshot().events.length,1);
console.log('PASS water, undo, session start/set/rest/finish, symptoms block, meal/rest, schedule; mock DOM and storage.');
(async()=>{
  click('openhealth');node('pain').checked=false;click('checkin');click('opengym');
  const packet={schemaVersion:1,source:{commit:'f28f0b3bc43bdb826dd366a48aceba1b00261d20'},exercises:[{exerciseId:'bodyweight-squat',name:'Bodyweight Squat'}]};
  const fileFor=x=>({size:1000,text:async()=>JSON.stringify(x)});
  await listeners.viewchange({target:{id:'libraryImport',files:[fileFor(packet)]}});
  assert.equal(snapshot().libraryQueue[0].exerciseId,'bodyweight-squat');
  await listeners.viewchange({target:{id:'libraryImport',files:[fileFor({...packet,source:{commit:'invalid'}})]}});
  assert.equal(snapshot().libraryQueue[0].exerciseId,'bodyweight-squat');
  put('sessionName','Library integration');click('start');click('librarySelect:0');
  put('exercise','Bodyweight Squat');put('load',0);put('reps',8);put('rpe',5);click('addSet');
  assert.equal(snapshot().active.sets[0].exerciseId,'bodyweight-squat');
  put('exercise','Manual exercise');click('addSet');assert.equal(snapshot().active.sets[1].exerciseId,null);
  console.log('PASS library export/import, source validation, stable exercise ID in set, manual override');
})().catch(error=>{console.error(error);process.exitCode=1});
