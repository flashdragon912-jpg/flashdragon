(()=>{
'use strict';
const $=q=>document.querySelector(q), main=$('main'), dialog=$('dialog');
const icons={
layers:'M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4',
calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4m10-4v4M3 10h18',
coach:'M2 12h5l3-9 4 18 3-9h5',
frame:'M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5M16 8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0',
arrow:'M3 12h17M13 5l7 7-7 7',
home:'M3 10 12 3l9 7v11h-6v-8H9v8H3z',
gym:'M2 9v6M5 6v12M8 8v8M2 12h20M16 8v8M19 6v12M22 9v6',
stats:'M3 19h18M5 15V9m7 6V4m7 11v-4',
history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l4 2',
options:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h3m4 0h11M7 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0M13 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0M6 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
next:'M9 5l7 7-7 7',close:'M6 6l12 12M18 6L6 18',check:'M4 13l5 5L20 6',
run:'M14 4a1.6 1.6 0 1 0 3 0 1.6 1.6 0 1 0-3 0M5 10l3-3 5 1 3 4h5M13 8l-3 6 5 2 1 5m-6-7-3 4H2',
bench:'M2 17h17M4 17v4m13-4v4M3 8h18M6 5v6m12-6v6M9 8v5h6V8m4 6a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
pull:'M2 4h20M5 3v5l5 4v4l-1 5m10-18v5l-5 4v4l1 5M10 8a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
row:'M3 3v17h18M3 10h10m-1-2v4m1-2 4 2 2-3-2 7h-5l-4 4m9-14a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
db:'M3 14l7 7m-9-4 6 6M14 3l7 7m-4-9 6 6M7 17 17 7M4 14l-2 2m8 4-2 2M14 4l2-2m4 8 2-2',
squat:'M3 8h18M5 5v6m14-6v6M9 8l5 6H7l3 6h4m-5-16a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
plus:'M4 12h16M12 4v16',timer:'M4 14a8 8 0 1 0 16 0 8 8 0 1 0-16 0M9 2h6m-3 4V3m0 11 3-4m3-2 2-2'
};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]||icons.gym}"/></svg>`;
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(a,t,c='',v='')=>`<button class="${c}" data-a="${a}" data-v="${v}">${t}</button>`;
const E=(name,n,r,icon,tip='',weight='',unit='кг')=>({name,n,r,icon,tip,weight,unit});
const weightsOK=a=>Array.isArray(a)&&a.length===5&&a.every(k=>typeof k==='number'&&Number.isFinite(k)&&k>=0&&k<=1000);
const qrVals=new URLSearchParams(location.hash.slice(1)).get('kg')?.split(',').map(Number);
const safeBase=()=>{try{return JSON.parse(localStorage.getItem('FD-kg'))}catch{return null}};
const baseKG=weightsOK(safeBase())?safeBase():weightsOK(qrVals)?qrVals:[0,0,0,0,0];
if(weightsOK(qrVals)){try{localStorage.setItem('FD-kg',JSON.stringify(baseKG))}catch{}}
const bench=E('Жим лёжа',3,'4–6','bench','Подбирай вес после разминки. Используй страховку.',baseKG[0]||'');
const squat=E('Присед со штангой',3,'5','squat','Разомнись в раме со страховочными упорами. Подбирай вес после разминки. Сохраняй одинаковую глубину и запас 2–3 повтора. Пока пропусти тест на максимум.',baseKG[1]||'');
const dead=E('Становая тяга',3,'5–6','gym','В этот раз тяга идёт первой. Оставь 2–3 повтора в запасе.',baseKG[2]||'');
const pull=E('Подтягивания с весом',3,'5–8','pull','Указывай только добавочный вес. Введи 0, если подтягиваешься без отягощения.','','+ кг');
const oneArm='Тяга гантели одной рукой';
const oldTitles=['Жим и спина','Ноги и плечи','Спина и жим','Тяга и ноги','Между тренировками'];
const plans=[
 {title:'Силовой жим и спина',hero:'Жим<br>и спина',short:'Жим',sub:'Силовой жим',ex:[
   bench,pull,
   E(oneArm,3,'8–12','row','Обопрись свободной рукой на скамью. Тяни локоть к тазу без разворота корпуса. Запиши вес одной гантели и повторы на руку. Ставь галочку после обеих сторон.'),
   E('Жим гантелей на наклонной скамье',3,'8–10','db','Указывай вес одной гантели.'),
   E('Сгибания с EZ-грифом',3,'8–12','gym','Записывай общий вес грифа с блинами.')
 ]},
 {title:'Присед и плечи',hero:'Присед<br>и плечи',short:'Присед',sub:'Основной присед',ex:[
   squat,
   E('Жим гантелей сидя',3,'6–10','db','Указывай вес одной гантели.'),
   E('Сгибание ног сидя',3,'10–12','row','Настрой валик и прижми бёдра к сиденью. Возвращай вес плавно.'),
   E('Махи гантелями в стороны',3,'12–15','db','Указывай вес одной гантели. Выполняй без раскачки.')
 ]},
 {title:'Объёмный жим и спина',hero:'Жим<br>и спина',short:'Объём',sub:'Жим с паузой',ex:[
   E('Жим лёжа с паузой',3,'6–8','bench','Пауза 1 секунду на груди. Сохраняй запас в 2 повтора.',baseKG[3]||''),
   E('Тяга верхнего блока',3,'8–12','pull'),
   E('Тяга горизонтального блока',3,'8–12','row'),
   E('Брусья с весом',3,'6–10','pull','Указывай только добавочный вес. Без отягощения введи 0.','','+ кг'),
   E('Молотки',3,'10–12','db','Указывай вес одной гантели.')
 ]},
 {title:'Становая и ноги',hero:'Тяга<br>и ноги',short:'Тяга',sub:'Становая тяга',ex:[
   dead,
   E('Лёгкий присед',2,'5','squat','Оставь 4 повтора в запасе. Если после тяги не получается сохранить технику, пропусти.',baseKG[4]||''),
   E('Разгибания ног в тренажёре',3,'10–12','squat','Запиши вес по шкале тренажёра. Начни с лёгкой нагрузки и оставь 2–3 повтора в запасе.'),
   E('Тяга каната к лицу стоя',3,'12–15','row','Укажи вес по шкале блока. Начни с лёгкого веса и тяни без раскачки.'),
   E('Разгибание рук на блоке',3,'10–12','row')
 ]},
 {title:'Между тренировками',hero:'Лёгкий<br>день',short:'Отдых',ex:[
   {...E('Лёгкий бег',1,'4–6','run','Разговорный темп. Если ноги устали, выбери прогулку или полный отдых.','','км'),distance:true},
   E('Скручивания',2,'10–15','squat','Без отягощения укажи 0 кг.'),
   E('Растяжка',1,'5–10','run','Комфортная амплитуда.','','мин'),
   E('Прогулка',1,'20–30','run','Продолжительность выбирай по самочувствию.','','мин')
 ]}
];
const restDays=['Пресс и растяжка или отдых','Лёгкий бег 4–6 км по самочувствию','Полный отдых','Лёгкий бег или прогулка'];
const titleFor=l=>(l.cycle===2?plans[l.i].title:oldTitles[l.i]);
const sameExercise=new Map([['Тяга нижнего блока','Тяга горизонтального блока'],['Подъёмы гантелей в стороны','Махи гантелями в стороны'],['Разгибания рук на блоке','Разгибание рук на блоке']]);
const canonical=name=>sameExercise.get(name)||name;
const backExercises=new Set([pull.name,oneArm,'Тяга с упором грудью','Тяга верхнего блока','Тяга горизонтального блока']);
function scheduleView(){
  return '<div class="schedule">'+plans.slice(0,4).map((p,i)=>
    '<div><small>День '+(i*2+1)+'</small><strong>'+letter(i)+' · '+p.title+'</strong></div>'+
    '<div><small>День '+(i*2+2)+'</small><span>'+restDays[i]+'</span></div>'
  ).join('')+'</div>';
}

const prefix='fd-v3:'+location.pathname.replace(/index\.html$/,'');
const readFD=(name)=>{try{return JSON.parse(localStorage.getItem(prefix+name))}catch{return null}};
const startup={stored:readFD('log'),repoId:readFD('repo')};
let repoId=startup.repoId;
function deviceKey(key,value){
 return new Promise((ok,fail)=>{
   const open=indexedDB.open('FD-device-v1',1);
   open.onupgradeneeded=()=>open.result.createObjectStore('connection');
   open.onerror=()=>fail(Error('device'));
   open.onsuccess=()=>{
     const db=open.result,t=db.transaction('connection',value===undefined?'readonly':'readwrite'),s=t.objectStore('connection');
     const req=value===undefined?s.get(key):value===null?s.delete(key):s.put(value,key);
     t.oncomplete=()=>{db.close();ok(req.result)};
     t.onabort=t.onerror=()=>{db.close();fail(Error('device'))};
   }
 })
}
async function call(t,route,body,raw){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),18000);
 try{
  const req=await fetch('https://api.github.com'+route,{
    method:body?'PUT':'GET',redirect:'error',cache:'no-store',credentials:'omit',
    signal:ctl.signal,headers:{'Accept':raw?'application/vnd.github.raw+json':'application/vnd.github+json','Authorization':'Bearer '+t,...(body?{'Content-Type':'application/json'}:{})},
    body:body?JSON.stringify(body):undefined
  });
  const code=req.status;
  if(code===404)return null;
  if(code===401||code===403)throw Error('access');
  if(code===409||code===422)throw Error('race');
  if(!req.ok)throw Error('network');
  return raw?await req.text():await req.json()
 }finally{clearTimeout(timer)}
}
const repo='flashdragon-backup';
const from64=s=>new TextDecoder().decode(Uint8Array.from(atob(s),x=>x.charCodeAt(0)));
function to64(s){
 const a=new TextEncoder().encode(s);let b='';
 for(let i=0;i<a.length;i+=16000)b+=String.fromCharCode(...a.subarray(i,i+16000));
 return btoa(b)
}
async function configure(){
 const token=$('#fd-token').value.trim();
 $('#fd-token').value='';
 if(!/^github_pat_[A-Za-z0-9_]+$/.test(token))throw Error('access');
 const user=await call(token,'/user');
 if(!user||!/^[a-z0-9-]+$/i.test(user.login))throw Error('access');
 const c={token,login:user.login};
 c.id=await verify(c);
 if((repoId&&repoId!==c.id)||(cloud.repoId&&cloud.repoId!==c.id))throw Error('wrong');
 await deviceKey(prefix,c);localStorage.setItem(prefix+'repo',JSON.stringify(c.id));
 return c.id
}
function setupForm(){
 modal('Подключить GitHub',`<p>Используй только ключ для закрытого <b>flashdragon-backup</b>. Выбери Only select repositories и Contents → Read and write.</p>
 <a href="https://github.com/settings/personal-access-tokens/new?name=Flashdragon&amp;expires_in=90&amp;contents=write" target="_blank" rel="noopener noreferrer" style="color:var(--green)">Создать ключ на GitHub ↗</a>
 <label>Ключ доступа<input type="password" id="fd-token" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…"></label>
 <p>Ключ хранится в браузере на этом устройстве и отправляется только на api.github.com. Скрипты сайтов на этом же домене могут получить к нему доступ. Используй личное устройство, не передавай ключ другим.</p>
 ${btn('connectFD','Проверить и подключить','primary')}${repoId?btn('disconnectFD','Убрать ключ с устройства','secondary'):''}`)
}
async function native(type,msg={}){
 if(type==='disk'){
  const last=readFD('log');
  if(last&&last.seq!==seqFD)throw Error('parallel');
  localStorage.setItem(prefix+'log',JSON.stringify({...msg.value,seq:seqFD+1}));seqFD++;return true
 }
 if(type==='setup')return configure();
 if(type==='read'||type==='write')return transfer({...msg,type});
 if(type==='copy')return navigator.clipboard.writeText(msg.text);
 if(type==='export'){
  const file=new File([msg.text],msg.name,{type:msg.name.endsWith('.json')?'application/json':'text/plain'});
  if(navigator.canShare?.({files:[file]}))return navigator.share({files:[file]});
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=msg.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return
 }
 if(type==='import')return new Promise((resolve,reject)=>{
  const input=document.createElement('input');input.type='file';input.accept='.json,application/json';
  input.onchange=()=>input.files[0]?input.files[0].text().then(resolve,reject):resolve(null);input.oncancel=()=>resolve(null);input.click()
 })
}
let seqFD=startup.stored?.seq||0;
let offlineFD=false;
async function cacheFD(){
 try{
  if(!navigator.serviceWorker)return;
  await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;
  const c=await caches.open('flashdragon-pwa-14');
  offlineFD=!!await c.match(new URL('./index.html',location.href).href);
  document.querySelectorAll('.fdready').forEach(el=>el.textContent=readyText())
 }catch{}
}
const readyText=()=>offlineFD?'Офлайн-копия готова':'Офлайн-запуск ещё не подтверждён';
function weightSetup(){
 modal('Стартовые веса',`<p>Ориентиры в килограммах. После первых записей подсказки будут зависеть от твоих подходов.</p>
 ${['Жим','Присед','Становая','Жим с паузой','Лёгкий присед'].map((x,i)=>'<label>'+x+'<input id="kg'+i+'" type="text" inputmode="decimal" value="'+(baseKG[i]||'')+'"></label>').join('')}
 ${btn('storeKg','Сохранить','primary')}`)
}

const routeFor=c=>'/repos/'+encodeURIComponent(c.login)+'/'+repo
async function verify(c){
  const m=await call(c.token,routeFor(c))
  if(!m)throw Error('missing')
  if(m.private!==true||m.visibility!=='private'||m.fork||m.owner?.login?.toLowerCase()!==c.login.toLowerCase()||!Number.isSafeInteger(m.id))throw Error('private')
  if(c.id&&m.id!==c.id)throw Error('wrong')
  return m.id
}
const archivePath=c=>routeFor(c)+'/contents/flashdragon.json'
async function readArchive(c){
  const a=await call(c.token,archivePath(c))
  if(!a)return {sha:null,doc:{format:'Flashdragon-1',cursor:0,rows:[]}}
  if(!a.sha||a.type!=='file'||a.size>24000000)throw Error('invalid')
  try{
    const str=a.content&&a.encoding==='base64'?from64(a.content):await call(c.token,archivePath(c),null,true)
    return {sha:a.sha,doc:JSON.parse(str)}
  }catch(_){throw Error('invalid')}
}
async function transfer(msg){
  const c=await deviceKey(prefix)
  if(!c||msg.repoId!==c.id)throw Error('wrong')
  await verify(c)
  if(msg.type==='read')return readArchive(c)
  const raw=JSON.stringify(msg.doc)
  const content=to64(raw)
  if(content.length>32000000)throw Error('invalid')
  const result=await call(c.token,archivePath(c),{message:'Flashdragon · синхронизация',content,...(msg.sha?{sha:msg.sha}:{})})
  if(!result?.content?.sha)throw Error('access')
  const check=await readArchive(c)
  if(check.sha!==result.content.sha||JSON.stringify(check.doc)!==raw)throw Error('race')
  return true
}

const localOnly='На iPhone';
const initial={logs:[],draft:null,other:[],rest:180,ladder:false,until:0};
let db=startup.stored?.db||initial,cloud=startup.stored?.cloud||{cursor:0,version:{},dirty:{},last:0};
let syncing=false,again=false,scheduled,status='Подключение…',issue='',failures=0;
const badge=$('#cloud');
const uuid=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');

function state(label,error=''){
  status=label;issue=error;
  badge.querySelector('span').textContent=label;
  badge.dataset.alert=error?'yes':'no';
  badge.title=error||'Облачное сохранение';
  if($('#sync-state'))$('#sync-state').textContent=cloudInfo();
}
function cloudInfo(){
  const stamp=cloud.last?new Date(cloud.last).toLocaleString('ru-RU'):'ещё не было';
  return status+'. '+issue+' Последняя успешная синхронизация — '+stamp+'. Тренировок в истории — '+db.logs.length+'.';
}
function drafts(){return [db.draft,...db.other].filter(Boolean)}
function records(){
  const byId=new Map(db.logs.map(l=>[l.id,{log:l,draft:null}]));
  for(const d of drafts())byId.set(d.id,{log:byId.get(d.id)?.log||null,draft:d});
  return byId;
}
function snapshot(){return new Map([...records()].map(([id,obj])=>[id,JSON.stringify(obj)]))}
let shadow=snapshot(), saving=false,queued=null;
async function persist(){
  queued=JSON.parse(JSON.stringify({db,cloud}));
  if(saving)return;
  saving=true;
  while(queued){
    const value=queued;queued=null;
    try{await native('disk',{value});$('#warn').hidden=true}
    catch(e){
      $('#warn').textContent=e.message==='parallel'?'Открыта другая копия. Сохрани файл JSON и закрой лишнее окно.':'Не удалось сохранить на iPhone. Сохрани файл JSON.';
      $('#warn').hidden=false;
    }
  }
  saving=false;
}
function save(){
  const now=snapshot();
  for(const id of new Set([...now.keys(),...shadow.keys()])){
    if(now.get(id)!==shadow.get(id)&&!cloud.dirty[id])cloud.dirty[id]=uuid()
  }
  shadow=now;persist();
  if(!repoId){state(localOnly,'Подключи GitHub через облачко вверху.');return}
  if(Object.keys(cloud.dirty).length){
    state('Сохраняю…');schedule(db.draft?5500:0)
  }
}
function schedule(delay=0){
  clearTimeout(scheduled);
  scheduled=setTimeout(sync,delay)
}

function replaceRecord(id,value){
  db.logs=db.logs.filter(l=>l.id!==id);
  if(value?.log)db.logs.push(value.log);
  db.other=db.other.filter(l=>l.id!==id);
  if(db.draft?.id===id){
    db.draft=value?.draft||null;
    if(!db.draft)db.until=0;
  }else if(value?.draft){
    if(!db.draft)db.draft=value.draft;
    else db.other.push(value.draft)
  }
}
// If two devices modified one session independently, keep a separate copy of the local work.
function keepBoth(local){
  const copy=JSON.parse(JSON.stringify(local));
  let id=Date.now();
  while(cloud.version[id]||records().has(id))id++;
  for(const l of [copy.draft,copy.log].filter(Boolean)){
    l.id=id;l.note=('Копия после одновременного изменения. '+l.note).trim()
  }
  replaceRecord(id,copy);cloud.dirty[id]=uuid()
}
function applyBatch(rows){
  const wasNext=pick===next(), prior=db.draft;
  let changed=false,conflict=false;
  const localRecords=records();
  for(const row of rows){
    const {id,op,value,rev}=row;
    if(rev<=cloud.cursor)continue;
    const pending=cloud.dirty[id],local=localRecords.get(id)||null;
    const same=JSON.stringify(local)===JSON.stringify(value);
    if(pending===op&&!same){
      // Another edit arrived on this device while a save was in flight.
      cloud.dirty[id]=uuid()
    }else{
      delete cloud.dirty[id];
      if(!same){
        if(pending&&local){keepBoth(local);conflict=true}
        replaceRecord(id,value);changed=true
      }
    }
    cloud.version[id]=rev;cloud.cursor=rev
  }
  shadow=snapshot();
  if(changed){
    if(db.draft!==prior||wasNext)pick=db.draft?.i??next();
    if(db.draft!==prior&&dialog.open&&dialog.querySelector('[data-a="confirm"],[data-a="discard"],[data-a="add"]'))dialog.close();
    if(!(prior&&prior===db.draft&&tab===0))render();
    else if(!document.activeElement?.matches('input,textarea,select'))render();
  }
  if(conflict)toast('Две версии одной тренировки. Сохранены обе.');
}
const errors={device:'Нет доступа к локальному хранилищу.',
 access:'Проверь срок действия ключа и право Contents → Read and write. Подключи новый ключ при необходимости.',
 private:'Отправка остановлена. Нужен личный репозиторий Private, созданный с нуля.',
 missing:'Проверь имя flashdragon-backup и доступ ключа к нему. Выбери Private и добавь README.',
 wrong:'Этот дневник связан с другим репозиторием. Используй прежний аккаунт и репозиторий.',
 invalid:'Не удалось проверить файл в GitHub. Данные не перезаписаны. Сохрани отдельную копию JSON.',
 race:'Не удалось подтвердить запись. Проверь право Contents → Read and write и наличие README. Повторю автоматически.',
 network:'Нет ответа от GitHub. Повторю при следующем запуске или пока приложение открыто.'
};
function validateDoc(doc){
  if(doc?.format!=='Flashdragon-1'||!Array.isArray(doc.rows)||!Number.isSafeInteger(doc.cursor)||doc.cursor<0)throw Error('invalid');
  const ids=new Set(),revs=new Set();
  for(const r of doc.rows){
    if(!r||!Number.isSafeInteger(r.id)||ids.has(r.id)||!Number.isSafeInteger(r.rev)||r.rev<1||r.rev>doc.cursor||revs.has(r.rev)||typeof r.op!=='string')throw Error('invalid');
    ids.add(r.id);revs.add(r.rev);
    const v=r.value;
    if(v!==null&&(!(v?.log||v?.draft)||(v.log&&(v.log.id!==r.id||!validLog(v.log)))||(v.draft&&(v.draft.id!==r.id||!validLog(v.draft,true)))))throw Error('invalid')
  }
  if(doc.cursor&&!revs.has(doc.cursor))throw Error('invalid');
  return doc.rows.slice().sort((a,b)=>a.rev-b.rev)
}
async function sync(){
  clearTimeout(scheduled);
  if(!repoId){state(localOnly,'GitHub не подключён. Нажми на облачко, чтобы настроить копии.');return}
  if(syncing){again=true;return}
  syncing=true;
  const dirty=()=>Object.keys(cloud.dirty).length>0;
  try{
    if(cloud.repoId&&cloud.repoId!==repoId)throw Error('wrong');
    state(dirty()?'Сохраняю…':'Проверяю…');
    const {sha,doc}=await native('read',{repoId});
    const rows=validateDoc(doc),versions=new Map(rows.map(r=>[r.id,r]));
    if(doc.cursor<cloud.cursor||Object.entries(cloud.version).some(([id,rev])=>!versions.has(+id)||versions.get(+id).rev<rev))throw Error('invalid');
    cloud.repoId=repoId;
    applyBatch(rows);persist();
    if(dirty()||!sha){
      const local=records(),sent=[];
      for(const [k,op] of Object.entries(cloud.dirty)){
        const id=+k,value=local.get(id)||null;
        const row=JSON.parse(JSON.stringify({id,op,value,rev:++doc.cursor}));
        sent.push(row);versions.set(id,row)
      }
      doc.rows=[...versions.values()];
      validateDoc(doc);
      await native('write',{repoId,doc,sha});
      applyBatch(sent);
    }
    failures=0;
    if(dirty()){again=true;state('Сохраняю…')}
    else{cloud.last=Date.now();state('В облаке')}
    persist()
  }catch(e){
    failures++;
    state(dirty()?'Ждёт отправки':'Нет связи',errors[e.message]||errors.network);
    if(!['access','private','missing','wrong','invalid'].includes(e.message))schedule(Math.min(120000,3000*2**Math.min(failures,6)))
  }finally{
    syncing=false;
    if(again){again=false;schedule(300)}
  }
}
function startCloud(){
  sync();
  window.addEventListener('online',()=>schedule());
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)schedule();
    else if(Object.keys(cloud.dirty).length)sync()
  });
  setInterval(()=>{if(!document.hidden&&repoId&&!syncing&&!failures)sync()},300000);
}
async function setupConnection(){
  if(syncing)return toast('Дождись окончания проверки.');
  try{
    const id=await native('setup');
    if(!id)return;
    repoId=id;state('Подключение…');cloudDialog();schedule();
  }catch(e){state(repoId?'Нет связи':localOnly,errors[e.message]||errors.network);cloudDialog()}
}
function offlineView(){
  return '<section class="offline-note"><strong class="fdready">'+readyText()+'</strong><p>На iPhone открой сайт в Safari → Поделиться → На экран «Домой». Веди записи из одного значка. После тренировки оставь дневник открытым до отметки «В облаке». Без связи открой его ещё раз, когда появится интернет.</p></section>'
}
function cloudDialog(){
  modal('Резервная копия',`<p id="sync-state">${esc(cloudInfo())}</p>
  ${repoId?btn('sync','Проверить синхронизацию','primary'):''}
  ${btn('setup',repoId?'Заменить ключ GitHub':'Подключить GitHub',repoId?'secondary':'primary')}
  <p>Личный репозиторий <b>flashdragon-backup</b> должен быть закрытым (Private) и содержать README. Для него создай fine-grained token с правом Contents → Read and write. Не отправляй этот ключ в чат.</p>
  <p>Тренировки, вес, заметки и черновики читаемы в закрытом репозитории. После удаления прежние версии останутся в истории GitHub. Таймер и режим лесенки хранятся на телефоне.</p>
  ${offlineView()}<h3>На новом iPhone</h3><p>Установи Flashdragon, подключи тот же репозиторий и проверь число записей. Сохраняй отдельную копию в «Файлы».</p>
  ${btn('export','Сохранить копию JSON','secondary')}`)
}
async function download(name,text){
  try{await native('export',{name,text})}catch{toast('Файл не сохранён. Проверь доступ к «Файлам».')}
}
async function importFD(){
  try{
    const source=await native('import');
    if(!source)return;
    let b=JSON.parse(source);
    if(b.format==='Flashdragon-1'){
      const rows=validateDoc(b),drafts=rows.map(r=>r.value?.draft).filter(Boolean);
      b={version:1,logs:rows.map(r=>r.value?.log).filter(Boolean),draft:drafts.shift(),other:drafts,rest:180}
    }
    if(b.version!==1||!Array.isArray(b.logs)||!b.logs.every(l=>validLog(l))||(b.draft&&!validLog(b.draft,true))||![0,60,90,120,180,240,300].includes(b.rest))throw Error();
    if(b.other&&(!Array.isArray(b.other)||!b.other.every(d=>validLog(d,true))))throw Error();
    temp={goals:validGoals(b.goals)?b.goals:null,logs:b.logs,draft:b.draft||null,other:b.other||[],rest:b.rest,ladder:!!b.ladder,program:b.program===2?2:1,until:0};
    modal('Добавить записи?',`<p>Тренировок в файле — ${b.logs.length}. Текущие записи сохранятся. Совпадающие записи будут пропущены, разные версии одной записи получат отдельные места.</p>${btn('restore','Добавить в дневник','primary')}${btn('close','Отмена','secondary')}`)
  }catch{modal('Файл не открыт','<p>Выбери копию JSON из Flashdragon в разделе «На iPhone».</p>')}
}
function mergeCopy(){
  if(!temp)return;
  if(!goalProfile()&&temp.goals)db.goals=temp.goals;
  const incoming=new Map(temp.logs.map(l=>[l.id,{log:l,draft:null}]));
  for(const d of [temp.draft,...temp.other].filter(Boolean))incoming.set(d.id,{log:incoming.get(d.id)?.log||null,draft:d});
  if(!records().size)Object.assign(db,{rest:temp.rest,program:temp.program,ladder:temp.ladder});
  const local=records();
  for(const [id,value] of incoming){
    const old=local.get(id);
    if(!old)replaceRecord(id,value);
    else if(['log','draft'].some(k=>value[k]&&old[k]&&JSON.stringify(value[k])!==JSON.stringify(old[k])))keepBoth(value);
    else if((!old.log&&value.log)||(!old.draft&&value.draft))replaceRecord(id,{log:old.log||value.log,draft:old.draft||value.draft});
  }
  temp=null;pick=db.draft?.i??next();tab=0;save();dialog.close();render(true);toast('Тренировок в истории — '+db.logs.length)
}


const today=()=>{let d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const date=(d=today(),long=false)=>new Date(d+'T12:00:00').toLocaleDateString('ru-RU',long?{weekday:'long',day:'numeric',month:'long'}:{month:'short',day:'numeric',year:'numeric'});
const letter=i=>'ABCD'[i]||'';
const sorted=()=>[...db.logs].sort((a,b)=>b.day.localeCompare(a.day)||b.id-a.id);
const lastGym=()=>sorted().find(l=>l.i<4);
const next=()=>((lastGym()?.i??-1)+1)%4;
const ladderOn=()=>db.weekLadder===true;
// Seven-day weeks and the rotating A–D schedule advance independently.
// Each saved gym session carries the anchor for offline use and cloud restore.
let early='',shownDay='';
const wave=[
 ['Вход', '3×5','3×5','3×7','3×5','2×5'],
 ['Основа','3×6','3×5','3×8','3×5','2×5'],
 ['Основа','4×5','3×5','3×7','3×5','2×5'],
 ['Легче','3×5','2×5','2×7','2×5','2×4'],
 ['Объём','4×6','3×6','3×8','3×5','2×5'],
 ['Объём','4×6','3×6','4×7','3×5','2×5'],
 ['Объём','4×5','4×5','4×7','3×5','2×5'],
 ['Легче','3×5','2×5','2×6','2×4','2×4'],
 ['Сила','3×4','3×4','3×6','3×4','2×5'],
 ['Сила','4×4','3×4','3×6','3×4','2×5'],
 ['Сила','4×3','3×4','3×5','3×3','2×4'],
 ['Сила','3×3','3×3','3×5','3×3','2×4'],
 ['Разгрузка','2×4','2×4','2×5','2×3','1×4']
];
const days=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
const offset=(d,k)=>new Date(Date.parse(d)+86400000*k).toISOString().slice(0,10);
const phaseOf=l=>Number.isInteger(l?.phase?.week)&&wave[l.phase.week-1]?l.phase:null;
const phaseTitle=w=>'Неделя '+w+' / 13 · '+wave[w-1][0];
const easy=w=>[4,8,13].includes(w);
const reserve=w=>w===13?'4–5':easy(w)?'3–4':'2–3';
function period(day=today()){
 if(early===day)return {start:offset(day,-84),week:13};
 const last=sorted().find(l=>l.i<4&&l.day<=day&&phaseOf(l));
 const start=last?.phase.start;
 const gap=last?days(day,last.day):0;
 const elapsed=days(day,start);
 if(!last||gap>14||!Number.isFinite(elapsed)||elapsed<0)return {start:day,week:1,fresh:true,reset:gap>14};
 const startDay=offset(day,-(elapsed%91));
 return {start:startDay,week:1+Math.floor((elapsed%91)/7)}
}
function mainIndex(i,j){return i>=4?-1:j===0?i:i===3&&j===1?4:-1}
function exs(i,p=period()){
 return plans[i].ex.map((e,j)=>{
  if(i===4)return {...e};
  if(i===1&&!j&&ladderOn()&&!easy(p.week))return {...e,n:5,r:'10/8/6/4/2',weight:'',tip:'Ручная лесенка. Подбирай вес на каждой ступени, сохраняя запас.'};
  const k=mainIndex(i,j);
  if(k<0)return {...e,n:p.week===13?Math.ceil(e.n/2):easy(p.week)?Math.max(1,e.n-1):e.n};
  const [n,r]=wave[p.week-1][k+1].split('×');
  return {...e,n:+n,r,tip:k===1?'Используй страховочные упоры. Сохраняй одинаковую глубину.':k===3?'Начинай каждый повтор из устойчивого положения.':e.tip}
 })
}
function weekBar(p){
 const w=p.week;
 return btn('weeks',`<span class="row"><strong>${phaseTitle(w)}</strong><small>План ${ic('next')}</small></span><span class="ticks" aria-hidden="true">${wave.map((_,i)=>'<i class="'+(i===w-1?'now':i<w?'passed':'')+'"></i>').join('')}</span><span class="weekHint">${p.reset?'После перерыва начинаем заново. ':''}${w===13?'Меньше подходов и веса':easy(w)?'Снижаем объём':'Основные движения'} · запас ${reserve(w)}</span>`,'weekBar')
}
function weekView(){
 const p=phaseOf(db.draft)||period(),w=p.week;
 modal('План на 13 недель',`<p>${p.fresh?'Отсчёт начнётся с первой сохранённой силовой тренировки.':'Начало блока · '+date(p.start)} Каждые 7 дней меняется нагрузка. После пропуска продолжай со следующей буквы. Черновик сохраняет исходный план.</p>
 <strong>${phaseTitle(w)} · запас ${reserve(w)}</strong>
 <div class="matrix">${['Нед.','A','B','C','D','Лёгк.'].map(x=>'<b>'+x+'</b>').join('')}${wave.map((r,i)=>[i+1,...r.slice(1)].map(t=>'<span class="'+(i+1===w?'current':easy(i+1)?'low':'')+'">'+t+'</span>').join('')).join('')}</div>
 <small>Подходы × повторы. A — жим, B — присед, C — жим с паузой, D — становая. Последняя колонка — лёгкий присед после тяги с запасом минимум 4 повтора.</small>
 <p>1–3 · Основа. 5–7 · Объём. 9–12 · Сила. На неделях 4 и 8 снижаем объём. На 13-й сокращаем также вес и вспомогательные подходы. После неё начинается новый блок.</p>
 <p>После перерыва более 14 дней в силовых план начнётся с первой недели. Даты и веса не меняют уже сохранённые результаты.</p>
 ${!db.draft&&w!==13?btn('deload','Начать разгрузку раньше','secondary'):''}
 ${early===today()?btn('undoEarly','Отменить досрочную разгрузку','secondary'):''}
 ${btn('guide','Как выбирать вес','secondary')}${btn('close','Закрыть','primary')}`);dialog.scrollTop=0
}
function advice(e,plan,d=null){
 const k=[bench,squat,plans[2].ex[0],dead,plans[3].ex[1]].findIndex(x=>x.name===e.name);
 if(k<0||e.unit!=='кг'||e.r.includes('/')||d?.edit||d?.day===''||plan===4)return null;
 const p=d?phaseOf(d):period();
 if(!p)return null;
 const w=p.week,day=d?.day||today(),low=easy(w),rir=k===4?4:2;
 const manual=why=>({title:'Подбери вес по разминке',why});
 const feedback=liveSignal(e,d);
 if(feedback?.hold)return {active:true,title:'Сверь нагрузку',why:feedback.text};
 if(feedback)return {active:true,title:'Подходы начаты',why:feedback.text};
 const history=past(e,d).filter(l=>l.i===plan&&l.day<=day);
 const regular=history.filter(l=>!easy(phaseOf(l)?.week));
 if(d&&checkIn(d).energy===1)return manual('Сегодня мало сил. Не повышай вес. Если не восстановился, отдохни.');
 const prev=regular[0]||history[0];
 const last=history[0];
 const light=(base,f,why)=>{
  const kg=Math.floor(base*f/2.5)*2.5;
  return kg>0?{kg,title:'Снизить нагрузку',why}:manual(why)
 };
 if(p.reset)return manual('После перерыва начни легче и оцени запас.');
 if(!prev){
  if(last)return manual('Пока есть только облегчённые записи. Начни с лёгкого веса.');
  if(statusSignals(day,sorted(),d).low)return manual('Две непростые тренировки подряд. Сверь самочувствие перед стартом.');
  const kg=num(e.weight);
  if(!(kg>0))return manual('Запиши рабочие подходы и запас. Можно указать стартовый вес в настройках.');
  return low?light(kg,w===13?.85:.95,'Лёгкая неделя. Оцени вес после разминки.'):
   {kg,title:'Стартовый ориентир',why:'Из настроек. Снизь вес, если не остаётся '+(k===4?'4':'2–3')+' повтора в запасе.'}
 }
 const base=num(prev.sets[0].w);
 if(!(base>0)||prev.sets.some(s=>num(s.w)!==base)||prev.lift.r.includes('/'))return manual('В записи разные веса или лесенка. Выбери нагрузку по ощущениям.');
 const failed=l=>l.sets.some(s=>num(s.r)<Number(l.lift.r.split('–')[0])||s.z.trim()!==''&&num(s.z)<(floorFor(e,phaseOf(l)?.week)));
 if(days(day,prev.day)>21||p.reset)return manual('После перерыва начни легче и оцени запас.');
 if(low)return light(base,w===13 ? .85 : .95,'От последнего рабочего веса '+fmt(base)+' кг. Оставь '+(k===4?'минимум 4':reserve(w))+' повтора в запасе.');
 if(!regular.length)return manual('Пока есть только облегчённые записи. Начни с лёгкого веса.');
 if(last!==prev&&failed(last))return manual('Облегчённая тренировка далась тяжело. Сегодня выбери вес легче.');
 if(failed(prev)||+e.r>Math.min(...prev.sets.map(s=>num(s.r))))return light(base,.95,'Новая цель требует больше повторов или в прошлый раз было тяжело. Оцени запас после разминки.');
 if(prev.sets.length!==prev.lift.n)return manual('Последняя тренировка записана не полностью. Проверь нагрузку на разминке.');
 const signals=statusSignals(day,sorted(),d);
 const trend=runOfThree(regular,day);
 if(signals.low||trend?.falling){
  return manual(signals.low?'Мало сил или две непростые тренировки подряд. Не повышай вес. Проверь самочувствие перед стартом.':'На двух похожих занятиях подряд снизилось число повторов. Проверь восстановление перед прибавкой.')
 }
 if(prev.sets.some(s=>!s.z.trim()))return {kg:base,title:'Ориентир без прибавки',why:'Не везде указан запас. Сверь вес на разминке и отметь запас по возможности.'};
 if(e.n>prev.lift.n)return {kg:base,title:'Сначала новый объём',why:'По плану теперь '+e.n+' подх. вместо '+prev.lift.n+'. Не повышай одновременно и вес.'};
 const qualified=l=>l&&l.sets.length===l.lift.n&&!l.lift.r.includes('/')&&l.sets.every(s=>num(s.w)===base&&num(s.r)>=Math.max(+e.r,Number(l.lift.r.split('–').at(-1)))&&s.z.trim()!==''&&num(s.z)>=rir);
 const second=regular[1];
 if(k!==4&&qualified(prev)&&qualified(second)&&e.n<=prev.lift.n&&days(day,prev.day)>0&&days(prev.day,second.day)>0&&days(prev.day,second.day)<=21&&base<=1997.5&&base>=25&&last===prev)
  return {kg:base+2.5,title:'Можно прибавить 2,5 кг',why:'Две полные тренировки с '+fmt(base)+' кг и запасом минимум 2 повтора. '+(trend?'Повторы за сопоставимые тренировки — '+trend.totals.join(' → ')+'. ':'')+'Прибавка по самочувствию.'};
 if(k!==4&&(!second||days(prev.day,second.day)>21||!qualified(second)||days(prev.day,second.day)<=0))return {kg:base,title:'Ориентир по истории',why:'Для прибавки нужны два полных занятия на этом весе с нужными повторами и запасом. Пока такого подтверждения нет.'};
 if(k!==4&&last!==prev)return {kg:base,title:'После лёгкой недели',why:'Сначала проверь прошлый рабочий вес на обычной тренировке.'};
 return {kg:base,title:'Ориентир по истории',why:k===4?'Лёгкий присед. Сохрани запас не менее 4 повторов.':'Сохрани вес, если хватает запаса. Отмечай запас в каждом подходе для расчёта прибавки.'}
}

const target=e=>e.r.includes('/')?'10 · 8 · 6 · 4 · 2':e.unit==='км'&&e.distance?e.r+' км':e.unit==='мин'||e.unit==='км'?e.r+' мин':e.n+' × '+e.r+(e.name===oneArm?' на руку':'');
const marked=l=>l.items.flatMap(e=>e.sets.filter(s=>s.ok));
const past=(e,d)=>sorted().filter(l=>l.id!==d?.id&&(!d||l.day<=d.day)).flatMap(l=>l.items.filter(z=>canonical(z.name)===canonical(e.name)&&z.unit===e.unit&&z.sets.some(s=>s.ok)).map(z=>({...l,lift:z,sets:z.sets.filter(s=>s.ok)})));
const fmt=x=>String(x).replace('.',',');
const result=(s,e)=>e.unit==='мин'?s.r+' мин':e.unit==='км'?fmt(s.w)+' км за '+s.r+' мин':(e.unit==='+ кг'?'+':'')+fmt(s.w)+' × '+s.r+(e.name===oneArm?' на руку':'')+(s.z!==''?' (запас '+s.z+')':'');
let tab=0, pick=db.draft?.i??next(), chosen=bench.name, minReps=1, timeout;
$('#options').innerHTML=ic('options');
function toast(t){clearTimeout(timeout);$('#toast').textContent=t;$('#toast').hidden=false;timeout=setTimeout(()=>$('#toast').hidden=true,3200)}
function modal(t,body){dialog.innerHTML=`<div class="row"><h2>${t}</h2><button class="circle" aria-label="Закрыть" data-a="close">${ic('close')}</button></div><div class="stack">${body}</div>`;if(!dialog.open)dialog.showModal()}
function top(t,b=''){return `<div class="row top"><div><div class="date">${date(undefined,true)}</div><h1>${t}</h1></div>${b}</div>`}
const ui=window.FlashUI;
let priorView='',graphData=null,restSpan=0;
function render(up=false){
const view=tab===0?(db.draft?'draft':'home'):String(tab);
endTransition();
const changed=view!==priorView;
if(ui){
  for(const node of main.querySelectorAll('[data-react]'))ui.release(node);
  ui.nav($('nav'),tab,[icons.gym,icons.stats,icons.history,icons.coach]);
}else $('nav').innerHTML=['Тренировка','Прогресс','История','Тренер'].map((t,i)=>btn('tab',ic(['gym','stats','history','coach'][i])+t,tab===i?'on':'',i)).join('');
main.innerHTML=tab===0?(db.draft?active():home()):tab===1?progress():tab===3?coachPage():historyPage();
if(view==='home')mountDeck();
if(ui&&$('.summary')){
 const slot=document.createElement('div');slot.dataset.react='';$('.summary').replaceWith(slot);
 ui.activity(slot,db.logs.filter(l=>l.i<4).map(l=>({i:l.i,age:days(shownDay,l.day),count:marked(l).length})))
}
if(ui&&$('#graph')&&graphData)ui.graph($('#graph'),graphData.series,graphData.unit,fmt,date);
if(changed&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches&&main.animate){
 const appear=(el,x,y,delay=0)=>el?.animate([{opacity:.25,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.18,.72,.24,1)',delay,fill:'backwards'});
 if(view!=="home")appear(main,0,9);
 if(view==='home'){
 main.querySelectorAll('.planRow').forEach((el,j)=>appear(el,0,0,j*32));
 }
}
priorView=view;
if(tab===0&&db.other.length){
  const button=document.createElement('button');button.className='secondary drafts';button.dataset.a='drafts';
  button.textContent='Другие черновики · '+db.other.length;main.prepend(button)
}
if(up)window.scrollTo(0,0);
if(view==='draft')followExercise();
tick();
}
function suggestion(a,i=null){
  if(!a||a.active&&i!==null)return '';
  return `<div class="suggestion"><div class="row"><strong>${a.title}</strong>${a.kg?`<b>${fmt(a.kg)} кг</b>`:''}</div>
  <p>${a.why}</p>${a.kg&&i!==null?btn('usekg','Подставить '+fmt(a.kg)+' кг','secondary',i)+btn('ignoreKg','Выберу вес сам','text',i):''}</div>`
}
function noteFor(e,a){
  if(!a||![bench.name,squat.name,dead.name].includes(e.name))return e.tip;
  if(e.name===bench.name)return 'Жми со страховкой. Сохраняй одинаковую амплитуду.';
  if(e.name===squat.name)return 'Разомнись в раме со страховочными упорами. Сохраняй одинаковую глубину.';
  return 'Тяга идёт первой. Начинай каждое повторение с устойчивого положения.';
}
function compactGoal(e,j){
  const a=mainIndex(pick,j)>=0?advice(e,pick):null;
  if(!a&&e.weight&&!past(e).length)return target(e)+' · '+fmt(e.weight)+' кг';
return target(e)+(a?.kg?' · '+fmt(a.kg)+' кг':'');
}

const cover=(i,extra='')=>`<img class="coverArt shotArt${i} ${extra}" src="./${i}.jpg" alt="" aria-hidden="true">`;
const pairImage=e=>{
 const m=forms.get(canonical(e.name));
 return m?`<img class="formThumb" src="./m${m.pair}1.jpg" alt="" loading="lazy">`:''
};
function mountDeck(){
 const slot=main.querySelector('.feature[data-react]');
 if(!slot||!ui?.deck)return;
 const phase=period(), w=phase.week, items=exs(pick);
 ui.deck(slot,{index:pick,gymIndex:next(),labels:plans.slice(0,4).map(p=>p.short),
   title:['Жим и спина','Присед и плечи','Жим и спина','Тяга и ноги','Лёгкий день'][pick],
   sub:pick===4?'Вне зала':plans[pick].sub,week:w,phase:wave[w-1][0],reset:phase.reset,
   reserve:reserve(w),count:items.length,sets:items.reduce((sum,e)=>sum+e.n,0),paths:icons,choose:chooseDay})
}
function home(){
 shownDay=today();
 const p=plans[pick],list=exs(pick),off=pick===4,prev=lastGym(),nextD=prev?new Date(prev.day+'T12:00:00'):null;
 if(nextD)nextD.setDate(nextD.getDate()+2);
 const total=list.reduce((s,e)=>s+e.n,0),rest=off?prev?.i:pick;
 const sessions=sorted().filter(l=>l.i<4&&l.day<=today()&&days(today(),l.day)<30);
 const phase=period(),w=phase.week;
 const heroTitles=['Жим<br>и спина','Присед<br>и плечи','Жим<br>и спина','Тяга<br>и ноги','Лёгкий<br>день'];
 const schedule=nextD?nextD.toLocaleDateString('ru-RU',{day:'numeric',month:'long'}):'через день';
 return `<div class="editionHome">
 <div class="welcome row"><h1 class="hello">Привет, мой господин!</h1><span>${new Date().toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'})}</span></div>
 <div class="cols">${ui?.deck?'<div class="feature" data-react></div>':`<div class="feature">
 <section class="hero shot${pick}" aria-live="polite">
 <img src="./${pick}.jpg" alt="" fetchpriority="high">
 <div class="posterTop">
 ${off?'<span class="overline">Восстановление</span>':btn('weeks',`<span class="weekDial" style="--pct:${100*w/13}%"><b>${ic('calendar')}</b></span><span>Неделя ${w} из 13<small>${phase.reset?'После перерыва · ':''}${wave[w-1][0]}</small></span>${ic('next')}`,'posterWeek')}
 ${btn('pick',ic(off?'home':'run')+(off?'В зал':'Вне зала'),'switchDay',off?next():4)}
 </div>
 <div class="caption">
 <div class="posterDay">${off?'Активность':`День ${letter(pick)} <i></i> ${p.sub}`}</div>
 <h2>${heroTitles[pick]}</h2>
 <p>${off?ic('run')+' По самочувствию':ic('gym')+list.length+(list.length===4?' упражнения':' упражнений')+'<i></i>'+ic('layers')+total+' подходов'}</p>
 </div>
 ${btn('start','<span aria-hidden="true"></span>'+(off?'Записать активность':'Начать тренировку'),'primary')}</section>
 <div class="cycle" role="group" aria-label="Выбор тренировки">${plans.slice(0,4).map((q,i)=>`<button data-a="pick" data-v="${i}" aria-label="${letter(i)} · ${q.title}" aria-pressed="${pick===i}" class="${pick===i?'on':''}">${cover(i)}<b>${letter(i)}</b><small>${q.short}</small><span class="chosenDay">${ic('check')}</span></button>`).join('')}</div>
 ${off?'':`<button data-a="weeks" class="phaseStrip"><span>Запас ${reserve(w)} повт.</span><span class="ticks" aria-hidden="true">${wave.map((_,i)=>'<i class="'+(i+1<=w?'now':'')+'"></i>').join('')}</span><strong>Весь план ${ic('next')}</strong></button>`}
 </div>`}
 <section class="roster"><div class="row heading"><h2>${off?'Активности':'Упражнения'}</h2>${btn('guide','Цикл A–D'+ic('next'),'text')}</div>
 ${list.map((e,j)=>btn('info',`<span class="thumb">${pairImage(e)}</span><span class="rowDesc"><strong>${e.name}</strong><small>${esc(compactGoal(e,j))}</small></span>${ic('next')}`,'planRow',j)).join('')}
 ${pick===1&&!easy(w)?btn('ladder',ladderOn()?'Вернуть присед по неделям':'Вместо плана · лесенка 10–8–6–4–2','secondary ladder'):''}
 ${rest!=null?`<div class="recovery">${ic('run')}<div><small>День 0${rest*2+2} · Восстановление</small>${restDays[rest]}</div></div>`:''}
 <div class="nextup">По плану · ${letter(next())} · ${schedule}</div></section></div>
 <section class="summary row"><h2>За 30 дней</h2><div><b>${sessions.length}</b> Силовых</div><div><b>${sessions.reduce((s,l)=>s+marked(l).length,0)}</b> Подходов</div>${btn('report','Отчёт'+ic('arrow'),'text')}</section></div>`
}
const keyLifts=[bench,squat,dead,pull];
function liftDeck(){
 return '<div class="liftDeck" role="group" aria-label="Быстрый выбор движения">'+keyLifts.map((e,i)=>{
  const last=past(e)[0],best=last?.sets.slice().sort((a,b)=>num(b.w)-num(a.w)||num(b.r)-num(a.r))[0];
  return `<button data-a="lift" data-v="${i}" aria-pressed="${chosen===e.name}">${cover([0,1,3,2][i])}<span>${['Жим','Присед','Тяга','Турник'][i]}</span><b>${best?(i===3?'+':'')+fmt(num(best.w))+'<small> кг</small>':'—'}</b></button>`
 }).join('')+'</div><small class="liftCaption">Последний раз · самый тяжёлый подход без фильтра повторов</small>'
}
let filterDay=-1;
function historyPage(){
 const logs=sorted(),filtered=logs.filter(l=>filterDay<0||l.i===filterDay);
 const tabs=['Все','A','B','C','D','Вне зала'].map((name,i)=>`<button data-a="filterDay" data-v="${i-1}" aria-pressed="${filterDay===i-1}">${name}</button>`).join('');
 return `<div class="narrow archive">${top('История',btn('export','Скачать копию','alt'))}
 ${logs.length?`<div class="dayTabs" role="group" aria-label="Фильтр истории">${tabs}</div>`:''}
 <div class="stack">${filtered.map((l,i)=>`<article class="box archiveCard">
 <div class="archiveHead">${cover(l.i)}<div><small>${date(l.day)} ${phaseOf(l)?' · Неделя '+l.phase.week:''}</small><h2>${letter(l.i)} ${titleFor(l)}</h2></div>${btn('edit','Изменить','text',l.id)}</div>
 <details ${i===0?'open':''}><summary>Упражнения · ${l.items.length} <span>Подходы · ${marked(l).length}</span></summary>
 ${recoveryText(l)?'<small>'+recoveryText(l)+'</small>':''}${l.body?`<p>Вес тела · ${esc(l.body)} кг</p>`:''}
 ${l.items.map(e=>`<div class="entry"><strong>${esc(e.name)}</strong><p>${e.sets.map(s=>esc(result(s,e))).join(' · ')}</p></div>`).join('')}
 ${l.note?`<p class="note">${esc(l.note)}</p>`:''}
 <div class="row"><small>${phaseOf(l)?phaseTitle(l.phase.week):''}</small>${btn('del','Удалить','text',l.id)}</div></details></article>`).join('')||(logs.length?'<div class="box stack"><p>Для этого дня пока нет записей.</p>'+btn('filterDay','Все тренировки','secondary',-1)+'</div>':'<section class="firstLog">'+cover(3)+'<div>'+ic('history')+'<h2>Пока нет записей</h2><p>Здесь появятся твои тренировки, веса, повторы и заметки.</p>'+btn('tab',db.draft?'Продолжить тренировку':'К тренировке','primary',0)+'</div></section>')}</div></div>`
}
function sectionHead(i,label,title){
 return `<div class="sectionHead">${cover(i)}<span>${label}</span><h2>${title}</h2></div>`
}

let endTransition=()=>{};
function chooseDay(index,swipeDirection=0){
 if(main.querySelector('.feature[data-react]')){
  if(index===pick&&shownDay===today())return;
  pick=index;
  if(shownDay!==today()){render();return}
  const frame=document.createElement('template');
  frame.innerHTML=home();
  main.querySelector('.roster').replaceWith(frame.content.querySelector('.roster'));
  mountDeck();
  return
 }
 const hero=main.querySelector('.editionHome .hero');
 const previous=pick;
 if(!hero||previous===4||index===4||shownDay!==today()){
  pick=index;render();return
 }
 if(index===previous)return;
 const direction=swipeDirection||Math.sign(index-previous);
 endTransition();
 const frame=document.createElement('template');
 pick=index;
 frame.innerHTML=home();
 const part=q=>frame.content.querySelector(q);
 const nextHero=part('.hero'),photo=hero.querySelector('img'),incoming=part('.hero img');
 const caption=hero.querySelector('.caption'),fresh=part('.caption');
 const roster=part('.roster'),cycle=main.querySelector('.cycle');
 const motion=!!hero.animate&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(motion){
  const style=getComputedStyle(photo);
  for(const key of ['transform','filter','objectPosition','left','width','top','height'])photo.style[key]=style[key];
  photo.classList.add('previousShot')
 }
 hero.className=nextHero.className+' switching';
 hero.prepend(incoming);
 const outgoing=[];
 for(const selector of ['.posterDay','h2','p']){
  const old=caption.querySelector(selector),next=fresh.querySelector(selector);
  if(old.innerHTML===next.innerHTML)continue;
  if(motion){
   const ghost=old.cloneNode(true);
   ghost.setAttribute('aria-hidden','true');
   ghost.classList.add('oldType');
   ghost.style.top=old.offsetTop+'px';
   outgoing.push([ghost,next])
  }
  old.replaceWith(next)
 }
 for(const button of cycle.querySelectorAll('button')){
  const on=+button.dataset.v===index;
  button.classList.toggle('on',on);
  button.setAttribute('aria-pressed',String(on))
 }
 main.querySelector('.roster').replaceWith(roster);
 if(!motion){photo.remove();return}
 const animations=[];
 const move=(el,frames,duration,delay=0)=>{
  const anim=el.animate(frames,{duration,delay,fill:'both',easing:'cubic-bezier(.22,.74,.18,1)'});
  animations.push(anim);return anim
 };
 const clean=()=>{
  for(const animation of animations)animation.cancel();
  for(const [ghost] of outgoing)ghost.remove();
  photo.remove();
  endTransition=()=>{}
 };
 endTransition=clean;
 const right=direction>0;
 const closed=right?'polygon(100% 0,115% 0,115% 100%,115% 100%)':'polygon(-15% 0,0% 0,-15% 100%,-15% 100%)';
 const open=right?'polygon(-15% 0,115% 0,115% 100%,0% 100%)':'polygon(-15% 0,115% 0,100% 100%,-15% 100%)';
 for(const [ghost,next] of outgoing){
  caption.append(ghost);
  const title=next.tagName==='H2';
  const oldMask=right?'polygon(-15% 0,100% 0,115% 100%,-15% 100%)':'polygon(0% 0,115% 0,115% 100%,-15% 100%)';
  const hideMask=right?'polygon(-15% 0,-15% 0,0% 100%,-15% 100%)':'polygon(115% 0,115% 0,115% 100%,100% 100%)';
  move(ghost,title?[{clipPath:oldMask},{clipPath:hideMask}]:[{opacity:1},{opacity:0}],title?285:90,title?22:0);
  move(next,title?[{clipPath:closed},{clipPath:open}]:[{opacity:0},{opacity:1}],title?285:170,title?22:70)
 }
 for(const el of roster.querySelectorAll('.planRow')){
  move(el,[{opacity:.55},{opacity:1}],220)
 }
 const show=move(incoming,[{clipPath:closed,opacity:.35},{clipPath:open,opacity:1}],390);
 const finish=()=>{if(endTransition===clean)clean()};
 show.onfinish=finish;
 show.oncancel=finish
}

let swipe;
main.addEventListener('touchstart',ev=>{
 swipe=ev.touches.length===1&&ev.target.closest('.hero')&&!ev.target.closest('button')?ev.touches[0]:null
},{passive:true});
main.addEventListener('touchend',ev=>{
 if(!swipe||!ev.changedTouches.length)return;
 const t=ev.changedTouches[0],x=t.clientX-swipe.clientX,y=t.clientY-swipe.clientY;
 swipe=null;
 if(pick<4&&Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.8){chooseDay((pick+(x<0?1:3))%4,x<0?1:-1)}
},{passive:true});

function guide(){modal('План на 8 дней',`<p>Иди по кругу A, B, C, D через день. При пропуске продолжай с очередной буквы. Беги в разговорном темпе. Активности между силовыми можно записать через «Вне зала».</p>${scheduleView()}
<h3>Ориентиры на старте</h3><p>Проверь начальные веса в настройках. Подсказки можно менять.
</p>
<h3>Как выбрать вес</h3><p>Разомнись, постепенно подводя вес к рабочему. В плане только рабочие подходы. Пробные веса можно снизить. Оставляй 2–3 чистых повтора в запасе. Отдыхай 3–5 минут в основных упражнениях и около 2 минут в остальных.</p>
<h3>Рабочий вес</h3><p>Пять основных движений считаются отдельно. Записывай вес, повторы и запас каждого подхода. Прибавка 2,5 кг возможна после двух полных занятий на одном весе с запасом от 2. Для лёгкого приседа прибавки нет. При нехватке повторов или запаса ориентир снижается. «Подставить» заполняет только пустые поля.</p>
<h3>Разгрузка</h3><p>На 4-й и 8-й неделях ориентир на 5% ниже, на 13-й — на 15%, с округлением вниз до 2,5 кг. Для вспомогательных упражнений уменьши нагрузку по ощущениям. При боли остановись.</p>
<h3>Присед</h3><p>Лесенка заменяет недельную схему приседа до отключения, кроме облегчённых недель. Не проверяй 120 кг на максимум. Снимай первый рабочий подход сбоку, отмечай глубину, сон и усталость в заметках. При резком необъяснимом падении силы прерви тренировку и обратись к врачу.</p>
<h3>Спина</h3><p>В обычные недели в A и C суммарно 12 прямых подходов тяг и подтягиваний за цикл. Сравнивай результаты при одинаковой амплитуде.</p>
${btn('close','Понятно','primary')}`)}
// Technique cues are presentation data. They are never part of a training record.
const forms=new Map();
function movement(day,index,...details){
 registerForm(plans[day].ex[index].name,...details)
}
function registerForm(name,pair,first,second,setup,motion,caution){
 forms.set(name,{pair,first,second,setup,motion,caution})
}
movement(0,0,0,'Старт','У груди',
 'Поставь стопы на пол, сведи лопатки. Обхвати гриф большим пальцем и удерживай его над плечами.',
 'Опусти гриф к нижней части груди. Держи кисти над локтями. Выжми гриф вверх и чуть назад, к исходной точке.',
 'Используй страховочные упоры или помощь страхующего. Не отбивай гриф от груди.');
movement(0,1,1,'Вис','Подтягивание',
 'Закрепи вес на поясе. Возьмись за перекладину прямым хватом чуть шире плеч, погаси раскачку.',
 'Потяни локти вниз к бокам. Подтянись, сохраняя шею в нейтральном положении. Плавно опустись.',
 'Не подбрасывай груз ногами. Если теряешь контроль, снизь отягощение.');
movement(0,2,2,'Опора','Тяга',
 'Упрись ладонью и коленом в скамью. Вторая стопа на полу, гантель под плечом, спина ровная.',
 'Веди локоть к тазу, затем плавно опусти гантель. Выполни повторы и поменяй сторону.',
 'Держи таз и грудную клетку ровно, не разворачивайся вслед за локтем.');
movement(0,3,3,'У плеч','Жим',
 'Установи небольшой наклон скамьи. Упрись стопами в пол, прижми лопатки к спинке. Кисти над локтями.',
 'Жми гантели вверх над верхней частью груди. Опускай их плавно до комфортной глубины.',
 'Не сталкивай гантели и не отрывай таз от скамьи.');
movement(0,4,4,'Старт','Сгибание',
 'Возьмись за удобные изгибы грифа ладонями вверх. Стой устойчиво, локти держи у корпуса.',
 'Согни руки, подними гриф к плечам и плавно опусти. Держи запястья ровно.',
 'Если для подъёма приходится отклоняться назад, уменьши вес.');
movement(1,0,5,'Стойка','Внизу',
 'Отрегулируй страховочные упоры. Положи гриф на мышцы верха спины, плотно упрись всей стопой. Напряги корпус.',
 'Сгибай колени и тазобедренные суставы вместе. Колени идут по направлению носков. Поднимись, сохраняя равновесие над серединой стопы.',
 'Приседай до глубины, на которой сохраняешь контроль. Не проверяй максимум без страховки.');
movement(1,1,6,'У плеч','Жим',
 'Прижми спину к почти вертикальной спинке скамьи. Гантели на уровне плеч, локти немного впереди корпуса.',
 'Выжми гантели вверх над плечами. Медленно вернись к старту, удерживая предплечья вертикально.',
 'Сохраняй опору стопами. Не усиливай прогиб в пояснице, чтобы дожать вес.');
movement(1,2,7,'Настройка','Сгибание',
 'Совмести колени с осью тренажёра. Зафиксируй бёдра, помести нижний валик сзади чуть выше пяток.',
 'Потяни пятки вниз и под сиденье. На мгновение задержись и плавно разогни ноги.',
 'Держи таз на сиденье и не бросай груз при возвращении.');
movement(1,3,8,'Старт','Подъём',
 'Возьми гантели, слегка согни локти. Держи руки чуть впереди линии корпуса.',
 'Разведи руки в стороны примерно до уровня плеч. Плавно опусти, сохраняя угол в локтях.',
 'Не раскачивай корпус и не поднимай плечи к ушам.');
movement(2,0,26,'Старт','Пауза 1 с',
 'Настрой страховку. Сведи лопатки, упрись стопами в пол. Сними штангу и удерживай над плечами.',
 'Мягко коснись грифом груди. Остановись на одну секунду, сохраняя напряжение, затем выжми гриф вверх.',
 'Не расслабляйся в паузе и не вдавливай гриф в грудь.');
movement(2,1,10,'Старт','К груди',
 'Закрепи бёдра под валиком. Возьми рукоять чуть шире плеч. Слегка отклонись назад и удерживай это положение.',
 'Веди локти вниз, направляя рукоять к верхней части груди. Плавно выпрями руки.',
 'Не тяни рукоять за голову и не превращай движение в раскачку.');
movement(2,2,11,'Старт','К поясу',
 'Упрись стопами в платформу, оставь колени чуть согнутыми. Выпрями спину, вытягивая руки вперёд.',
 'Тяни рукоять к поясу, отводя локти назад. Мягко сведи лопатки. Верни руки вперёд под контролем.',
 'Не отклоняйся назад рывком и не округляй поясницу.');
movement(2,3,12,'Упор','Внизу',
 'На фото показан вариант без груза. Если используешь пояс, надёжно закрепи вес. Выйди в устойчивый упор на брусьях.',
 'Медленно согни руки, направляя локти назад. Опустись до комфортной глубины и оттолкнись обратно вверх.',
 'Не проваливайся в плечах. Если появляется боль, остановись.');
movement(2,4,13,'Старт','Сгибание',
 'Встань ровно. Держи гантели по бокам ладонями друг к другу. Локти рядом с корпусом.',
 'Согни руки, направляя большие пальцы к плечам. Плавно опусти гантели тем же путём.',
 'Не разворачивай кисти и не помогай себе раскачкой.');
movement(3,0,14,'У грифа','Вверху',
 'Встань серединой стоп под гриф. Отведи таз назад, согни колени и возьмись за гриф снаружи голеней. Напряги корпус и выбери слабину грифа.',
 'Дави стопами в пол, держи гриф близко к ногам. Выпрямись, затем отведи таз назад и согни колени, когда гриф пройдёт их.',
 'Не срывай вес рывком и не отклоняйся назад вверху. Перед каждым повтором заново проверь стойку.');
movement(3,1,5,'Стойка','Внизу',
 'Выбери лёгкий вес после тяги. Установи упоры в раме, положи гриф на верх спины и напряги корпус.',
 'Присядь на привычную глубину и встань с опорой на всю стопу. Сохраняй одинаковый темп.',
 'Оставь 4 повтора в запасе. Если после становой техника ухудшается, пропусти присед.');
movement(3,2,15,'Настройка','Разгибание',
 'Отрегулируй спинку, чтобы колено совпадало с осью тренажёра. Валик должен лежать на передней части голени чуть выше стопы.',
 'Плавно разогни ноги до комфортного выпрямления, задержись на мгновение и медленно опусти валик.',
 'Не подбрасывай вес и не отрывай таз. Рабочий вес подбери заново, отдельно от жима ногами.');
movement(3,3,27,'Старт','Тяга',
 'Закрепи канат на уровне глаз. Встань лицом к блоку, возьми оба конца и отступи, чтобы натянуть трос.',
 'Тяни канат к лицу, разводя локти в стороны. В конце движения кисти у висков. Плавно выпрями руки.',
 'Держи корпус неподвижно, не запрокидывай голову и не поднимай плечи к ушам.');
// Техника для сохранённых тренировок до замены упражнения.
const oldRearFly='Разведения на заднюю дельту';
registerForm(oldRearFly,16,'Опора','Разведение',
 'Ляг грудью на наклонную скамью. Стопы на полу, гантели под плечами, локти слегка согнуты.',
 'Разведи руки в стороны до линии корпуса и плавно опусти. Сохраняй небольшой сгиб в локтях.',
 'Не отрывай грудь от опоры и не подтягивай плечи к ушам.');
movement(3,4,17,'Старт','Разгибание',
 'Закрепи канат на верхнем блоке. Возьми его за концы, чуть наклонись и держи локти у боков.',
 'Разогни руки вниз, слегка разводя концы каната. Верни предплечья вверх под контролем.',
 'Следи, чтобы плечи оставались на месте. Не наваливайся на канат всем телом.');
movement(4,0,24,'Корпус','Шаг',
 'Начни с ходьбы и перейди на лёгкий бег. Смотри вперёд, расслабь плечи и кисти.',
 'Беги коротким естественным шагом. Руки двигаются вперёд и назад в ритме ног.',
 'Сохраняй темп, при котором можешь говорить фразами. Если ноги устали, перейди на шаг.');
movement(4,1,19,'Лёжа','Скручивание',
 'Ляг на спину, согни колени и поставь стопы на пол. Пальцы легко касаются головы или руки на груди.',
 'На выдохе потяни рёбра к тазу, слегка отрывая лопатки. На вдохе плавно опустись.',
 'Не тяни голову руками. Для этого движения достаточно небольшой амплитуды.');
movement(4,2,20,'Старт','Плечо',
 'Пример для плеч. Встань ровно и расслабь плечи. Выведи одну руку перед грудью.',
 'Второй рукой мягко приблизь плечо к груди, поддерживая руку выше локтя. Спокойно дыши, затем поменяй сторону.',
 'Достаточно лёгкого натяжения на 15–30 секунд с каждой стороны. Время в плане относится ко всей растяжке.');
movement(4,3,21,'Осанка','Шаг',
 'Иди в удобном темпе, смотри вперёд. Расслабь плечи, руки свободно движутся вдоль корпуса.',
 'Шагай естественно, перекатывая стопу. На фото показана дорожка, на улице принцип тот же.',
 'Не тяни ногу далеко вперёд. На дорожке снизь скорость, если приходится держаться за поручни.');

function techniqueFor(e){
 const m=forms.get(canonical(e.name));
 if(!m)return '';
 const frames=[m.first,m.second];
 return `<section class="lesson" aria-label="Техника выполнения">
 <div class="row"><strong>Техника</strong><span class="tag">${esc(target(e))}</span></div>
 <button type="button" class="photoStage" data-a="flip" aria-label="Показать другой кадр">
 ${frames.map((t,i)=>`<img src="./m${m.pair}${i}.jpg" alt="${esc(e.name)} · ${t}" ${i?'hidden':''}>`).join('')}
 <span class="count">1 / 2</span>${ic('next')}</button>
 <div class="phase" role="group" aria-label="Кадр упражнения">${frames.map((t,i)=>`<button data-a="phase" data-v="${i}" aria-pressed="${i===0}"><b>0${i+1}</b> ${t}</button>`).join('')}</div>
 <ol class="steps"><li>${m.setup}</li><li>${m.motion}</li></ol>
 <p class="attention">${m.caution}</p></section>`
}
function showFrame(i){
 const el=dialog.querySelector('.lesson');
 if(!el)return;
 el.querySelectorAll('img').forEach((img,j)=>img.hidden=i!==j);
 el.querySelectorAll('.phase button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 el.querySelector('.count').textContent=(i+1)+' / 2'
}
function info(j,inProgress=false){
 const e=inProgress?db.draft?.items[j]:exs(pick)[j];
 if(!e)return;
 const prev=past(e,inProgress?db.draft:null)[0],a=!inProgress&&mainIndex(pick,j)>=0?advice(e,pick):null;
 const tip=noteFor(e,a);
 modal(esc(e.name),`${techniqueFor(e)||'<h3>'+esc(target(e))+'</h3>'}
 ${suggestion(a)}${tip?'<p class="exerciseNote">'+esc(tip)+'</p>':''}
 ${prev?'<h3>Последний раз · '+date(prev.day)+'</h3>'+prev.sets.map(s=>esc(result(s,e))).join('<br>'):''}
 ${btn('close',inProgress?'К подходам':'К тренировке','secondary')}`);
 dialog.scrollTop=0
}

const empty=()=>({w:'',r:'',z:'',ok:false});
const item=e=>({...e,sets:Array.from({length:e.n},empty)});
function start(){
 recoveryOpen=false;
 if(shownDay!==today()){render();return toast('План обновлён на сегодня. Проверь нагрузку.')}
 const phase=pick<4?period():null;
 db.draft={phase,cycle:2,i:pick,id:Date.now(),day:today(),note:'',body:'',items:exs(pick).map(item)};if(phase)early="";save();render(true)}
function unitLabel(e){return e.unit==='км'||e.unit==='мин'?'Мин':'Повт.'}
function field(i,j,k,value,ph,label){
return `<input inputmode="${k==='w'?'decimal':'numeric'}" autocomplete="off" maxlength="7" aria-label="${label}, подход ${j+1}" data-field="${i},${j},${k}" placeholder="${esc(ph)}" value="${esc(value)}">`}
let jumpFrame=0;
function followExercise(){
 if(jumpFrame||tab!==0||!db.draft||!window.requestAnimationFrame)return;
 jumpFrame=requestAnimationFrame(()=>{
  jumpFrame=0;
  const meter=main.querySelector('.setMeter');
  if(!meter)return;
  const limit=Math.max(0,meter.getBoundingClientRect().bottom)+38;
  let index=0;
  for(const [i,card] of main.querySelectorAll('.ex').entries()){
   if(card.getBoundingClientRect().top>limit)break;
   index=i
  }
  const row=meter.querySelector('.jumpRow'),active=row.children[index];
  if(!active||active.hasAttribute('aria-current'))return;
  row.querySelector('[aria-current]')?.removeAttribute('aria-current');
  active.setAttribute('aria-current','step');
  const box=active.getBoundingClientRect(),area=row.getBoundingClientRect();
  if(box.left<area.left||box.right>area.right)row.scrollLeft+=box.left-area.left+(box.width-area.width)/2
 })
}
window.addEventListener('scroll',followExercise,{passive:true});
window.addEventListener('resize',followExercise);
function exerciseLinks(d){
 return d.items.map((e,i)=>{
  const count=e.sets.filter(s=>s.ok).length;
  return `<button data-a="jump" data-v="${i}" aria-label="${esc(e.name)}, ${count} из ${e.sets.length}" class="${count===e.sets.length?'complete':''}"><span>${String(i+1).padStart(2,'0')}</span><i style="--part:${100*count/e.sets.length}%"></i></button>`
 }).join('')
}
function active(){
const d=db.draft;
const expanded=main.querySelector('.session .sessionMeta')?.open??!!d.edit;
return `<div class="narrow session">
<div class="sessionHead row"><div><div class="date">${d.edit?'Правка записи':d.i<4?'Тренировка '+letter(d.i):'Вне зала'}</div><h1>${titleFor(d)}</h1></div>${btn('cancel',d.edit?'Отмена':'Сбросить','text')}</div>
<div class="stack">
<details class="sessionMeta" ${expanded?'open':''}>
<summary>${ic('calendar')}<span>${d.day?date(d.day):'Дата'}<small>Дата, вес${d.i<4?' и восстановление':''}</small></span></summary>
<div class="stack">
${phaseOf(d)?weekBar(d.phase):''}
<div class="row split"><label>Дата<input id="day" type="date" max="${today()}" value="${esc(d.day)}"></label><label>Вес тела, кг<input id="body" inputmode="decimal" maxlength="6" placeholder="По желанию" value="${esc(d.body)}"></label></div>
${d.i<4?recoveryFields(d):''}
<p class="tight">${d.i===4?'Выбери любые активности. Для бега укажи километры и минуты.':'Серые цифры — подсказки. Впиши вес и повторы, затем нажми ✓. «Запас» — сколько повторов ещё мог бы сделать. Можно пропустить.'}</p>
</div></details>
<div class="setMeter">
<div class="row"><strong id="counter" aria-live="polite">${counter()}</strong>${btn('rest',ic('timer')+restName(),'text')}</div>
<div class="track"><i style="width:${donePct(d)}%"></i></div>
<div class="jumpRow" role="group" aria-label="Перейти к упражнению">${exerciseLinks(d)}</div>
</div>
${d.items.map((e,i)=>{
const hidden=d.ignored?.[i]===true;
const a=!hidden&&mainIndex(d.i,i)>=0?advice(e,d.i,d):null;
const time=e.unit==='мин', cardio=time||e.unit==='км', prev=past(e,d)[0];
return `<section class="box ex" id="exercise-${i}"><div class="exTitle"><span>${String(i+1).padStart(2,"0")}</span><div class="row"><h3>${forms.has(canonical(e.name))?btn('demo','<span>'+esc(e.name)+'<small>'+ic('frame')+'Техника</small></span>','demo',i):esc(e.name)}</h3><span class="tag" style="flex:none;max-width:48%">${esc(target(e))}</span></div></div>
<div class="muted">${esc(noteFor(e,a))}</div>
<div id="hint${i}">${hidden?btn('restoreKg','Вернуть подсказку веса','text',i):suggestion(a,i)}</div>
${prev?`<div class="tight">Было · ${prev.sets.map(s=>esc(result(s,e))).join(' · ')}</div>`:''}
<div class="set"><span>№</span><span>${time?'':esc(e.unit)}</span><span>${unitLabel(e)}</span><span>${cardio?'':'Запас'}</span><span>Готово</span></div>
${e.sets.map((s,j)=>`<div class="set ${s.ok?'done':''}"><span>${j+1}</span>
${time?'<span></span>':field(i,j,'w',s.w,(hidden?'–':a?(j<e.n&&a.kg?fmt(a.kg):'–'):prev?.sets[j]?.w||e.weight||'–'),e.unit)}
${field(i,j,'r',s.r,e.distance?'мин':e.r.split('/')[j]||e.r.split('–')[0],'Число повторов или минут')}
${cardio?'<span></span>':field(i,j,'z',s.z,'–','Запас')}
<button class="check" aria-label="Готово, подход ${j+1}" aria-pressed="${s.ok}" data-a="mark" data-v="${i},${j}">${ic('check')}</button></div>`).join('')}
<div id="cue${i}" aria-live="polite">${liveNote(e,d)}</div>
<div class="row">${btn('more','+ Подход','text',i)}${e.sets.length>1&&!time?btn('repeat','Повторить вес','text',i):''}</div></section>`
}).join('')}
${btn('extra',ic('plus')+'Добавить упражнение','secondary')}
<label>Заметки<textarea id="note" placeholder="Сон, самочувствие, техника…">${esc(d.note)}</textarea></label>
${btn('finish',d.edit?'Сохранить изменения':'Завершить тренировку','primary')}</div></div>`
}
const totalSets=d=>d.items.reduce((a,e)=>a+e.sets.length,0);
const donePct=d=>100*marked(d).length/Math.max(1,totalSets(d));
const counter=()=> 'Подходы · '+marked(db.draft).length+' из '+totalSets(db.draft);
const num=v=>Number(String(v).trim().replace(',','.'));
const valid=(s,e)=>(e.unit==='мин'||(String(s.w).trim()!==''&&num(s.w)>=0&&num(s.w)<=2000))&&Number.isInteger(num(s.r))&&num(s.r)>0&&num(s.r)<10000&&(s.z===''||Number.isInteger(num(s.z))&&num(s.z)>=0&&num(s.z)<=99);
function mark(b,i,j){
const d=db.draft,e=d.items[i],s=e.sets[j];
if(!s.ok&&!valid(s,e))return toast('Введи '+(e.unit==='мин'?'минуты':e.unit==='км'?'км и минуты':'кг и повторы. Без веса укажи 0 кг')+'.');
s.ok=!s.ok;
if(s.ok&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
 b.animate?.([{transform:'scale(.83)'},{transform:'scale(1.09)'},{transform:'none'}],{duration:275,easing:'ease-out'});
 $('#counter').animate?.([{opacity:.4},{opacity:1}],220)
}
refreshHint(i);b.parentNode.classList.toggle('done',s.ok);b.setAttribute('aria-pressed',s.ok);
if(!d.edit&&d.i<4){restSpan=db.rest;db.until=s.ok&&db.rest?Date.now()+1000*db.rest:0;tick()}
$('#counter').textContent=counter();$('.track i').style.width=donePct(d)+'%';
const links=$('.jumpRow'),pos=links.scrollLeft;
links.innerHTML=exerciseLinks(d);links.scrollLeft=pos;followExercise();save()
}
function finish(){
const d=db.draft;
if(!d.day||d.day>today())return toast('Проверь дату');
if(d.body!==''&&!(num(d.body)>0&&num(d.body)<600))return toast('Проверь вес тела');
if(!marked(d).length)return toast('Отметь галочкой хотя бы один подход');
if(d.items.some(e=>e.sets.some(s=>s.ok&&!valid(s,e))))return toast('Проверь отмеченные подходы');
const skip=d.items.flatMap(e=>e.sets).filter(s=>!s.ok&&(s.r||s.w||s.z)).length;
modal('Сохранить запись?',`<p>${date(d.day)} · ${counter()}</p><p>${skip?'Есть заполненные строки без галочки ('+skip+'). Они не попадут в историю.':'В историю попадут только отмеченные подходы.'}</p>${btn('confirm','Сохранить в историю','primary')}${btn('close','Вернуться','secondary')}`)
}
function confirmLog(){
const d=db.draft;
if(d.i<4&&!d.edit){
 const profile=goalProfile();if(profile){d.goals=profile;db.goals=profile}
}
delete d.ignored;
d.items=d.items.map(e=>({...e,sets:e.sets.filter(s=>s.ok)})).filter(e=>e.sets.length);
const review=d.i<4&&!d.edit;delete d.edit;
db.logs=db.logs.filter(l=>l.id!==d.id).concat(d);
db.draft=db.other.shift()||null;db.until=0;save();pick=next();filterDay=-1;tab=review&&lastGym()?.id===d.id?3:2;dialog.close();render(true);toast('В истории · дальше тренировка '+letter(pick))
}
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const restName=()=>db.rest?'Отдых '+clock(db.rest):'Без таймера';
function tick(){
const el=$('#timer'),t=Math.ceil((db.until-Date.now())/1000);
el.hidden=!db.until||t< -15;
if(ui){
 if(el.hidden){ui.release(el);restSpan=0}
 else{restSpan=Math.max(1,restSpan||db.rest,t);ui.timer(el,t,restSpan,t>0?'Отдых '+clock(t):'Время вышло')}
 return
}
if(!el.hidden)el.innerHTML=`<div class="row"><strong>${t>0?'Отдых '+clock(t):'Время вышло'}</strong>${btn('longer','+30 с')}${btn('stop','Закрыть')}</div>`
}
setInterval(tick,1000);
function rest(){modal('Таймер отдыха',`<p>Запускается после галочки в зале. Отсчёт виден в приложении, без фоновых уведомлений.</p>${[0,60,90,120,180,240,300].map(n=>btn('setrest',n?clock(n):'Отключить',db.rest===n?'primary':'secondary',n)).join('')}`)}
const emptyPage=t=>`<div class="box stack"><h2>Пока нет записей</h2><p>${t}</p>${btn('tab','К тренировке','primary',0)}</div>`;
function chart(values){
if(values.length<2)return '<p class="tight">График появится после двух записей с такими условиями.</p>';
const lo=Math.min(...values),hi=Math.max(...values);
const pts=values.map((v,i)=>[20+300*i/(values.length-1),hi===lo?70:118-94*(v-lo)/(hi-lo)]);
return `<svg class="chart" viewBox="0 0 340 145" role="img" aria-label="Значения по порядку: ${values.join(', ')}"><defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#ff4039" stop-opacity=".4"/><stop offset="1" stop-color="#ff4039" stop-opacity=".04"/></linearGradient></defs>
<path d="M20 24h300M20 71h300M20 118h300" stroke="#d3e2d9" stroke-dasharray="4 4"/>
<path d="M${pts.join(' L')}V135H20Z" fill="url(#fill)"/>
<polyline points="${pts.join(' ')}" fill="none" stroke="#087456" stroke-width="3" stroke-linejoin="round"/>
${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="#087456" stroke="white" stroke-width="2"/><text x="${x}" y="${y-10}" text-anchor="middle" fill="#134637" font-size="12">${fmt(values[i])}</text>`).join('')}</svg>`
}
function progress(){
let choices=[...new Set([bench.name,squat.name,dead.name,pull.name,'Вес тела',...plans.flatMap(p=>p.ex.map(e=>e.name)),...db.logs.flatMap(l=>l.items.map(e=>canonical(e.name)))])];
if(!choices.includes(chosen))chosen=bench.name;
const body=chosen==='Вес тела',e=plans.flatMap(p=>p.ex).concat(db.logs.flatMap(l=>l.items)).find(e=>e.name===chosen), cardio=['км','мин'].includes(e?.unit);
const records=body?sorted().filter(l=>l.body).map(l=>({day:l.day,val:num(l.body)})):past(e).map(l=>{
const best=l.sets.filter(s=>cardio||num(s.r)>=minReps).sort((a,b)=>num(b.w)-num(a.w)||num(b.r)-num(a.r))[0];
return best?{day:l.day,val:num(e.unit==='мин'?best.r:best.w),best}:null}).filter(Boolean);
const unit=body?'кг':e.unit;
const series=records.slice(0,8).reverse();graphData={series,unit};
return `<div class="narrow progressPage">${top('Прогресс',btn('report','Отчёт за месяц','alt'))}${liftDeck()}<div class="stack"><div class="box stack">
<label>Упражнение или вес тела<select id="choose">${choices.map(t=>`<option ${chosen===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
${cardio||body?'':`<label>Фильтр по повторам<select id="reps">${[1,2,3,4,5,6,8,10,12,15].map(n=>`<option value="${n}" ${minReps===n?'selected':''}>${n===1?'Любое число':'От '+n}</option>`).join('')}</select></label>`}
${records.length?`<div class="row"><div><small>Последний раз</small><div class="stat">${fmt(records[0].val)} ${esc(unit)}</div></div><div><small>${body?'Первая запись':'Лучший результат'}</small><h2>${fmt(body?records.at(-1).val:Math.max(...records.map(l=>l.val)))} ${esc(unit)}</h2></div></div>
${ui&&series.length>=2?'<div data-react id="graph"></div>':chart(series.map(l=>l.val))}
${series.length>1?`<small>По тренировкам · ${date(series[0].day)} — ${date(series.at(-1).day)}</small>`:''}
${records.map(l=>`<div class="entry row"><span>${date(l.day)}</span><strong>${body?fmt(l.val)+' кг':esc(result(l.best,e))}</strong></div>`).join('')}`:'<div class="noPoints">'+ic('stats')+'<div><strong>Пока нет результатов</strong><small>Сохрани подход или измени фильтр повторов.</small></div></div>'}
</div><div class="box stack"><h2>Спина за 8 дней</h2><div class="stat">${db.logs.filter(l=>(Date.parse(today())-Date.parse(l.day))<8*86400000).flatMap(l=>l.items.filter(e=>backExercises.has(canonical(e.name))).flatMap(e=>e.sets)).length} <span class="muted">подходов за период</span></div><p class="tight">Подтягивания, тяга гантели, верхний и горизонтальный блоки. Подход на обе руки считается один раз. Старые подходы с упором грудью тоже учтены.</p></div></div></div>`
}

function options(){
modal('Настройки',`<small>Flashdragon · Версия 14</small>${btn('weeks','План на 13 недель','secondary')}${btn('kgFD','Стартовые веса','secondary')}${btn('rest',ic('timer')+restName(),'secondary')}
${btn('guide','Программа и прибавка веса','secondary')}
${offlineView()}<h3>Твои данные</h3>${btn('cloud','Облачное сохранение','secondary')}<p>Нажми «Облачное сохранение», чтобы подключить GitHub. Независимую копию можно сохранить в «Файлы».</p>
${btn('report','Отчёт за месяц','primary')}
${btn('export','Сохранить копию JSON','secondary')}
${btn('import','Добавить из копии JSON','secondary')}
<details><summary>Фотографии упражнений и обложки</summary><div class="stack credits"><a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener noreferrer">Техника · Free Exercise DB ↗</a><small>Обложки · Unsplash</small><a href="https://unsplash.com/photos/man-is-working-out-at-the-gym-O3UrNIU1FVQ" target="_blank" rel="noopener noreferrer">A · Jakub Klucký ↗</a><a href="https://unsplash.com/photos/man-taking-exercise-BNrqnvtzXio" target="_blank" rel="noopener noreferrer">B · Alora Griffiths ↗</a><a href="https://unsplash.com/photos/a-man-doing-a-bench-press-with-a-barbell-AcJBqClio3g" target="_blank" rel="noopener noreferrer">C · Lisa Marie Theck ↗</a><a href="https://unsplash.com/photos/shirtless-man-lifting-barbell-in-gym-9dzWZQWZMdE" target="_blank" rel="noopener noreferrer">D · Anastase Maragos ↗</a><a href="https://unsplash.com/photos/a-black-and-white-photo-of-a-man-running-yZHFHFakO8I" target="_blank" rel="noopener noreferrer">Бег · Ben Moreland ↗</a></div></details><h3>Перенос дневника</h3><p>Сохрани JSON из прежнего приложения в «Файлы» → «На iPhone». Нажми «Добавить из копии JSON» и выбери этот файл.</p>`)
}
const coachGroups=[
 ['Спина', [...backExercises]],['Грудь',[bench.name,plans[2].ex[0].name,plans[0].ex[3].name,'Брусья с весом']],
 ['Ноги',[squat.name,'Лёгкий присед','Разгибания ног в тренажёре','Сгибание ног сидя','Жим ногами','Подъёмы на носки стоя']],
 ['Становая',[dead.name]],['Плечи',['Жим гантелей сидя','Махи гантелями в стороны',oldRearFly,plans[3].ex[3].name]],
 ['Руки',['Сгибания с EZ-грифом','Молотки','Разгибания рук на блоке']]
];
function coachData(){
 const now=today(),logs=sorted().filter(l=>l.i<4&&l.day<=now&&marked(l).length);
 if(!logs.length)return null;
 const latest=logs[0],phase=phaseOf(latest),current=period(),age=l=>days(now,l.day);
 const groupOf=e=>coachGroups.findIndex(([,names])=>names.includes(canonical(e.name)));
 const sets=e=>e.sets.filter(s=>s.ok);
 const volume=from=>{
   const counts=Array(coachGroups.length+1).fill(0);
   const week=logs.filter(l=>age(l)>=from&&age(l)<from+7);
   for(const l of week)for(const e of l.items){
    const g=groupOf(e);
    if(e.unit.includes('кг'))counts[g<0?coachGroups.length:g]+=sets(e).length
   }
   return {counts,n:week.length}
 };
 const recent=volume(0),previous=volume(7);
 const groups=[...coachGroups.map(g=>g[0]),'Прочее'].map((name,i)=>({name,count:recent.counts[i],prior:previous.counts[i]})).filter(g=>g.count||g.prior);
 const main=l=>l.items.find(e=>e.name===plans[l.i].ex[0].name&&e.unit==='кг'&&sets(e).length);
 function check(l){
   const e=main(l);
   if(!e)return null;
   const w=phaseOf(l)?.week, floor=w===13?4:easy(w)?3:2;
   const list=sets(e),target=Number(e.r.split('–')[0]);
   const low=list.filter(s=>s.z.trim()!==''&&num(s.z)<floor).length;
   const short=list.filter(s=>num(s.r)<target).length;
   return {low,short,floor,missing:list.filter(s=>!s.z.trim()).length,n:list.length,goal:e.n,name:e.name}
 }
 const c=check(latest);
 
 const repeated=statusSignals(now,logs).twoHard;
 const notes=[];
 if(age(latest)>14)notes.push('Больше двух недель без записей. Сверь дневник перед возвращением к плану.');
 if(easy(phase?.week))notes.push('По плану нагрузка ниже. Сравнение с обычной неделей пропускаем.');
 if(c){
   if(c.low)notes.push(c.name+' · запас меньше '+c.floor+' в '+c.low+' из '+c.n+' подходов.');
   if(c.short)notes.push('Меньше повторений, чем в плане — в '+c.short+' из '+c.n+' подходов.');
   if(repeated)notes.push('Две силовые подряд дались тяжело по записям. Проверь самочувствие.'+(easy(current.week)?' Сейчас по плану сниженная нагрузка.':' Если усталость сохраняется, в разделе «План» можно начать разгрузку раньше.'));
   else if(c.low||c.short)notes.push('Не спеши прибавлять. Сверь нагрузку с планом и самочувствием.');
   if(c.n<c.goal)notes.push(c.name+' · отмечено '+c.n+' из '+c.goal+' подходов. По неполной записи трудно оценить динамику.');
   if(c.missing)notes.push('Впиши запас повторений в каждом подходе следующей тренировки. Пропуски не считаются нулём.');
   if(!c.low&&!c.short&&!c.missing&&c.n>=c.goal)notes.push(c.name+' · все подходы выполнены с нужным запасом.'+(age(latest)<=7?' Продолжай по плану.':''));
 }else notes.push('Основное движение не отмечено. В разбор вошли только сохранённые подходы.');
 const streak=[];
 for(const l of logs.slice(0,4).reverse())streak.push(letter(l.i));
 const order=streak.every((x,i)=>!i||x===letter(('ABCD'.indexOf(streak[i-1])+1)%4));
 const best=e=>sets(e).sort((a,b)=>num(b.w)-num(a.w)||num(b.r)-num(a.r))[0];
 const display=(s,e)=>(e.unit==='+ кг'?'+':'')+fmt(num(s.w))+' кг × '+num(s.r);
 function trend(l,e){
   const s=best(e),prev=logs.filter(x=>x.day<l.day&&x.i===l.i).flatMap(x=>x.items.filter(t=>canonical(t.name)===canonical(e.name)&&t.unit===e.unit&&sets(t).length).map(t=>({x,t})));
   const row={name:e.name,score:display(s,e),day:l.day,info:'Первая запись',pr:false};
   if(!prev.length)return row;
   const earlier=prev.flatMap(({t})=>sets(t)).filter(t=>num(t.r)>=num(s.r));
   row.pr=earlier.length>0&&earlier.every(t=>num(t.w)<num(s.w));
   if(easy(phaseOf(l)?.week))return {...row,info:'Сниженная нагрузка по плану'};
   if(e.r.includes('/'))return {...row,info:'Лесенка · сравнение с обычными подходами пропущено'};
   const usable=prev.filter(({x,t})=>!t.r.includes('/')&&!easy(phaseOf(x)?.week)&&days(l.day,x.day)<=42);
   const match=usable.find(({t})=>sets(t).some(t=>num(t.w)===num(s.w)));
   if(match){
    const reps=Math.max(...sets(match.t).filter(t=>num(t.w)===num(s.w)).map(t=>num(t.r)));
    const delta=num(s.r)-reps;
    row.info=(delta?(delta>0?'+':'')+delta+' повт.':'Столько же повторов')+' при том же весе · '+date(match.x.day);
   }else{
    const equal=usable.find(({t})=>sets(t).some(t=>num(t.r)===num(s.r)));
    if(equal){
     const weight=Math.max(...sets(equal.t).filter(t=>num(t.r)===num(s.r)).map(t=>num(t.w)));
     const delta=+(num(s.w)-weight).toFixed(3);
     row.info=(delta>0?'+':'')+fmt(delta)+' кг при тех же повторах · '+date(equal.x.day)
    }else row.info='Нет сопоставимого подхода за 6 недель'
   }
   return row
 }
 const session=latest.items.filter(e=>e.unit.includes('кг')&&sets(e).length).map(e=>trend(latest,e));
 const lifts=[];
 for(const [i,e] of [[0,bench],[1,squat],[3,dead],[0,pull],[0,plans[0].ex[2]],[2,plans[2].ex[0]],[2,plans[2].ex[1]],[2,plans[2].ex[2]]]){
   const l=logs.find(l=>l.i===i&&age(l)<30&&l.items.some(t=>canonical(t.name)===e.name&&t.unit===e.unit&&sets(t).length));
   if(l)lifts.push(trend(l,l.items.find(t=>canonical(t.name)===e.name&&t.unit===e.unit&&sets(t).length)))
 }
 return {logs,latest,phase,current,notes,repeated,streak:streak.join(' → '),order,session,lifts,groups,recent,previous}
}
let conversation=[],lastTopic='',lastMode='';
const queries={
 weight:['сколько поставить','какой рабочий вес','сколько вешать','прибавлять ли вес','можно добавить','сколько жать сегодня','вес на следующую тренировку','почему нет прибавки'],
 recovery:['я устал','как восстановление','когда разгрузка','нужен отдых','стоит отдохнуть','недовосстановление','усталость','слишком тяжело'],
 volume:['сколько подходов','объем за неделю','сколько сетов','нагрузка на мышцы','сколько на спину'],
 schedule:['что дальше','какая следующая тренировка','какой план сегодня','какая неделя','что делать завтра','сколько осталось до конца','что тренирую сегодня'],
 records:['какие рекорды','лучший результат','лучший подход','сколько максимум делал','личный рекорд'],
 review:['как прошла тренировка','разбор последней','что улучшить','как сегодня','дай совет'],
 progress:['как дела','есть ли прогресс','как вырос','сравни результаты','почему упал','как идет','динамика за месяц','что с силовыми','застой','как изменился','стал сильнее']
};
// Nearest example classifier over Russian character n-grams, with explicit topic and safety checks.
function features(text){
 const f=new Set();
 for(const word of text.split(' ').filter(x=>x.length>=3)){
  const s=' '+word+' ';
  for(let i=0;i<s.length-2;i++)f.add(s.slice(i,i+3));
 }
 return f
}
const examples=Object.entries(queries).flatMap(([k,a])=>a.map(t=>[k,features(t)]));
function intent(text){
 const f=features(text);let best=.34,mode='';
 for(const [k,vec] of examples){
  let hits=0;for(const t of vec)if(f.has(t))hits++;
  const similarity=hits/Math.sqrt(f.size*vec.size);
  if(similarity>best){best=similarity;mode=k}
 }
 return mode
}
const subjects=[
 ['жим с паузой',/жим\S* с пауз|пауз\S* жим|жим\S* .*пауз/,2,0],['лёгкий присед',/легк\S* присед/,3,1],
 ['жим гантелей сидя',/гантел\S* сидя/,1,1],['наклонный жим',/наклонн|жим\S* гантел/,0,3],
 ['жим',/(?:^| )(?:жим|жать|жму|жал|пожал(?: |$)|скамь)/,0,0],['присед',/присед|присел|присест|прис[яе]д/,1,0],
 ['махи',/махи|махо|сторон/,1,3],['сгибание ног',/сгибан\S* ног/,1,2],['разгибание ног',/разгибан\S* ног/,3,2],
 ['задняя дельта',/задн\S* дельт|канат\S* к лиц|тяг\S* (?:блока )?к лиц|face[ -]?pull|фей[сз][ -]?пул/,3,3],['руки на блоке',/разгибан\S* рук/,3,4],['молотки',/молот/,2,4],['ez',/сгибан\S* с|ez|ез гриф/,0,4],
 ['тяга сверху',/верхн\S* блок|вертикал/,2,1],['горизонтальная тяга',/горизонт|нижн\S* блок/,2,2],
 ['гантель',/тяг\S* гантел|одной рук/,0,2],['становая',/станов|дедлифт|потянул|(?:^| )тяну|(?:^| )тяг/,3,0],
 ['подтягивания',/подтяг|турник|подтян/,0,1],['брусья',/брусь/,2,3]
];
function reply(question){
 const q=question.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 const d=coachData();
 const extra=extraAnswer(q,question,d);if(extra)return extra;
 if(!d&&!/мои цели|силовые цели|моя цель/.test(q))return 'Для разбора нужна хотя бы одна сохранённая силовая. План можно посмотреть по кнопке «План на сегодня».';
 if(/мои цели|силовые цели|моя цель|мои силовые цели/.test(q)){
 const t=goalProfile()?.rows||[];
 return t.some(Boolean)?t.map((g,i)=>g?keyLifts[i].name+' · '+(i===3?'+':'')+fmt(g.kg)+' кг × '+g.reps:'').filter(Boolean).join('\n'):'Добавь вес и повторы в блоке «Силовые цели».'
}
if(/как прошла неделя|итог\S* недел|разбор недели|сон|спал|самочувств/.test(q)){
 const t=weeklyStats(d.logs);
 return 'Последние 7 дней · '+t.week.length+' силовых · '+t.tally+' подходов.\n'+weeklyMessage(t,weeklyStats(d.logs,1))+'\n'+recoverySummary(t)
}
const group=[/спин/,/груд/,/ног|бедр/,/станов/,/плеч|дельт/,/бицепс|трицепс|руки/].findIndex(x=>x.test(q));
 const found=subjects.find(s=>s[1].test(q));
 if(/сколько (было |у меня |я )?(силов|заняти|тренир|ходил|сходил|походов)/.test(q)){
  const n=/недел/.test(q)?7:30,logs=d.logs.filter(l=>days(today(),l.day)<n);
  return 'Силовых за '+n+' дней — '+logs.length+'. По дням программы\n'+[0,1,2,3].map(i=>letter(i)+' · '+logs.filter(l=>l.i===i).length).join(' / ')
 }
 if([/жим|жму|жал/,/присед|присел/,/станов|дедлифт/,/подтяг/].filter(x=>x.test(q)).length>1){
  return 'Для подробного разбора выбери одно движение. За 30 дней по основным упражнениям и спине\n'+(d.lifts.map(r=>r.name+' · '+r.score+' · '+date(r.day)+'\n'+r.info).join('\n\n')||'Пока нет записей.')
 }
 const follow=/^(а |и |почему|сколько|что насчет|как насчет|подробнее|сравни|можно |какой вес|прибав)/.test(q);
 const sub=found||((follow||/рекорд|прогресс|рабочий вес/.test(q))&&group<0?subjects.find(s=>s[0]===lastTopic):null);
 let mode=/разгруз|устал|отдых|тяжело|восстан/.test(q)?'recovery':/рекорд|лучши/.test(q)?'records':/объем|подход|сколько сет|за неделю/.test(q)?'volume':/прибав|добав|повыс|вешать|рабочий вес|какой вес|поставить|накину|скинуть вес|сколько жать/.test(q)?'weight':found&&/сколько|в прошлый раз|прогресс|динамик/.test(q)?'progress':intent(q);
 if(!mode&&follow&&lastMode&&lastMode!=='goals')mode=lastMode;
 if(!mode&&(sub||group>=0))mode=sub||group===0?'progress':'volume';
 if(/плато|засто/.test(q))mode='progress';
 if(!mode)return 'Не уверен, что понял. Умею сравнивать записи, считать подходы и объяснять план. Спроси, например, «Как идёт присед?» или «Сколько подходов на спину за неделю?»';
 lastMode=mode;lastTopic=sub?.[0]||'';
 const {current:p,latest:l,notes}=d;
 const week=phaseTitle(p.week),i=sub?sub[2]:l.i,j=sub?sub[3]:0;
 const exercise=exs(i,p)[j];
 const history=past(exercise).filter(x=>x.i===i&&x.day<=today());
 const fmtSet=s=>(exercise.unit==='+ кг'?'+':'')+fmt(num(s.w))+' кг × '+num(s.r)+(s.z.trim()?' (запас '+num(s.z)+')':'');
 if(/плато|засто/.test(q)){
 const t=runOfThree(history,today());
 if(!t||t.totals.length<3)return exercise.name+' · нужны три полные сопоставимые тренировки на одном весе для оценки плато.';
 return exercise.name+' · '+fmt(t.weight)+' кг. Сумма повторов — '+t.totals.join(' → ')+'. '+t.message
}
if(mode==='schedule'){
  const plan=db.draft?.i??next();
  const list=db.draft?.items||exs(plan,p);
  return (db.draft?'Открыта тренировка':'Дальше по циклу')+' '+letter(plan)+' · '+plans[plan].title+'.\n'+(db.draft?phaseOf(db.draft)?phaseTitle(db.draft.phase.week):'':week)+'\n'+list.map(e=>e.name+' · '+target(e)).join('\n')
 }
 if(mode==='review')return date(l.day)+' · '+titleFor(l)+'\n'+notes.join('\n');
 if(mode==='recovery'){
  const recentStatus=statusSignals(today(),d.logs);
  if(recentStatus.twoTired&&!easy(p.week))return week+'. Дважды подряд отмечено мало сил. Проверь восстановление. В «Моей неделе» можно рассмотреть разгрузку.';
  const nextLow=[4,8,13].find(n=>n>=p.week);
  return week+'. '+(easy(p.week)?'Сейчас нагрузка снижена.':'Ближайшее снижение нагрузки — неделя '+nextLow+'.')+'\n'+date(l.day)+' · '+notes.join(' ')+'\n'+recoverySummary(weeklyStats(d.logs))+' Если усталость не проходит, обсуди нагрузку с тренером.'
 }
 if(mode==='volume'){
  const count=from=>history.filter(x=>days(today(),x.day)>=from&&days(today(),x.day)<from+7).reduce((a,x)=>a+x.sets.length,0);
  const rows=sub?[{name:exercise.name,count:count(0),prior:count(7)}]:d.groups.filter(g=>group<0||g.name===coachGroups[group][0]);
  return 'Подходы за 7 дней / за предыдущие 7\n'+(rows.map(g=>g.name+' · '+(d.recent.n?g.count:'—')+' / '+(d.previous.n?g.prior:'—')).join('\n')||'Подходы не отмечены.')+'\nСиловых за эти периоды — '+d.recent.n+' / '+d.previous.n+'. Сравнивай с учётом чередования A–D.'
 }
 if(mode==='weight'){
  if(!sub&&group>=0)return 'Уточни упражнение. Веса считаю для жима, жима с паузой, приседа, лёгкого приседа и становой.';
  if(db.draft)return 'Сейчас открыт черновик. Смотри его план в разделе «Тренировка». После сохранения пересчитаю ориентир.';
  const a=advice(exercise,i);
  if(!a)return 'Для этого упражнения автоматической рекомендации веса нет. Можешь спросить о динамике.';
  if(d.repeated)return exercise.name+' · '+target(exercise)+'. Сейчас не предлагаю прибавку. '+notes.join(' ');
  return exercise.name+' · '+week+' · '+target(exercise)+'\n'+a.title+(a.kg?' · '+fmt(a.kg)+' кг':'')+'. '+a.why+'\nОриентир на сегодня. Если неделя сменится, план обновится.'
 }
 if(!sub){
  const list=d.lifts.filter(r=>group<0||coachGroups[group][1].includes(r.name));
  if(mode==='records')return 'Для рекорда назови одно упражнение, например «Мой рекорд в жиме?»';
  if(group>0)return 'Спроси про количество подходов за неделю или назови основное упражнение.';
  return 'Последние результаты за 30 дней\n'+(list.map(r=>r.name+' · '+r.score+' · '+date(r.day)+'\n'+r.info).join('\n\n')||'По этому запросу нет записей.')+'\nСравнение с предыдущими 6 неделями.'
 }
 if(!history.length)return exercise.name+' · записанных подходов пока нет.';
 if(mode==='records'){
  const top=history.flatMap(x=>x.sets.map(s=>({s,day:x.day}))).sort((a,b)=>num(b.s.w)-num(a.s.w)||num(b.s.r)-num(a.s.r))[0];
  return exercise.name+' · самый тяжёлый записанный подход за всё время\n'+date(top.day)+' · '+fmtSet(top.s)
 }
 const recent=history.filter(x=>days(today(),x.day)<30);
 if(!recent.length)return exercise.name+' · нет записей за 30 дней. Последняя — '+date(history[0].day)+'.';
 const trend=d.lifts.find(r=>r.name===exercise.name);
 const summary=x=>{
  const rows=x.sets.map(fmtSet);
  return rows.length>1&&new Set(rows).size===1?rows.length+' подх. по '+rows[0]:rows.join(' / ')
 };
 return exercise.name+' · за 30 дней\n'+recent.slice(0,4).map(x=>date(x.day)+(easy(phaseOf(x)?.week)?' · легче':'')+'\n'+summary(x)).join('\n\n')+'\n\n'+(trend?'Самый тяжёлый подход в последний раз — '+trend.score+'. '+trend.info.replace(/\.$/,'')+'.':'Показано до четырёх последних тренировок.')+(recent.length===1?' Для сравнения за месяц нужна ещё одна тренировка.':'')
}
const prompts=['Как идёт жим?','План на сегодня','Сравни спину','Рекорд в жиме на 5 повторов?','Как прошла неделя?','Есть плато в жиме?','Мои цели','Сколько на спину за неделю?','Когда разгрузка?','Что дальше?','Мой рекорд в приседе?'];
function coachTalk(){
 modal('Спроси тренера','<small>Офлайн · ответы по дневнику. Распознаю темы и считаю по правилам. Диалог хранится до перезагрузки.</small><div class="askList">'+prompts.map((t,i)=>btn('prompt',t,'secondary',i)).join('')+'</div><div class="messages" role="log"></div><form id="askCoach"><input id="question" aria-label="Вопрос тренеру" placeholder="Например, как идёт тяга?" maxlength="240" autocomplete="off">'+btn('ask',ic('arrow')+'<span>Спросить</span>','primary')+'</form>'+(coachData()?.logs.some(l=>days(today(),l.day)<30)?btn('brief','Сводка для ChatGPT','secondary'):'')+btn('clearChat','Очистить диалог','text'));
 showTalk()
}
function showTalk(){
 $('.messages').innerHTML=conversation.map(([q,a])=>'<b>'+esc(q)+'</b><p>'+esc(a)+'</p>').join('');
 dialog.scrollTop=conversation.length?dialog.scrollHeight:0
}
function askCoach(q){
 q=q.trim();if(!q)return;
 conversation.push([q,reply(q)]);conversation=conversation.slice(-8);$('#question').value='';$('#question').blur();showTalk()
}
document.addEventListener('submit',ev=>{if(ev.target.id==='askCoach'){ev.preventDefault();askCoach($('#question').value)}});

// Coach 2.0. No external inference or external requests.
const focusLifts=[[0,bench],[1,squat],[3,dead],[0,pull],[2,plans[2].ex[0]],[3,plans[3].ex[1]]];
const energyLabels=['','Мало сил','Обычно','Много сил'];
const checkIn=l=>{
 const c=l?.checkIn;
 return {sleep:Number.isFinite(c?.sleep)&&c.sleep>0&&c.sleep<=24?c.sleep:null,energy:[1,2,3].includes(c?.energy)?c.energy:0}
};
function recoveryText(l){
 const {sleep,energy}=checkIn(l);
 return [sleep?'Сон · '+fmt(sleep)+' ч':'',energyLabels[energy]].filter(Boolean).join(' / ')
}
function recoveryFields(d){
 const {sleep,energy}=checkIn(d);
 const options=(values,current)=>values.map(([val,txt])=>`<option value="${val}" ${val===current?'selected':''}>${txt}</option>`).join('');
 return `<details class="checkin" ${recoveryOpen?'open':''}><summary>Восстановление <small>${recoveryText(d)||'По желанию'}</small></summary>
 <p>Если подключён GitHub, отметки сохранятся с тренировкой в закрытой копии. В сводку для чата они не входят.</p>
 <div class="v2grid"><label>Сон, ч<select id="fdSleep">${options([[0,'Пропустить'],...Array.from({length:48},(_,i)=>[(i+1)/2,fmt((i+1)/2)])],sleep||0)}</select></label>
 <label>Самочувствие<select id="fdEnergy">${options(energyLabels.map((t,i)=>[i,t||'Пропустить']),energy)}</select></label></div></details>`
}
let recoveryOpen=false;
function statusSignals(day,logs,draft){
 const recent=logs.filter(l=>l.i<4&&l.day<=day&&days(day,l.day)<7&&l.id!==draft?.id);
 const prev=recent.find(l=>l.day<recent[0]?.day);
 const tired=l=>checkIn(l).energy===1;
 const effort=l=>{
  if(!l)return false;
  const e=l.items.find(x=>x.name===plans[l.i].ex[0].name&&x.unit==='кг');
  if(!e||e.r.includes('/'))return false;
  const floor=floorFor(e,phaseOf(l)?.week);
  const sets=e.sets.filter(s=>s.ok);
  return sets.filter(s=>s.z.trim()&&num(s.z)<floor).length>=2||sets.filter(s=>num(s.r)<num(e.r.split('–')[0])).length>=2
 };
 const twoTired=tired(recent[0])&&tired(prev);
 const twoHard=effort(recent[0])&&effort(prev);
 return {twoTired,twoHard,low:tired(draft)||twoTired||twoHard}
}
function validGoals(obj){
 return obj&&Number.isSafeInteger(obj.stamp)&&obj.stamp>0&&Array.isArray(obj.rows)&&obj.rows.length===4&&obj.rows.every(t=>t===null||Number.isFinite(t?.kg)&&t.kg>0&&t.kg<=2000&&Number.isInteger(t.reps)&&t.reps>=1&&t.reps<=100)
}
function goalProfile(){
 let best=validGoals(db.goals)?db.goals:null;
 for(const l of [...db.logs,...drafts()])if(validGoals(l.goals)&&(!best||l.goals.stamp>best.stamp))best=l.goals;
 return best
}
function editGoals(){
 const profile=goalProfile();
 modal('Силовые цели',`<p>Задай вес и число повторений в одном подходе. У подтягиваний укажи добавочный вес. Чтобы убрать цель, очисти обе ячейки.</p>
 ${keyLifts.map((e,i)=>`<div class="goalEdit"><strong>${e.name}</strong><div class="v2grid">
 <label>${i===3?'+ кг':'Кг'}<input id="gKg${i}" inputmode="decimal" maxlength="7" placeholder="—" value="${profile?.rows[i]?fmt(profile.rows[i].kg):''}"></label>
 <label>Повторы<input id="gRep${i}" inputmode="numeric" maxlength="3" placeholder="—" value="${profile?.rows[i]?.reps||''}"></label></div></div>`).join('')}
 <small>Цели сохраняются здесь и в JSON. В закрытую копию GitHub попадут вместе со следующей силовой тренировкой. План и рабочий вес от них не зависят.</small>
 <small id="goalError" role="alert"></small>${btn('goalsSave','Сохранить цели','primary')}`);
 dialog.scrollTop=0
}
function storeGoals(){
 const rows=keyLifts.map((e,i)=>{
  const w=$('#gKg'+i).value.trim(),r=$('#gRep'+i).value.trim();
  if(!w&&!r)return null;
  return {kg:/^\d+([.,]\d{1,3})?$/.test(w)?num(w):0,reps:/^\d+$/.test(r)?num(r):0}
 });
 const profile={stamp:Date.now(),rows};
 if(!validGoals(profile)){$('#goalError').textContent='Проверь обе ячейки. Вес должен быть больше нуля, повторы — целое число от 1 до 100.';return}
 db.goals=profile;save();dialog.close();render();toast('Цели сохранены')
}
function goalCards(){
 const goals=goalProfile()?.rows||[];
 const list=goals.map((g,i)=>{
  if(!g)return '';
  const [day,e]=focusLifts[i];
  const best=past(e).filter(l=>l.day<=today()&&l.i===day).flatMap(l=>l.sets.filter(s=>num(s.r)>=g.reps).map(s=>({kg:num(s.w),r:num(s.r),day:l.day}))).sort((a,b)=>b.kg-a.kg||b.r-a.r)[0];
  const plus=i===3?'+':'',done=best&&best.kg>=g.kg;
  return `<div class="goalLine"><div class="row"><strong>${e.name}</strong><b>${plus}${fmt(g.kg)} × ${g.reps}</b></div>
  <div class="goalTrack"><i style="width:${Math.min(100,(best?.kg||0)/g.kg*100)}%"></i></div>
  <small>${best?(done?'Цель достигнута':'Лучший подход')+' · '+plus+fmt(best.kg)+' кг × '+best.r+' · '+date(best.day):'Пока нет подхода на '+g.reps+' повт. или больше'}</small></div>`
 }).join('');
 return `<section class="box v2"><div class="row"><h2>Силовые цели</h2>${btn('goals',list?'Изменить':'Задать цели','secondary')}</div>
 ${list||'<p>Жим, присед, становая и подтягивания. Отслеживай вес при выбранном числе повторений.</p>'}
 ${list?'<small>По всей истории · кг × повторы. Турник — только добавочный вес.</small>':''}</section>`
}
// Compare total repetitions only for the same variant, load and prescription.
function comparable(l){
 const sets=l.sets;
 return !!sets.length&&sets.length===l.lift.n&&sets.length>=2&&!l.lift.r.includes('/')&&!easy(phaseOf(l)?.week)&&sets.every(s=>num(s.w)===num(sets[0].w))
}
function runOfThree(history,day){
 const regular=history.filter(l=>!easy(phaseOf(l)?.week));
 const rows=regular.slice(0,3);
 const a=rows[0];
 if(!a||!comparable(a)||days(day,a.day)>21)return null;
 const matches=[];
 for(const l of rows){
  const gap=matches.length?days(matches.at(-1).day,l.day):1;
  if(gap<1||gap>21||!comparable(l)||num(l.sets[0].w)!==num(a.sets[0].w)||l.lift.r!==a.lift.r||l.lift.n!==a.lift.n)break;
  matches.push(l)
 }
 if(matches.length<2)return null;
 matches.reverse();
 const totals=matches.map(l=>l.sets.reduce((sum,s)=>sum+num(s.r),0));
 const reserves=matches.map(l=>l.sets.every(s=>s.z.trim())?Math.min(...l.sets.map(s=>num(s.z))):null);
 const rising=totals.at(-1)>totals[0],falling=totals.length===3&&totals[0]>totals[1]&&totals[1]>totals[2];
 const level=totals.length===3&&new Set(totals).size===1;
 const steady=level&&reserves.every(r=>r!==null)&&reserves.at(-1)<=reserves[0]&&reserves.at(-1)<2;
 const message=falling?'Два снижения подряд. Не спеши прибавлять. Сверь отдых и технику.':steady?'Возможное плато. Повторы не растут, запас мал. Проверь восстановление.':level?'Повторы стабильны. При выполнении плана это нормально.':rising?'Сумма повторов выросла. Сравни также запас.':'Оцени запас и интервалы отдыха перед следующей тренировкой.';
 return {matches,totals,reserves,falling,steady,message,weight:num(a.sets[0].w)}
}
function trendList(){
 const lines=[];
 for(const [i,e] of [...focusLifts,...[plans[0].ex[2],plans[2].ex[1],plans[2].ex[2]].map((e,j)=>[j?2:0,e])]){
  const t=runOfThree(past(e).filter(l=>l.i===i&&l.day<=today()),today());
  if(!t)continue;
  lines.push(`<div class="v2line"><strong>${e.name} · ${e.unit==='+ кг'?'+':''}${fmt(t.weight)} кг</strong>
  <div class="v2nums">${t.totals.join(' → ')} <small>повторов всего</small></div>
  <small>${date(t.matches[0].day)} — ${date(t.matches.at(-1).day)} · минимум в запасе ${t.reserves.map(z=>z??'—').join(' → ')}</small><p>${t.message}</p></div>`)
 }
 return `<section class="box v2"><h2>Динамика и плато</h2>${lines.join('')||'<p>Жду два полных занятия с тем же весом и планом. Для оценки плато нужны три.</p>'}
 <small>Сравниваю до трёх последних обычных тренировок на одно движение с одинаковой схемой и весом. Пропускаю разгрузку, не смешиваю лесенку и обычные подходы. Прочерк — нет данных.</small></section>`
}
function repeatAnalysis(l){
 const list=l.items.filter(e=>e.unit.includes('кг')&&e.sets.length>1).map(e=>{
  const first=e.sets[0],last=e.sets.at(-1);
  const same=!e.r.includes('/')&&e.sets.every(s=>num(s.w)===num(first.w));
  const diff=num(last.r)-num(first.r);
  const msg=same?(diff===0?'Повторы сохранились':(diff>0?'+':'')+diff+' повт. от первого до последнего'):'Разные веса или лесенка · сравнение пропущено';
  return `<div class="v2line"><strong>${esc(e.name)}</strong><div class="v2nums">${e.sets.map(s=>num(s.r)).join(' → ')}</div><small>${same?(e.unit==='+ кг'?'+':'')+fmt(num(first.w))+' кг · ':''}${msg}</small></div>`
 }).join('');
 return list?`<details class="v2detail"><summary>Повторы по подходам</summary>${list}<p>Снижение повторов само по себе не доказывает усталость. Сверяй вес, отдых и запас.</p></details>`:''
}
function weeklyStats(logs,shift=0){
 const end=offset(today(),-7*shift),start=offset(end,-6);
 const week=logs.filter(l=>l.i<4&&l.day>=start&&l.day<=end);
 const aggregate={},groups=[...coachGroups.map(g=>g[0]),'Прочее'];
 const tally=week.flatMap(marked).length;
 let target=0,done=0;
 for(const l of week){
  const phase=phaseOf(l);
  if(phase){
    for(const e of plans[l.i].ex){
     const logged=l.items.find(t=>t.name===e.name);
     const n=logged?.n;
     if(!n)continue;
     target+=n;done+=Math.min(n,logged?.sets.length||0)
    }
  }
  for(const e of l.items){
   if(!e.unit.includes('кг'))continue;
   const group=groups[coachGroups.findIndex(g=>g[1].includes(canonical(e.name)))]||'Прочее';
   aggregate[group]=(aggregate[group]||0)+e.sets.filter(s=>s.ok).length
  }
 }
 const samples=week.map(checkIn).filter(c=>c.sleep),low=week.filter(l=>checkIn(l).energy===1).length;
 const avg=samples.length?fmt(+(samples.reduce((a,b)=>a+b.sleep,0)/samples.length).toFixed(1)):'';
 return {week,start,end,tally,target,done,aggregate,low,avg,samples:samples.length,ratings:week.filter(l=>checkIn(l).energy).length}
}
function weeklyMessage(t,prev){
 if(!t.week.length)return 'Нет сохранённых силовых тренировок за этот период.';
 const diff=t.tally-prev.tally;
 const lighter=t.week.some(l=>easy(phaseOf(l)?.week));
 const parts=[prev.week.length?'За предыдущие 7 дней — '+prev.tally+' подходов. Разница '+(diff>0?'+':'')+diff+'.':'За предыдущие 7 дней записей нет.'];
 if(lighter)parts.push('Есть облегчённые дни. Снижение объёма по плану ожидаемо.');
 if(t.low>=2)parts.push('Дважды или чаще отмечено мало сил. Проверь восстановление.');
 else if(t.week.length!==prev.week.length&&prev.week.length)parts.push('Число тренировок отличается. Сравнивай также одинаковые дни A–D.');
 const missed=t.week.filter(l=>l.items[0]?.name===plans[l.i].ex[0].name).filter(l=>l.items[0].sets.some(s=>!s.z.trim())).length;
 if(missed)parts.push('Для более точной подсказки веса отмечай запас в каждом основном подходе.');
 else if(!lighter&&t.low<2&&t.week.length>1)parts.push('Следующий ориентир — повторить заданную схему с запасом по плану.');
 return parts.join(' ')
}
function weeklyView(n=0){
 const logs=sorted(),t=weeklyStats(logs,n),prev=weeklyStats(logs,n+1);
 modal('Разбор недели',`<div class="dayTabs weekChoices">${[0,1,2,3].map(i=>`<button data-a="weekReport" data-v="${i}" aria-pressed="${n===i}">${i?'−'+i+' нед.':'Сейчас'}</button>`).join('')}</div>
 <strong>${date(t.start)} — ${date(t.end)}</strong>
 <p>${weeklyMessage(t,prev)}</p>
 ${t.week.length?`<div class="v2nums">${t.week.length} силовых · ${t.tally} подх.</div>
 ${t.target?'<small>В отмеченных упражнениях программы — '+t.done+' из '+t.target+' плановых подходов. Пропущенные упражнения не учтены. Дополнительные подходы входят только в общий объём.</small>':''}
 <h3>Группы мышц</h3>${Object.entries(t.aggregate).map(([name,value])=>`<div class="row"><span>${name}</span><b>${value}</b></div>`).join('')}
 <h3>Восстановление</h3><p>${recoverySummary(t)}</p>
 ${t.week.map(l=>`<div class="v2line"><strong>${date(l.day)} · ${letter(l.i)} · ${marked(l).length} подх.</strong><small>${recoveryText(l)||'Нет отметок о восстановлении'}</small>${repeatAnalysis(l)}</div>`).join('')}`:''}
 ${btn('close','Закрыть','secondary')}`);dialog.scrollTop=0
}
function recoverySummary(t){
 return (t.samples?'Средний сон · '+t.avg+' ч (отметок — '+t.samples+').':'Сон не отмечен.')+' '+(t.ratings?'Мало сил · '+t.low+' из '+t.ratings+' оценок.':'Нет оценок самочувствия.')
}
function weeklyCard(data){
 const t=weeklyStats(data.logs),prev=weeklyStats(data.logs,1);
 const signals=statusSignals(today(),data.logs);
 const offer=(signals.twoHard||signals.twoTired)&&!easy(data.current.week)&&!db.draft;
 const skip=db.skipEasy===data.latest.id;
 return `<section class="box v2"><div class="row"><h2>Моя неделя</h2>${btn('weekReport','Разбор '+ic('next'),'secondary',0)}</div>
 <small>Последние 7 дней · ${t.week.length} силовых · ${t.tally} подх.</small>
 <p>${weeklyMessage(t,prev)}</p><p>${recoverySummary(t)}</p>
 ${early===today()?btn('undoEarly','Отменить досрочную разгрузку','secondary'):offer?skip?btn('rethink','Вернуть предложение разгрузки','text'):`<div class="v2offer"><strong>Проверка восстановления</strong><p>${signals.twoTired?'На двух последних занятиях мало сил.':'Две силовые с недобором повторов или запаса.'} Если усталость сохраняется, можно перенести разгрузку на сегодня.</p>
 ${btn('deload','Рассмотреть разгрузку','secondary')}${btn('skipEasy','Оставить текущий план','text')}</div>`:''}</section>`
}

// Coach 3. No new storage or network calls.
const atlas=plans.slice(0,4).flatMap((p,i)=>p.ex.map((e,j)=>({i,j,e})));
const findMove=(i,j)=>atlas.findIndex(t=>t.i===i&&t.j===j);
const rowsFor=({e,i},day=today(),draft=null)=>past(e,draft).filter(l=>l.i===i&&l.day<=day);
const labelKg=(e,w)=>(e.unit==='+ кг'?'+':'')+fmt(w)+' кг';
const floorFor=(e,w)=>e.name===plans[3].ex[1].name||w===13?4:easy(w)?3:2;
function liveSignal(e,d){
 if(!d||d.edit||d.i>=4||!e.sets||!plans[d.i].ex.some(x=>x.name===e.name))return null;
 const matches=e.sets.map((s,i)=>({s,i})).filter(({s})=>s.ok);
 if(!matches.length)return null;
 if(e.r.includes('/'))return {hold:false,text:'Лесенка. Сверяй повторы со ступенью, сохраняй запас. Вес выбираешь вручную.'};
 const floor=floorFor(e,phaseOf(d)?.week);
 let missing=0,short=0,low=0;
 for(const {s,i} of matches){
  if(!valid(s,e))return {hold:true,text:'Проверь данные отмеченного подхода.'};
  const aim=Number(e.r.includes('/')?e.r.split('/')[i]:e.r.split('–')[0]);
  if(aim&&num(s.r)<aim)short++;
  if(!s.z.trim())missing++;
  else if(num(s.z)<floor)low++;
 }
 const facts=[short?'Ниже плана по повторам — '+short:'',low?'Запас меньше '+floor+' — '+low:''].filter(Boolean).join('. ');
 if(facts)return {hold:true,text:facts+'. Не повышай вес. '+(matches.length<e.n?'Перед следующим подходом оцени технику и запас. Если тяжело, снизь вес или закончи упражнение.':'Отметь, что было трудно. Не добавляй подходы ради цифры.')};
 if(checkIn(d).energy===1)return {hold:true,text:'Отмечено мало сил. Не повышай нагрузку.'};
 return {hold:false,text:missing?'Запас не указан в '+missing+' из '+matches.length+' подходов. Оставь пустым, если не уверен.':matches.length>=e.n?'План по подходам выполнен. Запас сохранён.':'В пределах плана. Ориентир по запасу — от '+floor+' повт.'}
}
function liveNote(e,d){
 const sig=liveSignal(e,d);
 if(!sig)return '';
 return '<div class="cue'+(sig.hold?' warn':'')+'"><strong>'+e.sets.filter(s=>s.ok).length+' / '+e.n+'</strong><span>'+esc(sig.text)+'</span></div>'
}
function refreshHint(i){
 const d=db.draft,e=d?.items[i],slot=$('#cue'+i);
 if(!slot||!e||d.edit)return;
 slot.innerHTML=liveNote(e,d);
 const hint=$('#hint'+i);
 if(!hint||d.ignored?.[i]||mainIndex(d.i,+i)<0)return;
 const a=advice(e,d.i,d);
 hint.innerHTML=suggestion(a,+i);
 if(a)e.sets.forEach((s,j)=>{
  const field=$('[data-field="'+i+','+j+',w"]');
  if(field)field.placeholder=j<e.n&&a.kg?fmt(a.kg):'–'
 })
}
function planPreview(){
 const draft=db.draft;
 if(draft?.edit||draft?.i===4)return '';
 const i=draft?.i??next(),p=phaseOf(draft)||period(),items=draft?.items||exs(i,p);
 const moves=items.map((e,j)=>({e,j})).filter(({e,j})=>mainIndex(i,j)>=0&&e.name===plans[i].ex[j]?.name);
 if(!moves.length)return '';
 const prior=lastGym(),sameDay=!draft&&prior?.day===today();
 const heading=draft?'В работе':sameDay?'Дальше по циклу':'Перед тренировкой';
 return '<article class="box tactics"><div class="row"><small>'+heading+' · '+letter(i)+'</small><small>'+phaseTitle(p.week)+'</small></div>'+
 moves.map(({e,j})=>{
  const off=draft?.ignored?.[j],a=off?null:advice(e,i,draft),h=rowsFor({e,i},draft?.day||today(),draft);
  const recent=h.filter(l=>!easy(phaseOf(l)?.week)&&!l.lift.r.includes('/')).slice(0,2);
  const evidence=recent.map(l=>'<div class="evidence"><b>'+date(l.day)+'</b><span>'+l.sets.map(s=>esc(fmt(num(s.w))+'×'+num(s.r))).join(' · ')+'</span><small>Запас · '+l.sets.map(s=>s.z.trim()?num(s.z):'—').join(' / ')+'</small></div>').join('');
  return '<div class="tactic"><h2>'+esc(e.name)+'</h2><div class="scheme">'+esc(target(e))+'<span>Запас от '+floorFor(e,p.week)+'</span></div>'+
  (a?'<strong>'+(a.kg?fmt(a.kg)+' кг · ':'')+esc(a.title)+'</strong><details><summary>Почему так?</summary><p>'+esc(a.why)+'</p>'+evidence+(recent.length?'<small>Последние обычные занятия в этом движении. Прочерк — нет данных.</small>':'')+'</details>':'<small>'+(off?'Вес выбираешь сам':'Вес вручную · сверь план и разминку')+'</small>')+'</div>'
 }).join('')+
 (sameDay?'<p>Сегодня уже есть запись. Это предварительный план, к дню занятия он обновится.</p>':'')+
 btn('toPlan',draft?'Вернуться к тренировке':'Посмотреть день '+letter(i)+' '+ic('next'),'secondary',i)+'</article>'
}
// Pair only actual sets at an identical repetition count. Never extrapolate to a max.
function evidence28(t,chosenRep=0){
 const history=rowsFor(t).filter(l=>days(today(),l.day)<56);
 const ranges=[0,1].map(n=>history.filter(l=>Math.floor(days(today(),l.day)/28)===n));
 const byRep=ranges.map(rows=>{
  const m=new Map();
  for(const l of rows){
   if(easy(phaseOf(l)?.week)||l.lift.r.includes('/'))continue;
   for(const s of l.sets){
    const r=num(s.r),kg=num(s.w),old=m.get(r);
    if(!old||old.kg<kg)m.set(r,{r,kg,day:l.day,z:s.z.trim()?num(s.z):null})
   }
  }
  return m
 });
 const options=[...new Set(byRep.flatMap(m=>[...m.keys()]))].sort((a,b)=>a-b);
 const both=options.filter(r=>byRep.every(m=>m.has(r)));
 const chosen=chosenRep||both.at(-1)||[...byRep[0].keys()][0]||options[0];
 const [a,b]=byRep.map(m=>m.get(chosen));
 const delta=a&&b?+(a.kg-b.kg).toFixed(3):null;
 const caution=a&&b?(a.z===null||b.z===null?'Запас указан не везде.':a.z<b.z?'Сейчас запас меньше. Учитывай разницу в усилии.':a.z>b.z?'Сейчас запас больше.':'Запас одинаковый.'):'Для сравнения нужен подход на столько же повторений в обоих периодах.';
 return {ranges,options,chosen,a,b,delta,caution}
}
const diff28=x=>x.delta===null?'—':x.delta===0?'Тот же вес':(x.delta>0?'+':'')+fmt(x.delta)+' кг';
function detail28(idx,r=0){
 const t=atlas[idx];if(!t)return;
 const x=evidence28(t,r),vals=[x.a,x.b];
 const high=Math.max(1,...vals.map(s=>s?.kg||0));
 const choose='<label>Упражнение<select id="fdMove">'+atlas.map(({i,e},n)=>'<option value="'+n+'" '+(n===idx?'selected':'')+'>'+letter(i)+' · '+esc(e.name)+'</option>').join('')+'</select></label>';
 const reps=x.options.length?'<label>Повторов в одном подходе<select id="fdReps" data-idx="'+idx+'">'+x.options.map(n=>'<option '+(x.chosen===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>':'';
 const result=x.chosen?'<div class="delta">'+diff28(x)+' · '+x.chosen+' повт.</div>'+vals.map((s,k)=>'<div class="pair"><small>'+(k?'Предыдущие':'Последние')+' 28 дней</small><strong>'+(s?labelKg(t.e,s.kg):'—')+'</strong><div><i style="width:'+100*(s?.kg||0)/high+'%"></i></div><small>'+(s?date(s.day)+' · запас '+(s.z??'—'):'Такого подхода нет')+'</small></div>').join('')+'<p>'+x.caution+'</p>':'<p>Пока нет обычных подходов за 56 дней.</p>';
 const attr=t.e.unit==='+ кг'?' Считаю только дополнительный вес.':'';
 modal('Сравнение', '<div class="pairForm">'+choose+reps+result+'<small>Самый тяжёлый подход на выбранное число повторов. Пропускаю разгрузку, облегчённые недели и лесенку. Число подходов может отличаться.'+attr+'</small>'+btn('close','Закрыть','secondary')+'</div>');
 dialog.scrollTop=0
}
function compareDeck(){
 const ids=[[0,0],[1,0],[3,0],[0,1],[0,2],[2,1],[2,2]].map(a=>findMove(...a));
 const rows=ids.map(idx=>{
  const t=atlas[idx],x=evidence28(t);
  if(!x.options.length)return '';
  return btn('compare28','<span>'+t.e.name+'<small>'+(x.delta===null?'Пока нет сравнения':x.chosen+' повт. · '+labelKg(t.e,x.b.kg)+' → '+labelKg(t.e,x.a.kg))+'</small></span><b>'+diff28(x)+'</b>'+ic('next'),'deltaRow',idx)
 }).join('');
 return '<section class="box v2"><h2>Сила за 28 дней</h2><p>Сравнение с предыдущими 28 днями при одинаковых повторах. Нажми на движение, чтобы выбрать повторы и сверить запас.</p>'+rows+btn('compare28','Все упражнения '+ic('next'),'secondary',0)+'</section>'
}

// Local question handlers for exact loads, repetitions, follow-ups and plan rationale.
function extraAnswer(q,raw,d){
 const found=subjects.find(s=>s[1].test(q));
 const follow=/^(а |и |на |при |почему|за |сколько|что насчет|сравни|когда|можно|какой|прибав|вес|осталось|до цели)/.test(q);
 const sub=found||(follow&&!/спин|груд|ног|рук|плеч|восстан|сон|устал/.test(q)?subjects.find(s=>s[0]===lastTopic):null);
 if(/болит|болят|болел|травм|головокруж|онем|прострел|тошнит|колет|забол|потемн|хруст|болев|больно|(?:^| )бол(?:ь|и|ью|ях|ей)(?: |$)|потерял сознание|резк\S* дискомфорт/.test(q))return 'По дневнику нельзя оценить симптомы. Останови упражнение, обратись к врачу за оценкой. При острых или сильных симптомах обратись за срочной помощью.';
 if(/максимум|одноповтор|1 ?пм|1 ?rm|на раз(?: |$)|проходк|отказ|стероид|фарм|тестостерон/.test(q))return 'Могу показать записанные рекорды. Максимальную попытку и тренировки до отказа я не назначаю.';
 if(/тяг\S* (?:штанг|гриф)|тяг\S* в наклон|тяг\S* с упор|жим\S* ног|румынск|сумо|мертв\S* тяг|узк\S* хват/.test(q))return 'Это отдельный вариант упражнения. Сравнение в чате доступно для движений из программы. Проверь дополнительные упражнения в «Истории».';
 if(sub?.[2]===3&&sub[3]===3&&/техник|как (?:делать|выполнять|тянуть)/.test(q)){
  const name=plans[3].ex[3].name,m=forms.get(name);
  return [name,m.setup,m.motion,m.caution].join('\n')
 }
 if(/перед тренировк|план на сегодня|что сегодня по плану/.test(q)){
  const dr=db.draft;
  if(dr?.edit||dr?.i===4)return 'Сейчас открыта другая запись. Вернись к разделу «Тренировка».';
  const i=dr?.i??next(),p=phaseOf(dr)||period(),list=dr?.items||exs(i,p);
  return letter(i)+' · '+phaseTitle(p.week)+'\n'+list.map((e,j)=>{
   const a=mainIndex(i,j)>=0&&!dr?.ignored?.[j]?advice(e,i,dr):null;
   return e.name+' · '+target(e)+(a?'\n'+(a.kg?fmt(a.kg)+' кг · ':'')+a.why:'')
  }).join('\n')
 }
 if(/бег|пробеж|бежал|бегал/.test(q)){
  const n=/недел/.test(q)?7:30;
  const runs=sorted().filter(l=>l.i===4&&l.day<=today()&&days(today(),l.day)<n).flatMap(l=>l.items.filter(e=>e.unit==='км'&&e.name===plans[4].ex[0].name).flatMap(e=>e.sets.filter(s=>s.ok&&num(s.w)>0)));
  const km=runs.reduce((a,s)=>a+num(s.w),0),minutes=runs.reduce((a,s)=>a+num(s.r),0);
  const pace=km?Math.round(minutes*60/km):0;
  return 'Бег за '+n+' дней · '+(km?fmt(+km.toFixed(2))+' км за '+minutes+' мин. Средний темп '+Math.floor(pace/60)+':'+String(pace%60).padStart(2,'0')+' мин/км.':'пробежек не записано.')+' По этим данным нельзя установить причину изменения силовых.'
 }
 if(!d)return '';
 if(/спин/.test(q)&&/сравн|прогресс|динамик|вырос|сильнее|лучше/.test(q)){
  return 'Спина · два периода по 28 дней. Сравниваю реальные подходы, а не размер мышц.\n'+[[0,1],[0,2],[2,1],[2,2]].map(a=>pairAnswer(atlas[findMove(...a)])).join('\n')
 }
 if(/жим|присед|станов|подтяг/.test(q)&&[/жим/,/присед/,/станов/,/подтяг/].filter(x=>x.test(q)).length>1)return '';
 if(!sub&&/прибав|поставить|какой вес|больше вес/.test(q))return 'Для какого упражнения? Назови движение, например «Какой вес поставить в приседе?»';
 if(!sub)return '';
 const [, ,i,j]=sub,t=atlas[findMove(i,j)];
 if(!t)return '';
 const e=t.e,h=rowsFor(t);
 const saveMode=(m,s)=>{lastTopic=sub[0];lastMode=m;return s};
 const rep=+(q.match(/(?:^| )(?:на |по )?(\d{1,2}) (?:раз|повт)/)?.[1]||q.match(/(?:^| )на (\d{1,2})$/)?.[1]||0);
 const kg=raw.toLowerCase().replace(',','.').match(/(?:^|\s)(\d{1,4}(?:\.\d+)?)\s*(?:кг|kg|килограмм)/);
 const load=kg?Number(kg[1]):null;
 const recent=/недел/.test(q)?7:/месяц|30 дн/.test(q)?30:0;
 if(/до цели|сколько осталось|близко к цели|достиг.*цел/.test(q)){
  const k=keyLifts.indexOf(e),g=goalProfile()?.rows[k];
  if(!g)return saveMode('goals',e.name+' · для этого движения цель не задана.');
  const best=h.flatMap(l=>l.sets).filter(s=>num(s.r)>=g.reps).sort((a,b)=>num(b.w)-num(a.w))[0];
  return saveMode('goals',e.name+' · цель '+labelKg(e,g.kg)+' × '+g.reps+'. '+(best?'Лучший подход '+result(best,e)+'. '+(num(best.w)>=g.kg?'Цель достигнута.':'Разница '+fmt(+(g.kg-num(best.w)).toFixed(3))+' кг. Это расстояние до цели, не прибавка на следующую тренировку.'):'Пока нет подхода на столько повторов.'))
 }
 if(/сравни|28 дн|за два месяца|за 2 месяц/.test(q)&&!kg)return saveMode('progress',pairAnswer(t,rep));
 if(/постав|прибав|вешать|добавить|повысить|почему|поднять вес|накинуть|рабочий вес|какой вес|больше вес/.test(q)&&!/почему.*(упал|пад|плато|засто)|устал|отдых|тяжело|сон|спал|самочувств/.test(q)){
  const dr=db.draft;
  if(dr&&(dr.i!==i||dr.edit||dr.items[j]?.name!==e.name))return saveMode('weight','Открыта другая запись. После сохранения пересчитаю ориентир.');
  if(dr?.ignored?.[j])return saveMode('weight','Подсказка отключена для этого упражнения. Можно вернуть её в тренировке.');
  const ex=dr?.items[j]||exs(i)[j],a=advice(ex,i,dr);
  if(!a)return saveMode('weight',e.name+' · '+target(ex)+'. Вес выбираешь вручную. '+(h.length?'Прошлая запись · '+date(h[0].day)+' · '+h[0].sets.map(s=>result(s,e)).join(' / '):'Пока нет записей.'));
  const proof=h.filter(x=>!easy(phaseOf(x)?.week)&&!x.lift.r.includes('/')).slice(0,2).map(l=>date(l.day)+' · '+l.sets.map(s=>result(s,e)).join(' / '));
  return saveMode('weight',e.name+' · '+target(ex)+'\n'+(d.repeated?'Сейчас не предлагаю прибавку. ':'')+(a.kg?fmt(a.kg)+' кг · ':'')+a.title+'. '+a.why+(proof.length?'\nОбычные занятия\n'+proof.join('\n'):''))
 }
 if((rep||load!==null)&&!/сколько подход|могу ли|можно ли|стоит ли|план|сегодня сделать/.test(q)){
  const matches=h.filter(l=>!recent||days(today(),l.day)<recent).flatMap(l=>l.sets.filter(s=>(!rep||num(s.r)===rep)&&(load===null||num(s.w)===load)).map(s=>({s,day:l.day})));
  const latest=/когда|последн|прошл/.test(q);
  if(!latest)matches.sort((a,b)=>num(b.s.w)-num(a.s.w)||num(b.s.r)-num(a.s.r));
  const top=matches[0];
  return saveMode('records',e.name+' · '+(load!==null?labelKg(e,load)+' ':'')+(rep?'на '+rep+' повт. ':'')+(recent?'за '+recent+' дней ':'за всё время ')+(top?'\n'+(latest?'Последний':'Лучший')+' подход · '+date(top.day)+' · '+result(top.s,e):'· такого подхода нет.'))
 }
 return ''
}
function pairAnswer(t,r=0){
 const x=evidence28(t,r);
 return t.e.name+' · '+(x.delta===null?'за два периода по 28 дней нет пары с одинаковыми повторами'+(r?' ('+r+')':'')+'.':x.chosen+' повт. · '+labelKg(t.e,x.b.kg)+' → '+labelKg(t.e,x.a.kg)+' за 28 дней ('+diff28(x)+'). '+x.caution)
}

function coachPage(){
 shownDay=today();
 const data=coachData();
 const title=top('Тренер','<span class="localCoach">'+ic('coach')+' Тренер 3.0</span>');
 const talkButton=btn('talk',ic('coach')+' Спроси тренера '+ic('arrow'),'primary talkBtn');
 if(!data)return '<div class="narrow coach">'+title+'<div class="stack">'+sectionHead(2,'Дневник тренировок','Первый разбор')+talkButton+planPreview()+goalCards()+'<div class="box stack"><p>Сохрани силовую тренировку. Здесь появятся результаты, запас повторений и подходы по мышечным группам.</p><small>Разбор по правилам работает офлайн. Отчёт можно отправить вручную.</small>'+btn('tab',db.draft?'Продолжить':'К тренировке','primary',0)+'</div></div></div>';
 const {latest,phase,notes,repeated,streak,order,session,lifts,groups,recent,previous}=data;
 const max=Math.max(1,...groups.flatMap(g=>[g.count,g.prior]));
 const rows=list=>list.map(r=>`<div class="coachLift"><div><strong>${esc(r.name)}</strong><b>${r.score}</b></div><small>${r.pr?'<em>Рекорд веса</em> ':''}${esc(r.info)}</small></div>`).join('');
 return `<div class="narrow coach">${title}<div class="stack">
 ${sectionHead(latest.i,'Разбор · '+date(latest.day),titleFor(latest))}
 ${talkButton}
 ${planPreview()}
 <article class="box stack coachHero"><div class="coachStamp">День ${letter(latest.i)}${phase?' · '+phaseTitle(phase.week):''}</div>
 <h2>${repeated?'Проверь восстановление':'Итоги тренировки'}</h2>
 <div class="coachNums"><div><b>${marked(latest).length}</b><small>Подходы</small></div><div><b>${latest.items.length}</b><small>Упражнения</small></div><div><b>${session.filter(s=>s.pr).length}</b><small>Рекорды</small></div></div>
 ${notes.map(t=>'<p>'+esc(t)+'</p>').join('')}${recoveryText(latest)?'<small>'+recoveryText(latest)+'</small>':''}${repeatAnalysis(latest)}
 <div class="row"><small>${streak}<br>${order?'Дальше по циклу':'Порядок менялся. Далее'} · ${letter(next())}</small>${btn('weeks','План '+ic('next'),'secondary')}</div></article>
 ${weeklyCard(data)}${compareDeck()}${goalCards()}${trendList()}
 ${session.length?`<section class="box"><h2>Последняя силовая</h2>${rows(session)}<details><summary>Как сравниваем</summary><p>Берём самый тяжёлый подход, при равном весе — больше повторов. Ищем тот же вес или число повторов в том же дне A–D за 6 недель. Недели 4, 8 и 13 пропускаем. Рекорд — вес выше всех прошлых при таком же или большем числе повторов. Первая запись не считается рекордом. Для подтягиваний и брусьев учитываем только добавочный вес.</p></details></section>`:''}
 <section class="box"><h2>Подходы за 7 дней</h2><p>Силовых за 7 дней — ${recent.n}. За предыдущие 7 — ${previous.n}.</p>
 ${groups.length?'<div class="legend"><span>Сейчас</span><span>Неделей ранее</span></div>':'<p>За две недели нет записей с весами.</p>'}
 ${groups.map(g=>`<div class="bars"><span>${g.name}</span><div><i style="width:${100*g.count/max}%"></i><i style="width:${100*g.prior/max}%"></i></div><b>${recent.n?g.count:'—'} / ${previous.n?g.prior:'—'}</b></div>`).join('')}
 <small>Один подход учитываем один раз по основной группе. Становая отдельно. Прочерк — нет записей за неделю.</small></section>
 <section class="box stack"><h2>Разбор за 30 дней</h2><p>Подготовь сводку для ChatGPT без заметок и веса тела. Перед отправкой можно изменить текст.</p>
 ${lifts.length||recent.n||data.logs.some(l=>days(today(),l.day)<30)?btn('brief','Открыть сводку '+ic('arrow'),'primary'):''}
 ${btn('report','Полный отчёт с заметками','secondary')}</section>
 <small>Тренер работает по правилам на устройстве. Он не определяет причину усталости и не меняет план самостоятельно. Отчёты отправляешь только ты.</small></div></div>`
}
function coachBrief(){
 const d=coachData();if(!d)return;
 const recent=d.logs.filter(l=>days(today(),l.day)<30);
 const lines=['Проанализируй мой тренировочный дневник на русском. Мои цели — сила в жиме, приседе и становой, развитие спины. Дай короткий вывод по каждой цели с датами и цифрами. Отдельно укажи, где данных мало. Сравнивай одинаковые варианты упражнений, учитывай запас, смену объёма и пропуски. Не считай плановое облегчение спадом. Не придумывай причины и максимумы. В конце назови один приоритет на ближайший цикл A–D и один уточняющий вопрос.',
 'Цикл A–D через день. Схема меняется каждые 7 дней. На неделях 4, 8 нагрузка легче, 13 — разгрузка. Пропущенный запас неизвестен. Вес гантели указан за одну руку.',
 'Flashdragon · '+offset(today(),-29)+' — '+today(),'Силовых — '+recent.length+' · сейчас '+phaseTitle(d.current.week),
 'Подходы за 7 дней / предыдущие 7 (прочерк — нет тренировок):',...d.groups.map(g=>g.name+' — '+(d.recent.n?g.count:'—')+' / '+(d.previous.n?g.prior:'—')),
 'Последние результаты за 30 дней. Сравнение с предыдущими 6 неделями, рекорды по всей истории.',
 ...d.lifts.map(r=>r.day+' · '+r.name+' — '+r.score+' · '+r.info+(r.pr?' · рекорд веса':'')),
 'Подходы по программе · кг × повторы (запас), «+» — добавочный вес.'];
 for(const l of recent.reverse()){
  lines.push(l.day+' · '+letter(l.i)+(phaseOf(l)?' · '+phaseTitle(l.phase.week):''));
  for(const e of l.items){
   const fixed=plans[l.i].ex.find(t=>t.name===canonical(e.name)&&t.unit===e.unit)
    ||(l.i===3&&e.name===oldRearFly&&e.unit==='кг'?e:null);
   const goal=/^[0-9–/]+$/.test(e.r)?' [план '+e.n+'×'+e.r+']':'';
   if(fixed)lines.push(fixed.name+goal+' — '+e.sets.filter(s=>s.ok).map(s=>(fixed.unit==='+ кг'?'+':'')+fmt(num(s.w))+'×'+num(s.r)+(s.z.trim()?' ('+num(s.z)+')':'')).join(', '));
  }
 }
 modal('Сводка для ChatGPT',`<p>Проверь даты и результаты. Скопируй текст и вставь его в нужный чат. Вес тела, заметки и названия своих упражнений исключены.</p><textarea id="report" aria-label="Текст сводки" style="min-height:32vh">${esc(lines.join('\n'))}</textarea>${btn('copy','Скопировать','primary')}${navigator.share?btn('share','Поделиться…','secondary'):''}${btn('txt','Скачать TXT','secondary')}<small id="msg" role="status"></small>`);dialog.scrollTop=0
}

function report(range='30'){
const months=[...new Set([today().slice(0,7),...sorted().map(l=>l.day.slice(0,7))])];
const from=range==='30'?new Date(Date.parse(today())-29*86400000).toISOString().slice(0,10):range+'-01';
const to=range==='30'||range===today().slice(0,7)?today():new Date(Date.UTC(+range.slice(0,4),+range.slice(5),0)).toISOString().slice(0,10);
const logs=sorted().reverse().filter(l=>l.day>=from&&l.day<=to), gym=logs.filter(l=>l.i<4);
const rows=['Flashdragon · '+date(from)+' — '+date(to),'Зал — '+gym.length+' | Вне зала — '+(logs.length-gym.length)+' | Подходы в зале — '+gym.flatMap(marked).length,'Цели — жим, присед, становая, рост спины. Цикл A–D через день.','Веса в кг, на брусьях и в подтягиваниях только добавочный вес. Запас указан в повторах.'];
const weights=logs.filter(l=>l.body).map(l=>l.body);
if(weights.length)rows.push('Вес тела — '+weights[0]+' → '+weights.at(-1)+' кг');
rows.push('','ДИНАМИКА · самый тяжёлый подход в первой и последней тренировке каждого упражнения');
for(const name of new Set(gym.flatMap(l=>l.items.map(e=>canonical(e.name))))){
const entries=gym.flatMap(l=>l.items.filter(e=>canonical(e.name)===name).map(e=>result([...e.sets].sort((a,b)=>num(b.w)-num(a.w)||num(b.r)-num(a.r))[0],e)));
rows.push(name+' — '+entries[0]+(entries.length>1?' → '+entries.at(-1):'')+' · тренировок '+entries.length)
}
rows.push('','ВСЕ ПОДХОДЫ');
for(const l of logs){
rows.push('',l.day+' · '+letter(l.i)+' '+titleFor(l)+(phaseOf(l)?' · '+phaseTitle(l.phase.week):'')+(l.body?' · '+l.body+' кг':''));
for(const e of l.items)rows.push(e.name+' — '+e.sets.map(s=>result(s,e)).join(' / '));
if(l.note)rows.push('Заметка — '+l.note);
}
modal('Отчёт за месяц',`<label>Период<select id="period"><option value="30">Последние 30 дней</option>${months.map(m=>`<option value="${m}" ${m===range?'selected':''}>${new Date(m+'-01T12:00:00').toLocaleDateString('ru-RU',{month:'long',year:'numeric'})}</option>`).join('')}</select></label>
${logs.length?`<p>Включены вес тела и заметки. Проверь текст перед отправкой.</p><textarea id="report" style="min-height:180px">${esc(rows.join('\n'))}</textarea>
${btn('share','Поделиться отчётом','primary')}${btn('txt','Скачать файл TXT','secondary')}${btn('copy','Скопировать текст','secondary')}<small id="msg"></small>`:'<p>В этот период ещё нет сохранённых тренировок.</p>'}`)
}
function validLog(l,draft=false){
return l&&Number.isSafeInteger(l.id)&&Number.isInteger(l.i)&&l.i>=0&&l.i<5&&((draft&&l.day==='')||(/^\d{4}-\d\d-\d\d$/.test(l.day)&&isFinite(Date.parse(l.day))))&&typeof l.day==='string'&&typeof l.note==='string'&&typeof l.body==='string'&&Array.isArray(l.items)&&l.items.length&&l.items.every(e=>typeof e.name==='string'&&typeof e.r==='string'&&(!e.tip||typeof e.tip==='string')&&(!e.weight||['number','string'].includes(typeof e.weight))&&typeof e.n==='number'&&['кг','+ кг','мин','км'].includes(e.unit)&&Array.isArray(e.sets)&&e.sets.length&&e.sets.every(s=>[s.w,s.r,s.z].every(v=>typeof v==='string')&&typeof s.ok==='boolean'&&(draft||s.ok&&valid(s,e))))
}
let temp;

document.addEventListener('input',ev=>{
const el=ev.target,d=db.draft;
if(!d)return;
if(el.dataset.field){
const [i,j,k]=el.dataset.field.split(',');d.items[i].sets[j][k]=el.value;if(d.items[i].sets[j].ok)refreshHint(+i)
}else if(['day','body','note'].includes(el.id)){d[el.id]=el.value}else return;
save()
});
document.addEventListener('change',ev=>{
const el=ev.target;
if(el.id==='day'&&db.draft){if(el.value&&phaseOf(db.draft)&&!db.draft.edit)db.draft.phase.start=offset(el.value,-7*(db.draft.phase.week-1)-Math.max(0,days(db.draft.day,db.draft.phase.start)%7||0));db.draft.day=el.value;save();render()}
if((el.id==='fdEnergy'||el.id==='fdSleep')&&db.draft){
 db.draft.checkIn={sleep:+$('#fdSleep').value||null,energy:+$('#fdEnergy').value};
 if(!recoveryText(db.draft))delete db.draft.checkIn;
 recoveryOpen=true;save();render();return
}
if(el.id==='fdMove')detail28(+el.value);
if(el.id==='fdReps')detail28(+el.dataset.idx,+el.value);
if(el.id==='period')report(el.value);
if(el.id==='choose'){chosen=el.value;minReps=1;render()}
if(el.id==='reps'){minReps=+el.value;render()}
});
document.addEventListener('click',async ev=>{
const b=ev.target.closest('button[data-a]');if(!b)return;
const {a,v=''}=b.dataset,n=+v,d=db.draft;
switch(a){
case 'compare28':detail28(n);break;
case 'toPlan':if(!db.draft&&plans[n])pick=n;tab=0;render(true);break;
case 'weekReport':weeklyView(n);break;
case 'goals':editGoals();break;
case 'goalsSave':storeGoals();break;
case 'skipEasy':db.skipEasy=lastGym()?.id;persist();render();break;
case 'rethink':delete db.skipEasy;persist();render();break;
case 'ignoreKg':case 'restoreKg':
 if(d?.items[n]){d.ignored={...d.ignored,[n]:a==='ignoreKg'};save();render()}
 break;
case 'lift':chosen=keyLifts[n].name;minReps=1;render();break;
case 'filterDay':filterDay=n;render();break;
case 'tab':if(n===2)filterDay=-1;tab=n;render(true);break;
case 'options':options();break;
case 'cloud':cloudDialog();break;
case 'setup':setupForm();break;
case 'connectFD':b.disabled=true;b.textContent='Проверяю…';await setupConnection();b.disabled=false;b.textContent='Проверить и подключить';break;
case 'disconnectFD':if(syncing)return toast('Дождись завершения синхронизации');await deviceKey(prefix,null);localStorage.removeItem(prefix+'repo');repoId=null;state(localOnly);cloudDialog();break;
case 'kgFD':weightSetup();break;
case 'storeKg':{const k=baseKG.map((_,i)=>num($('#kg'+i).value));if(!weightsOK(k))return toast('Проверь веса');localStorage.setItem('FD-kg',JSON.stringify(k));location.reload();break}
case 'sync':state('Синхронизация…');schedule();break;
case 'drafts':modal('Другие черновики',db.other.map(l=>btn('resume',esc(titleFor(l)+' · '+date(l.day)),'secondary',l.id)).join(''));break;
case 'resume':{
const draft=db.other.find(l=>l.id===n);if(!draft){dialog.close();break}
db.other=db.other.filter(l=>l.id!==n);if(db.draft)db.other.push(db.draft);db.draft=draft;db.until=0;save();dialog.close();render(true);break}

case 'weeks':weekView();break;
case 'deload':modal('Начать разгрузку?',`<p>Следующая силовая сегодня откроется по схеме 13-й недели. Через 7 дней начнётся новый блок. До старта выбор можно отменить, при перезагрузке он сбросится.</p>${btn('early','Выбрать разгрузку','primary')}${btn('weeks','Назад','secondary')}`);break;
case 'early':case 'undoEarly':early=a==='early'?today():'';dialog.close();render();break;
case 'guide':guide();dialog.scrollTop=0;break;
case 'close':dialog.close();break;
case 'pick':chooseDay(n);if(ev.detail===0)main.querySelector('.cycle .on')?.focus({preventScroll:true});break;
case 'info':info(n);break;
case 'demo':info(n,true);break;
case 'phase':showFrame(n);break;
case 'flip':showFrame(dialog.querySelector('.photoStage img').hidden?0:1);break;
case 'ladder':db.weekLadder=!ladderOn();db.ladder=db.weekLadder;db.program=2;save();render();break;
case 'start':start();break;
case 'jump':{
 const target=main.querySelectorAll('.ex')[n];
 if(target)target.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 break
}
case 'mark':mark(b,...v.split(',').map(Number));break;
case 'more':d.items[n].sets.push(empty());save();render();Array.from(main.querySelectorAll('.ex')[n]?.querySelectorAll('.set')||[]).at(-1)?.classList.add('newSet');break;
case 'usekg':{
const e=d?.items[n],a=e&&advice(e,d.i,d);
if(!a?.kg||!b.textContent.includes(fmt(a.kg)+' кг')){render();toast('Подсказка обновилась. Проверь вес.');break}
let count=0;
e.sets.slice(0,e.n).forEach((s,j)=>{
 if(s.ok||s.w.trim()!=='')return;
 s.w=fmt(a.kg);count++;
 document.querySelector('[data-field="'+n+','+j+',w"]').value=s.w;
});
if(count)save();
toast(count?'Заполнил пустые поля веса. Цифры можно изменить.':'Вес уже введён. Чтобы заменить, отредактируй его вручную.');break}
case 'repeat':{
const e=d.items[n],s=[...e.sets].reverse().find(s=>s.w!=='')||past(e,d)[0]?.sets[0];
if(!s)return toast('Сначала введи вес в одной строке');
e.sets.forEach(t=>{if(!t.w&&!t.ok)t.w=s.w});save();render();break}
case 'extra':modal('Новое упражнение',`<label>Название<input id="extra" maxlength="60" placeholder="Например, тяга штанги в наклоне"></label><label>Подходы<input id="count" inputmode="numeric" value="3"></label><label>Повторы<input id="goal" inputmode="numeric" value="10"></label><p>Упражнение добавится в текущую тренировку.</p>${btn('add','Добавить','primary')}<small id="msg"></small>`);break;
case 'add':{
let t=$('#extra').value.trim(),m=+$('#count').value,r=+$('#goal').value;
if(!t||t==='Вес тела'||!Number.isInteger(m)||m<1||m>20||!Number.isInteger(r)||r<1||r>999||d.items.some(e=>e.name===t)){$('#msg').textContent='Проверь название, подходы (1–20) и повторы (1–999).';return}
const orig=plans.flatMap(p=>p.ex).find(e=>e.name===t);
d.items.push(item(E(t,m,String(r),'gym',orig?.tip,'',orig?.unit)));save();dialog.close();render();[...document.querySelectorAll('.ex')].at(-1).scrollIntoView();break}
case 'rest':rest();break;
case 'setrest':db.rest=n;db.until=0;save();dialog.close();render();break;
case 'longer':restSpan=Math.max(restSpan,Math.ceil((db.until-Date.now())/1000)+30,30);db.until=Math.max(Date.now(),db.until)+30000;save();tick();break;
case 'stop':db.until=0;save();tick();break;
case 'cancel':modal('Отменить изменения?',`<p>Несохранённые изменения пропадут. Завершённые тренировки останутся в истории.</p>${btn('discard','Отменить изменения','danger')}${btn('close','Продолжить тренировку','secondary')}`);break;
case 'discard':db.draft=db.other.shift()||null;db.until=0;save();dialog.close();pick=next();render(true);break;
case 'finish':finish();break;
case 'confirm':confirmLog();break;
case 'edit':if(d)return toast('Сначала заверши или сбрось открытую тренировку');
db.draft={...JSON.parse(JSON.stringify(db.logs.find(l=>l.id===n))),edit:true};tab=0;save();render(true);break;
case 'del':if(d?.id===n)return toast('Сначала закончи правку этой записи');
modal('Удалить тренировку?',`<p>Запись от ${date(db.logs.find(l=>l.id===n).day)} будет удалена с устройства и из текущей копии. В истории GitHub останутся предыдущие версии.</p>${btn('remove','Удалить','danger',n)}${btn('close','Отмена','secondary')}`);break;
case 'remove':db.logs=db.logs.filter(l=>l.id!==n);pick=next();save();dialog.close();render();break;
case 'export':download('Flashdragon-'+today()+'.json',JSON.stringify({...db,version:1}),'application/json');break;
case 'import':await importFD();break;
case 'restore':mergeCopy();break;
case 'talk':coachTalk();break;
case 'prompt':askCoach(prompts[n]);break;
case 'ask':ev.preventDefault();askCoach($('#question').value);break;
case 'clearChat':conversation=[];lastTopic='';lastMode='';showTalk();break;
case 'brief':coachBrief();break;
case 'report':report();break;
case 'txt':download('Flashdragon-'+($('#period')?.value||'coach')+'-'+today()+'.txt','\uFEFF'+$('#report').value);break;
case 'share':
if(navigator.share){try{await navigator.share({text:$('#report').value,title:'Flashdragon · Отчёт'})}catch(err){if(err.name!=='AbortError')$('#msg').textContent='Скачай файл или скопируй текст ниже.'}break}
case 'copy':try{await native('copy',{text:$('#report').value});$('#msg').textContent='Текст скопирован'}catch{$('#report').select();$('#msg').textContent='Выбери «Скопировать» для выделенного текста.'}break;
}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!db.draft&&tab===0&&shownDay!==today()&&!dialog.open)render()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tab===3&&!dialog.open&&shownDay!==today())render()});
render();
cacheFD();startCloud();

})();


